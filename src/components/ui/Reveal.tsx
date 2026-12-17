"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

let observer: IntersectionObserver | undefined;

function revealEntries(entries: IntersectionObserverEntry[]) {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;

    const element = entry.target;
    element.setAttribute("data-visible", "true");
    observer?.unobserve(element);
  }
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Reveal just before the content enters the viewport, in either direction.
    observer ??= new IntersectionObserver(revealEntries, { rootMargin: "180px 0px" });
    observer.observe(element);
    return () => observer?.unobserve(element);
  }, []);

  return (
    <div
      ref={elementRef}
      className={["reveal", className].filter(Boolean).join(" ")}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
