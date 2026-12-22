"use client";

import { useEffect } from "react";

const SELECTOR = [
  ".home-section-heading",
  ".home-experience-card",
  ".home-project-card",
  ".home-project-categories",
  ".home-process-list li",
  ".home-process-note",
  ".home-about-grid > *",
  ".home-ach-head",
  ".home-ach-row",
  ".home-footer-main > *",
].join(", ");

export default function HomeReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const isDesktopHorizontal = window.matchMedia("(min-width: 1024px)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(`main ${SELECTOR}`)).filter(
      (el) => !(isDesktopHorizontal && el.closest(".hscroll-panel")),
    );
    if (!targets.length) return;

    const groups = new Map<Element, number>();
    targets.forEach((el) => {
      const parent = el.parentElement ?? el;
      const index = groups.get(parent) ?? 0;
      groups.set(parent, index + 1);
      el.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 90}ms`);
      el.dataset.reveal = "pending";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.reveal = "in";
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        delete el.dataset.reveal;
        el.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return null;
}
