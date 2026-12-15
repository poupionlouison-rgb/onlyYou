// Tout ce que tu peux modifier facilement se trouve ici.
export const site = {
  name: "OnlyYou",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://onlyyou.vercel.app",
  tagline: "Personne ne te connaît ? Plus pour longtemps.",
  description:
    "Jeu, site, appli ou boutique : on met ton projet en avant sur TikTok, Instagram et YouTube.",
  // Ton lien de paiement Whop
  payUrl: process.env.NEXT_PUBLIC_WHOP_URL || "https://whop.com/louisach/jeux-a5",
  // Lien de ton formulaire (Tally, Google Forms…) où le client décrit son projet après paiement.
  // Tant qu'il est vide, le bouton ouvre un e-mail vers contactEmail.
  briefUrl: process.env.NEXT_PUBLIC_BRIEF_URL || "",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "[TON E-MAIL]",
  offer: {
    name: "Standard",
    price: "15 €",
    period: "/ mois",
    items: [
      "Ton projet mis en avant chaque semaine",
      "Visible sur TikTok, Instagram et YouTube",
      "Vidéos créées pour toi",
      "Sans engagement, arrête quand tu veux",
    ],
  },
  legal: {
    owner: "[TON NOM ET PRÉNOM]",
    status: "[STATUT : ex. micro-entrepreneur]",
    siret: "[TON NUMÉRO SIRET]",
    address: "[TON ADRESSE]",
  },
};
