import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import HomeProjects from "@/components/home/HomeProjects";
import HomeProcess from "@/components/home/HomeProcess";
import HomeAchievements from "@/components/home/HomeAchievements";
import HomeFooter from "@/components/home/HomeFooter";
import HomeReveal from "@/components/home/HomeReveal";
import HorizontalScrollSections from "@/components/home/HorizontalScrollSections";
import "@/components/home/HomeSection.css";
import PointBustTemplate from "@/components/ui/point-bust-template";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getFeaturedProjects } from "@/data/projects";

const Contact = dynamic(() => import("@/components/sections/Contact"));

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
  const bustProjects = featuredProjects.slice(0, 3).map((project) => ({
    title: project.content[locale].title,
    category: project.categories.length > 1
      ? dictionary.home.projectCategoryBoth
      : project.categories[0] === "data-science"
        ? dictionary.home.projectCategoryData
        : dictionary.home.projectCategorySoftware,
    image: project.image,
    href: `/${locale}/projects/${project.slug}`,
  }));
  const categoryLinks = [
    { label: dictionary.nav.softwareProjects, href: `/${locale}/projects/software-engineering` },
    { label: dictionary.nav.dataProjects, href: `/${locale}/projects/data-science` },
  ];
  return (
    <>
    <PointBustTemplate
      locale={locale}
      portrait="/images/nafis-portrait.png"
      headline={"M NAFIS\nFAKHRUDIN"}
      name="M Nafis Fakhrudin"
      email={dictionary.contact.email}
      heroAction={{ label: dictionary.home.viewExperience, href: "#experience" }}
      projects={bustProjects as [(typeof bustProjects)[number], (typeof bustProjects)[number], ...(typeof bustProjects)[number][]]}
      categoryLinks={categoryLinks as [typeof categoryLinks[number], typeof categoryLinks[number]]}
      experience={dictionary.home}
    />
    <main>
        <HomeReveal />
        <HorizontalScrollSections>
          <div className="hscroll-panel">
            <HomeProjects projects={featuredProjects} locale={locale} copy={dictionary.home} categoryLinks={categoryLinks} />
          </div>
          <div className="hscroll-panel">
            <HomeProcess copy={dictionary.home} />
          </div>
        </HorizontalScrollSections>
        <HorizontalScrollSections>
          <div className="hscroll-panel">
            <HomeAchievements copy={dictionary.home} />
          </div>
          <div className="hscroll-panel">
            <div id="contact">
              <Contact copy={dictionary.contact} />
            </div>
          </div>
        </HorizontalScrollSections>
    </main>
    <HomeFooter locale={locale} copy={dictionary.home} email={dictionary.contact.email} name="M Nafis Fakhrudin" />
    </>
  );
}
