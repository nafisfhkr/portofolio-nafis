import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/messages/id";

export default function HomeFooter({ locale, copy, email, name }: {
  locale: Locale;
  copy: Dictionary["home"];
  email: string;
  name: string;
}) {
  const sections = [
    { id: "experience", label: copy.experienceTitle },
    { id: "projects", label: copy.projectsTitle },
    { id: "process", label: copy.processTitle },
    { id: "about", label: copy.aboutEyebrow },
    { id: "contact", label: locale === "id" ? "Kontak" : "Contact" },
  ];

  return (
    <footer className="home-footer">
      <div className="home-footer-main">
        <div><strong>{name}</strong><a href={`mailto:${email}`}>{email}</a></div>
        <nav aria-label={copy.footerSections}>
          {sections.map(({ id, label }) => <a href={`#${id}`} key={id}>{label}</a>)}
          <Link href={`/${locale}/projects/software-engineering`}>Software Engineering</Link>
          <Link href={`/${locale}/projects/data-science`}>Data Science</Link>
        </nav>
      </div>
      <div className="home-footer-bottom">
        <span>© {new Date().getFullYear()} {name}</span>
        <a href="#top">{copy.footerBackTop} ↑</a>
      </div>
    </footer>
  );
}
