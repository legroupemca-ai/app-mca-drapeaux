/* Loupe de recherche du site (Christian 2026-12-27 17 h 57) : fenêtre en verre givré au milieu de l'écran.
   La liste des pages ci-dessous sert seulement à la loupe ; Google ne la lit pas comme mots-clés. */
(function () {
  var en = document.documentElement.lang.indexOf('en') === 0;
  var P = en ? [
    ['Business cards', '/en/cartes-d-affaires.html', 'business card cards print'],
    ['Flyers', '/en/flyers.html', 'flyer leaflet brochure'],
    ['Flags', '/en/drapeau-publicitaire.html', 'flag banner custom flag'],
    ['Beach flag', '/en/beach-flag.html', 'feather flag teardrop'],
    ['Get a quote', '/en/#soumission', 'quote price'],
    ['Pay my invoice', '/en/#payer', 'pay invoice card'],
    ['MCA app', '/app.html', 'app download']
  ] : [
    ["Cartes d'affaires", '/cartes-d-affaires.html', "carte d'affaire business card cartes professionnelles"],
    ['Flyers', '/flyers.html', 'flyer feuillet prospectus circulaire'],
    ['Dépliants 2, 3 ou 4 volets', '/depliants.html', 'depliant brochure plie trois volets'],
    ['Accroche-portes', '/accroche-portes.html', 'accroche porte door hanger distribution'],
    ['Cartes postales', '/cartes-postales.html', 'carte postale publipostage'],
    ['Drapeau publicitaire', '/drapeau-publicitaire.html', 'drapeau personnalise pancarte banniere'],
    ['Beach flag (drapeau plume)', '/beach-flag.html', 'beach flag plume voile oriflamme'],
    ['Beach flag : quelle taille ?', '/beach-flag-tailles.html', 'taille hauteur beach flag'],
    ['Beach flag : concave, convexe, flamme ou droite', '/beach-flag-decoupes.html', 'forme decoupe beach flag'],
    ['Drapeau rectangulaire et banderole', '/drapeau-rectangulaire.html', 'drapeau rectangle banderole mat'],
    ['Fanions et guirlandes', '/fanions.html', 'fanion fanions guirlande'],
    ['Impression grand format', '/impression-grand-format.html', 'grand format roll-up bannière coroplast'],
    ['Cordons, badges et porte-clés', '/badges-cordons-porte-cles.html', 'cordon lanyard badge porte-cle'],
    ['Drapeaux pour courtiers immobiliers', '/drapeaux-courtiers-immobiliers.html', 'courtier immobilier a vendre'],
    ['Scannez votre carte d\'affaires', '/scannez-votre-carte.html', 'scan carte faute verification gratuit'],
    ['Nos réalisations', '/realisations.html', 'realisations exemples clients photos'],
    ['Comment sont faits nos produits', '/fabrication.html', 'fabrication tissu sublimation guide'],
    ['Demander mon prix', '/demande.html#soumission', 'soumission prix devis'],
    ['Payer ma facture', '/#payer', 'payer facture carte credit interac'],
    ["L'app MCA", '/app.html', 'app application telecharger'],
    ['Drapeaux partout au Québec', '/drapeaux-imprimes-quebec.html', 'quebec montreal laval monteregie rive-sud estrie gaspesie saguenay outaouais mauricie lanaudiere laurentides chateauguay']
  ];
  var T = en ? { titre: 'What are you looking for?', ph: 'Flags, business cards, flyers…', rien: 'Nothing found. Try another word, or ', lien: 'ask us', fermer: 'Close' }
             : { titre: 'Que cherchez-vous ?', ph: "Drapeaux, cartes d'affaires, flyers…", rien: 'Rien trouvé. Essayez un autre mot, ou ', lien: 'écrivez-nous', fermer: 'Fermer' };
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' '); }
  var d = document.createElement('dialog');
  d.className = 'recherche'; d.setAttribute('aria-labelledby', 'rch-titre');
  d.innerHTML = '<div class="rch-boite"><button type="button" class="rch-fermer" aria-label="' + T.fermer + '">&times;</button>' +
    '<h2 id="rch-titre">' + T.titre + '</h2>' +
    '<label class="rch-champ"><svg viewBox="0 0 256 256" aria-hidden="true"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></svg>' +
    '<input type="search" autocomplete="off" placeholder="' + T.ph + '" aria-label="' + T.titre + '"></label>' +
    '<ul class="rch-res" role="list"></ul></div>';
  document.body.appendChild(d);
  var inp = d.querySelector('input'), ul = d.querySelector('.rch-res');
  function afficher() {
    var q = norm(inp.value).trim(); ul.innerHTML = '';
    var liste = !q ? P.slice(0, 6) : P.filter(function (p) {
      var h = norm(p[0] + ' ' + p[2]);
      return q.split(/\s+/).every(function (m) { return h.indexOf(m) > -1 || (m.length > 3 && h.indexOf(m.slice(0, -1)) > -1); });
    });
    if (!liste.length) { ul.innerHTML = '<li class="rch-vide">' + T.rien + '<a href="' + (en ? '/en/#soumission' : '/demande.html#soumission') + '">' + T.lien + '</a>.</li>'; return; }
    liste.forEach(function (p) { var li = document.createElement('li'); li.innerHTML = '<a href="' + p[1] + '">' + p[0] + '</a>'; ul.appendChild(li); });
  }
  inp.addEventListener('input', afficher);
  // Touche Entrée (ou « OK » du clavier du téléphone) : on va au premier résultat (Christian 18 h 44)
  inp.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    var premier = ul.querySelector('a');
    if (premier) window.location.href = premier.href;
  });
  inp.setAttribute('enterkeyhint', 'go');
  d.querySelector('.rch-fermer').addEventListener('click', function () { d.close(); });
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  document.querySelectorAll('.loupe').forEach(function (b) {
    b.addEventListener('click', function () {
      inp.value = ''; afficher(); d.showModal();
      // Téléphone : pas de clavier d'office, on voit d'abord les pages proposées (Christian 18 h 36). Ordi : on peut taper tout de suite.
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) inp.focus(); else d.querySelector('.rch-fermer').blur();
    });
  });
})();
