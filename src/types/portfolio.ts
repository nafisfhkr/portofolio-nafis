import type { Locale } from "@/lib/i18n/config";

export type ProjectCategory = "software-engineering" | "data-science";
export type ProjectStatus = "completed" | "in-progress" | "prototype";
export type SourceVisibility = "public" | "private";
export type ProjectLinkType = "repository" | "demo" | "download";
export type ProjectDisclosure = "simulated-data";

export interface ProjectLink {
  label: Record<Locale, string>;
  href: string;
  type: ProjectLinkType;
}

export interface ProjectCopy {
  title: string;
  summary: string;
  problem: string;
  approach: string;
  role?: string;
  outcome?: string;
}

export interface Project {
  slug: string;
  categories: readonly ProjectCategory[];
  status?: ProjectStatus;
  featured?: boolean;
  tech: readonly string[];
  image?: string;
  sourceVisibility: SourceVisibility;
  disclosures?: readonly ProjectDisclosure[];
  links: readonly ProjectLink[];
  content: Record<Locale, ProjectCopy>;
}
