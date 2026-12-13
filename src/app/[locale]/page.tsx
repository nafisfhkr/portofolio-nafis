import { notFound } from "next/navigation";
import Contact from "@/components/sections/Contact";
import HomeExperience from "@/components/home/HomeExperience";
import "@/components/home/HomeSection.css";
import PointBustTemplate from "@/components/ui/point-bust-template";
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
  return (
    <>
    <PointBustTemplate
      locale={locale}
      portrait="/images/nafis-portrait.png"
      headline={"M NAFIS\nFAKHRUDIN"}
      name="M Nafis Fakhrudin"
      email={dictionary.contact.email}
      heroAction={{ label: dictionary.home.viewExperience, href: "#experience" }}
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
    />
    <main>
        <HomeExperience copy={dictionary.home} locale={locale} />
        <div id="contact">
          <Contact copy={dictionary.contact} />
        </div>
    </main>
    </>
  );
}
