"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Dictionary } from "@/messages/id";

export default function Hero({ copy }: { copy: Dictionary["hero"] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden bg-[#f6f4ef] px-6 pb-20 pt-32 text-[#20231f] sm:pt-36 lg:min-h-[92vh] lg:px-20 lg:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-[#e9e4d8] blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
        <div className="order-2 lg:order-1">
          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.28em] text-[#76796f]">Portfolio · 2026</p>
          <h1 className="max-w-4xl text-[clamp(3.5rem,9vw,8.5rem)] font-semibold leading-[.84] tracking-[-.075em]">
            M Nafis<br /><span className="font-serif font-normal italic tracking-[-.065em]">Fakhrudin</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-7 text-[#686b64] sm:text-lg">{copy.role}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="/Resume_Nafis.pdf" download className="inline-flex min-h-12 items-center rounded-full bg-[#28352c] px-6 text-sm font-semibold text-white transition hover:bg-[#425746]">{copy.resumeAction}</a>
            <Link href="#projects" className="inline-flex min-h-12 items-center rounded-full border border-[#c9c8bf] px-6 text-sm font-semibold text-[#30342e] transition hover:border-[#28352c]">{copy.exploreProjects}</Link>
          </div>
          <div className="mt-14 flex gap-6 text-[11px] font-semibold uppercase tracking-[.18em] text-[#76796f]">
            <a href="https://github.com/nafisfhkr" className="transition hover:text-[#28352c]">GitHub</a>
            <a href="https://www.linkedin.com/in/m-nafis-fakhrudin-76a746377/" className="transition hover:text-[#28352c]">LinkedIn</a>
            <a href="https://www.instagram.com/_nafisfakhru?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" className="transition hover:text-[#28352c]">Instagram</a>
          </div>
        </div>

        <motion.div className="order-1 mx-auto w-full max-w-[430px] lg:order-2" style={reduceMotion ? undefined : { y: portraitY }}>
          <div className="portrait-frame relative aspect-[4/5] overflow-hidden rounded-[48%_48%_18px_18px] border border-[#dedbd1] bg-[#e9e5da]">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_35%,#f8f6f0_0%,#e9e5da_58%,#dcd7ca_100%)]" />
            <div className="absolute inset-x-[8%] bottom-0 top-[7%] overflow-hidden rounded-[48%_48%_14px_14px]">
              <Image
                src="/images/nafis-portrait.webp"
                alt={copy.portraitAlt}
                fill
                priority
                sizes="(max-width: 768px) 88vw, 430px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
