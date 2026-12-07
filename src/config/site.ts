// Informations générales du site.
// Les valeurs marquées « À COMPLÉTER » attendent les contenus du centre
// (voir la section « Contenus à réunir » du cahier des charges).

export const site = {
  name: "Centre islamique et culturel Afnane",
  shortName: "Afnane",
  domain: "https://afnane.lu",
  email: "contact@afnane.lu",

  // Adresse reprise de la page Facebook de la mosquée (code postal à vérifier)
  address: {
    street: "41, rue J.F. Kennedy",
    postalCode: "L-4599",
    city: "Differdange",
    country: "Luxembourg",
  },
  // À VÉRIFIER : coordonnées GPS du 41, rue J.F. Kennedy (valeur approximative)
  coordinates: { lat: 49.5242, lng: 5.8914 },

  // Téléphone repris de la page Facebook ; à confirmer qu'il est joignable sur WhatsApp
  phone: "+352 691 477 000",
  // À COMPLÉTER : lien de la chaîne WhatsApp
  whatsappChannel: "https://whatsapp.com/channel/A-COMPLETER",
  whatsappContact: "https://wa.me/352691477000",
  facebook: "https://www.facebook.com/AfnaneDifferdange/",

  mawaqit: {
    slug: "afnane-differdange",
    pageUrl: "https://mawaqit.net/fr/afnane-differdange",
  },

  affiliations: {
    shoura: "https://shoura.lu",
    waqf: "https://waqf.lu",
  },

  // À COMPLÉTER : coordonnées bancaires (aussi utilisées pour le QR code SEPA,
  // généré à la compilation par scripts/prepare-assets.mjs)
  bank: {
    holder: "Centre islamique et culturel Afnane ASBL",
    iban: "LU00 0000 0000 0000 0000",
    bic: "XXXXLULL",
    reference: "Don Afnane",
  },

  // À COMPLÉTER : informations légales de l'ASBL
  legal: {
    rcs: "F00000",
    seat: "Differdange",
    publisher: "Le président de l'ASBL",
    host: "LWS (Ligne Web Services), 10 rue Penthièvre, 75008 Paris, France",
  },
} as const;

/** Lien e-mail pré-rempli (mailto avec objet). */
export function mailto(subject: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
