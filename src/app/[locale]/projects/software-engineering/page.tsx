import { notFound } from "next/navigation";
import ProjectCollection from "@/components/projects/ProjectCollection";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function SoftwareEngineeringProjectsPage({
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
      category="software-engineering"
      locale={locale}
      title={projects.softwareTitle}
      description={projects.softwareDescription}
      copy={projects}
    />
  );
}
