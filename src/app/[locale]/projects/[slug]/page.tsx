import { notFound } from "next/navigation";
import ProjectCaseStudy from "@/components/projects/ProjectCaseStudy";
import { getProjectBySlug } from "@/data/projects";
import { isLocale } from "@/lib/i18n/config";
import type { Metadata } from "next";

type RouteParams = Promise<{ locale: string; slug: string }>;

export async function generateMetadata({
  params,
}: {
  params: RouteParams;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const project = getProjectBySlug(slug);
  if (!project) return {};

  const content = project.content[locale];
  return {
    title: content.title,
    description: content.summary,
    alternates: {
      languages: {
        id: `/id/projects/${project.slug}`,
        en: `/en/projects/${project.slug}`,
      },
    },
    openGraph: {
      title: content.title,
      description: content.summary,
      type: "article",
      images: project.image ? [project.image] : undefined,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: RouteParams;
}) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectCaseStudy project={project} locale={locale} />;
}
