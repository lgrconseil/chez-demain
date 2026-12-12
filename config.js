/* Tout ce qui change d'une version à l'autre du site est ici.
   Les champs laissés vides bloquent la mise en ligne : voir verifier.mjs. */
window.CONFIG = {
  // true : site visible avant l'ouverture, avec un bandeau et sans référencement.
  // Passer à false pour ouvrir le service : tous les champs obligatoires sont alors exigés.
  apercu: true,

  nom: "Chez Demain",
  interlocuteur: "Axel Bao",

  // Contact : au moins une adresse dédiée au projet, jamais une adresse personnelle
  email: "",
  telephone: "",            // facultatif
  formulaire: "",           // facultatif : adresse d'un service de formulaires. Vide = le message s'ouvre dans la messagerie du visiteur

  // Où vous vous déplacez, par exemple "Paris et petite couronne"
  zone: "",

  // Prix TTC affichés, en euros
  prix: { projection: 690, souvenir: 390 },

  // Mentions légales obligatoires de l'entreprise qui facture
  editeur: {
    raisonSociale: "",      // ex. "Axel Bao, entrepreneur individuel"
    adresse: "",
    siret: "",
    directeurPublication: "Axel Bao",
    tva: ""                 // ex. "TVA non applicable, art. 293 B du CGI"
  },
  // Obligatoire dès que vous vendez à des particuliers
  mediateur: ""
};
