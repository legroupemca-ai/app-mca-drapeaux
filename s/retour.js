/* Retour — fenêtres par-dessus la page (galerie, photo agrandie, bases).
   Christian, 2026-12-23 16 h 39 : « un petit piton oval en bas, Retour… on revient exactement où on était ».
   1. Un bouton ovale « ← Retour » bien visible en bas de chaque fenêtre ouverte.
   2. Le bouton Retour du téléphone ferme la fenêtre au lieu de quitter la page (une entrée d'historique par fenêtre).
   La page dessous ne bouge pas : on reste à la même hauteur.
   Référence : Chrome, « Platform controls dismiss dialog » — garder un bouton de fermeture VISIBLE ;
   le geste Retour vient en plus (CloseWatcher là où il existe, sinon l'historique). */
(function () {
  var EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var TEXTE = EN ? 'Back' : 'Retour';
  // chaque fenêtre : comment savoir si elle est ouverte, et quel X la ferme (on réutilise son propre code)
  var FENETRES = [
    { id: 'salle', x: '.fermer-salle', ouverte: function (el) { return el.classList.contains('ouvert'); } },
    { id: 'loupe', x: '.fermer', ouverte: function (el) { return el.classList.contains('ouvert'); } },
    { id: 'loupe-bases', x: '.lb-fermer', ouverte: function (el) { return el.open; } }
  ];
  var pile = [];          // fenêtres ouvertes, dans l'ordre, chacune avec son entrée d'historique
  var ignorerPop = 0;     // nos propres history.back() à ne pas traiter comme un « Retour » de l'utilisateur

  function fermer(f) { var b = f.el.querySelector(f.x); if (b) b.click(); }

  FENETRES.forEach(function (f) {
    f.el = document.getElementById(f.id);
    if (!f.el) return;
    var pil = document.createElement('button');
    pil.type = 'button';
    pil.className = 'retour-pilule';
    pil.innerHTML = '<span aria-hidden="true">←</span> ' + TEXTE;
    pil.addEventListener('click', function (e) { e.stopPropagation(); fermer(f); });
    f.el.appendChild(pil);
    var etait = f.ouverte(f.el);
    new MutationObserver(function () {
      var est = f.ouverte(f.el);
      if (est === etait) return;
      etait = est;
      if (est) {                                   // ouverture → une entrée d'historique
        pile.push(f);
        try { history.pushState({ mcaFenetre: f.id }, ''); } catch (e) {}
      } else {                                     // fermeture par X, pilule, fond, Échap ou geste du système
        var i = pile.lastIndexOf(f);
        if (i === -1) return;
        pile.splice(i, 1);
        if (history.state && history.state.mcaFenetre === f.id) { ignorerPop++; history.back(); }
      }
    }).observe(f.el, { attributes: true, attributeFilter: ['class', 'open'] });
  });

  // Photo agrandie des bases : flèches ‹ › et glisser à gauche / à droite pour voir les autres bases
  // (Christian, 16 h 47 : « que tu flippes à gauche ou à droite, puis que les autres photos arrivent »)
  var dlg = document.getElementById('loupe-bases');
  var items = [].slice.call(document.querySelectorAll('.car .car-item'));
  if (dlg && items.length > 1) {
    var dImg = dlg.querySelector('img'), dLeg = dlg.querySelector('p'), ici = 0;
    var cpt = document.createElement('div'); cpt.className = 'lb-compte'; dlg.appendChild(cpt);
    function montrer(i) {
      ici = (i + items.length) % items.length;
      var im = items[ici].querySelector('img');
      dImg.src = im.currentSrc || im.src; dImg.alt = im.alt;
      dLeg.textContent = items[ici].querySelector('.car-nom').textContent;
      cpt.textContent = (ici + 1) + ' / ' + items.length;
    }
    [['lb-prec', '‹', -1, EN ? 'Previous' : 'Précédente'], ['lb-suiv', '›', 1, EN ? 'Next' : 'Suivante']].forEach(function (d) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'lb-fleche ' + d[0]; b.textContent = d[1]; b.setAttribute('aria-label', d[3]);
      b.addEventListener('click', function (e) { e.stopPropagation(); montrer(ici + d[2]); });
      dlg.appendChild(b);
    });
    new MutationObserver(function () {             // à l'ouverture : retrouver quelle base est montrée
      if (!dlg.open) return;
      var n = dLeg.textContent;
      items.forEach(function (it, k) { if (it.querySelector('.car-nom').textContent === n) ici = k; });
      cpt.textContent = (ici + 1) + ' / ' + items.length;
    }).observe(dlg, { attributes: true, attributeFilter: ['open'] });
    var x0 = null;
    dlg.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 48) montrer(ici + (dx < 0 ? 1 : -1));
    });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') montrer(ici - 1);
      if (e.key === 'ArrowRight') montrer(ici + 1);
    });
  }

  // Retour du téléphone / du navigateur → ferme la fenêtre du dessus, la page reste en place
  addEventListener('popstate', function () {
    if (ignorerPop) { ignorerPop--; return; }
    var f = pile[pile.length - 1];
    if (f) { pile.pop(); fermer(f); }
  });
})();
