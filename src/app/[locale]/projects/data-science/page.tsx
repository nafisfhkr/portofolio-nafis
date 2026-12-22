import { notFound } from "next/navigation";
import ProjectCollection from "@/components/projects/ProjectCollection";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function DataScienceProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const { projects } = getDictionary(locale);

  return (
    <ProjectCollection
      category="data-science"
      locale={locale}
      title={projects.dataTitle}
      description={projects.dataDescription}
      copy={projects}
    />
  );
}
