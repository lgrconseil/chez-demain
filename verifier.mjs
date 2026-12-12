// Refuse la mise en ligne tant qu'une information obligatoire manque : node verifier.mjs
import { readFileSync } from 'node:fs';
const window = {};
new Function('window', readFileSync(new URL('./config.js', import.meta.url), 'utf8'))(window);
const C = window.CONFIG;
const page = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const masque = page.includes('content="noindex"');
if (C.apercu) {
  if (!masque) { console.error('Aperçu : la balise noindex doit rester dans index.html.'); process.exit(1); }
  console.log('Aperçu publié avec bandeau, sans référencement.'); process.exit(0);
}
const champs = { 'E-mail du projet': C.email, "Zone d'intervention": C.zone, 'Raison sociale': C.editeur.raisonSociale, 'Adresse': C.editeur.adresse, 'SIRET': C.editeur.siret, 'Mention TVA': C.editeur.tva, 'Directeur de la publication': C.editeur.directeurPublication, 'Médiateur de la consommation': C.mediateur };
const manque = Object.entries(champs).filter(([, v]) => !String(v ?? '').trim()).map(([k]) => k);
if (C.editeur.siret && !/^\d{14}$/.test(C.editeur.siret.replace(/\s/g, ''))) manque.push('SIRET : 14 chiffres attendus');
if (masque) manque.push('Retirer la balise noindex de index.html');
if (manque.length) { console.error('Mise en ligne bloquée. À compléter dans config.js :\n- ' + manque.join('\n- ')); process.exit(1); }
console.log('Configuration complète : le site peut être publié.');
