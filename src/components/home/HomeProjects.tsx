import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/messages/id";
import type { Project } from "@/types/portfolio";

type Props = {
  projects: readonly Project[];
  locale: Locale;
  copy: Dictionary["home"];
  categoryLinks: readonly { label: string; href: string }[];
};

export default function HomeProjects({ projects, locale, copy, categoryLinks }: Props) {
  const selected = projects.filter((project) => project.featured).slice(0, 3);

  return (
    <section id="projects" className="home-section home-projects" aria-labelledby="projects-title">
      <div className="home-section-heading">
        <span className="home-eyebrow">{copy.projectsEyebrow}</span>
        <h2 id="projects-title">{copy.projectsTitle}</h2>
        <p>{copy.projectsIntro}</p>
      </div>
      <div className="home-project-grid">
        {selected.map((project, index) => {
          const content = project.content[locale];
          const category = project.categories.length > 1
            ? copy.projectCategoryBoth
            : project.categories[0] === "data-science"
              ? copy.projectCategoryData
              : copy.projectCategorySoftware;

          return (
            <article className="home-project-card" key={project.slug}>
              <div className="home-project-visual">
                {project.image ? (
                  <Image src={project.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="home-project-image" />
                ) : (
                  <span className="home-project-image-fallback" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                )}
              </div>
              <div className="home-project-body">
                <span className="home-project-category">{category}</span>
                <h3>{content.title}</h3>
                <p><strong>{copy.projectProblemLabel}</strong> {content.problem}</p>
                <p><strong>{copy.projectApproachLabel}</strong> {content.approach}</p>
                <Link href={`/${locale}/projects/${project.slug}`} className="home-card-link">
                  {copy.projectOpenCase} <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <nav className="home-project-categories" aria-label={copy.projectCategoryPrompt}>
        <span>{copy.projectCategoryPrompt}</span>
        {categoryLinks.map((link) => (
          <Link href={link.href} key={link.href}>{link.label} <span aria-hidden="true">↗</span></Link>
        ))}
      </nav>
    </section>
  );
}
