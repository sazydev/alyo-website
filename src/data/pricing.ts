import "server-only";

export type PricingIconName =
  | "website"
  | "evolving"
  | "maintenance"
  | "logo"
  | "posters"
  | "social"
  | "communication";

export type PricingOffer = {
  title: string;
  description: string;
  hourlyRate: number;
  icon: PricingIconName;
  featured?: boolean;
};

export const webPricingOffers = [
  {
    title: "Site vitrine",
    description: "Un site pour présenter votre club, ses horaires et les contacts utiles.",
    hourlyRate: 30,
    icon: "website",
  },
  {
    title: "Site évolutif",
    description: "Un site où vos bénévoles peuvent mettre à jour les équipes et publier les actualités.",
    hourlyRate: 35,
    icon: "evolving",
    featured: true,
  },
  {
    title: "Maintenance",
    description: "Je m’occupe des mises à jour et des petites corrections sur le site du club.",
    hourlyRate: 25,
    icon: "maintenance",
  },
] as const satisfies readonly PricingOffer[];

export const digitalPricingOffers = [
  {
    title: "Création de logo",
    description: "Un logo aux couleurs du club, prêt pour le web et l’impression.",
    hourlyRate: 30,
    icon: "logo",
  },
  {
    title: "Pack 10 affiches",
    description: "Des affiches aux couleurs du club, prêtes à imprimer pour vos prochains matchs.",
    hourlyRate: 25,
    icon: "posters",
  },
  {
    title: "Pack 10 visuels",
    description: "De quoi annoncer vos matchs et partager vos résultats sur Instagram et Facebook.",
    hourlyRate: 25,
    icon: "social",
  },
  {
    title: "Pack communication",
    description: "Cinq affiches par mois et leurs adaptations pour vos réseaux.",
    hourlyRate: 25,
    icon: "communication",
    featured: true,
  },
] as const satisfies readonly PricingOffer[];
