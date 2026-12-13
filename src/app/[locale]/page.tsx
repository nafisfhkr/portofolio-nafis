import { notFound } from "next/navigation";
import Contact from "@/components/sections/Contact";
import HomeExperience from "@/components/home/HomeExperience";
import HomeProjects from "@/components/home/HomeProjects";
import HomeProcess from "@/components/home/HomeProcess";
import HomeAbout from "@/components/home/HomeAbout";
import HomeFooter from "@/components/home/HomeFooter";
import "@/components/home/HomeSection.css";
import PointBustTemplate from "@/components/ui/point-bust-template";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getFeaturedProjects } from "@/data/projects";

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
      categoryLinks={categoryLinks as [typeof categoryLinks[number], typeof categoryLinks[number]]}
    />
    <main>
        <HomeExperience copy={dictionary.home} locale={locale} />
        <HomeProjects projects={getFeaturedProjects()} locale={locale} copy={dictionary.home} categoryLinks={categoryLinks} />
        <HomeProcess copy={dictionary.home} />
        <HomeAbout copy={dictionary.home} />
        <div id="contact">
          <Contact copy={dictionary.contact} />
        </div>
    </main>
    <HomeFooter locale={locale} copy={dictionary.home} email={dictionary.contact.email} name="M Nafis Fakhrudin" />
    </>
  );
}
