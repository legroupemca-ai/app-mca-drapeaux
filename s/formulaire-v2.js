/* Formulaire de demande — Christian, 2026-12-23 17 h 04 :
   ① la 1re lettre du nom, de l'entreprise et de la ville en MAJUSCULE sur le clavier du téléphone (autocapitalize) ;
   ② le téléphone se met en forme tout seul : 514 916-6162 ;
   ③ en appuyant sur « Envoyer », dire QUEL champ manque, juste au-dessus du bouton, et amener la personne au champ.
   Références : WCAG 2.2 § 3.3.1 (l'erreur nommée en mots) et § 3.3.2 (étiquettes) ; Baymard (formulaires :
   résumé des erreurs près du bouton + champ fautif marqué) ; HTML « autocapitalize », « inputmode ». */
(function () {
  var f = document.getElementById('devis');
  if (!f) return;
  var EN = (document.documentElement.lang || '').slice(0, 2) === 'en';

  // ① majuscules au début des mots (nom, entreprise, ville) et au début des phrases (message)
  [['f-nom', 'words'], ['f-entreprise', 'words'], ['f-ville', 'words'], ['f-message', 'sentences']].forEach(function (p) {
    var el = document.getElementById(p[0]);
    if (el) el.setAttribute('autocapitalize', p[1]);
  });
  var cour = document.getElementById('f-courriel');
  if (cour) { cour.setAttribute('autocapitalize', 'none'); cour.setAttribute('spellcheck', 'false'); }

  // ② téléphone nord-américain : 514 916-6162 (10 chiffres ; un 1 au début est enlevé ; poste après « p » gardé)
  var tel = document.getElementById('f-telephone');
  if (tel) {
    tel.setAttribute('inputmode', 'tel');
    tel.setAttribute('placeholder', '514 916-6162');
    tel.addEventListener('input', function () {
      var brut = tel.value, poste = '';
      var m = brut.match(/\s*(p|poste|ext|x)\.?\s*(\d*)$/i);
      if (m) { poste = ' poste ' + m[2]; brut = brut.slice(0, m.index); }
      var c = brut.replace(/\D/g, '');
      if (c.length === 11 && c[0] === '1') c = c.slice(1);
      if (c.length > 10) return;                         // numéro étranger : on n'y touche pas
      var t = c.length > 6 ? c.slice(0, 3) + ' ' + c.slice(3, 6) + '-' + c.slice(6)
            : c.length > 3 ? c.slice(0, 3) + ' ' + c.slice(3) : c;
      if (tel.value !== t + poste && document.activeElement === tel) {
        tel.value = t + poste;
        try { tel.setSelectionRange(tel.value.length, tel.value.length); } catch (e) {}
      }
    });
  }

  // ③ résumé « il manque… » au-dessus du bouton, qui nomme chaque champ
  var bouton = f.querySelector('button[type="submit"]');
  var res = document.createElement('div');
  res.className = 'form-manque';
  res.setAttribute('role', 'alert');
  res.hidden = true;
  if (bouton) bouton.parentNode.insertBefore(res, bouton);
  function nom(el) {
    var l = f.querySelector('label[for="' + el.id + '"]');
    return l ? l.textContent.trim() : (el.name || el.id);
  }
  function verifier() {
    var manque = [].slice.call(f.querySelectorAll('input,select,textarea')).filter(function (el) {
      return el.willValidate && !el.checkValidity();
    });
    if (!manque.length) { res.hidden = true; res.textContent = ''; return true; }
    var noms = manque.map(function (el) {
      return nom(el) + (el.value.trim() ? (EN ? ' (incomplete)' : ' (incomplet)') : '');
    });
    res.textContent = (EN ? (manque.length > 1 ? 'Missing fields: ' : 'Missing field: ')
                          : (manque.length > 1 ? 'Il manque des champs : ' : 'Il manque un champ : ')) + noms.join(' · ');
    res.hidden = false;
    return false;
  }
  if (bouton) bouton.addEventListener('click', function () {
    if (!verifier()) {
      var premier = f.querySelector(':invalid:not(fieldset):not(form)');
      if (premier) setTimeout(function () { premier.scrollIntoView({ block: 'center' }); premier.focus({ preventScroll: true }); }, 0);
    }
  });
  f.addEventListener('input', function () { if (!res.hidden) verifier(); });
})();
