"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/messages/id";

export default function HomeAchievements({ copy }: { copy: Dictionary["home"] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const fullTitle = copy.achievementsTitle;
  const [typedCount, setTypedCount] = useState(fullTitle.length);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      setTypedCount(fullTitle.length);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [fullTitle.length]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    if (!inView) {
      setTypedCount(0);
      return;
    }

    let i = 0;
    setTypedCount(0);
    const timer = window.setInterval(() => {
      i += 1;
      setTypedCount(i);
      if (i >= fullTitle.length) {
        window.clearInterval(timer);
      }
    }, 45);

    return () => window.clearInterval(timer);
  }, [inView, fullTitle]);

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className="home-section home-achievements"
      aria-labelledby="achievements-title"
    >
      <div className="home-ach-wrap">
        <div className="home-ach-head">
          <span className="home-eyebrow">{copy.achievementsEyebrow}</span>
          <h2 id="achievements-title" aria-label={fullTitle}>
            <span>{fullTitle.slice(0, typedCount)}</span>
            <span className="home-ach-caret" aria-hidden="true" />
          </h2>
          <p>{copy.achievementsIntro}</p>
        </div>

        <ol className="home-ach-list">
          {copy.achievements.map((item) => (
            <li key={`${item.year}-${item.title}`} className="home-ach-row">
              <div className="home-ach-meta">
                <span className="home-ach-year">{item.year}</span>
                <span
                  className={`home-ach-badge ${
                    item.level === "Internasional" || item.level === "International"
                      ? "is-intl"
                      : ""
                  }`}
                >
                  {item.level}
                </span>
              </div>

              <div className="home-ach-body">
                <h3>{item.title}</h3>
                <p className="home-ach-sub">{item.subtitle}</p>
                <p className="home-ach-detail">{item.detail}</p>
              </div>

              <div className="home-ach-award">
                <span>{item.award}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
