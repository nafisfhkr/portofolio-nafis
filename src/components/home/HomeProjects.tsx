import Image from "next/image";
import Link from "next/link";
import CardSwap, { Card } from "@/components/ui/CardSwap";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/messages/id";
import type { Project } from "@/types/portfolio";

type Props = {
  projects: readonly Project[];
  locale: Locale;
  copy: Dictionary["home"];
  categoryLinks: readonly { label: string; href: string }[];
};

export default function HomeProjects({ projects, locale, copy }: Props) {
  const selected = projects.filter((project) => project.featured).slice(0, 3);

  return (
    <section id="projects" className="home-section home-projects" aria-label={copy.projectsTitle}>
      <div className="home-projects-center">
        <CardSwap
          width={520}
          height={380}
          cardDistance={56}
          verticalDistance={62}
          depth={120}
          skewAmount={6}
          visibleCards={selected.length}
          autoplay={false}
          loop={false}
          delay={4000}
          pauseOnHover
          draggable
          theme="dark"
        >
          {selected.map((project, index) => {
            const content = project.content[locale];
            const category = project.categories.length > 1
              ? copy.projectCategoryBoth
              : project.categories[0] === "data-science"
                ? copy.projectCategoryData
                : copy.projectCategorySoftware;

            return (
              <Card key={project.slug} className="home-swap-tile">
                <div className="home-swap-inner">
                  <div className="home-swap-head">
                    <span className="card-swap-num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="home-project-category">{category}</span>
                    <Link href={`/${locale}/projects/${project.slug}`} className="home-swap-link">
                      {copy.projectOpenCase} <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                  <div className="home-swap-media">
                    {project.image ? (
                      <Image src={project.image} alt={content.title} fill sizes="(max-width: 768px) 92vw, 520px" className="home-project-image" />
                    ) : (
                      <span className="home-project-image-fallback" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    )}
                  </div>
                  <div className="home-swap-foot">
                    <h3>{content.title}</h3>
                    <p className="home-project-summary">{content.problem}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </CardSwap>
      </div>
    </section>
  );
}
