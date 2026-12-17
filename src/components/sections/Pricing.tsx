import {
  BrowserIcon,
  FileImageIcon,
  InstagramLogoIcon,
  MegaphoneIcon,
  PenNibIcon,
  TreeStructureIcon,
  WrenchIcon,
} from "@phosphor-icons/react/ssr";

import { SectionLink } from "@/components/ui/SectionLink";
import { contactHref } from "@/data/navigation";
import {
  digitalPricingOffers,
  type PricingIconName,
  type PricingOffer,
  webPricingOffers,
} from "@/data/pricing";

import { Reveal } from "../ui/Reveal";
import styles from "./Pricing.module.css";

const offerIcons = {
  website: BrowserIcon,
  evolving: TreeStructureIcon,
  maintenance: WrenchIcon,
  logo: PenNibIcon,
  posters: FileImageIcon,
  social: InstagramLogoIcon,
  communication: MegaphoneIcon,
} satisfies Record<PricingIconName, typeof BrowserIcon>;

function PricingCard({ offer }: { offer: PricingOffer }) {
  const Icon = offerIcons[offer.icon];

  return (
    <article className={`${styles.card} ${offer.featured ? styles.featured : ""}`}>
      <div className={styles.cardHeader}>
        <span className={`${styles.icon} ${offer.featured ? styles.featuredIcon : ""}`}>
          <Icon size={30} weight="duotone" aria-hidden="true" focusable="false" />
        </span>
        <div className={styles.titleGroup}>
          <h4>{offer.title}</h4>
        </div>
      </div>

      <div className={styles.priceWrap}>
        <div className={styles.price}>
          {offer.hourlyRate}<span>&nbsp;€/h</span>
        </div>
      </div>

      <p className={styles.description}>{offer.description}</p>

      <SectionLink
        href={contactHref}
        className={`${styles.button} ${offer.featured ? styles.featuredButton : ""}`}
        aria-label={`Demander un devis pour l’offre ${offer.title}`}
      >
        Demander un devis
      </SectionLink>
    </article>
  );
}

function PricingGrid({ offers, className }: { offers: readonly PricingOffer[]; className?: string }) {
  return (
    <div className={`${styles.grid} ${className ?? ""}`}>
      {offers.map((offer, index) => (
        <Reveal key={offer.title} className={styles.revealCard} delay={index * 45}>
          <PricingCard offer={offer} />
        </Reveal>
      ))}
    </div>
  );
}

export function Pricing() {
  return (
    <section className={styles.pricing} id="tarifs" aria-labelledby="tarifs-title">
      <div className={styles.container}>
        <Reveal className={styles.sectionHead}>
          <span className={styles.tag}>Tarifs</span>
          <h2 id="tarifs-title">Des offres simples <br />pour bien démarrer</h2>
          <p>Vous validez le devis de votre club avant le début du projet.</p>
        </Reveal>

        <div className={styles.group} aria-labelledby="tarifs-web-title">
          <Reveal className={styles.groupHead}>
            <div className={styles.groupTitle}>
              <h3 id="tarifs-web-title">Sites web</h3>
            </div>
          </Reveal>
          <PricingGrid offers={webPricingOffers} className={styles.webGrid} />
        </div>

        <div className={styles.group} aria-labelledby="tarifs-digital-title">
          <Reveal className={styles.groupHead}>
            <div className={styles.groupTitle}>
              <h3 id="tarifs-digital-title">Création digitale & communication</h3>
            </div>
          </Reveal>
          <PricingGrid offers={digitalPricingOffers} />
        </div>
      </div>
    </section>
  );
}
