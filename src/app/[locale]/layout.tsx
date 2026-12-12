import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Navbar from "../../components/Navbar";
import ChatWidget from "../../components/ChatWidget";
import LenisProvider from "../../components/providers/LenisProvider";
import { isLocale } from "../../lib/i18n/config";
import { getDictionary } from "../../lib/i18n/get-dictionary";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "M Nafis Fakhrudin — Software Engineering & Data Science",
    template: "%s | M Nafis Fakhrudin",
  },
  description:
    "Portfolio of M Nafis Fakhrudin, a Software Engineering student and Data Science intern.",
  alternates: {
    languages: {
      id: "/id",
      en: "/en",
    },
  },
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);

  return (
    <html lang={locale}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0c] text-[#f1f0f4]`}
      >
        <LenisProvider>
          <Navbar locale={locale} copy={dictionary.nav} />
          {children}
          <ChatWidget key={locale} locale={locale} copy={dictionary.chat} />
        </LenisProvider>
      </body>
    </html>
  );

}
