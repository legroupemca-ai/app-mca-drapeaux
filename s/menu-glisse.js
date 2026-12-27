/* Menu mobile : une pastille blanche suit le doigt et se soude à la bande blanche de droite.
   On glisse jusqu'à une ligne, on lâche, la page s'ouvre (Christian 2026-12-27 18 h 00). */
(function () {
  var nav = document.getElementById('menu-nav');
  if (!nav) return;
  var cur = document.createElement('span');
  cur.className = 'curseur'; cur.setAttribute('aria-hidden', 'true');
  nav.insertBefore(cur, nav.firstChild);
  var actif = null, depart = null, glisse = false, bloquerClic = false;
  function lignes() { return Array.prototype.filter.call(nav.children, function (e) { return e !== cur && e.offsetParent !== null; }); }
  function poser(el) {
    if (!el) return;
    if (actif) actif.classList.remove('sous-doigt');
    if (actif && navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} }
    actif = el; el.classList.add("sous-doigt");
    cur.style.transform = 'translateY(' + el.offsetTop + 'px)';
    cur.style.height = el.offsetHeight + 'px';
    cur.style.opacity = '1';
    cur.classList.remove('saut'); void cur.offsetWidth; cur.classList.add('saut');
  }
  function ligneSous(x, y) {
    var e = document.elementFromPoint(x, y);
    while (e && e.parentNode !== nav) e = e.parentNode;
    return e && e !== cur ? e : null;
  }
  function depart0() { poser(nav.querySelector('[aria-current]') || lignes()[0]); }
  new MutationObserver(function () {
    if (nav.closest('header').classList.contains('ouvert')) requestAnimationFrame(depart0);
  }).observe(nav.closest('header'), { attributes: true, attributeFilter: ['class'] });
  nav.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    depart = ligneSous(e.clientX, e.clientY); glisse = false; poser(depart);
  });
  nav.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'mouse') { var m = ligneSous(e.clientX, e.clientY); if (m) poser(m); return; }
    if (!depart) return;
    var l = ligneSous(e.clientX, e.clientY);
    if (l && l !== actif) { glisse = true; poser(l); }
  });
  nav.addEventListener('pointerup', function (e) {
    if (e.pointerType === 'mouse' || !depart) return;
    var l = ligneSous(e.clientX, e.clientY);
    if (glisse && l) { bloquerClic = true; setTimeout(function () { bloquerClic = false; }, 400); l.click(); }
    depart = null;
  });
  nav.addEventListener('click', function (e) {
    if (bloquerClic && e.isTrusted) { e.preventDefault(); e.stopPropagation(); }
  }, true);
})();
