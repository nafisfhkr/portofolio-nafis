import ProjectCard from "@/components/projects/ProjectCard";
import ProjectTopBar from "@/components/projects/ProjectTopBar";
import { getProjectsByCategory } from "@/data/projects";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/messages/id";
import type { ProjectCategory } from "@/types/portfolio";

interface ProjectCollectionProps {
  category: ProjectCategory;
  locale: Locale;
  title: string;
  description: string;
  copy: Dictionary["projects"];
}

export default function ProjectCollection({
  category,
  locale,
  title,
  description,
  copy,
}: ProjectCollectionProps) {
  const categoryProjects = getProjectsByCategory(category);
  const categoryLabel =
    category === "software-engineering" ? copy.softwareTitle : copy.dataTitle;

  return (
    <main className="min-h-screen bg-[#0a0a0c] px-6 pb-24 pt-8 text-[#f1f0f4] md:pt-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <ProjectTopBar locale={locale} backHref={`/${locale}`} />
        <header className="mb-14 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#c7aaf3]">
            {categoryLabel}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-.05em] md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#a5a3ad] md:text-lg">
            {description}
          </p>
        </header>

        {categoryProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {categoryProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                locale={locale}
                categoryLabel={categoryLabel}
                copy={copy}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-white/10 bg-[#15151a] p-8 text-[#a5a3ad]">
            {copy.empty}
          </p>
        )}
      </div>
    </main>
  );
}
