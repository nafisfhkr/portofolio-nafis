"use client";

import { useEffect, useRef, type ReactNode } from "react";

const HORIZONTAL_SECTION_IDS = new Set(["projects", "process", "achievements", "about", "contact"]);
const SCROLL_MULTIPLIER_DEFAULT = 1.5;
const SCROLL_MULTIPLIER_SWAP = 2.4;

const ITEM_SELECTOR = [
  ".home-about-statement",
  ".home-about-details",
].join(", ");

const TEXT_SELECTOR = [
  ".home-eyebrow",
  ".home-section-heading p",
  ".home-ach-head p",
  ".home-project-category",
  ".home-project-body h3",
  ".home-project-body p",
  ".home-card-link",
  ".home-project-categories",
  ".home-process-note",
  ".home-about-statement p",
  ".home-about-details h3",
  ".home-about-details p",
  ".home-about-details li",
  "#contact p",
  "#contact .space-y-10 > div",
  "#contact form > div",
  "#contact form button",
].join(", ");

const LINE_SELECTOR = [
  ".home-process-list",
  ".home-process-list li",
  ".home-process-note",
  ".home-ach-list",
  ".home-ach-row",
  ".home-about-statement",
  ".home-card-link",
].join(", ");

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

export default function HorizontalScrollSections({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const rail = railRef.current;
    const bar = barRef.current;
    if (!track || !rail) return;

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let maxX = 0;
    let swapRoot: HTMLElement | null = null;
    let swapCount = 0;
    let lastSwapIndex = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const originalHeadings = new Map<HTMLElement, string>();

    const isHorizontal = () => desktopQuery.matches && !reduceQuery.matches;

    const splitHeadings = () => {
      if (originalHeadings.size > 0) return;
      const headings = rail.querySelectorAll<HTMLElement>(
        ".hscroll-panel .home-section-heading h2, .hscroll-panel #contact h2",
      );
      headings.forEach((h2) => {
        const text = h2.textContent ?? "";
        if (!text.trim()) return;
        originalHeadings.set(h2, text);
        const words = text.trim().split(/\s+/);
        h2.setAttribute("aria-label", text.trim());
        h2.innerHTML = words
          .map(
            (word, i) =>
              `<span class="hscroll-word" aria-hidden="true" data-wi="${i}">${word}</span>`,
          )
          .join(" ");
      });
    };

    const restoreHeadings = () => {
      originalHeadings.forEach((text, h2) => {
        h2.textContent = text;
        h2.removeAttribute("aria-label");
      });
      originalHeadings.clear();
    };

    const clearScrubStyles = () => {
      rail
        .querySelectorAll<HTMLElement>(
          `${ITEM_SELECTOR}, ${TEXT_SELECTOR}, ${LINE_SELECTOR}, .home-process-index, .home-process-list h3, .home-process-list p, .home-ach-meta, .home-ach-body, .home-ach-award, .hscroll-word, .home-section-heading h2, #contact h2`,
        )
        .forEach((el) => {
          el.style.opacity = "";
          el.style.transform = "";
          el.style.filter = "";
          el.style.borderColor = "";
        });
    };

    const scrubPanels = (x: number) => {
      const panels = rail.querySelectorAll<HTMLElement>(":scope > .hscroll-panel");
      const vw = Math.max(1, window.innerWidth);
      const trackRect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      // Vertical enter progress (1 -> 0) when scrolling down into the top of the pinned track
      const verticalEnter = clamp01(trackRect.top / (window.innerHeight * 0.72));
      // Vertical exit progress (0 -> 1) when scrolling down past the pinned track
      const verticalExit = clamp01((-trackRect.top - scrollable) / (window.innerHeight * 0.55));

      panels.forEach((panel, panelIndex) => {
        // dist: +1 = 1 viewport right (entering), 0 = centered, -1 = 1 viewport left (exiting)
        const dist = (panel.offsetLeft - x) / vw;
        const absDist = Math.abs(dist);
        const dir = dist >= 0 ? 1 : -1;
        const isFirstPanel = panelIndex === 0;
        const isLastPanel = panelIndex === panels.length - 1;
        const vEnter = isFirstPanel ? verticalEnter : 0;
        const vExit = isLastPanel ? verticalExit : 0;

        // Heading container floats with gentle counter-parallax depth
        const h2 = panel.querySelector<HTMLElement>(".home-section-heading h2, #contact h2");
        if (h2) {
          const h2Shift = -dist * 80;
          h2.style.transform = `translate3d(${h2Shift.toFixed(1)}px, 0, 0)`;
        }

        // Word-by-word kinetic rise + blur + scale scrub (enter & exit)
        const words = panel.querySelectorAll<HTMLElement>(".hscroll-word");
        words.forEach((word, index) => {
          const lead = Math.min(index * 0.055, 0.3);
          const e = clamp01((absDist - lead * 0.45) / 0.56);
          const ty = dir * e * 44;
          const scale = 1 - e * 0.1;
          word.style.opacity = (1 - e).toFixed(3);
          word.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          word.style.filter = e > 0.04 ? `blur(${(e * 6).toFixed(1)}px)` : "none";
        });

        // Lines & borders fade/draw smoothly on enter & exit
        const lineAlpha = clamp01(1 - Math.max(absDist * 1.45, vExit * 1.2));
        const processList = panel.querySelector<HTMLElement>(".home-process-list");
        if (processList) {
          processList.style.borderColor = `rgba(255,255,255,${(0.18 * lineAlpha).toFixed(3)})`;
        }

        const achList = panel.querySelector<HTMLElement>(".home-ach-list");
        if (achList) {
          const achAlpha = clamp01(1 - Math.max(absDist * 1.45, vEnter * 1.2));
          achList.style.borderColor = `rgba(255,255,255,${(0.14 * achAlpha).toFixed(3)})`;
        }

        // Sequential step-by-step enter (vertical from above) & exit (horizontal to Contact)
        panel.querySelectorAll<HTMLElement>(".home-ach-row").forEach((row, index) => {
          // Stagger rows 1, 2, 3 so row 1 arrives first, then row 2, then row 3
          const enterSpan = 0.55;
          const enterStart = index * 0.16;
          const enterE = clamp01((vEnter - (0.35 - enterStart)) / enterSpan);
          const exitE = clamp01((absDist - index * 0.08) / 0.52);
          const e = Math.max(enterE, exitE);
          const tx = exitE > enterE ? dir * exitE * (48 + index * 18) : 0;
          const ty = enterE > exitE ? enterE * 48 : exitE * 22;
          const scale = 1 - e * 0.055;

          row.style.opacity = (1 - e).toFixed(3);
          row.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          row.style.filter = e > 0.04 ? `blur(${(e * 4).toFixed(1)}px)` : "none";
          row.style.borderColor = `rgba(255,255,255,${(0.12 * (1 - e)).toFixed(3)})`;
        });

        // Sequential step-by-step enter & exit for 01..05 process items
        panel.querySelectorAll<HTMLElement>(".home-process-list li").forEach((li, index) => {
          const enterLead = index * 0.095;
          const enterE = clamp01((absDist - enterLead * 0.5) / 0.48);
          const exitE = clamp01((vExit - index * 0.08) / 0.55);
          const e = Math.max(enterE, exitE);
          const ty = exitE > enterE ? -exitE * 38 : enterE * 42;
          const scale = 1 - e * 0.07;

          li.style.opacity = (1 - e).toFixed(3);
          li.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          li.style.borderColor = `rgba(255,255,255,${(0.14 * (1 - e)).toFixed(3)})`;

          const num = li.querySelector<HTMLElement>(".home-process-index");
          if (num) {
            const numTy = exitE > enterE ? -exitE * 18 : enterE * 18;
            num.style.opacity = (1 - e).toFixed(3);
            num.style.transform = `translate3d(0, ${numTy.toFixed(1)}px, 0) scale(${(1 - e * 0.18).toFixed(3)})`;
          }
        });

        panel.querySelectorAll<HTMLElement>(".home-process-note, .home-about-statement, .home-card-link").forEach((el) => {
          el.style.borderColor = `rgba(199,170,243,${lineAlpha.toFixed(3)})`;
        });

        // Inner project card images pan smoothly inside their frames
        const images = panel.querySelectorAll<HTMLElement>(".home-project-image");
        images.forEach((img, index) => {
          const pan = Math.max(-14, Math.min(14, -dist * (12 + index * 2)));
          img.style.transform = `translate3d(${pan.toFixed(2)}%, 0, 0) scale(1.16)`;
        });

        // Text blocks inside each section cascade in on enter & out on exit
        const texts = panel.querySelectorAll<HTMLElement>(TEXT_SELECTOR);
        texts.forEach((txt, index) => {
          if (txt.closest(".card-swap")) return;
          const lead = Math.min(index * 0.03, 0.36);
          const e = clamp01((absDist - lead * 0.35) / 0.62);
          const tx = dir * e * 28;
          const ty = e * 16;
          txt.style.opacity = (1 - e).toFixed(3);
          txt.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
        });

        // Cards & structural containers move at staggered parallax speeds + scale
        const items = panel.querySelectorAll<HTMLElement>(ITEM_SELECTOR);
        items.forEach((item, index) => {
          const lead = Math.min(index * 0.065, 0.32);
          const e = clamp01((absDist - lead * 0.4) / 0.72);
          const parallaxX = dist * (36 + index * 32);
          const waveY = e * (20 + (index % 3) * 10);
          const scale = 1 - e * 0.06;
          item.style.opacity = (1 - e * 0.88).toFixed(3);
          item.style.transform = `translate3d(${parallaxX.toFixed(1)}px, ${waveY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        });
      });
    };

    const getRawProgress = () => {
      if (!isHorizontal() || maxX <= 0) return 0;
      const rect = track.getBoundingClientRect();
      const scrollable = track.offsetHeight - window.innerHeight;
      return scrollable > 0 ? clamp01(-rect.top / scrollable) : 0;
    };

    const applyProgress = (p: number) => {
      let x = 0;
      if (swapRoot && swapCount > 1) {
        const swapRatio = clamp01((p - 0.04) / 0.44);
        const targetIndex = Math.min(swapCount - 1, Math.floor(swapRatio * (swapCount - 0.01)));
        if (targetIndex !== lastSwapIndex) {
          lastSwapIndex = targetIndex;
          swapRoot.dispatchEvent(new CustomEvent("card-swap:set-index", { detail: { index: targetIndex } }));
        }
        const slideRatio = clamp01((p - 0.54) / 0.4);
        x = slideRatio * maxX;
      } else {
        const slideRatio = clamp01((p - 0.04) / 0.92);
        x = slideRatio * maxX;
      }

      rail.style.transform = `translate3d(${(-x).toFixed(2)}px, 0, 0)`;
      scrubPanels(x);

      if (bar) {
        bar.style.transform = `scaleX(${clamp01(p).toFixed(4)})`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      targetProgress = getRawProgress();
      const diff = targetProgress - currentProgress;

      if (Math.abs(diff) < 0.0005) {
        currentProgress = targetProgress;
        applyProgress(currentProgress);
        rafId = 0;
        return;
      }

      currentProgress += diff * (1 - Math.exp(-dt * 6));
      applyProgress(currentProgress);
      rafId = requestAnimationFrame(tick);
    };

    const startTick = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const measure = () => {
      swapRoot = rail.querySelector<HTMLElement>(".card-swap");
      swapCount = swapRoot ? swapRoot.querySelectorAll("[data-swap-index]").length : 0;

      if (!isHorizontal()) {
        maxX = 0;
        targetProgress = 0;
        currentProgress = 0;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        track.style.height = "";
        rail.style.transform = "";
        clearScrubStyles();
        restoreHeadings();
        if (bar) bar.style.transform = "scaleX(0)";
        return;
      }

      splitHeadings();
      maxX = Math.max(0, rail.scrollWidth - window.innerWidth);
      const multiplier = swapRoot && swapCount > 1 ? SCROLL_MULTIPLIER_SWAP : SCROLL_MULTIPLIER_DEFAULT;
      track.style.height = maxX > 0 ? `${Math.round(maxX * multiplier) + window.innerHeight}px` : "";
      targetProgress = getRawProgress();
      currentProgress = targetProgress;
      applyProgress(currentProgress);
    };

    const onScroll = () => {
      if (!isHorizontal() || maxX <= 0) return;
      startTick();
    };

    const onAnchorClick = (e: MouseEvent) => {
      if (!isHorizontal() || maxX <= 0) return;
      const target = e.target instanceof Element ? e.target.closest("a[href^='#']") : null;
      if (!(target instanceof HTMLAnchorElement)) return;

      const id = target.getAttribute("href")?.slice(1);
      if (!id || !HORIZONTAL_SECTION_IDS.has(id)) return;

      const section = document.getElementById(id);
      if (!section || !rail.contains(section)) return;

      const panel = section.closest<HTMLElement>(".hscroll-panel") ?? section;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      e.preventDefault();
      e.stopPropagation();
      const ratio = clamp01(panel.offsetLeft / maxX);
      const targetRatio =
        swapRoot && swapCount > 1
          ? ratio === 0
            ? 0.02
            : 0.54 + ratio * 0.4
          : 0.04 + ratio * 0.92;
      window.scrollTo({
        top: trackTop + targetRatio * scrollable,
        behavior: "smooth",
      });
      if (window.location.hash !== `#${id}`) {
        window.history.pushState(null, "", `#${id}`);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(rail);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    desktopQuery.addEventListener("change", measure);
    reduceQuery.addEventListener("change", measure);
    document.addEventListener("click", onAnchorClick, true);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      desktopQuery.removeEventListener("change", measure);
      reduceQuery.removeEventListener("change", measure);
      document.removeEventListener("click", onAnchorClick, true);
      clearScrubStyles();
      restoreHeadings();
      track.style.height = "";
      rail.style.transform = "";
    };
  }, []);

  return (
    <div ref={trackRef} className="hscroll-track">
      <div className="hscroll-sticky">
        <div ref={railRef} className="hscroll-rail">
          {children}
        </div>
        <div className="hscroll-progress" aria-hidden="true">
          <div ref={barRef} className="hscroll-progress-bar" />
        </div>
      </div>
    </div>
  );
}
