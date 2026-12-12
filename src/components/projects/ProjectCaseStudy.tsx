import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { Project } from "@/types/portfolio";

interface ProjectCaseStudyProps {
  project: Project;
  locale: Locale;
}

const categoryPath = {
  "software-engineering": "software-engineering",
  "data-science": "data-science",
} as const;

export default function ProjectCaseStudy({ project, locale }: ProjectCaseStudyProps) {
  const copy = getDictionary(locale).projects;
  const content = project.content[locale];
  const primaryCategory = project.categories[0];
  const caseStudyTitle = `${content.title} | ${copy.selectedWork}`;
  const statusLabel = project.status
    ? project.status === "prototype"
      ? copy.prototype
      : project.status === "in-progress"
        ? copy.inProgress
        : copy.completed
    : undefined;

  return (
    <main className="min-h-screen bg-[#0a0a0c] px-6 pb-24 pt-32 text-[#f1f0f4] lg:px-20">
      <article className="mx-auto max-w-5xl">
        <Link
          href={`/${locale}/projects/${categoryPath[primaryCategory]}`}
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#a5a3ad] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7ec3c]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {copy.backToProjects}
        </Link>

        <header className="mb-12">
          <div className="mb-5 flex flex-wrap gap-2 text-xs">
            {project.categories.map((category) => (
              <span key={category} className="rounded-full border border-white/10 px-3 py-1 text-[#c7aaf3]">
                {category === "software-engineering" ? copy.softwareTitle : copy.dataTitle}
              </span>
            ))}
            {statusLabel && (
              <span className="rounded-full border border-white/10 px-3 py-1 text-[#c7aaf3]">
                {statusLabel}
              </span>
            )}
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[.22em] text-[#85877f]">{copy.caseStudyDescription}</p>
          <h1 className="text-4xl font-semibold tracking-[-.05em] md:text-6xl">{content.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#a5a3ad]">{content.summary}</p>

          {project.image && (
            <div className="relative mt-10 aspect-video overflow-hidden rounded-3xl border border-white/10 bg-[#17171c]">
              <Image
                src={project.image}
                alt={`${caseStudyTitle} — ${copy.technologies}`}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </div>
          )}
        </header>

        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_16rem]">
          <div className="space-y-10">
            <section>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5a3ad]">{copy.problem}</h2>
              <p className="mt-3 text-base leading-relaxed text-[#e2e0e8]">{content.problem}</p>
            </section>

            <section>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5a3ad]">{copy.approach}</h2>
              <p className="mt-3 text-base leading-relaxed text-[#e2e0e8]">{content.approach}</p>
            </section>

            {content.outcome && (
              <section>
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5a3ad]">{copy.outcome}</h2>
                <p className="mt-3 text-base leading-relaxed text-[#e2e0e8]">{content.outcome}</p>
              </section>
            )}

            {project.sourceVisibility === "private" && (
              <p className="rounded-2xl border border-white/10 bg-[#15151a] px-5 py-4 text-sm text-[#c6c4cd]">
                {copy.sourcePrivate}
              </p>
            )}
            {project.disclosures?.includes("simulated-data") && (
              <p className="rounded-2xl border border-white/10 bg-[#15151a] px-5 py-4 text-sm text-[#c6c4cd]">
                {copy.simulatedData}
              </p>
            )}
          </div>

          <aside className="space-y-8">
            {content.role && (
              <section>
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5a3ad]">{copy.role}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#e2e0e8]">{content.role}</p>
              </section>
            )}

            <section>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5a3ad]">{copy.technologies}</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((technology) => (
                  <li key={technology} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-[#e2e0e8]">
                    {technology}
                  </li>
                ))}
              </ul>
            </section>

            {project.links.length > 0 && (
              <section>
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5a3ad]">{copy.links}</h2>
                <ul className="mt-3 space-y-3">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#e7ec3c] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7ec3c]"
                      >
                        {link.label[locale]}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>
        </div>
      </article>
    </main>
  );
}
