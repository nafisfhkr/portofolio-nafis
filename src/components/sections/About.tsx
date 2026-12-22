"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Dictionary } from "@/messages/id";

export default function About({ copy }: { copy: Dictionary["about"] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const decorationY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#fffefa] px-6 py-20 text-[#20231f] lg:px-20 lg:py-28">
      <motion.div aria-hidden="true" className="pointer-events-none absolute -right-20 top-20 hidden h-56 w-56 rounded-full border border-[#e4e2da] lg:block" style={reduceMotion ? undefined : { y: decorationY }} />
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.65fr_1.35fr] lg:gap-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#85877f]">01 / Profile</p>
          <h2 className="mt-5 text-5xl font-semibold tracking-[-.06em] lg:text-7xl">{copy.title}</h2>
        </div>
        <div className="max-w-3xl">
          <p className="text-xl leading-8 text-[#454941] lg:text-2xl lg:leading-9">{copy.introduction}</p>
          <p className="mt-6 text-base leading-8 text-[#73766e]">{copy.focus}</p>
          <p className="mt-5 text-base leading-8 text-[#73766e]">{copy.achievement}</p>
          <div className="mt-10 grid max-w-lg grid-cols-2 border-y border-[#e4e2da]">
            <div className="py-6 pr-5">
              <h3 className="text-4xl font-semibold tracking-tight">3.87</h3>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.15em] text-[#85877f]">{copy.gpaLabel}</p>
            </div>
            <div className="border-l border-[#e4e2da] py-6 pl-5">
              <h3 className="text-4xl font-semibold tracking-tight">2nd</h3>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.15em] text-[#85877f]">{copy.awardLabel}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
