import { EnvelopeSimpleIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react/ssr";

import { Reveal } from "@/components/ui/Reveal";
import { projectTypes } from "@/data/home";
import { siteConfig } from "@/data/site";

import styles from "./OnePage.module.css";

export function Contact() {
  return (
    <section className={styles.contact} id="contactez-nous">
      <span className={`${styles.contactGlow} ${styles.contactGlowOne}`} aria-hidden="true" />
      <span className={`${styles.contactGlow} ${styles.contactGlowTwo}`} aria-hidden="true" />
      <div className={styles.contactInner}>
        <Reveal className={styles.contactIntro}>
          <span className={styles.contactLabel}>Contact</span>
          <h2>Parlons de votre projet</h2>
          <p>Vous avez besoin d’un site, d’une identité visuelle ou de supports de communication ? Présentez votre projet en quelques lignes.</p>
          <div className={styles.contactInfoList}>
            <a className={styles.contactInfoItem} href={`mailto:${siteConfig.email}`}>
              <span className={styles.contactInfoIcon}><EnvelopeSimpleIcon weight="duotone" aria-hidden="true" focusable="false" /></span>
              <span><strong>Email</strong><small>{siteConfig.email}</small></span>
            </a>
            <a className={styles.contactInfoItem} href={siteConfig.phoneHref}>
              <span className={styles.contactInfoIcon}><PhoneIcon weight="duotone" aria-hidden="true" focusable="false" /></span>
              <span><strong>Téléphone</strong><small>{siteConfig.phoneLabel}</small></span>
            </a>
            <div className={styles.contactInfoItem}>
              <span className={styles.contactInfoIcon}><MapPinIcon weight="duotone" aria-hidden="true" focusable="false" /></span>
              <span><strong>Localisation</strong><small>{siteConfig.location}</small></span>
            </div>
          </div>
        </Reveal>

        <Reveal className={styles.contactCard} delay={90}>
          <form className={styles.contactForm} action="https://formspree.io/f/xykowkyj" method="POST">
            <input type="hidden" name="_subject" value="Nouveau projet Alyo" />
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="contact-name">Nom et prénom</label>
                <input id="contact-name" type="text" name="name" autoComplete="name" placeholder="Votre nom complet" required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="contact-phone">Téléphone <span>(facultatif)</span></label>
                <input id="contact-phone" type="tel" name="phone" autoComplete="tel" placeholder="06 00 00 00 00" />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="contact-email">Adresse email</label>
              <input id="contact-email" type="email" name="email" autoComplete="email" placeholder="votre@email.fr" required />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="contact-project">Type de projet</label>
              <select id="contact-project" name="projectType" defaultValue="" required>
                <option value="" disabled>Choisir un projet</option>
                {projectTypes.map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={7} placeholder="Présentez votre projet, votre besoin ou votre objectif…" required />
            </div>
            <label className={styles.formConsent}>
              <input type="checkbox" name="consent" value="accepted" required />
              <span>J’accepte que mes informations soient utilisées pour répondre à ma demande.</span>
            </label>
            <button className={styles.contactSubmit} type="submit">
              Envoyer la demande
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
