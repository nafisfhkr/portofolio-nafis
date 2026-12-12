import { notFound } from "next/navigation";
import Contact from "@/components/sections/Contact";
import PointBustTemplate from "@/components/ui/point-bust-template";
import { getFeaturedProjects } from "@/data/projects";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const featuredProjects = getFeaturedProjects();
  const categoryLabel = (categories: readonly string[]) =>
    categories.includes("software-engineering")
      ? dictionary.nav.softwareProjects
      : dictionary.nav.dataProjects;

  const projectCards = featuredProjects.map((project) => ({
    title: project.content[locale].title,
    category: categoryLabel(project.categories),
    image: project.image,
    href: `/${locale}/projects/${project.slug}`,
  }));

  return (
    <PointBustTemplate
      locale={locale}
      portrait="/images/nafis-portrait.png"
      headline={"M NAFIS\nFAKHRUDIN"}
      name="M Nafis Fakhrudin"
      email={dictionary.contact.email}
      projects={projectCards as [typeof projectCards[number], typeof projectCards[number], ...typeof projectCards]}
      categoryLinks={[
        {
          label: dictionary.nav.softwareProjects,
          href: `/${locale}/projects/software-engineering`,
        },
        {
          label: dictionary.nav.dataProjects,
          href: `/${locale}/projects/data-science`,
        },
      ]}
      afterStage={
        <div id="contact">
          <Contact copy={dictionary.contact} />
        </div>
      }
    />
  );
}
