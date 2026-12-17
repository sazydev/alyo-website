import { BrowserIcon, MegaphoneSimpleIcon, PenNibIcon } from "@phosphor-icons/react/ssr";

import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/home";

import styles from "./OnePage.module.css";

const serviceIcons = {
  "01": BrowserIcon,
  "02": PenNibIcon,
  "03": MegaphoneSimpleIcon,
} as const;

export function Services() {
  return (
    <section className={styles.services} id="services">
      <div className={styles.servicesInner}>
        <Reveal className={styles.servicesIntro}>
          <span className={styles.servicesLabel}>Nos services</span>
          <h2>Trois services pour présenter votre structure</h2>
        </Reveal>
        <div className={styles.servicesGrid}>
          {services.map((service, index) => {
            const Icon = serviceIcons[service.number];
            return (
              <Reveal key={service.title} delay={index * 45}>
                <article className={styles.serviceCard} id={index === 1 ? "services-identite" : undefined}>
                  <div className={styles.serviceCardTop}>
                    <span className={styles.serviceNumber}>{service.number}</span>
                    <span className={styles.serviceIcon}><Icon weight="duotone" aria-hidden="true" focusable="false" /></span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
