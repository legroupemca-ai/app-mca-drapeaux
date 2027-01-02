/* Loupe de recherche du site (Christian 2026-12-27 17 h 57) : fenêtre en verre givré au milieu de l'écran.
   La liste des pages ci-dessous sert seulement à la loupe ; Google ne la lit pas comme mots-clés. */
(function () {
  var en = document.documentElement.lang.indexOf('en') === 0;
  var P = en ? [
    ['Business cards', '/en/cartes-d-affaires.html', 'business card cards print'],
    ['Flyers', '/en/flyers.html', 'flyer leaflet brochure'],
    ['Stickers', '/en/autocollants.html', 'sticker stickers decal label labels vinyl'],
    ['Loyalty cards', '/en/cartes-de-fidelite.html', 'carte fidelite loyalty card punch poincon estampe cases cafe recompense'],
    ['Flags', '/en/drapeau-publicitaire.html', 'flag banner custom flag'],
    ['Beach flag', '/en/beach-flag.html', 'feather flag teardrop'],
    ['Frequently asked questions', '/en/faq.html', 'faq questions answers price turnaround delivery proof'],
    ['Get a quote', '/en/#soumission', 'quote price'],
    ['Pay my invoice', '/en/#payer', 'pay invoice card'],
    ['MCA app', '/app.html', 'app download']
  ] : [
    ["Cartes d'affaires", '/cartes-d-affaires.html', "carte d'affaire affaires business card cards cartes professionnelles professionnelle visite visites numerique en ligne imprimer impression personnalisee company"],
    ['Flyers', '/flyers.html', 'flyer feuillet prospectus circulaire brochure impression creation'],
    ['Dépliants 2, 3 ou 4 volets', '/depliants.html', 'depliant brochure plie trois volets recycle'],
    ['Accroche-portes', '/accroche-portes.html', 'accroche porte accroches affichette door hanger distribution porte-a-porte gabarit publicitaire'],
    ['Cartes de fidélité', '/cartes-de-fidelite.html', 'carte fidelite loyalty card punch poincon estampe cases cafe recompense'],
    ['Cartes postales', '/cartes-postales.html', 'carte postale publipostage 4x6 commerciale personnalisee modele'],
    ['Drapeau publicitaire', '/drapeau-publicitaire.html', 'drapeau drapeaux flag flags personnalise personnalisable pancarte banniere promotionnel publicite imprimer impression fournisseur magasin made'],
    ['Beach flag (drapeau plume)', '/beach-flag.html', 'beach flag beachflag beachflags beach-flag plume voile sail oriflamme accessoires gonflable'],
    ['Beach flag : quelle taille ?', '/beach-flag-tailles.html', 'taille size hauteur beach flag'],
    ['Beach flag : concave, convexe, flamme ou droite', '/beach-flag-decoupes.html', 'forme decoupe beach flag'],
    ['Drapeau rectangulaire et banderole', '/drapeau-rectangulaire.html', 'drapeau rectangle banderole mat'],
    ['Fanions et guirlandes', '/fanions.html', 'fanion fanions fannion guirlande guirlandes pennant pennants personnalise personnalisable plastique nautique capitaine echange publicitaire fabricant'],
    ['Autocollants personnalisés', '/autocollants.html', 'autocollant autocollants collant collants sticker stickers etiquette etiquettes decalque decal vinyle logo rond carre 1 2 3 pouce pouces po petit pas cher vitrine sauce sauces piquante bbq salsa marinade marinades cornichon cornichons epice epices miel confiture pot pots bocal bocaux bouteille bouteilles alimentaire'],
    ['Impression grand format', '/impression-grand-format.html', 'grand format roll-up banniere banderole bache coroplast panneau affichage enseigne exterieure plaque etiquette imprimeur'],
    ['Articles promotionnels : cordons et porte-clés', '/badges-cordons-porte-cles.html', 'article articles promotionnel promotionnels objet publicitaire lanyards keychain cordon cordons lanyard badge porte-badge porte-cle cle clef personnalise'],
    ['Drapeaux pour courtiers immobiliers', '/drapeaux-courtiers-immobiliers.html', 'courtier immobilier a vendre'],
    ['Scannez votre carte d\'affaires', '/scannez-votre-carte.html', 'scan carte faute verification gratuit'],
    ['Nos réalisations', '/realisations.html', 'realisations exemples clients photos'],
    ['Questions fréquentes', '/faq.html', 'faq questions frequentes reponses prix delai livraison epreuve'],
    ['Comment sont faits nos produits', '/fabrication.html', 'fabrication tissu sublimation guide'],
    ['Demander mon prix', '/demande.html#soumission', 'soumission prix devis'],
    ['Payer ma facture', '/#payer', 'payer facture carte credit interac'],
    ["L'app MCA", '/app.html', 'app application telecharger'],
    ['Drapeaux partout au Québec', '/drapeaux-imprimes-quebec.html', 'quebec montreal laval monteregie rive-sud estrie gaspesie saguenay lac st jean outaouais gatineau mauricie lanaudiere laurentides chateauguay saint-jerome longueuil campagne publicitaire contenu']
  ];
  var T = en ? { titre: 'What are you looking for?', ph: 'Flags, business cards, flyers…', rien: 'Nothing found. Try another word, or ', lien: 'ask us', fermer: 'Close' }
             : { titre: 'Que cherchez-vous ?', ph: "Drapeaux, cartes d'affaires, flyers…", rien: 'Rien trouvé. Essayez un autre mot, ou ', lien: 'écrivez-nous', fermer: 'Fermer' };
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' '); }
  var d = document.createElement('dialog');
  d.className = 'recherche'; d.setAttribute('closedby', 'any'); d.setAttribute('aria-labelledby', 'rch-titre');
  d.innerHTML = '<div class="rch-boite"><button type="button" class="rch-fermer" aria-label="' + T.fermer + '">&times;</button>' +
    '<h2 id="rch-titre">' + T.titre + '</h2>' +
    '<label class="rch-champ"><svg viewBox="0 0 256 256" aria-hidden="true"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></svg>' +
    '<input type="search" autocomplete="off" placeholder="' + T.ph + '" aria-label="' + T.titre + '"></label>' +
    '<ul class="rch-res" role="list"></ul></div>';
  document.body.appendChild(d);
  var inp = d.querySelector('input'), ul = d.querySelector('.rch-res');
  function afficher() {
    var q = norm(inp.value).trim(); ul.replaceChildren();
    // Classement : chaque mot qui « porte » (pas les petits mots) donne des points à la page qui le contient.
    // Une page qui ne partage aucun mot porteur n'apparaît pas. (Christian 18 h 47 : les mots de Search Console doivent tous mener quelque part.)
    var VIDES = ' de d du des la le les l un une pour et en a au aux qu est ce c quoi que quel quels quelle sont meilleurs pas cher near me shop store pres proche moi mon ma site entreprise compagnie agence groupe mca the of for publicitaire publicitaires publicite promotionnel promotionnels custom ';
    var mots = q ? q.split(/\s+/).filter(function (m) { return m.length > 1 && VIDES.indexOf(' ' + m + ' ') < 0; }) : [];
    function racine(m) { return m.length > 4 ? m.replace(/(es|s|x)$/, '') : m; }
    var liste = (!q || !mots.length) ? P.slice(0, 6) : P.map(function (p) {
      var titre = norm(p[0]), h = titre + ' ' + norm(p[2]), s = 0;
      mots.forEach(function (m) { var r = racine(m); if (h.indexOf(r) > -1) s += (titre.indexOf(r) > -1 ? 3 : 2) + (r.length > 6 ? 1 : 0); });
      return [p, s];
    }).filter(function (x) { return x[1] > 0; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 6).map(function (x) { return x[0]; });
    if (!liste.length) { ul.innerHTML = '<li class="rch-vide">' + T.rien + '<a href="' + (en ? '/en/#soumission' : '/demande.html#soumission') + '">' + T.lien + '</a>.</li>'; return; }
    liste.forEach(function (p) { var li = document.createElement('li'); li.innerHTML = '<a href="' + p[1] + '">' + p[0] + '</a>'; ul.appendChild(li); });
  }
  inp.addEventListener('input', afficher);
  // Touche Entrée (ou « OK » du clavier du téléphone) : on va au premier résultat (Christian 18 h 44)
  inp.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || e.isComposing) return;
    e.preventDefault();
    var premier = ul.querySelector('a');
    if (premier) window.location.href = premier.href;
  });
  inp.setAttribute('enterkeyhint', 'go');
  d.querySelector('.rch-fermer').addEventListener('click', function () { d.close(); });
  if (!('closedBy' in d)) d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  document.querySelectorAll('.loupe').forEach(function (b) {
    b.addEventListener('click', function () {
      inp.value = ''; afficher(); d.showModal();
      // Même glisser du doigt que le menu (Christian 18 h 50) : on promène, on lâche → la page s'ouvre ; on sort → annulé
      if (!ul.dataset.glisse && window.mcaGlisse) {
        ul.dataset.glisse = '1';
        window.mcaGlisse(ul, { estLigne: function (e) { return e.tagName === 'LI' && e.parentNode === ul && !e.classList.contains('rch-vide'); } });
      }
      // Téléphone : pas de clavier d'office, on voit d'abord les pages proposées (Christian 18 h 36). Ordi : on peut taper tout de suite.
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) inp.focus(); else d.querySelector('.rch-fermer').blur();
    });
  });
})();
