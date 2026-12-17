import { ChatsCircleIcon, ClockIcon, ListBulletsIcon, SparkleIcon } from "@phosphor-icons/react/ssr";

import { Reveal } from "@/components/ui/Reveal";
import { SectionLink } from "@/components/ui/SectionLink";
import { reasons } from "@/data/home";

import styles from "./OnePage.module.css";

const reasonIcons = {
  "01": ListBulletsIcon,
  "02": SparkleIcon,
  "03": ClockIcon,
  "04": ChatsCircleIcon,
} as const;

export function WhyAlyo() {
  return (
    <section className={styles.why} id="pourquoi-alyo">
      <span className={`${styles.whyShape} ${styles.whyShapeOne}`} aria-hidden="true" />
      <span className={`${styles.whyShape} ${styles.whyShapeTwo}`} aria-hidden="true" />
      <div className={styles.whyInner}>
        <div className={styles.whyLeft}>
          <Reveal>
            <span className={styles.whyLabel}>POURQUOI ALYO</span>
            <h2>
              VOUS GÉREZ
              <br />
              VOTRE STRUCTURE.
              <br />
              ON S’OCCUPE DE VOTRE IMAGE
            </h2>
          </Reveal>
          <Reveal delay={45}>
            <p className={styles.whyIntro}>
              Votre club n’a pas d’équipe com’ ? Je prends le relais sur le site et les visuels,
              en tenant compte du temps de vos bénévoles et de votre budget.
            </p>
          </Reveal>
          <div className={styles.reasonsList}>
            {reasons.map((reason, index) => {
              const Icon = reasonIcons[reason.number];
              return (
                <Reveal key={reason.title} delay={index * 45}>
                  <article className={styles.reasonCard}>
                    <span className={styles.reasonIcon}><Icon weight="duotone" aria-hidden="true" focusable="false" /></span>
                    <span className={styles.reasonText}>
                      <strong>{reason.title}</strong>
                      <span>{reason.description}</span>
                    </span>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
        <Reveal delay={90}>
          <article className={styles.whyFeature}>
            <h3>Votre communication ne devrait pas être une corvée.</h3>
            <p>
              Site, identité visuelle ou supports de communication : je vous aide à mettre en place quelque chose de
              simple, propre et adapté à votre structure.
            </p>
            <SectionLink className={styles.whyFeatureButton} href="#contactez-nous">
              Parlons-en simplement <span aria-hidden="true">→</span>
            </SectionLink>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
