"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const revealStyles = ["rise", "from-left", "from-right", "scale", "blur-up", "tilt"] as const;

export function PageMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const sections = Array.from(content.querySelectorAll<HTMLElement>("section:not(.ticker)"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    sections.forEach((section, index) => {
      section.classList.add("motion-section");
      section.dataset.reveal = revealStyles[index % revealStyles.length];
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return;
    }

    content.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      content.classList.remove("motion-ready");
    };
  }, [pathname]);

  return (
    <main key={pathname} className="page-transition">
      <div ref={contentRef} className="motion-content">{children}</div>
    </main>
  );
}
