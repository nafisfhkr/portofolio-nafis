import * as React from "react"
import {
  siApacheairflow,
  siFirebase,
  siFlutter,
  siLaravel,
  siMetabase,
  siMongodb,
  siNextdotjs,
  siPandas,
  siPostgresql,
  siPython,
  siScikitlearn,
  siStreamlit,
  siSupabase,
  siSvelte,
  siTypescript,
  type SimpleIcon,
} from "simple-icons"

export type TechId =
  | "nextjs"
  | "sveltekit"
  | "typescript"
  | "laravel"
  | "flutter"
  | "postgresql"
  | "mongodb"
  | "supabase"
  | "firebase"
  | "python"
  | "pandas"
  | "scikitlearn"
  | "airflow"
  | "metabase"
  | "streamlit"

export type TechItem = {
  id: TechId
  label: string
  color: string
}

export type TechStackGroup = {
  id: "software" | "data"
  label: { id: string; en: string }
  items: TechItem[]
}

const ICONS: Record<TechId, SimpleIcon> = {
  nextjs: siNextdotjs,
  sveltekit: siSvelte,
  typescript: siTypescript,
  laravel: siLaravel,
  flutter: siFlutter,
  postgresql: siPostgresql,
  mongodb: siMongodb,
  supabase: siSupabase,
  firebase: siFirebase,
  python: siPython,
  pandas: siPandas,
  scikitlearn: siScikitlearn,
  airflow: siApacheairflow,
  metabase: siMetabase,
  streamlit: siStreamlit,
}

export const TECH_STACK_GROUPS: TechStackGroup[] = [
  {
    id: "software",
    label: { id: "Software Engineering", en: "Software Engineering" },
    items: [
      { id: "nextjs", label: "Next.js", color: "#f3f2f6" },
      { id: "sveltekit", label: "SvelteKit", color: `#${siSvelte.hex}` },
      { id: "typescript", label: "TypeScript", color: `#${siTypescript.hex}` },
      { id: "laravel", label: "Laravel", color: `#${siLaravel.hex}` },
      { id: "flutter", label: "Flutter", color: "#54c5f8" },
      { id: "postgresql", label: "PostgreSQL", color: "#699eca" },
      { id: "mongodb", label: "MongoDB", color: `#${siMongodb.hex}` },
      { id: "supabase", label: "Supabase", color: `#${siSupabase.hex}` },
      { id: "firebase", label: "Firebase", color: "#ffca28" },
    ],
  },
  {
    id: "data",
    label: { id: "Data Science & Engineering", en: "Data Science & Engineering" },
    items: [
      { id: "python", label: "Python", color: "#ffd43b" },
      { id: "pandas", label: "Pandas", color: "#c7aaf3" },
      { id: "scikitlearn", label: "Scikit-Learn", color: `#${siScikitlearn.hex}` },
      { id: "airflow", label: "Airflow", color: `#${siApacheairflow.hex}` },
      { id: "metabase", label: "Metabase", color: `#${siMetabase.hex}` },
      { id: "streamlit", label: "Streamlit", color: `#${siStreamlit.hex}` },
    ],
  },
]

export function TechIcon({ id, className }: { id: TechId; className?: string }) {
  const icon = ICONS[id]

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={16}
      height={16}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  )
}
