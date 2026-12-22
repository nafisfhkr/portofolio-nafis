import type { Project, ProjectCategory } from "@/types/portfolio";

export const projects: readonly Project[] = [
  {
    slug: "bantuin-mobile-app",
    categories: ["software-engineering"],
    status: "prototype",
    featured: true,
    tech: ["Flutter", "Firebase", "Agile/Scrum"],
    image: "/foto-bantuin.svg",
    sourceVisibility: "public",
    links: [
      {
        label: { id: "GitHub", en: "GitHub" },
        href: "https://github.com/nafisfhkr/E-commerce-Bantuin",
        type: "repository",
      },
      {
        label: { id: "Unduh APK", en: "Download APK" },
        href: "https://drive.google.com/drive/folders/1O7amuxjMpg6or9LgcJz5A2iPEybjn60r?usp=sharing",
        type: "download",
      },
      {
        label: { id: "Tonton demo", en: "Watch demo" },
        href: "https://res.cloudinary.com/dzysppoun/video/upload/Demo_Aplikasi_Bantuin_1_eowaz5.mp4",
        type: "demo",
      },
    ],
    content: {
      id: {
        title: "Bantuin Mobile App",
        summary:
          "Aplikasi mobile yang menghubungkan pelanggan dengan penyedia jasa perbaikan kendaraan dan barang elektronik.",
        problem:
          "Pelanggan membutuhkan cara untuk menemukan penyedia jasa perbaikan kendaraan dan elektronik.",
        approach:
          "Mengembangkan aplikasi e-commerce mobile menggunakan Flutter dan Firebase dalam proses kerja Agile/Scrum.",
        role: "Scrum Master & Flutter Developer",
      },
      en: {
        title: "Bantuin Mobile App",
        summary:
          "A mobile app connecting customers with vehicle and electronics repair service providers.",
        problem:
          "Customers need a way to find service providers for vehicle and electronics repairs.",
        approach:
          "Built a mobile e-commerce application with Flutter and Firebase using an Agile/Scrum workflow.",
        role: "Scrum Master & Flutter Developer",
      },
    },
  },
  {
    slug: "ternak-siaga",
    categories: ["software-engineering", "data-science"],
    status: "prototype",
    featured: true,
    tech: ["Next.js", "FastAPI", "PostgreSQL", "OR-Tools"],
    image: "/images/ternak-siaga.png",
    sourceVisibility: "public",
    links: [
      {
        label: { id: "Demo langsung", en: "Live demo" },
        href: "https://ternak-siaga-five.vercel.app/",
        type: "demo",
      },
      {
        label: { id: "GitHub", en: "GitHub" },
        href: "https://github.com/nafisfhkr/ternak-siaga",
        type: "repository",
      },
    ],
    content: {
      id: {
        title: "TernakSiaga",
        summary:
          "Aplikasi pendukung keputusan untuk alokasi agregat logistik evakuasi sapi pada skenario aktivitas gunung api, dilengkapi pemantauan MAGMA, verifikasi bukti, dan mesin optimasi rencana.",
        problem:
          "Koordinasi logistik evakuasi ternak membutuhkan pengelolaan inventaris, verifikasi bukti, serta perhitungan alokasi agregat yang terstruktur saat memantau aktivitas gunung api.",
        approach:
          "Membangun frontend Next.js dan backend FastAPI dengan PostgreSQL (Supabase), pemrosesan geospasial Shapely, serta solver OR-Tools untuk menyusun rencana evakuasi berlabel SIMULATION dengan alur persetujuan petugas.",
      },
      en: {
        title: "TernakSiaga",
        summary:
          "A decision-support application for aggregate cattle evacuation logistics during volcanic activity, featuring MAGMA monitoring, evidence verification, and a plan optimization engine.",
        problem:
          "Coordinating livestock evacuation logistics requires structured inventory management, evidence verification, and aggregate allocation planning alongside volcanic activity monitoring.",
        approach:
          "Built a Next.js frontend and FastAPI backend with PostgreSQL (Supabase), Shapely geospatial processing, and an OR-Tools solver to generate SIMULATION-labeled evacuation plans with staff approval workflows.",
      },
    },
  },
  {
    slug: "farmer-creditworthiness",
    categories: ["data-science"],
    tech: ["Python", "NumPy", "Streamlit"],
    image: "/Prediksi modal petani.webp",
    sourceVisibility: "public",
    links: [
      {
        label: { id: "GitHub", en: "GitHub" },
        href: "https://github.com/nafisfhkr/native-ahp-knn-implementation",
        type: "repository",
      },
      {
        label: { id: "Demo langsung", en: "Live demo" },
        href: "https://native-ahp-knn-implementation-yexhd83eertcjtqoc7q6kz.streamlit.app/",
        type: "demo",
      },
    ],
    content: {
      id: {
        title: "Farmer Creditworthiness System",
        summary:
          "Sistem penilaian kelayakan kredit petani menggunakan pendekatan Hybrid AHP-KNN.",
        problem:
          "Mendukung proses penilaian kelayakan kredit untuk pemohon dari sektor pertanian.",
        approach:
          "Menerapkan Hybrid AHP-KNN yang dibangun secara native menggunakan Python dan NumPy.",
        role: "Algorithm Developer",
      },
      en: {
        title: "Farmer Creditworthiness System",
        summary:
          "A farmer creditworthiness assessment system using a Hybrid AHP-KNN approach.",
        problem:
          "Support the creditworthiness assessment process for applicants in the agricultural sector.",
        approach:
          "Implemented a native Hybrid AHP-KNN approach with Python and NumPy.",
        role: "Algorithm Developer",
      },
    },
  },
  {
    slug: "smart-matching-budget-optimization",
    categories: ["software-engineering", "data-science"],
    featured: true,
    tech: ["Python", "Laravel", "Next.js"],
    image: "/images/fluensy.png",
    sourceVisibility: "public",
    links: [
      {
        label: { id: "Demo langsung", en: "Live website" },
        href: "https://fluensy.web.id/",
        type: "demo",
      },
      {
        label: { id: "Repo data science", en: "Data Science repository" },
        href: "https://github.com/nafisfhkr/Capstone-Project-Data-Science---CC26-PSU142",
        type: "repository",
      },
      {
        label: { id: "Repo aplikasi Fluensy", en: "Fluensy application repository" },
        href: "https://github.com/nafisfhkr/Project-Fluensy-Capstone",
        type: "repository",
      },
    ],
    content: {
      id: {
        title: "Fluensy — Smart-Matching Influencer & Optimasi Budget",
        summary:
          "Platform analitik dan manajemen kampanye influencer berbasis AI untuk membantu UMKM menghindari fake followers, memilih kreator yang tepat, dan memaksimalkan ROI.",
        problem:
          "UMKM dan brand sering kesulitan menilai kualitas audiens dari fake followers, mensimulasikan alokasi anggaran promosi, serta mengukur ROI kampanye secara terintegrasi.",
        approach:
          "Menggabungkan AI Influencer Matching, simulasi optimasi budget, analisis insight audiens, serta pelacakan performa dan pembayaran real-time dalam platform web Fluensy.",
      },
      en: {
        title: "Fluensy — Influencer Smart-Matching & Budget Optimization",
        summary:
          "An AI-powered influencer analytics and campaign management platform helping SMEs avoid fake followers, pick relevant creators, and maximize campaign ROI.",
        problem:
          "SMEs and brands struggle to spot fake followers, simulate promotion budget allocation, and measure campaign ROI in one integrated workflow.",
        approach:
          "Combines AI Influencer Matching, a budget simulation engine, audience insight analytics, and real-time ROI and payment tracking inside the Fluensy web platform.",
      },
    },
  },
  {
    slug: "perlinsos-jatim-pipeline",
    categories: ["data-science"],
    tech: ["Python", "PostgreSQL", "ETL"],
    sourceVisibility: "private",
    links: [],
    content: {
      id: {
        title: "Perlinsos Jatim Pipeline",
        summary:
          "Studi kasus data engineering tentang pipeline ETL untuk mengolah data yang tersedia melalui API publik.",
        problem:
          "Data dari sumber publik perlu dikumpulkan dan dirapikan agar dapat digunakan untuk analisis.",
        approach:
          "Menggunakan pipeline ETL berbasis Python dan PostgreSQL untuk mengelola data pada tingkat umum.",
      },
      en: {
        title: "Perlinsos Jatim Pipeline",
        summary:
          "A data engineering case study about an ETL pipeline for data available through a public API.",
        problem:
          "Data from public sources needs to be collected and organized for analysis.",
        approach:
          "Uses a Python and PostgreSQL ETL pipeline to manage data at a high level.",
      },
    },
  },
  {
    slug: "asisten-artikel-generator",
    categories: ["software-engineering"],
    status: "prototype",
    tech: ["SvelteKit", "TypeScript"],
    sourceVisibility: "private",
    disclosures: ["simulated-data"],
    links: [],
    content: {
      id: {
        title: "Asisten Artikel Generator",
        summary:
          "Prototype asisten data-to-article untuk eksplorasi topik dan pencocokan dataset.",
        problem:
          "Menyusun ide artikel dari topik dan data yang relevan membutuhkan proses eksplorasi awal.",
        approach:
          "MVP menyediakan alur pencarian topik dan pencocokan dataset dengan data simulasi.",
      },
      en: {
        title: "Article Generator Assistant",
        summary:
          "A data-to-article assistant prototype for topic exploration and dataset matching.",
        problem:
          "Developing article ideas from relevant topics and data requires an initial exploration process.",
        approach:
          "The MVP provides topic discovery and dataset-matching flows using simulated data.",
      },
    },
  },
];

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return projects.filter((project) => project.categories.includes(category));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}
