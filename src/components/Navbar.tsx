"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Smartphone, X } from "lucide-react";
import type { Dictionary } from "@/messages/id";
import type { Locale } from "@/lib/i18n/config";

type SectionId = "home" | "about" | "resume" | "skills" | "projects" | "contact";

interface NavbarProps {
  locale: Locale;
  copy: Dictionary["nav"];
}

const sections: { id: SectionId; key: keyof Pick<Dictionary["nav"], "home" | "about" | "resume" | "skills" | "contact"> }[] = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "resume", key: "resume" },
  { id: "skills", key: "skills" },
  { id: "contact", key: "contact" },
];

export default function Navbar({ locale, copy }: NavbarProps) {
  const pathname = usePathname();
  const homePath = `/${locale}`;
  const isHome = pathname === homePath;
  const isProjectsPage = pathname?.startsWith(`${homePath}/projects`) ?? false;
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      const sectionIds: SectionId[] = ["home", "about", "resume", "skills", "projects", "contact"];

      for (const sectionId of sectionIds) {
        const element = document.getElementById(sectionId);
        if (!element) continue;

        const { offsetTop, offsetHeight } = element;
        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          setActiveSection(sectionId);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const getSectionHref = (id: SectionId) => `${homePath}#${id}`;

  if (isHome || isProjectsPage) return null;

  const renderSectionLinks = (mobile = false) => (
    <>
      {sections.slice(0, 3).map(({ id, key }) => (
        <li key={id}>
          <Link
            href={getSectionHref(id)}
            onClick={() => mobile && setIsMenuOpen(false)}
            className={`pb-1 transition-all duration-300 ${
              isHome && activeSection === id
                ? "text-[#e7ec3c] border-b-2 border-[#e7ec3c]"
                : "hover:text-[#e7ec3c] hover:border-b hover:border-[#e7ec3c]/50"
            }`}
            aria-current={isHome && activeSection === id ? "location" : undefined}
          >
            {copy[key]}
          </Link>
        </li>
      ))}
      <li className="relative">
        <button
          type="button"
          onClick={() => setIsProjectsOpen((open) => !open)}
          aria-expanded={isProjectsOpen}
          aria-controls={mobile ? "mobile-project-links" : "desktop-project-links"}
          className={`cursor-pointer pb-1 transition-all duration-300 ${
            isProjectsOpen || (isHome && activeSection === "projects")
              ? "text-[#e7ec3c] border-b-2 border-[#e7ec3c]"
              : "hover:text-[#e7ec3c] hover:border-b hover:border-[#e7ec3c]/50"
          }`}
        >
          {copy.projects}
        </button>
        {isProjectsOpen && (
          <ul
            id={mobile ? "mobile-project-links" : "desktop-project-links"}
            className={mobile
              ? "mt-4 flex flex-col gap-4 text-sm tracking-normal"
              : "absolute left-0 top-full mt-4 min-w-56 space-y-3 rounded-xl border border-white/10 bg-[#15151a] p-4 tracking-normal shadow-xl"
            }
          >
            <li>
              <Link
                href={`/${locale}/projects/software-engineering`}
                onClick={() => {
                  setIsProjectsOpen(false);
                  if (mobile) setIsMenuOpen(false);
                }}
                className="block hover:text-[#e7ec3c]"
              >
                {copy.softwareProjects}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/projects/data-science`}
                onClick={() => {
                  setIsProjectsOpen(false);
                  if (mobile) setIsMenuOpen(false);
                }}
                className="block hover:text-[#e7ec3c]"
              >
                {copy.dataProjects}
              </Link>
            </li>
          </ul>
        )}
      </li>
      {sections.slice(3).map(({ id, key }) => (
        <li key={id}>
          <Link
            href={getSectionHref(id)}
            onClick={() => mobile && setIsMenuOpen(false)}
            className={`pb-1 transition-all duration-300 ${
              isHome && activeSection === id
                ? "text-[#53654d] border-b-2 border-[#53654d]"
                : "hover:text-[#53654d] hover:border-b hover:border-[#53654d]/50"
            }`}
            aria-current={isHome && activeSection === id ? "location" : undefined}
          >
            {copy[key]}
          </Link>
        </li>
      ))}
    </>
  );

  return (
    <nav className="fixed top-0 left-0 z-50 w-full px-6 py-5 lg:px-20 flex justify-between items-center bg-[#0a0a0c]/90 text-[#f1f0f4] backdrop-blur-md border-b border-white/10">
      <ul className="hidden md:flex items-center gap-8 text-[11px] font-medium tracking-[0.16em] text-[#c1bfca] uppercase">
        {renderSectionLinks()}
      </ul>

      <div className="hidden md:flex items-center gap-5 text-[11px] tracking-widest text-[#c1bfca] uppercase font-light">
        <div className="flex items-center gap-2">
          <Smartphone size={14} aria-hidden="true" />
          <span>087-86227-5587</span>
        </div>
        <span className="flex gap-2" role="group" aria-label={copy.languageLabel}>
          <Link href={pathname.replace(/^\/(id|en)(?=\/|$)/, "/id")} aria-current={locale === "id" ? "page" : undefined} className={locale === "id" ? "text-[#e7ec3c]" : "hover:text-[#e7ec3c]"}>ID</Link>
          <span aria-hidden="true">|</span>
          <Link href={pathname.replace(/^\/(id|en)(?=\/|$)/, "/en")} aria-current={locale === "en" ? "page" : undefined} className={locale === "en" ? "text-[#e7ec3c]" : "hover:text-[#e7ec3c]"}>EN</Link>
        </span>
      </div>

      <button
        type="button"
        className="md:hidden text-[#f1f0f4] focus:outline-none"
        onClick={() => setIsMenuOpen((open) => !open)}
        aria-label={isMenuOpen ? copy.closeMenu : copy.toggleMenu}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isMenuOpen && (
        <div id="mobile-navigation" className="fixed inset-0 z-40 bg-[#0a0a0c] text-[#f1f0f4] flex flex-col items-center justify-center pt-20 space-y-6 md:hidden">
          <button
            type="button"
            className="absolute top-6 right-6 text-[#f1f0f4]"
            onClick={() => setIsMenuOpen(false)}
            aria-label={copy.closeMenu}
          >
            <X size={24} />
          </button>

          <ul className="flex flex-col items-center gap-6 text-xl font-medium tracking-[0.16em] text-[#c1bfca] uppercase">
            {renderSectionLinks(true)}
          </ul>

          <div className="flex items-center gap-2 text-sm tracking-widest text-[#c1bfca] uppercase font-light mt-8">
            <Smartphone size={16} aria-hidden="true" />
            <span>087-86227-5587</span>
          </div>

          <div className="flex gap-4 text-sm uppercase tracking-widest" role="group" aria-label={copy.languageLabel}>
            <Link href={pathname.replace(/^\/(id|en)(?=\/|$)/, "/id")} onClick={() => setIsMenuOpen(false)} aria-current={locale === "id" ? "page" : undefined} className={locale === "id" ? "text-[#e7ec3c]" : "text-[#f1f0f4]"}>ID</Link>
            <Link href={pathname.replace(/^\/(id|en)(?=\/|$)/, "/en")} onClick={() => setIsMenuOpen(false)} aria-current={locale === "en" ? "page" : undefined} className={locale === "en" ? "text-[#e7ec3c]" : "text-[#f1f0f4]"}>EN</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
