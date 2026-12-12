import Link from "next/link";
import ProjectCard from "@/components/projects/ProjectCard";
import { getFeaturedProjects } from "@/data/projects";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/messages/id";

export default function Projects({
  locale,
  copy,
  nav,
}: {
  locale: Locale;
  copy: Dictionary["projects"];
  nav: Dictionary["nav"];
}) {
  const featuredProjects = getFeaturedProjects();
  const categoryLabels = {
    "software-engineering": nav.softwareProjects,
    "data-science": nav.dataProjects,
  };

  return (
    <section className="bg-[#f3f1eb] px-6 py-20 text-[#20231f] lg:px-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#85877f]">03 / Selected work</p>
            <h2 className="mt-5 text-5xl font-semibold tracking-[-.06em] lg:text-7xl">{copy.title}</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#73766e]">{copy.homeDescription}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={`/${locale}/projects/software-engineering`} className="rounded-full border border-[#cfcec5] px-4 py-2.5 text-sm font-medium transition hover:border-[#28352c]">{nav.softwareProjects}</Link>
            <Link href={`/${locale}/projects/data-science`} className="rounded-full border border-[#cfcec5] px-4 py-2.5 text-sm font-medium transition hover:border-[#28352c]">{nav.dataProjects}</Link>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              categoryLabel={categoryLabels[project.categories[0]]}
              copy={copy}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
