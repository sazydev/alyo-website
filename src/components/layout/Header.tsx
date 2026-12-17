"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { SectionLink } from "@/components/ui/SectionLink";
import { contactHref, mainNavigation } from "@/data/navigation";

import { MobileMenu } from "./MobileMenu";
import styles from "./Header.module.css";

const MOBILE_BREAKPOINT = 860;

type MainNavigationHref = (typeof mainNavigation)[number]["href"];

export function Header() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<MainNavigationHref>("/");
  const burgerRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = mainNavigation.map(({ href }) => ({
      href,
      id: href === "/" ? "hero" : href.split("#")[1],
      top: 0,
    }));
    let previousHref: MainNavigationHref | undefined;
    let previousVisibility: boolean | undefined;

    const updateNavigation = () => {
      const y = window.scrollY;
      const visible = y > window.innerHeight * 0.8;
      if (visible !== previousVisibility) {
        previousVisibility = visible;
        setIsVisible(visible);
      }

      const activationLine = y + Math.min(window.innerHeight * 0.25, 180);
      let href: MainNavigationHref = "/";
      for (const section of sections) {
        if (section.top <= activationLine) href = section.href;
      }
      if (href !== previousHref) {
        previousHref = href;
        setActiveHref(href);
      }
    };

    // Measure on layout changes, not on every frame of a wheel gesture.
    const measure = () => {
      for (const section of sections) {
        section.top = document.getElementById(section.id)?.offsetTop ?? Infinity;
      }
      updateNavigation();
    };

    const observer = new ResizeObserver(measure);
    document.querySelectorAll("main > section").forEach((section) => observer.observe(section));
    measure();
    window.addEventListener("scroll", updateNavigation, { passive: true });
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateNavigation);
      window.removeEventListener("resize", measure);
    };
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        burgerRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) {
        setIsMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize, { passive: true });
    const focusFrame = window.requestAnimationFrame(() => backRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  const closeMenuAndReturnFocus = () => {
    closeMenu();
    window.requestAnimationFrame(() => burgerRef.current?.focus());
  };

  return (
    <>
      <header
        className={`${styles.header} ${pathname !== "/" || isVisible ? styles.visible : ""}`}
        id="mainHeader"
      >
        <div className={styles.backdrop} aria-hidden="true" />

        <SectionLink href="/" targetId="hero" className={styles.logo} aria-label="Accueil Alyo">
          <span className={styles.logoMark} />
        </SectionLink>

        <MobileMenu
          isOpen={isMenuOpen}
          activeHref={pathname === "/" ? activeHref : null}
          backRef={backRef}
          onClose={closeMenu}
          onBack={closeMenuAndReturnFocus}
        />

        <div className={styles.desktopCta}>
          <SectionLink
            href={contactHref}
            className={styles.greenButton}
          >
            Contactez-nous
          </SectionLink>
        </div>

        <button
          ref={burgerRef}
          type="button"
          className={`${styles.burger} ${isMenuOpen ? styles.burgerOpen : ""}`}
          aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isMenuOpen}
          aria-controls="header-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
        </button>
      </header>

      <button
        type="button"
        className={`${styles.overlay} ${isMenuOpen ? styles.overlayOpen : ""}`}
        aria-label="Fermer le menu"
        aria-hidden={!isMenuOpen}
        tabIndex={isMenuOpen ? 0 : -1}
        onClick={closeMenu}
      />
    </>
  );
}
