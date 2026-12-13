import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/messages/id";

type Props = {
  copy: Dictionary["home"];
  locale: Locale;
};

export default function HomeExperience({ copy, locale }: Props) {
  return (
    <section id="experience" className="home-section home-experience" aria-labelledby="experience-title">
      <div className="home-section-heading">
        <span className="home-eyebrow">{copy.experienceEyebrow}</span>
        <h2 id="experience-title">{copy.experienceTitle}</h2>
        <p>{copy.experienceIntro}</p>
      </div>
      <div className="home-experience-grid">
        {copy.internships.map((item, index) => (
          <article className="home-experience-card" key={item.role}>
            <span className="home-card-index" aria-hidden="true">0{index + 1}</span>
            <div>
              <span className="home-card-period">{item.period}</span>
              <h3>{item.role}</h3>
              <p className="home-card-organization">{item.organization}</p>
              <p className="home-card-contribution">{item.contribution}</p>
            </div>
            <Link href={`/${locale}${item.href}`} className="home-card-link">
              {item.caseStudyLabel} <span aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
