import type { DictionaryShape } from "./id";

export const en = {
  home: {
    viewExperience: "View experience",
    experienceEyebrow: "Two fields, one way of thinking",
    experienceTitle: "Experience in two fields.",
    experienceIntro: "I build applications and work with data through two complementary internships.",
    internships: [
      {
        role: "Software Engineer Intern",
        organization: "PT Mudapedia Digital Indonesia",
        period: "Feb–May 2026",
        contribution: "Developed web application features and REST API integrations with Next.js, TypeScript, Supabase, and PostgreSQL; collaborated through Agile sprints and code reviews.",
        caseStudyLabel: "Explore software projects",
        href: "/projects/software-engineering",
      },
      {
        role: "Data Scientist Intern",
        organization: "Social Economic Accelerator Lab (SEAL) · Diskominfo East Java project",
        period: "2026–present",
        contribution: "Supported regional indicator analysis, BPS/SIMDASI data processing automation, and a prototype data-driven AI article assistant.",
        caseStudyLabel: "View the Perlinsos case study",
        href: "/projects/perlinsos-jatim-pipeline",
      },
    ],
  },
  nav: {
    home: "Home",
    about: "About",
    resume: "Resume",
    skills: "Skills",
    projects: "Projects",
    contact: "Contact",
    softwareProjects: "Software Engineering",
    dataProjects: "Data Science & Data Engineering",
    languageLabel: "Choose language",
    toggleMenu: "Open navigation",
    closeMenu: "Close navigation",
  },
  hero: {
    role: "Software Engineering Student & Tech Enthusiast",
    resumeAction: "Download Resume",
    portraitAlt: "Portrait of M Nafis Fakhrudin",
    exploreProjects: "Explore projects",
  },
  about: {
    title: "About Me",
    introduction:
      "I am a final-year Informatics Engineering student (GPA: 3.72/4.00) and a Software Engineer Intern.",
    focus:
      "My focus has two main pillars: building production-scale applications with Next.js, TypeScript, and Flutter, and analyzing and processing data with Python and machine learning algorithms. I believe good code architecture matters as much as a smart algorithm.",
    achievement:
      "Outside coding, I have led a team as a Scrum Master and received second place in the Unique Innovation category at the 2025 KMIPN VII national competition.",
    gpaLabel: "Current GPA",
    awardLabel: "2nd Place, KMIPN Innovation",
  },
  resume: {
    experienceTitle: "Experience",
    educationTitle: "Education",
    skillsTitle: "Skills",
    experience: [
      {
        title: "Software Engineer Intern",
        company: "PT. Mudapedia Digital Indonesia",
        period: "Feb 2026 - May 2026",
        description:
          "Worked as a full-stack engineer, building responsive UI and RESTful API integrations with Next.js, TypeScript, Supabase, and PostgreSQL.",
      },
      {
        title: "Data Scientist Trainee",
        company: "DBS Foundation Coding Camp",
        period: "Feb 2026 - Present",
        description:
          "Taking part in intensive Data Science training and building an AI capstone: an influencer smart-matching and budget optimization platform for small businesses.",
      },
      {
        title: "Mobile Developer & Scrum Master",
        company: "Bantuin Mobile App",
        period: "Jan 2025 - Present",
        description:
          "Led a five-person Agile team and developed the mobile frontend with Flutter and Firebase.",
      },
      {
        title: "Algorithm Developer",
        company: "Farmer Credit System",
        period: "Dec 2025",
        description:
          "Designed a native Hybrid AHP-KNN model with Python and NumPy for farmer credit assessment.",
      },
    ],
    education: [
      {
        school: "Politeknik Negeri Banyuwangi",
        degree: "Applied Bachelor's in Software Engineering Technology",
        period: "2023 - Present",
        description: "Focused on Software Engineering, with a current GPA of 3.72/4.00.",
      },
      {
        school: "SMAN 1 Ngronggot",
        degree: "Natural Sciences",
        period: "2020 - 2023",
        description: "Upper secondary education focused on the natural sciences.",
      },
    ],
    skillCategories: [
      {
        name: "Data Science & ML",
        items: ["Python", "Pandas", "Scikit-Learn", "Streamlit"],
      },
      {
        name: "Full-Stack Web Development",
        items: [
          "Next.js",
          "TypeScript",
          "Node.js",
          "Laravel",
          "PostgreSQL",
          "MongoDB",
          "Supabase",
          "MySQL",
        ],
      },
      {
        name: "Mobile Development",
        items: ["Flutter", "Dart", "Firebase", "REST API"],
      },
    ],
  },
  skills: {
    title: "Tools & Technologies",
    description: "Technologies I use to build digital solutions.",
  },
  contact: {
    title: "Get in Touch",
    introduction:
      "Have an interesting idea or want to collaborate? I am open to discussing software development or machine learning.",
    emailLabel: "Email",
    email: "nafisfakhru@email.com",
    locationLabel: "Location",
    location: "East Java, Indonesia",
    nameLabel: "Your Name",
    namePlaceholder: "Full name",
    emailFieldLabel: "Email Address",
    emailPlaceholder: "name@example.com",
    subjectLabel: "Subject",
    subjectPlaceholder: "Project inquiry",
    messageLabel: "Message",
    messagePlaceholder: "Tell me about your project...",
    sending: "Sending...",
    send: "Send Message",
    success: "Message sent successfully. Thank you!",
    error: "Message could not be sent. Please try again.",
  },
  footer: {
    description:
      "Informatics student and software developer focused on building impactful digital solutions across mobile, web, and AI engineering.",
    navigationTitle: "Navigation",
    connectTitle: "Connect",
    rights: "All rights reserved.",
    builtWith: "Built with",
    backToTop: "Back to top",
  },
  chat: {
    greeting: "Hello! I am Nafis's virtual assistant. How can I help you with this portfolio?",
    welcome: "Hi! Ask me something about Nafis.",
    open: "Open chat",
    close: "Close chat",
    online: "Online",
    typing: "Typing...",
    inputPlaceholder: "Ask something...",
    send: "Send message",
    connectionError: "Sorry, the connection was interrupted.",
  },
  projects: {
    title: "Selected projects",
    homeDescription: "A selection of case studies across my Software Engineering and Data Science work.",
    exploreProjects: "Explore projects",
    softwareTitle: "Software Engineering Projects",
    softwareDescription:
      "A collection of mobile, web, and software system development projects.",
    dataTitle: "Data Science & Data Engineering Projects",
    dataDescription:
      "A collection of data analysis, machine learning, and data engineering projects.",
    selectedWork: "Selected work",
    caseStudyDescription: "A case study of the problem, approach, and contribution behind this project.",
    viewCaseStudy: "View case study",
    backToProjects: "Back to projects",
    problem: "Problem",
    approach: "Approach",
    role: "Role",
    technologies: "Technologies",
    links: "Project links",
    outcome: "Outcome and learning",
    completed: "Completed",
    inProgress: "In progress",
    sourcePrivate: "Source code is private",
    prototype: "MVP / Prototype",
    simulatedData: "Uses simulated data.",
    empty: "There are no projects in this category yet.",
  },
} satisfies DictionaryShape;
