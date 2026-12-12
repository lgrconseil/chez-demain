const C = window.CONFIG;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const lire = chemin => chemin.split('.').reduce((o, k) => o?.[k], C);

// Textes issus de config.js ; un champ vide reste visible en jaune pour ne pas être oublié
$$('[data-champ]').forEach(el => {
  const v = lire(el.dataset.champ);
  if (v) el.textContent = v;
  else if (C.apercu) el.textContent = 'information publiée à l\'ouverture';
  else { el.textContent = 'À compléter'; el.dataset.manque = ''; }
});
$$('[data-prix]').forEach(el => { el.textContent = C.prix[el.dataset.prix].toLocaleString('fr-FR') + ' €'; });

if (C.apercu) {
  const b = document.createElement('p');
  b.className = 'apercu';
  b.textContent = "Aperçu avant ouverture. Les prix peuvent changer et les demandes ne sont pas encore reçues.";
  document.body.prepend(b);
}

// Comparaison aujourd'hui / demain
const curseur = $('#curseur');
if (curseur) {
  const glisse = $('.glisse');
  curseur.addEventListener('input', () => glisse.style.setProperty('--p', curseur.value + '%'));
  $$('.moment button').forEach(b => b.addEventListener('click', () => {
    $('#apres').src = b.dataset.img;
    $$('.moment button').forEach(x => x.setAttribute('aria-pressed', x === b));
  }));
}

// Formulaire
const f = $('#formulaire');
if (f) {
  const retour = $('#retour'), direct = $('#direct');
  const liens = [];
  if (C.email) liens.push(Object.assign(document.createElement('a'), { href: 'mailto:' + C.email, textContent: C.email }));
  if (C.telephone) liens.push(Object.assign(document.createElement('a'), { href: 'tel:' + C.telephone.replace(/\s/g, ''), textContent: C.telephone }));
  if (liens.length) { direct.hidden = false; direct.append('Ou directement : '); liens.forEach((l, i) => direct.append(i ? ', ' : '', l)); }

  $$('[data-offre]').forEach(a => a.addEventListener('click', () => { $('#type').value = a.dataset.offre; }));

  f.addEventListener('submit', async e => {
    e.preventDefault();
    const vide = ['nom', 'contact'].map(id => $('#' + id)).find(i => !i.value.trim());
    if (vide) { retour.textContent = vide.id === 'nom' ? 'Indiquez votre nom.' : 'Indiquez un téléphone ou un e-mail pour que nous puissions vous répondre.'; vide.focus(); return; }
    const d = Object.fromEntries(new FormData(f));
    if (C.formulaire) {
      retour.textContent = 'Envoi en cours…';
      try {
        const r = await fetch(C.formulaire, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) });
        if (!r.ok) throw new Error(r.status);
        f.reset(); retour.textContent = 'Demande envoyée. Nous vous recontactons.';
      } catch { retour.textContent = "L'envoi n'a pas abouti. Réessayez, ou écrivez-nous directement."; }
    } else if (C.email) {
      const corps = `Nom : ${d.nom}\nContact : ${d.contact}\nSituation : ${d.type}\nVille et surface : ${d.lieu}\n\n${d.message}`;
      location.href = `mailto:${C.email}?subject=${encodeURIComponent('Projet ' + d.type)}&body=${encodeURIComponent(corps)}`;
      retour.textContent = 'Votre messagerie s\'ouvre avec le message prêt. Il reste à appuyer sur Envoyer.';
    } else retour.textContent = "Le service n'est pas encore ouvert : votre demande n'a pas été envoyée.";
  });
}
