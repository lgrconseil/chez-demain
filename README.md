# Chez Demain

Site de présentation, sans serveur ni dépendance. Ouvrir `index.html` suffit pour le voir.

## Ouvrir le service

Tant que `apercu` vaut `true` dans `config.js`, le site s'affiche avec un bandeau et n'est pas référencé.

1. Passer `apercu` à `false`, retirer la balise `noindex` de `index.html`, corriger les adresses `og:` si le site déménage, et compléter `config.js` : contact, zone, prix, mentions légales.
2. Vérifier avec `node verifier.mjs`.
3. Dans les réglages du dépôt, rubrique Pages, choisir « GitHub Actions » comme source.
4. Envoyer sur `main` : le site se publie seul, sauf si une information obligatoire manque.

Polices : Caprasimo et Hanken Grotesk, sous licence SIL Open Font License.
