"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], summary, label, select, [data-cursor='pointer']";
const TEXT_INPUT_SELECTOR = "input, textarea, [contenteditable='true']";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let hovering = false;
    let pressed = false;
    let textMode = false;
    let rafId = 0;

    const syncState = () => {
      const hidden = !visible || textMode;
      dot.style.opacity = hidden ? "0" : "1";
      ring.style.opacity = hidden ? "0" : "1";
      ring.dataset.hover = hovering ? "true" : "false";
      ring.dataset.pressed = pressed ? "true" : "false";
      dot.dataset.pressed = pressed ? "true" : "false";
      document.documentElement.classList.toggle("has-custom-cursor", !textMode);
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        ringX = targetX;
        ringY = targetY;
        visible = true;
      }

      const el = e.target instanceof Element ? e.target : null;
      textMode = Boolean(el?.closest(TEXT_INPUT_SELECTOR));
      hovering = !textMode && Boolean(el?.closest(INTERACTIVE_SELECTOR));
      syncState();
    };

    const onDown = () => {
      pressed = true;
      syncState();
    };

    const onUp = () => {
      pressed = false;
      syncState();
    };

    const onLeave = () => {
      visible = false;
      hovering = false;
      pressed = false;
      syncState();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <div ref={ringRef} className="custom-cursor-ring" />
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  );
}
