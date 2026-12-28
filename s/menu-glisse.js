/* Glisser du doigt sur une liste (Christian 2026-12-27) :
   la ligne sous le doigt s'allume avec un petit cran, on lâche → la page s'ouvre ;
   le doigt SORT de la liste ou touche le bord de l'écran → on ANNULE, rien ne s'ouvre (18 h 50).
   Sert au menu des 3 barres (pastille blanche soudée à la bande) et aux résultats de la loupe. */
(function () {
  var BORD = 10; // px : toucher le bord de l'écran = annuler

  function glisse(boite, o) {
    var actif = null, depart = null, glisse = false, annule = false, bloquerClic = false;
    function ligneSous(x, y) {
      var r = boite.getBoundingClientRect();
      if (x < r.left || x > r.right || y < r.top || y > r.bottom) return null;
      if (x < BORD || y < BORD || x > innerWidth - BORD || y > innerHeight - BORD) return null;
      var e = document.elementFromPoint(x, y);
      while (e && e !== boite && !o.estLigne(e)) e = e.parentNode;
      return e && e !== boite ? e : null;
    }
    function poser(el) {
      if (!el || el === actif) return;
      if (actif) { actif.classList.remove('sous-doigt'); if (navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} } }
      actif = el; el.classList.add('sous-doigt'); if (o.poser) o.poser(el);
    }
    function revenir() {
      if (actif) actif.classList.remove('sous-doigt');
      actif = null;
      var p = o.revenir ? o.revenir() : null;            // le menu revient sur la page en cours ; la loupe, sur rien
      if (p) { actif = p; p.classList.add('sous-doigt'); if (o.poser) o.poser(p); }
    }
    boite.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') return;
      depart = ligneSous(e.clientX, e.clientY); glisse = false; annule = false; if (depart) poser(depart);
    });
    boite.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'mouse') { var m = ligneSous(e.clientX, e.clientY); if (m) poser(m); return; }
      if (!depart) return;
      var l = ligneSous(e.clientX, e.clientY);
      if (!l) { annule = true; return; }   // sorti de la liste : annulé, la pastille RESTE où elle était (Christian 18 h 50 : « ça l'arrête, puis ça reste là »)
      annule = false;
      if (l !== actif) { glisse = true; poser(l); }
    });
    function fin(e) {
      if (e.pointerType === 'mouse' || !depart) return;
      var l = e.type === 'pointerup' ? ligneSous(e.clientX, e.clientY) : null;
      if (glisse) {
        bloquerClic = true; setTimeout(function () { bloquerClic = false; }, 400);
        if (l && !annule) { var a = l.tagName === 'A' ? l : l.querySelector('a'); if (a) a.click(); }
      }
      depart = null;
    }
    boite.addEventListener('pointerup', fin);
    boite.addEventListener('pointercancel', fin);
    boite.addEventListener('click', function (e) { if (bloquerClic && e.isTrusted) { e.preventDefault(); e.stopPropagation(); } }, true);
    return { poser: poser, revenir: revenir };
  }
  window.mcaGlisse = glisse;

  // ── Menu des 3 barres : pastille blanche ──
  var nav = document.getElementById('menu-nav');
  if (!nav) return;
  var cur = document.createElement('span');
  cur.className = 'curseur'; cur.setAttribute('aria-hidden', 'true');
  nav.insertBefore(cur, nav.firstChild);
  function placer(el) {
    cur.style.transform = 'translateY(' + el.offsetTop + 'px)';
    cur.style.height = el.offsetHeight + 'px';
    cur.style.opacity = '1';
    cur.classList.remove('saut'); void cur.offsetWidth; cur.classList.add('saut');
  }
  function lignes() { return Array.prototype.filter.call(nav.children, function (e) { return e !== cur && e.offsetParent !== null; }); }
  function pageEnCours() { return nav.querySelector('[aria-current]') || lignes()[0]; }
  var g = glisse(nav, {
    estLigne: function (e) { return e.parentNode === nav && e !== cur; },
    poser: placer,
    revenir: pageEnCours
  });
  new MutationObserver(function () {
    if (nav.closest('header').classList.contains('ouvert')) requestAnimationFrame(g.revenir);
  }).observe(nav.closest('header'), { attributes: true, attributeFilter: ['class'] });
})();
