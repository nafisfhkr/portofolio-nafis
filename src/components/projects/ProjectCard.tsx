"use client";

import Image from "next/image";
import Link from "next/link";
import { Code2 } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/messages/id";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  locale: Locale;
  categoryLabel: string;
  copy: Dictionary["projects"];
}

export default function ProjectCard({
  project,
  locale,
  categoryLabel,
  copy,
}: ProjectCardProps) {
  const content = project.content[locale];
  const statusLabel = project.status === "prototype" ? copy.prototype : undefined;

  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#15151a] transition-shadow hover:shadow-xl hover:shadow-[#c7aaf3]/10">
      <Link
        href={`/${locale}/projects/${project.slug}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7ec3c] focus-visible:ring-inset"
      >
        <div className="relative aspect-video overflow-hidden bg-[#202027]">
          {project.image ? (
            <Image
              src={project.image}
              alt={content.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full items-center justify-center" aria-hidden="true">
              <Code2 className="h-10 w-10 text-[#777584]" />
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full border border-white/10 px-3 py-1 text-[#c7aaf3]">
              {categoryLabel}
            </span>
            {statusLabel && (
              <span className="rounded-full border border-white/10 px-3 py-1 text-[#c7aaf3]">
                {statusLabel}
              </span>
            )}
            {project.sourceVisibility === "private" && (
              <span className="rounded-full border border-white/10 px-3 py-1 text-[#e7ec3c]">
                {copy.sourcePrivate}
              </span>
            )}
          </div>

          <h2 className="text-xl font-semibold tracking-tight text-[#f1f0f4]">{content.title}</h2>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#a5a3ad]">
            {content.summary}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label={locale === "id" ? "Teknologi" : "Technologies"}>
            {project.tech.map((technology) => (
              <li
                key={technology}
                className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-[#c1bfca]"
              >
                {technology}
              </li>
            ))}
          </ul>

          <span className="mt-6 inline-flex text-sm font-semibold text-[#e7ec3c]">
            {copy.viewCaseStudy}
            <span className="sr-only">: {content.title}</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
