"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";

interface ProjectTopBarProps {
  locale: Locale;
  backHref: string;
  backLabel?: string;
}

export default function ProjectTopBar({
  locale,
  backHref,
  backLabel,
}: ProjectTopBarProps) {
  const pathname = usePathname();
  const label = backLabel ?? (locale === "id" ? "Kembali" : "Back");

  const getLocaleHref = (target: Locale) => {
    if (!pathname) return `/${target}`;
    return pathname.replace(/^\/(id|en)(?=\/|$)/, `/${target}`);
  };

  return (
    <div className="mb-10 flex items-center justify-between gap-4">
      <Link
        href={backHref}
        className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#16161b]/90 px-4 py-2 text-sm font-medium text-[#e6e5eb] backdrop-blur-md transition-colors hover:border-[#e7ec3c]/60 hover:text-[#e7ec3c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7ec3c]"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        <span>{label}</span>
      </Link>

      <div
        className="inline-flex items-center gap-1 rounded-xl border border-white/12 bg-[#16161b]/90 p-1 backdrop-blur-md"
        aria-label={locale === "id" ? "Pilih bahasa" : "Choose language"}
      >
        {(["id", "en"] as const).map((lang) => {
          const isActive = locale === lang;
          return (
            <Link
              key={lang}
              href={getLocaleHref(lang)}
              aria-current={isActive ? "page" : undefined}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold uppercase transition-colors ${
                isActive
                  ? "bg-[#e7ec3c]/16 text-[#e7ec3c]"
                  : "text-[#a7a6b2] hover:text-white"
              }`}
            >
              {lang}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
