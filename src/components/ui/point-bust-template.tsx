"use client"

import * as React from "react"
import * as THREE from "three"
import NextImage from "next/image"
import type { Locale } from "@/lib/i18n/config"
import type { Dictionary } from "@/messages/id"
import { TECH_STACK_GROUPS, TechIcon } from "./TechStackIcons"

/* Adapted Point Bust template — an immersive portfolio stage with portrait-derived points.
   The supplied transparent portrait turns toward the pointer, and its points ripple. A giant
   pixel headline sits behind the bust and dithers away where the head crosses it.
   Scrolling drives one sticky stage:
     1. the headline blurs out and the screen pulls back into a dark frame on a pale page, while
        the original floating glass project cards fly in around the frame and a brief composer
        types itself;
     2. the cards fly back past the camera, the frame opens up again and the camera dollies into
        an extreme close-up of the face on the left, with the Software Engineer experience beside it;
     3. the head bursts into dust and re-forms on the right, with the Data Science experience
        beside it; then the remaining home sections follow.
   Scrolling back scrubs everything in reverse, and reduced motion gets a static experience
   list straight after the hero. The point cloud is derived from the supplied transparent
   portrait; only its alpha silhouette and image luminance are used. */

export type PointBustCard = { title: string; category: string; image?: string; href: string }
export type PointBustCategoryLink = { label: string; href: string }

export type PointBustTemplateProps = {
  /** Height of the sticky stage. A definite length, never a percentage. */
  height?: string
  /** The giant pixel headline. It splits at the space nearest its middle: around the bust on wide screens, onto two lines on phones. A "\n" picks the split. */
  headline: string
  name: string
  locale: Locale
  /** Contact address for every mailto link. */
  email?: string
  /** Point density in the portrait scene. */
  points?: number
  projects: [PointBustCard, PointBustCard, ...PointBustCard[]]
  categoryLinks: [PointBustCategoryLink, PointBustCategoryLink]
  experience: Dictionary["home"]
  heroAction: { label: string; href: string }
  portrait?: string
  className?: string
  style?: React.CSSProperties
}

const COPY = {
  id: {
    menu: "Buka menu", closeMenu: "Tutup menu", main: "Navigasi utama", localTime: "Waktu lokal", status: "Portfolio",
    sections: [{ id: "experience", label: "Pengalaman", note: "Magang di dua bidang" }, { id: "projects", label: "Proyek", note: "Studi kasus pilihan" }, { id: "process", label: "Proses", note: "Cara saya bekerja" }, { id: "about", label: "Tentang", note: "Latar dan arah karier" }, { id: "contact", label: "Kontak", note: "Mari terhubung" }],
    contact: "Hubungi saya", open: "Mahasiswa dan intern", folio: "Portfolio · Indonesia", role: "menghubungkan software engineering", role2: "dan data science.",
    workLabel: "Proyek pilihan", workTitle: "Belajar lewat", workTitle2: "membangun solusi.", openCase: "Buka studi kasus", categoryPrompt: "Jelajahi berdasarkan bidang", tools: ["Software", "Data", "Machine Learning"],
    overviewLabel: "Overview · Dua bidang", overviewTitle: "Dua bidang, satu cara berpikir.", overviewText: "Dari membangun aplikasi hingga mengolah data — saya belajar lewat masalah nyata.",
    overviewFocus: [{ title: "Software Engineering", note: "Aplikasi web & mobile, integrasi API, kolaborasi Agile." }, { title: "Data Science", note: "Analisis data, machine learning, dan pipeline data." }],
    compose: "Lihat proyek, pendekatan, dan teknologi yang saya gunakan.", toast: "Ringkasan proyek tersedia di sini.",
    processLabel: "Cara bekerja", processTitle: "Mulai dari masalah.", processTitle2: "Lalu uji pendekatannya.", processText: "Saya menggabungkan rekayasa software dengan analisis data untuk membangun dan menjelaskan solusi yang bisa digunakan.",
    processTags: ["Memahami masalah", "Eksplorasi", "Membangun", "Evaluasi"], approach: "Pendekatan saya", approachText: "Saya belajar dan bekerja melalui proyek nyata, iterasi, serta evaluasi hasil.", explore: "Lihat kategori proyek",
    buildLabel: "Fokus saat ini", buildTitle: "Software Engineering", buildTitle2: "dan Data Science.", buildText: "Saya mahasiswa tingkat akhir Rekayasa Perangkat Lunak dan Data Science Intern. Saya terus mengembangkan kemampuan aplikasi, analisis data, dan machine learning.",
    skills: ["Next.js", "TypeScript", "Python", "SQL", "Machine Learning", "PostgreSQL"], education: "Pendidikan dan pengalaman", educationText: "Pengalaman magang software engineering dan data science membentuk minat saya pada dua bidang ini.",
    contactTag: "Terbuka untuk berdiskusi", contactTitle: "Ada ide untuk dibangun?", contactTitle2: "Mari terhubung.", contactCTA: "Kirim pesan", footerSections: "Bagian", footerContact: "Kontak", backTop: "Kembali ke atas", language: "Bahasa",
  },
  en: {
    menu: "Open menu", closeMenu: "Close menu", main: "Main navigation", localTime: "Local time", status: "Portfolio",
    sections: [{ id: "experience", label: "Experience", note: "Internships in two fields" }, { id: "projects", label: "Projects", note: "Selected case studies" }, { id: "process", label: "Process", note: "How I work" }, { id: "about", label: "About", note: "Background and direction" }, { id: "contact", label: "Contact", note: "Get in touch" }],
    contact: "Contact me", open: "Student and intern", folio: "Portfolio · Indonesia", role: "connecting software engineering", role2: "and data science.",
    workLabel: "Selected projects", workTitle: "Learning by", workTitle2: "building solutions.", openCase: "Open case study", categoryPrompt: "Explore by discipline", tools: ["Software", "Data", "Machine Learning"],
    overviewLabel: "Overview · Two fields", overviewTitle: "Two fields, one way of thinking.", overviewText: "From building applications to making sense of data — I learn through real problems.",
    overviewFocus: [{ title: "Software Engineering", note: "Web & mobile apps, API integration, Agile collaboration." }, { title: "Data Science", note: "Data analysis, machine learning, and data pipelines." }],
    compose: "Explore projects, approaches, and technologies I use.", toast: "Project summaries are available here.",
    processLabel: "How I work", processTitle: "Start with the problem.", processTitle2: "Then test the approach.", processText: "I combine software engineering with data analysis to build and explain useful solutions.",
    processTags: ["Understand", "Explore", "Build", "Evaluate"], approach: "My approach", approachText: "I learn and work through real projects, iteration, and evaluation.", explore: "Browse project collections",
    buildLabel: "Current focus", buildTitle: "Software Engineering", buildTitle2: "and Data Science.", buildText: "I am a final-year Software Engineering student and a Data Science intern, growing my skills in applications, data analysis, and machine learning.",
    skills: ["Next.js", "TypeScript", "Python", "SQL", "Machine Learning", "PostgreSQL"], education: "Education and experience", educationText: "Internships in software engineering and data science have shaped my interest in both fields.",
    contactTag: "Open to a conversation", contactTitle: "Something to build?", contactTitle2: "Let's connect.", contactCTA: "Send a message", footerSections: "Sections", footerContact: "Contact", backTop: "Back to top", language: "Language",
  },
} as const

const useIso = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect

// #region scenes
/* Pure scroll choreography, lifted out and run by tests/point-bust-template.test.mjs.
   u is the scroll position in stage heights; the track is TRACK stage heights tall. */

export const TRACK = 6

export function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x
}

/** Progress of u through [a, b], eased in and out. */
export function seg(u: number, a: number, b: number): number {
  const t = clamp01((u - a) / (b - a))
  return t * t * (3 - 2 * t)
}

export type SceneState = {
  heroOut: number
  pull: number
  cards: number[]
  title: number
  dolly: number
  memory: number
  burst: number
  build: number
}

/** Everything the stage needs at scroll position u. */
export function scene(u: number): SceneState {
  const cards: number[] = []
  for (let i = 0; i < 7; i++) cards.push(seg(u, 0.9 + i * 0.07, 1.38 + i * 0.07) * (1 - seg(u, 2.3 + i * 0.035, 2.8 + i * 0.035)))
  return {
    heroOut: seg(u, 0.18, 0.7),
    pull: seg(u, 0.45, 1.15) * (1 - seg(u, 2.5, 3.1)),
    cards,
    title: seg(u, 0.85, 1.25) * (1 - seg(u, 2.25, 2.6)),
    dolly: seg(u, 2.65, 3.45),
    memory: clamp01((u - 3.05) / (4 - 3.05)),
    burst: seg(u, 3.85, 4.5),
    build: clamp01((u - 4.2) / (5 - 4.2)),
  }
}

/** Where a nav link sends the scroll, in stage heights. */

/** A 4x4 ordered-dither threshold in [0, 1). */
export function bayer(x: number, y: number): number {
  const m = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
  return (m[(y & 3) * 4 + (x & 3)] + 0.5) / 16
}

/** Split a headline into balanced lines: an explicit "\n" wins, else break at the space nearest the middle. */
export function headLines(text: string, narrow: boolean): string[] {
  if (!narrow) return [text.replace(/\n/g, " ")]
  if (text.includes("\n")) return text.split("\n")
  const mid = text.length / 2
  let best = -1
  for (let i = 0; i < text.length; i++) if (text[i] === " " && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i
  return best < 0 ? [text] : [text.slice(0, best), text.slice(best + 1)]
}

/** Grid stride that leaves about `target` points out of `masked` lit pixels. */
export function stride(masked: number, target: number): number {
  return Math.max(1, Math.sqrt(masked / Math.max(1, target)))
}

/** Translate for a scrolling text pane. It enters from below and settles with its top in view, then reads
    through any overflow. The last pane rests there; the others then leave at the top. */
export function paneY(t: number, paneH: number, contentH: number, rest: boolean): number {
  const from = paneH * 0.92
  const settle = contentH <= paneH ? (paneH - contentH) / 2 : 0
  const end = contentH <= paneH ? settle : paneH - contentH
  const gone = -contentH - 24
  const ease = (x: number) => x * x * (3 - 2 * x)
  const inEnd = rest ? 0.45 : 0.32
  const readEnd = rest ? 1 : 0.72
  if (t <= inEnd) return from + (settle - from) * (1 - Math.pow(1 - t / inEnd, 3))
  if (t <= readEnd) return settle + (end - settle) * ease((t - inEnd) / (readEnd - inEnd))
  return end + (gone - end) * Math.pow((t - readEnd) / (1 - readEnd), 2)
}
// #endregion

type HeadPose = { x: number; y: number; z: number; yaw: number; far: number }

function poses(size: string): { hero: HeadPose; left: HeadPose; right: HeadPose } {
  if (size === "s")
    return {
      hero: { x: 0, y: -0.46, z: 7.6, yaw: 0, far: 1 },
      left: { x: 0.12, y: 0.5, z: 6.5, yaw: 0.3, far: 0.6 },
      right: { x: -0.12, y: 0.5, z: 6.5, yaw: -0.3, far: 0.6 },
    }
  return {
    hero: { x: 0, y: -0.3, z: 5.6, yaw: 0, far: 1 },
    left: { x: -0.86, y: -0.12, z: 2.35, yaw: 0.38, far: 0.4 },
    right: { x: 0.86, y: -0.12, z: 2.35, yaw: -0.38, far: 0.4 },
  }
}

const VERT =
  "uniform mat4 uA;uniform mat4 uB;uniform float uBurst;uniform float uIntro;uniform float uTime;uniform float uRipple;" +
  "uniform float uSize;uniform float uAspect;uniform vec2 uView;uniform vec2 uPtr;attribute vec3 aRand;attribute float aShade;" +
  "varying float vA;varying float vS;varying float vM;" +
  "void main(){vec3 p=position;vec3 a=(uA*vec4(p,1.)).xyz;vec3 b=(uB*vec4(p,1.)).xyz;" +
  "float t=smoothstep(aRand.x*.42,.58+aRand.x*.42,uBurst);float k=sin(3.14159*t);" +
  "vec3 mid=mix(a,b,.5)+(aRand-.5)*vec3(3.4,2.4,2.2)+vec3(0.,.15,.4);" +
  "vec3 w=mix(mix(a,mid,t),mix(mid,b,t),t);" +
  "w+=vec3(sin(uTime*.8+aRand.y*40.),cos(uTime*.7+aRand.z*40.),0.)*.06*k;" +
  "float intro=smoothstep(aRand.y*.55,.45+aRand.y*.55,uIntro);" +
  "w+=(aRand-.5)*vec3(1.6,1.6,3.)*(1.-intro);" +
  "vec4 mv=viewMatrix*vec4(w,1.);vec4 cp=projectionMatrix*mv;" +
  "vec2 nd=cp.xy/cp.w;vec2 dd=(nd-uPtr)*vec2(uAspect,1.);float d=length(dd);" +
  "float push=uRipple*exp(-d*d/.02)*(1.-k);float wave=1.+.45*sin(d*48.-uTime*6.5);" +
  "if(d>.0001){nd+=dd/d*vec2(1./uAspect,1.)*push*.075*wave;}" +
  "float pitch=uSize/-mv.z/.74;nd+=(aRand.zx-.5)*1.3*pitch*(1.-smoothstep(1.5,2.4,pitch))/uView;" +
  "cp.xy=nd*cp.w;gl_Position=cp;" +
  "gl_PointSize=max(1.,pitch*mix(.86,.74,smoothstep(1.5,2.4,pitch))*(1.-.5*k));" +
  "vA=smoothstep(-1.,-.62,p.y)*intro*(1.-.45*k)*(1.-push*.55)*mix(.6,1.,smoothstep(1.5,2.4,pitch));vS=aShade;" +
  "vM=.5+.5*sin(uTime*.5+p.y*1.7+p.x*.9);}"

const FRAG =
  "uniform vec3 uC1;uniform vec3 uC2;varying float vA;varying float vS;varying float vM;" +
  "void main(){gl_FragColor=vec4(mix(uC1,uC2,vM)*(.22+.95*vS),vA);}"

type Cells = { cols: number; rows: number; on: Uint8Array }

// #region glyphs
/* A hand-drawn bitmap face for the headline: condensed capitals, one cell per stroke, ten rows tall
   (the comma drops one row below). An unknown character becomes a narrow gap. */
const GLYPHS: Record<string, string> = { "A": "..##../.#..#./.#..#./#....#/#....#/######/#....#/#....#/#....#/#....#", "B": "#####./#....#/#....#/#....#/#####./#....#/#....#/#....#/#....#/#####.", "C": ".####./#....#/#...../#...../#...../#...../#...../#...../#....#/.####.", "D": "####../#...#./#....#/#....#/#....#/#....#/#....#/#....#/#...#./####..", "E": "######/#...../#...../#...../#####./#...../#...../#...../#...../######", "F": "######/#...../#...../#...../#####./#...../#...../#...../#...../#.....", "G": ".####./#....#/#...../#...../#..###/#....#/#....#/#....#/#....#/.####.", "H": "#....#/#....#/#....#/#....#/######/#....#/#....#/#....#/#....#/#....#", "I": "#/#/#/#/#/#/#/#/#/#", "J": ".....#/.....#/.....#/.....#/.....#/.....#/.....#/#....#/#....#/.####.", "K": "#....#/#...#./#..#../#.#.../##..../##..../#.#.../#..#../#...#./#....#", "L": "#...../#...../#...../#...../#...../#...../#...../#...../#...../######", "M": "#....#/##..##/#.##.#/#.##.#/#....#/#....#/#....#/#....#/#....#/#....#", "N": "#....#/##...#/##...#/#.#..#/#.#..#/#..#.#/#..#.#/#...##/#...##/#....#", "O": ".####./#....#/#....#/#....#/#....#/#....#/#....#/#....#/#....#/.####.", "P": "#####./#....#/#....#/#....#/#####./#...../#...../#...../#...../#.....", "Q": ".####./#....#/#....#/#....#/#....#/#....#/#....#/#..#.#/#...#./.###.#", "R": "#####./#....#/#....#/#....#/#####./#.#.../#..#../#...#./#....#/#....#", "S": ".####./#....#/#...../#...../.####./.....#/.....#/.....#/#....#/.####.", "T": "#####/..#../..#../..#../..#../..#../..#../..#../..#../..#..", "U": "#....#/#....#/#....#/#....#/#....#/#....#/#....#/#....#/#....#/.####.", "V": "#....#/#....#/#....#/#....#/#....#/.#..#./.#..#./.#..#./..##../..##..", "W": "#....#/#....#/#....#/#....#/#....#/#.##.#/#.##.#/##..##/##..##/#....#", "X": "#....#/#....#/.#..#./.#..#./..##../..##../.#..#./.#..#./#....#/#....#", "Y": "#...#/#...#/.#.#./.#.#./..#../..#../..#../..#../..#../..#..", "Z": "######/.....#/....#./....#./...#../..#.../.#..../.#..../#...../######", "0": ".####./#....#/#...##/#..#.#/#..#.#/#.#..#/#.#..#/##...#/#....#/.####.", "1": ".#./##./.#./.#./.#./.#./.#./.#./.#./###", "2": ".####./#....#/.....#/.....#/....#./...#../..#.../.#..../#...../######", "3": ".####./#....#/.....#/.....#/..###./.....#/.....#/.....#/#....#/.####.", "4": "....#./...##./..#.#./.#..#./#...#./######/....#./....#./....#./....#.", "5": "######/#...../#...../#####./.....#/.....#/.....#/.....#/#....#/.####.", "6": ".####./#...../#...../#####./#....#/#....#/#....#/#....#/#....#/.####.", "7": "######/.....#/....#./....#./...#../...#../..#.../..#.../..#.../..#...", "8": ".####./#....#/#....#/#....#/.####./#....#/#....#/#....#/#....#/.####.", "9": ".####./#....#/#....#/#....#/#....#/.#####/.....#/.....#/.....#/.####.", ",": "../../../../../../../../.#/.#/#.", ".": "./././././././././#", "'": "#/#/#", "!": "#/#/#/#/#/#/#/./#/#", "?": ".####./#....#/.....#/....#./...#../..#.../..#.../....../..#.../..#...", "-": "..../..../..../..../..../####", "&": ".##.../#..#../#..#../.##.../.##..#/#..#.#/#...#./#...#./#..#.#/.##..#" }

/** Lays a line of text out as cells: two cells between glyphs, three for a space. */
function layoutLine(text: string): Cells {
  const rows = 11
  const parts: string[][] = []
  for (const ch of text.toUpperCase()) parts.push(ch === " " ? ["..."] : (GLYPHS[ch] || "..").split("/"))
  const cols = Math.max(1, parts.reduce((n, g, i) => n + g[0].length + (i ? 2 : 0), 0))
  const on = new Uint8Array(cols * rows)
  let x0 = 0
  parts.forEach((g, i) => {
    if (i) x0 += 2
    g.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) if (row[x] === "#") on[y * cols + x0 + x] = 1
    })
    x0 += g[0].length
  })
  return { cols, rows, on }
}
// #endregion

function cell(i: number): number {
  const s = Math.sin(i * 12.9898) * 43758.5453
  return s - Math.floor(s)
}

export default function PointBustTemplate({
  height = "100svh",
  headline,
  name,
  locale,
  email,
  points = 26000,
  projects,
  categoryLinks,
  experience,
  heroAction,
  portrait,
  className,
  style,
}: PointBustTemplateProps) {
  const rootRef = React.useRef(null as HTMLDivElement | null)
  const trackRef = React.useRef(null as HTMLDivElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const glRef = React.useRef(null as HTMLCanvasElement | null)
  const clipRef = React.useRef(null as HTMLDivElement | null)
  const headRef = React.useRef(null as HTMLCanvasElement | null)
  const heroRef = React.useRef(null as HTMLDivElement | null)
  const frameRef = React.useRef(null as HTMLDivElement | null)
  const memRef = React.useRef(null as HTMLDivElement | null)
  const buildRef = React.useRef(null as HTMLDivElement | null)
  const placeholderHeadRef = React.useRef(null as HTMLDivElement | null)
  const fallbackHeadlineRef = React.useRef(null as HTMLDivElement | null)
  const [clock, setClock] = React.useState("--:--:--")
  const copy = COPY[locale]
  const projectItems = projects.slice(0, 3)
  const typedPhrase = copy.compose
  const [typed, setTyped] = React.useState(0)
  const typingRef = React.useRef({ on: false, timer: 0 })
  const [portraitFailed, setPortraitFailed] = React.useState(false)
  const [webglFailed, setWebglFailed] = React.useState(false)
  const [menu, setMenu] = React.useState(false)
  const menuRef = React.useRef(null as HTMLDivElement | null)
  const menuBtnRef = React.useRef(null as HTMLButtonElement | null)
  const menuId = "pb-menu"
  const mailto = "mailto:" + email

  React.useEffect(() => {
    let f: Intl.DateTimeFormat
    try {
      f = new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
    } catch {
      f = new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
    }
    const tick = () => setClock(f.format(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [locale])

  const startTyping = React.useCallback((on: boolean) => {
    const t = typingRef.current
    if (t.on === on) return
    t.on = on
    window.clearInterval(t.timer)
    if (!on) {
      setTyped(0)
      return
    }
    let n = 0
    t.timer = window.setInterval(() => {
      n++
      setTyped(n)
      if (n >= typedPhrase.length) window.clearInterval(t.timer)
    }, 38)
  }, [typedPhrase.length])

  useIso(() => {
    const root = rootRef.current!
    const track = trackRef.current!
    const stage = stageRef.current!
    const canvas = glRef.current!
    const clip = clipRef.current!
    const hcan = headRef.current!
    const hero = heroRef.current!
    const frame = frameRef.current!
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let W = 1
    let H = 1
    let sz = "l"
    let k = 1
    let disposed = false

    // ---- WebGL -----------------------------------------------------------------------------------
    let renderer: THREE.WebGLRenderer | null = null
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" })
    } catch {
      renderer = null
      setWebglFailed(true)
    }
    const scene3 = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(28, 1, 0.05, 60)
    const uniforms = {
      uA: { value: new THREE.Matrix4() },
      uB: { value: new THREE.Matrix4() },
      uBurst: { value: 0 },
      uIntro: { value: reduce ? 1 : 0 },
      uTime: { value: 0 },
      uRipple: { value: 0 },
      uSize: { value: 4 },
      uAspect: { value: 1 },
      uView: { value: new THREE.Vector2(1, 1) },
      uPtr: { value: new THREE.Vector2(9, 9) },
      uC1: { value: new THREE.Color("#e3ea8c") },
      uC2: { value: new THREE.Color("#d6c6fb") },
    }
    const material = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending })
    const geometry = new THREE.BufferGeometry()
    const cloud = new THREE.Points(geometry, material)
    cloud.frustumCulled = false
    scene3.add(cloud)
    let spacing = 0.01
    let loaded = false
    let introAt = 0

    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      if (disposed) return
      setPortraitFailed(false)
      const c = document.createElement("canvas")
      c.width = img.naturalWidth
      c.height = img.naturalHeight
      const g = c.getContext("2d", { willReadFrequently: true })!
      g.drawImage(img, 0, 0)
      const d = g.getImageData(0, 0, c.width, c.height).data
      let lit = 0
      for (let i = 3; i < d.length; i += 4) if (d[i] > 127) lit++
      // the count follows the stage height, so the hero's points sit about 2.5 px apart at any size
      const sh = stage.getBoundingClientRect().height || window.innerHeight
      const want = Math.round(points * Math.max(0.3, Math.min(1.6, (sh / 900) ** 2)) * (window.innerWidth < 700 ? 0.8 : 1))
      const st = stride(lit, want)
      const pos: number[] = []
      const rnd: number[] = []
      const shade: number[] = []
      const ih = c.height
      let n = 0
      for (let gy = 0; gy < c.height; gy += st)
        for (let gx = 0; gx < c.width; gx += st) {
          const i = (Math.floor(gy) * c.width + Math.floor(gx)) * 4
          if (d[i + 3] < 128) continue
          const luminance = (d[i] * 0.2126 + d[i + 1] * 0.7152 + d[i + 2] * 0.0722) / 255
          pos.push(((gx - c.width / 2) / ih) * 2, (-(gy - ih / 2) / ih) * 2, (luminance - 0.5) * 0.4)
          rnd.push(cell(n * 3 + 1), cell(n * 3 + 2), cell(n * 3 + 3))
          shade.push(luminance)
          n++
        }
      spacing = (st / ih) * 2
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
      geometry.setAttribute("aRand", new THREE.Float32BufferAttribute(rnd, 3))
      geometry.setAttribute("aShade", new THREE.Float32BufferAttribute(shade, 1))
      loaded = true
      introAt = performance.now()
      root.dataset.points = String(n)
      root.dataset.ready = ""
    }
    img.onerror = () => {
      if (!disposed) setPortraitFailed(true)
      root.dataset.ready = ""
    }
    if (portrait) img.src = portrait
    // the chrome fades in after the points start to gather, or after a moment if the bust is slow
    const readyTimer = window.setTimeout(() => (root.dataset.ready = ""), 2600)

    // ---- pixel headline -------------------------------------------------------------------------------
    const hg = hcan.getContext("2d")!
    let lines: Cells[] = []
    let narrow = false
    let split = false
    const rest = { x: 0, y: 0, r: 0 }
    const buildLines = () => {
      narrow = sz === "s"
      // on wide screens the line parts around the face: the first words to its left, the rest to its right
      const parts = headLines(headline, true)
      split = !narrow && parts.length === 2
      lines = parts.map(layoutLine)
    }

    // ---- layout ------------------------------------------------------------------------------------------
    const resize = () => {
      const r = stage.getBoundingClientRect()
      W = Math.max(1, r.width)
      H = Math.max(1, r.height)
      sz = W < 700 && H > W * 0.9 ? "s" : W < 1100 ? "m" : "l"
      k = Math.max(0.6, Math.min(1.15, Math.min(W / 1440, H / 900)))
      root.style.setProperty("--pb-k", k.toFixed(3))
      root.dataset.size = sz
      if (H < 560) root.dataset.short = ""
      else delete root.dataset.short
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      renderer?.setPixelRatio(dpr)
      renderer?.setSize(W, H, false)
      hcan.width = Math.round(W * dpr)
      hcan.height = Math.round(H * dpr)
      buildLines()
    }

    // ---- pointer -----------------------------------------------------------------------------------
    const ptr = { x: 0, y: 0, inside: false, energy: 0, lx: 0, ly: 0 }
    const look = { yaw: 0, pitch: 0 }
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      ptr.energy = Math.min(1.6, ptr.energy + Math.hypot(x - ptr.lx, y - ptr.ly) / 260)
      ptr.lx = x
      ptr.ly = y
      ptr.x = x
      ptr.y = y
      ptr.inside = true
    }
    const onLeave = () => {
      ptr.inside = false
    }
    stage.addEventListener("pointermove", onMove)
    stage.addEventListener("pointerleave", onLeave)

    // ---- frame loop ----------------------------------------------------------------------------------
    let uS = -1
    let last = performance.now()
    let raf = 0
    let visible = true
    const tmp = { m: new THREE.Matrix4(), r: new THREE.Matrix4(), e: new THREE.Euler(), v: new THREE.Vector3() }
    const headMatrix = (p: HeadPose, out: THREE.Matrix4) => {
      const pivot = 0.25
      tmp.e.set(look.pitch * (0.35 + 0.65 * p.far), p.yaw + look.yaw * (0.35 + 0.65 * p.far), 0, "YXZ")
      tmp.r.makeRotationFromEuler(tmp.e)
      out.makeTranslation(p.x, p.y + pivot, 0).multiply(tmp.r).multiply(tmp.m.makeTranslation(0, -pivot, 0))
    }
    const mix = (a: HeadPose, b: HeadPose, t: number): HeadPose => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t, yaw: a.yaw + (b.yaw - a.yaw) * t, far: a.far + (b.far - a.far) * t })
    const cards = Array.from(frame.querySelectorAll<HTMLElement>("[data-card]"))
    const titleEl = frame.querySelector<HTMLElement>(".pb-ftitle")
    const mem = memRef.current
    const build = buildRef.current
    const memInner = mem?.firstElementChild as HTMLElement | null
    const buildInner = build?.firstElementChild as HTMLElement | null

    const drawHeadline = (fade: number, hx: number, hy: number, hr: number, intro: number) => {
      hg.setTransform(1, 0, 0, 1, 0, 0)
      hg.clearRect(0, 0, hcan.width, hcan.height)
      if (fade <= 0.001 || !lines.length) return
      const dpr = hcan.width / W
      hg.setTransform(dpr, 0, 0, dpr, 0, 0)
      const margin = W * (narrow ? 0.05 : 0.03)
      const maxCols = Math.max(...lines.map((l) => l.cols))
      let cw = (W - 2 * margin) / maxCols
      let lefts: number[] = []
      if (split) {
        // the face sits in the gap; each half sizes to its own side so neither runs off the page
        const half = rest.r * 0.98
        cw = Math.min((rest.x - half - margin) / lines[0].cols, (W - margin - rest.x - half) / lines[1].cols, W / 90)
        lefts = [rest.x - half - lines[0].cols * cw, rest.x + half]
      }
      const ch = cw
      const gap = Math.max(0.6, cw * 0.18)
      const lineGap = ch * 3
      const totalH = split ? lines[0].rows * ch : lines.reduce((s, l) => s + l.rows * ch, 0) + lineGap * (lines.length - 1)
      let top = split ? rest.y - totalH / 2 : narrow ? H * 0.115 : H * 0.4 - totalH / 2
      hg.fillStyle = "rgba(214,214,222," + (0.92 * fade).toFixed(3) + ")"
      let idx = 0
      let inkL = W
      let inkR = 0
      lines.forEach((l, li) => {
        const left = split ? lefts[li] : (W - l.cols * cw) / 2
        inkL = Math.min(inkL, left)
        inkR = Math.max(inkR, left + l.cols * cw - gap)
        for (let y = 0; y < l.rows; y++)
          for (let x = 0; x < l.cols; x++) {
            if (!l.on[y * l.cols + x]) continue
            idx++
            if (intro < 1 && cell(idx * 7 + 3) * 0.85 > intro) continue
            const px = left + x * cw
            const py = top + y * ch
            const dx = (px - hx) / hr
            const dy = (py - hy) / (hr * 1.35)
            const f = clamp01((Math.sqrt(dx * dx + dy * dy) - 0.62) / 0.55)
            if (!narrow && f < 1 && f <= bayer(x, y)) continue
            hg.fillRect(px, py, cw - gap, ch - gap)
          }
        if (!split) top += l.rows * ch + lineGap
      })
      root.dataset.headline = Math.round(inkL) + "," + Math.round(inkR)
    }

    const frameRect = (pull: number) => {
      let fw: number
      let fh: number
      let fy: number
      if (sz === "s") {
        fw = W - 32
        fh = H * 0.4
        fy = H * 0.27
      } else {
        fw = Math.min(W * (sz === "m" ? 0.6 : 0.56), 1060)
        fh = H * 0.58
        fy = H * 0.235
      }
      const fx = (W - fw) / 2
      return { x: fx * pull, y: fy * pull, w: W + (fw - W) * pull, h: H + (fh - H) * pull, r: 26 * k * pull }
    }

    const BELOW_SECTIONS = ["projects", "process", "about", "contact"] as const
    const syncActiveSection = (uValue: number) => {
      let sec = uValue < 1 ? "" : "experience"
      const thresholdY = window.innerHeight * 0.45
      const thresholdX = window.innerWidth * 0.5
      for (const id of BELOW_SECTIONS) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= thresholdY && rect.left <= thresholdX) {
          sec = id
        }
      }
      if (root.dataset.sec !== sec) {
        root.dataset.sec = sec
        root.querySelectorAll<HTMLElement>("a[data-sec]").forEach((a) => {
          if (a.dataset.sec === sec) a.setAttribute("aria-current", "location")
          else a.removeAttribute("aria-current")
        })
      }
    }

    const onScroll = () => syncActiveSection(uS)

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const tr = track.getBoundingClientRect()
      const u = Math.max(0, Math.min(TRACK - 1, -tr.top / H))
      uS = uS < 0 || reduce ? u : uS + (u - uS) * (1 - Math.exp(-dt * 7))
      const s = reduce ? scene(0) : scene(uS)

      if (fallbackHeadlineRef.current) {
        fallbackHeadlineRef.current.style.opacity = (1 - s.heroOut).toFixed(3)
      }
      if (placeholderHeadRef.current) {
        const x = -15 * s.dolly + 30 * s.burst
        const scale = 1 + 0.45 * s.dolly + 0.15 * s.burst
        placeholderHeadRef.current.style.transform = `translate(calc(-50% + ${x.toFixed(2)}vw), -44%) scale(${scale.toFixed(3)})`
      }
      const P = poses(sz)

      // frame + background
      const fr = reduce ? { x: 0, y: 0, w: W, h: H, r: 0 } : frameRect(s.pull)
      root.style.setProperty("--pb-pull", s.pull.toFixed(3))
      clip.style.clipPath = s.pull > 0.001
        ? "inset(" + fr.y.toFixed(1) + "px " + (W - fr.x - fr.w).toFixed(1) + "px " + (H - fr.y - fr.h).toFixed(1) + "px " + fr.x.toFixed(1) + "px round " + fr.r.toFixed(1) + "px)"
        : "none"
      frame.style.transform = "translate(" + fr.x.toFixed(1) + "px," + fr.y.toFixed(1) + "px)"
      frame.style.width = fr.w.toFixed(1) + "px"
      frame.style.height = fr.h.toFixed(1) + "px"
      frame.style.visibility = !reduce && s.pull > 0.02 ? "visible" : "hidden"
      cards.forEach((c, i) => {
        const v = s.cards[i]
        const o = 1 - v
        c.style.opacity = Math.min(1, v * 1.6).toFixed(3)
        c.style.filter = o > 0.002 ? "blur(" + (16 * o).toFixed(2) + "px)" : "none"
        const dx = Number(c.dataset.dx || 0) * o * 220 * k
        const dy = Number(c.dataset.dy || 0) * o * 160 * k
        c.style.translate = dx.toFixed(1) + "px " + dy.toFixed(1) + "px"
        c.style.scale = (1 + 0.9 * o * o).toFixed(3)
        c.style.visibility = v > 0.003 ? "visible" : "hidden"
      })
      if (titleEl) {
        titleEl.style.opacity = s.title.toFixed(3)
        titleEl.style.translate = "0 " + ((1 - s.title) * 14).toFixed(1) + "px"
      }
      startTyping(!reduce && s.cards[5] > 0.9)
      const memOn = !reduce && s.memory > 0 && s.memory < 1
      if (mem && memInner) {
        mem.style.visibility = memOn ? "visible" : "hidden"
        if (memOn) {
          const y = paneY(s.memory, mem.clientHeight, memInner.offsetHeight, false)
          memInner.style.transform = "translateY(" + y.toFixed(1) + "px)"
        }
      }
      const buildOn = !reduce && s.build > 0
      if (build && buildInner) {
        build.style.visibility = buildOn ? "visible" : "hidden"
        if (buildOn) {
          const y = paneY(s.build, build.clientHeight, buildInner.offsetHeight, true)
          buildInner.style.transform = "translateY(" + y.toFixed(1) + "px)"
        }
      }

      // hero copy
      hero.style.opacity = (1 - s.heroOut).toFixed(3)
      hero.style.filter = s.heroOut > 0.002 ? "blur(" + (10 * s.heroOut).toFixed(2) + "px)" : "none"
      hero.style.visibility = s.heroOut < 0.995 ? "visible" : "hidden"

      // pointer + head
      const time = now / 1000
      ptr.energy *= Math.exp(-dt * 2.2)
      const vx = fr.w
      const vy = fr.h
      const tx = ptr.inside ? ((ptr.x - fr.x) / vx) * 2 - 1 : 9
      const ty = ptr.inside ? -(((ptr.y - fr.y) / vy) * 2 - 1) : 9
      uniforms.uPtr.value.set(tx, ty)
      const ripT = reduce || !ptr.inside ? 0 : Math.min(1.2, 0.55 + ptr.energy)
      uniforms.uRipple.value += (ripT - uniforms.uRipple.value) * (1 - Math.exp(-dt * 5))
      const ly = ptr.inside ? Math.max(-1, Math.min(1, (ptr.x / W) * 2 - 1)) : 0
      const lp = ptr.inside ? Math.max(-1, Math.min(1, (ptr.y / H) * 2 - 1)) : 0
      const ease = reduce ? 1 : 1 - Math.exp(-dt * 3.2)
      look.yaw += (ly * 0.5 - look.yaw) * ease
      look.pitch += (lp * 0.22 - look.pitch) * ease
      const A = mix(P.hero, P.left, s.dolly)
      headMatrix(A, uniforms.uA.value)
      headMatrix(P.right, uniforms.uB.value)
      uniforms.uBurst.value = reduce ? (s.burst > 0.5 ? 1 : 0) : s.burst
      const z = A.z + (P.right.z - A.z) * s.burst
      camera.position.set(0, 0, z)
      camera.aspect = vx / vy
      camera.updateProjectionMatrix()
      uniforms.uAspect.value = vx / vy
      // small points are jittered by up to one pitch: the regular grid would beat against the pixel grid
      uniforms.uView.value.set(vx * (renderer ? renderer.getPixelRatio() : 1), vy * (renderer ? renderer.getPixelRatio() : 1))
      uniforms.uTime.value = time
      if (loaded && !reduce) uniforms.uIntro.value = clamp01((now - introAt) / 1400)
      const intro = uniforms.uIntro.value
      const focal = vy / (2 * Math.tan((camera.fov * Math.PI) / 360))
      uniforms.uSize.value = focal * spacing * 0.74 * (renderer ? renderer.getPixelRatio() : 1)

      // the headline dithers away around the head's projected position
      tmp.v.set(0, 0.42, 0).applyMatrix4(uniforms.uA.value).project(camera)
      const hx = fr.x + (tmp.v.x * 0.5 + 0.5) * vx
      const hy = fr.y + (-tmp.v.y * 0.5 + 0.5) * vy
      const hr = (0.62 * focal) / Math.max(0.5, z)
      if (s.heroOut < 0.001 || !rest.r) {
        // the split headline is laid out around the resting head, so it holds still while it blurs out
        rest.x = hx
        rest.y = hy + 0.55 * hr // eye level
        rest.r = hr
      }
      const headReady = loaded || !portrait || portraitFailed
      drawHeadline((1 - s.heroOut) * (headReady ? 1 : 0), hx, hy, hr, reduce || !loaded ? 1 : clamp01((intro - 0.25) / 0.6))
      hcan.style.filter = s.heroOut > 0.002 ? "blur(" + (14 * s.heroOut).toFixed(2) + "px)" : "none"

      if (renderer && loaded) {
        renderer.setScissorTest(true)
        renderer.setViewport(0, 0, W, H)
        renderer.setScissor(0, 0, W, H)
        renderer.setClearColor(0x000000, 0)
        renderer.clear()
        renderer.setViewport(fr.x, H - fr.y - fr.h, fr.w, fr.h)
        renderer.setScissor(fr.x, H - fr.y - fr.h, fr.w, fr.h)
        renderer.render(scene3, camera)
      }
      root.dataset.u = uS.toFixed(3)
      root.dataset.pitch = (uniforms.uSize.value / z / 0.74).toFixed(2)
      syncActiveSection(uS)
      tmp.v.set(0, 0.42, 0).applyMatrix4(s.burst > 0.5 ? uniforms.uB.value : uniforms.uA.value).project(camera)
      root.dataset.head = Math.round(fr.x + (tmp.v.x * 0.5 + 0.5) * vx) + "," + Math.round(fr.y + (-tmp.v.y * 0.5 + 0.5) * vy) + "," + Math.round(hr)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(stage)
    const io = new IntersectionObserver((es) => {
      visible = es[0]?.isIntersecting ?? true
      last = performance.now()
    })
    io.observe(track)
    window.addEventListener("scroll", onScroll, { passive: true })
    raf = requestAnimationFrame(loop)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener("scroll", onScroll)
      stage.removeEventListener("pointermove", onMove)
      stage.removeEventListener("pointerleave", onLeave)
      window.clearTimeout(readyTimer)
      window.clearInterval(typingRef.current.timer)
      typingRef.current.on = false
      geometry.dispose()
      material.dispose()
      renderer?.dispose()
    }
  }, [headline, points, portrait, startTyping])

  React.useEffect(() => {
    // closed, the menu is out of the tab order and the accessibility tree (React 18 has no inert prop)
    menuRef.current?.toggleAttribute("inert", !menu)
    if (!menu) return
    const first = menuRef.current?.querySelector("a")
    const t = window.setTimeout(() => first?.focus({ preventScroll: true }), 60)
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setMenu(false)
      menuBtnRef.current?.focus({ preventScroll: true })
    }
    const onDown = (e: PointerEvent) => {
      const n = e.target as Node
      if (menuRef.current?.contains(n) || menuBtnRef.current?.contains(n)) return
      setMenu(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      window.clearTimeout(t)
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
  }, [menu])

  return (
    <div id="top" ref={rootRef} className={"pb-root" + (className ? " " + className : "")} style={style}>
      <style>{CSS}</style>
      <header className="pb-nav">
        <nav className="pb-pill" aria-label={copy.main}>
          <button ref={menuBtnRef} type="button" className="pb-grid" aria-label={menu ? copy.closeMenu : copy.menu} aria-expanded={menu} aria-controls={menuId} onClick={() => setMenu((m) => !m)}>
            <span className="pb-dots" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => <i key={i} />)}
            </span>
          </button>
          <span className="pb-clock" aria-label={copy.localTime}>{clock}</span>
          <span className="pb-sep pb-wide" />
          {copy.sections.slice(0, 3).map((x) => (
            x.id === "projects" ? (
              <div key={x.id} className="pb-nav-drop pb-wide">
                <a className="pb-link" data-sec={x.id} href={"#" + x.id}>
                  {x.label}
                  <span className="pb-chev" aria-hidden="true">▾</span>
                </a>
                <div className="pb-sub" role="group" aria-label={copy.categoryPrompt}>
                  {categoryLinks.map((link) => (
                    <a key={link.href} href={link.href}>
                      <span>{link.label}</span>
                      <b aria-hidden="true">↗</b>
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a key={x.id} className="pb-link pb-wide" data-sec={x.id} href={"#" + x.id}>{x.label}</a>
            )
          ))}
          <span className="pb-sep pb-wide" />
          <span className="pb-wide pb-language" aria-label={copy.language}>
            <a href={locale === "id" ? undefined : "/id"} aria-current={locale === "id" ? "page" : undefined}>ID</a>
            <a href={locale === "en" ? undefined : "/en"} aria-current={locale === "en" ? "page" : undefined}>EN</a>
          </span>
          <a className="pb-cta" href="#contact">{copy.contact}</a>
        </nav>
        <div id={menuId} ref={menuRef} className="pb-menu" role="dialog" aria-modal="false" aria-label={copy.menu} data-open={menu ? "" : undefined}>
          <ol>
            {copy.sections.map((x, i) => (
              <li key={x.id} style={{ transitionDelay: menu ? 60 + i * 45 + "ms" : "0ms" }}>
                <a data-sec={x.id} href={"#" + x.id} onClick={() => setMenu(false)}>
                  <small>{"0" + (i + 1)}</small>
                  {x.label}
                  <span>{x.note}</span>
                </a>
              </li>
            ))}
            {categoryLinks.map((link, i) => (
              <li key={link.href} style={{ transitionDelay: menu ? 60 + (copy.sections.length + i) * 45 + "ms" : "0ms" }}>
                <a href={link.href} onClick={() => setMenu(false)}><small>{"0" + (copy.sections.length + i + 1)}</small>{link.label}<span>{copy.categoryPrompt}</span></a>
              </li>
            ))}
          </ol>
          <div className="pb-menu-foot" style={{ transitionDelay: menu ? "200ms" : "0ms" }}>
            <a href={mailto}>{email}</a>
            <span className="pb-menu-language" aria-label={copy.language}>
              <a href={locale === "id" ? undefined : "/id"} aria-current={locale === "id" ? "page" : undefined}>ID</a>
              <span aria-hidden="true">/</span>
              <a href={locale === "en" ? undefined : "/en"} aria-current={locale === "en" ? "page" : undefined}>EN</a>
              <span aria-hidden="true">·</span>{clock} · UTC+7
            </span>
          </div>
        </div>
      </header>
      <div ref={trackRef} className="pb-track" style={{ height: "calc(" + TRACK + " * " + height + ")" }}>
        <div ref={stageRef} className="pb-stage" style={{ height }}>
          <div className="pb-page" aria-hidden="true" />
          <div ref={clipRef} className="pb-clip">
            <div className="pb-ink" />
            <canvas ref={headRef} className="pb-headline" aria-hidden="true" />
            {(!portrait || portraitFailed || webglFailed) && <div ref={placeholderHeadRef} className="pb-placeholder-head" aria-hidden="true"><span /></div>}
            {(!portrait || portraitFailed || webglFailed) && <div ref={fallbackHeadlineRef} className="pb-fallback-headline" aria-hidden="true">{headline.split("\n").map((line) => <span key={line}>{line}</span>)}</div>}
            <canvas ref={glRef} className="pb-gl" aria-hidden="true" />
          </div>

          <div ref={heroRef} className="pb-hero">
            <h1 className="pb-sr">{headline.replace(/\n/g, " ")}</h1>
            <div className="pb-badges">
              <span className="pb-chip"><i />{copy.open}</span>
              <span className="pb-meta">{copy.folio}</span>
            </div>
            <p className="pb-tag">
              {name} {copy.role}
              <br />
              <span>{copy.role2}</span>
            </p>
            <a className="pb-hero-action" href={heroAction.href}>{heroAction.label} <span aria-hidden="true">↓</span></a>
          </div>

          <div ref={frameRef} className="pb-frame" style={{ visibility: "hidden" }}>
            <div className="pb-ftitle">
              <span className="pb-chip"><i />{copy.workLabel}</span>
              <h2>
                {copy.workTitle}
                <br />
                <span>{copy.workTitle2}</span>
              </h2>
            </div>
            <div className="pb-card pb-photo pb-c1" data-card data-dx="-1.2" data-dy="-0.6">
              {projectItems[0].image ? <NextImage src={projectItems[0].image} alt="" width={360} height={300} sizes="220px" className="pb-card-image" /> : <span className="pb-project-placeholder" aria-hidden="true" />}
              <span className="pb-project-caption"><span>{projectItems[0].title}</span><span>{projectItems[0].category}</span></span>
            </div>
            <div className="pb-card pb-photo pb-c2" data-card data-dx="-1" data-dy="0.7">
              {projectItems[1].image ? <NextImage src={projectItems[1].image} alt="" width={300} height={250} sizes="200px" className="pb-card-image" /> : <span className="pb-project-placeholder" aria-hidden="true" />}
              <span className="pb-project-caption"><span>{projectItems[1].title}</span><span>{projectItems[1].category}</span></span>
            </div>
            <div className="pb-card pb-add pb-c3" data-card data-dx="-1.5" data-dy="0.2">
              <i aria-hidden="true" />
              <span>{categoryLinks[0].label}</span>
            </div>
            <div className="pb-card pb-tools pb-c4" data-card data-dx="1" data-dy="-0.9">
              {copy.tools.map((tool) => <span key={tool}>{tool}</span>)}
            </div>
            <div className="pb-card pb-focus pb-c5" data-card data-dx="1.4" data-dy="-0.2">
              <div className="pb-ch"><span>{copy.categoryPrompt}</span></div>
              <div className="pb-bars" aria-hidden="true">
                {[38, 68, 48, 82, 56, 72, 90].map((v, i) => <i key={i} className={i === 6 ? "pb-now" : ""} style={{ height: v + "%" }} />)}
              </div>
              <div className="pb-axis"><span>{categoryLinks[0].label}</span><span>{categoryLinks[1].label}</span></div>
            </div>
            <div className="pb-card pb-compose pb-c6" data-card data-dx="0" data-dy="1.2">
              <span>{typedPhrase.slice(0, typed)}</span>
              <i className="pb-caret" aria-hidden="true" />
            </div>
          </div>

          <div ref={memRef} className="pb-pane pb-right" style={{ visibility: "hidden" }} aria-label={experience.aboutEyebrow}>
            <div className="pb-flow pb-exp-flow">
              <div className="pb-pills">
                <span className="pb-chip"><i />{experience.aboutEyebrow}</span>
                <span className="pb-meta">{copy.open}</span>
              </div>
              <h2 className="pb-h2">{experience.aboutTitle}</h2>
              <p className="pb-p">{experience.aboutIntro}</p>
              <div className="pb-about-box" aria-label={experience.aboutTrainingLabel}>
                <span className="pb-about-box-label">{experience.aboutTrainingLabel}</span>
                <div className="pb-stack-groups">
                  {TECH_STACK_GROUPS.map((group) => (
                    <div key={group.id} className="pb-stack-group">
                      <span className="pb-stack-role">{group.label[locale]}</span>
                      <div className="pb-stack-grid">
                        {group.items.map((tech) => (
                          <span
                            key={tech.id}
                            className="pb-stack-chip"
                            style={{ "--tech-color": tech.color } as React.CSSProperties}
                          >
                            <TechIcon id={tech.id} className="pb-stack-icon" />
                            <span>{tech.label}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {experience.internships.length > 0 && (
            <div ref={buildRef} className="pb-pane pb-left" style={{ visibility: "hidden" }} aria-label={experience.experienceTitle}>
              <div className="pb-flow pb-exp-flow pb-exp-stack-wrap">
                <div className="pb-pills">
                  <span className="pb-chip"><i />{experience.experienceEyebrow}</span>
                  <span className="pb-meta">{experience.experienceTitle}</span>
                </div>
                <div className="pb-exp-stack">
                  {experience.internships.map((item) => (
                    <article key={`${item.role}-${item.organization}`} className="pb-exp-card">
                      <div className="pb-exp-card-top">
                        <h2 className="pb-exp-card-title">{item.role}</h2>
                        <span className="pb-meta">{item.period}</span>
                      </div>
                      <p className="pb-exp-org">{item.organization}</p>
                      <p className="pb-exp-card-desc">{item.contribution}</p>
                      <a className="pb-exp-link" href={`/${locale}${item.href}`}>{item.caseStudyLabel} <b aria-hidden="true">↗</b></a>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
        <span id="experience" className="pb-anchor" style={{ top: "calc(4.3 * " + height + ")" }} aria-hidden="true" />
      </div>

      <section className="pb-exp-fallback" aria-labelledby="pb-exp-fallback-title">
        <div className="pb-exp-fb-inner">
          <div className="pb-exp-fb-head">
            <span className="pb-eyebrow">{experience.experienceEyebrow}</span>
            <h2 id="pb-exp-fallback-title">{experience.experienceTitle}</h2>
            <p>{experience.experienceIntro}</p>
          </div>
          <div className="pb-exp-fb-grid">
            {experience.internships.map((item, index) => (
              <article className="pb-exp-fb-card" key={item.role}>
                <span className="pb-exp-fb-index" aria-hidden="true">{"0" + (index + 1)}</span>
                <div>
                  <span className="pb-exp-fb-period">{item.period}</span>
                  <h3>{item.role}</h3>
                  <p className="pb-exp-org">{item.organization}</p>
                  <p className="pb-exp-fb-contribution">{item.contribution}</p>
                </div>
                <a className="pb-exp-link" href={`/${locale}${item.href}`}>{item.caseStudyLabel} <b aria-hidden="true">↗</b></a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

const SANS = "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"

const CSS =
  ".pb-root{--pb-ink:#0a0a0c;--pb-page:#e4e3e9;--pb-text:#f1f0f4;--pb-mute:#8f8e98;--pb-card:rgba(40,40,46,.74);--pb-line:rgba(255,255,255,.08);--pb-lilac:#c7aaf3;--pb-lime:#e7ec3c;--pb-k:1;--pb-pull:0;" +
  "position:relative;width:100%;background:var(--pb-ink);color:var(--pb-text);font-family:" + SANS + ";-webkit-font-smoothing:antialiased;overflow-x:clip}" +
  ":where(.dark) .pb-root{--pb-page:#1b1b21}" +
  ".pb-root *{box-sizing:border-box}" +
  ".pb-root img{max-width:none;display:block}" +
  ".pb-root :where(a,button){color:inherit;text-decoration:none;font:inherit;background:none;border:0;padding:0;cursor:pointer}" +
  ".pb-root :where(h1,h2,h3,p,figure){margin:0}" +
  ".pb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  ".pb-track{position:relative}" +
  ".pb-stage{position:sticky;top:0;overflow:hidden;width:100%}" +
  ".pb-page{position:absolute;inset:0;background:var(--pb-page);opacity:var(--pb-pull)}" +
  ".pb-clip{position:absolute;inset:0}" +
  ".pb-ink{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 70%,#141418 0%,var(--pb-ink) 60%)}" +
  ".pb-headline,.pb-gl{position:absolute;inset:0;width:100%;height:100%;display:block}" +
  /* nav */
  ".pb-nav{position:fixed;top:calc(16px * var(--pb-k));left:0;right:0;display:flex;justify-content:center;z-index:40;pointer-events:none}" +
  ".pb-pill{pointer-events:auto;display:flex;align-items:center;gap:calc(6px * var(--pb-k));height:calc(52px * var(--pb-k));padding:0 calc(8px * var(--pb-k));border-radius:calc(16px * var(--pb-k));background:rgba(24,24,29,.84);border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 14px 36px -14px rgba(0,0,0,.6);font-size:calc(13.5px * var(--pb-k));white-space:nowrap}" +
  ".pb-grid{display:grid;place-items:center;width:calc(36px * var(--pb-k));height:calc(36px * var(--pb-k));border-radius:calc(10px * var(--pb-k));background:rgba(255,255,255,.07);color:#c7c6d0;transition:background .25s,color .25s}" +
  ".pb-grid[aria-expanded=true]{background:var(--pb-lime);color:#121208}" +
  ".pb-grid:focus-visible,.pb-root a:focus-visible,.pb-root button:focus-visible{outline:2px solid var(--pb-lilac);outline-offset:2px}" +
  /* the nine dots fold into a cross: the corners slide in to the centre line, the edges fade */
  ".pb-dots{position:relative;display:block;width:14px;height:14px}" +
  ".pb-dots i{position:absolute;width:2.6px;height:2.6px;border-radius:.7px;background:currentColor;transition:transform .45s cubic-bezier(.65,0,.35,1),opacity .3s}" +
  ".pb-dots i:nth-child(3n+1){left:.2px}.pb-dots i:nth-child(3n+2){left:5.7px}.pb-dots i:nth-child(3n){left:11.2px}" +
  ".pb-dots i:nth-child(-n+3){top:.2px}.pb-dots i:nth-child(n+4):nth-child(-n+6){top:5.7px}.pb-dots i:nth-child(n+7){top:11.2px}" +
  ".pb-grid[aria-expanded=true] .pb-dots i:nth-child(1){transform:translate(2.75px,2.75px)}" +
  ".pb-grid[aria-expanded=true] .pb-dots i:nth-child(3){transform:translate(-2.75px,2.75px)}" +
  ".pb-grid[aria-expanded=true] .pb-dots i:nth-child(7){transform:translate(2.75px,-2.75px)}" +
  ".pb-grid[aria-expanded=true] .pb-dots i:nth-child(9){transform:translate(-2.75px,-2.75px)}" +
  ".pb-grid[aria-expanded=true] .pb-dots i:nth-child(2n){opacity:0;transform:scale(.3)}" +
  /* menu: drops out of the pill, rows follow one beat apart */
  ".pb-menu{position:absolute;top:calc(54px * var(--pb-k));left:50%;width:min(calc(100% - 32px),calc(360px * var(--pb-k)));transform:translate(-50%,-8px) scale(.97);transform-origin:50% 0;opacity:0;visibility:hidden;pointer-events:auto;padding:calc(8px * var(--pb-k));border-radius:calc(16px * var(--pb-k));background:rgba(26,26,31,.92);border:1px solid var(--pb-line);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 24px 60px -20px rgba(0,0,0,.7);transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .3s,visibility 0s .45s}" +
  ".pb-menu[data-open]{transform:translate(-50%,0) scale(1);opacity:1;visibility:visible;transition:transform .45s cubic-bezier(.2,.8,.2,1),opacity .3s,visibility 0s}" +
  ".pb-menu ol{list-style:none;margin:0;padding:0}" +
  ".pb-menu li{opacity:0;transform:translateY(6px);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}" +
  ".pb-menu[data-open] li,.pb-menu[data-open] .pb-menu-foot{opacity:1;transform:none}" +
  ".pb-menu li a{display:grid;grid-template-columns:calc(30px * var(--pb-k)) 1fr;align-items:baseline;column-gap:4px;padding:calc(12px * var(--pb-k)) calc(12px * var(--pb-k));border-radius:calc(10px * var(--pb-k));font-size:calc(22px * var(--pb-k));letter-spacing:-.01em;color:#f1f0f4;transition:background .25s}" +
  ".pb-menu li a small{font-size:calc(11px * var(--pb-k));color:var(--pb-mute);font-variant-numeric:tabular-nums}" +
  ".pb-menu li a span{grid-column:2;font-size:calc(12px * var(--pb-k));color:var(--pb-mute);letter-spacing:0;margin-top:2px}" +
  ".pb-menu li a[aria-current]{background:rgba(255,255,255,.06)}" +
  ".pb-menu li a[aria-current] small{color:var(--pb-lime)}" +
  ".pb-menu-foot{display:flex;justify-content:space-between;gap:12px;margin-top:calc(6px * var(--pb-k));padding:calc(12px * var(--pb-k)) calc(12px * var(--pb-k)) calc(6px * var(--pb-k));border-top:1px solid var(--pb-line);font-size:calc(12px * var(--pb-k));color:var(--pb-mute);opacity:0;transform:translateY(6px);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}" +
  ".pb-menu-foot a{color:#e9e8ee}" +
  ".pb-clock{padding:0 calc(6px * var(--pb-k));font-variant-numeric:tabular-nums;font-size:calc(13px * var(--pb-k));color:#d6d5df}" +
  ".pb-sep{width:1px;height:calc(18px * var(--pb-k));margin:0 calc(2px * var(--pb-k));background:rgba(255,255,255,.1)}" +
  ".pb-status{display:inline-flex;align-items:center;gap:8px;color:#bcbbc5}" +
  ".pb-status i,.pb-chip i{width:6px;height:6px;border-radius:50%;background:#8fd9a8;box-shadow:0 0 0 3px rgba(143,217,168,.14);animation:pb-blink 2.4s ease-in-out infinite}" +
  ".pb-link{position:relative;display:inline-flex;align-items:center;gap:5px;padding:calc(7px * var(--pb-k)) calc(12px * var(--pb-k));border-radius:calc(10px * var(--pb-k));color:#c9c8d1;font-weight:500;transition:color .2s,background-color .2s}" +
  ".pb-link::after{content:'';position:absolute;left:50%;bottom:calc(2px * var(--pb-k));width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--pb-lime);transform:scale(0);transition:transform .3s cubic-bezier(.2,.8,.2,1)}" +
  ".pb-link[aria-current]{color:#fff;background:rgba(255,255,255,.08)}" +
  ".pb-link[aria-current]::after{transform:scale(1)}" +
  ".pb-chev{font-size:10px;opacity:.65;transition:transform .25s}" +
  ".pb-nav-drop{position:relative;display:inline-flex;align-items:center}" +
  ".pb-sub{position:absolute;top:calc(100% + 10px);left:50%;min-width:calc(248px * var(--pb-k));padding:calc(6px * var(--pb-k));border-radius:calc(14px * var(--pb-k));background:rgba(24,24,29,.94);border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 20px 44px -16px rgba(0,0,0,.72);transform:translate(-50%,-4px) scale(.98);opacity:0;visibility:hidden;transition:opacity .2s,transform .25s cubic-bezier(.2,.8,.2,1),visibility 0s .2s}" +
  ".pb-sub::before{content:'';position:absolute;left:0;right:0;top:-12px;height:12px}" +
  ".pb-sub a{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:calc(9px * var(--pb-k)) calc(12px * var(--pb-k));border-radius:calc(9px * var(--pb-k));font-size:calc(13px * var(--pb-k));color:#dcdbe3;transition:background-color .2s,color .2s}" +
  ".pb-sub a b{font-weight:400;color:var(--pb-mute);transition:transform .2s,color .2s}" +
  ".pb-nav-drop:hover .pb-sub,.pb-nav-drop:focus-within .pb-sub{opacity:1;visibility:visible;transform:translate(-50%,0) scale(1);transition:opacity .2s,transform .25s cubic-bezier(.2,.8,.2,1),visibility 0s}" +
  ".pb-nav-drop:hover .pb-chev,.pb-nav-drop:focus-within .pb-chev{transform:rotate(180deg)}" +
  ".pb-language{display:inline-flex;align-items:center;gap:2px;padding:calc(3px * var(--pb-k));border-radius:calc(10px * var(--pb-k));background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08)}" +
  ".pb-language a{padding:calc(4px * var(--pb-k)) calc(8px * var(--pb-k));border-radius:calc(7px * var(--pb-k));font-size:calc(12px * var(--pb-k));font-weight:600;color:#a7a6b2;transition:color .2s,background-color .2s}" +
  ".pb-language a[aria-current=page]{background:rgba(231,236,60,.16);color:var(--pb-lime)}" +
  ".pb-cta{display:inline-flex;align-items:center;height:calc(36px * var(--pb-k));padding:0 calc(16px * var(--pb-k));border-radius:calc(10px * var(--pb-k));background:var(--pb-lime);color:#121208;font-weight:600;transition:filter .2s,transform .2s}" +
  ".pb-root[data-size=m] .pb-wide{display:none}" +
  ".pb-root[data-size=s] .pb-wide,.pb-root[data-size=s] .pb-status,.pb-root[data-size=s] .pb-sep{display:none}" +
  /* intro: the chrome arrives in beats once the points begin to gather */
  ".pb-pill,.pb-badges,.pb-tag{opacity:0;transform:translateY(10px);filter:blur(6px);transition:opacity .8s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.8,.2,1),filter .8s}" +
  ".pb-pill{transform:translateY(-10px)}" +
  ".pb-root[data-ready] .pb-pill,.pb-root[data-ready] .pb-badges,.pb-root[data-ready] .pb-tag{opacity:1;transform:none;filter:none}" +
  ".pb-root[data-ready] .pb-pill{transition-delay:.35s}" +
  ".pb-root[data-ready] .pb-badges{transition-delay:.75s}" +
  ".pb-root[data-ready] .pb-tag{transition-delay:1.05s}" +
  /* hero */
  ".pb-hero{position:absolute;left:calc(40px * var(--pb-k));bottom:calc(40px * var(--pb-k));width:min(30%,calc(380px * var(--pb-k)));z-index:3}" +
  ".pb-badges,.pb-pills{display:flex;align-items:center;gap:12px;margin-bottom:calc(14px * var(--pb-k))}" +
  ".pb-chip{display:inline-flex;align-items:center;gap:8px;height:calc(28px * var(--pb-k));padding:0 calc(11px * var(--pb-k));border-radius:calc(8px * var(--pb-k));background:rgba(255,255,255,.08);border:1px solid var(--pb-line);font-size:calc(12px * var(--pb-k));color:#e6e5eb;white-space:nowrap}" +
  ".pb-meta{font-size:calc(12px * var(--pb-k));color:var(--pb-mute);white-space:nowrap}" +
  ".pb-tag{font-size:calc(22px * var(--pb-k));line-height:1.22;letter-spacing:-.01em;color:#f3f2f6}" +
  ".pb-hero-action{display:inline-flex;gap:12px;align-items:center;margin-top:20px;color:var(--pb-lime);font-size:14px;font-weight:600;text-decoration:none}.pb-hero-action:focus-visible{outline:2px solid var(--pb-lime);outline-offset:5px}" +
  ".pb-tag span,.pb-h2 span,.pb-ftitle h2 span{color:var(--pb-mute)}" +
  ".pb-root[data-size=s] .pb-hero{left:16px;right:auto;bottom:22px;width:min(calc(100% - 32px),420px)}" +
  ".pb-root[data-size=s] .pb-tag{font-size:20px}" +
  /* frame scene */
  ".pb-frame{position:absolute;left:0;top:0;z-index:4;pointer-events:none}" +
  ".pb-frame>*{pointer-events:auto}" +
  ".pb-ftitle{position:absolute;left:0;right:0;top:calc(22px * var(--pb-k));display:flex;flex-direction:column;align-items:center;gap:calc(12px * var(--pb-k));text-align:center}" +
  ".pb-ftitle h2{font-size:calc(27px * var(--pb-k));line-height:1.22;font-weight:400;letter-spacing:-.015em;color:#f4f3f7}" +
  ".pb-card{position:absolute;border-radius:calc(16px * var(--pb-k));background:var(--pb-card);border:1px solid var(--pb-line);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 24px 60px -20px rgba(10,10,20,.55);color:#ecebf1;font-size:calc(13px * var(--pb-k))}" +
  ".pb-photo{display:flex;flex-direction:column;padding:calc(6px * var(--pb-k));overflow:hidden}" +
  ".pb-photo img{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;border-radius:calc(11px * var(--pb-k))}" +
  ".pb-project-caption{display:flex;flex-direction:column;align-items:flex-start;gap:calc(3px * var(--pb-k));padding:calc(8px * var(--pb-k)) calc(6px * var(--pb-k)) calc(6px * var(--pb-k));color:#d7d6de;min-width:0}" +
  ".pb-project-caption span:first-child{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:calc(12px * var(--pb-k));font-weight:600;line-height:1.3;color:#f4f3f7}" +
  ".pb-project-caption span:last-child{max-width:100%;font-size:calc(10px * var(--pb-k));line-height:1.3;color:var(--pb-mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
  ".pb-project-placeholder{display:block;width:100%;height:calc(100% - 30px * var(--pb-k));border-radius:calc(11px * var(--pb-k));background:radial-gradient(ellipse at 30% 20%,rgba(199,170,243,.5),transparent 58%),linear-gradient(135deg,#202027,#41404b)}" +
  ".pb-placeholder-head{position:absolute;z-index:2;left:50%;top:50%;width:min(34vw,300px);aspect-ratio:.76;transform:translate(-50%,-44%);border-radius:48% 48% 42% 42%;background:radial-gradient(ellipse at 48% 32%,rgba(231,236,60,.5),transparent 40%),radial-gradient(ellipse at 52% 58%,#777584 0%,#292831 60%,transparent 72%);filter:drop-shadow(0 0 45px rgba(199,170,243,.16));opacity:.75}" +
  ".pb-placeholder-head span{position:absolute;left:50%;top:23%;width:28%;height:8%;transform:translateX(-50%);border-radius:50%;background:rgba(231,236,60,.22);filter:blur(12px)}" +
  ".pb-fallback-headline{position:absolute;z-index:1;inset:24% 0 auto;display:flex;flex-direction:column;align-items:center;gap:1.7vw;color:#dedde5;font-size:clamp(48px,8.2vw,112px);font-weight:800;line-height:.78;letter-spacing:-.095em;white-space:nowrap;pointer-events:none}" +
  ".pb-fallback-headline span:last-child{margin-left:12vw}" +
  ".pb-root[data-size=s] .pb-fallback-headline{top:28%;font-size:clamp(38px,13vw,76px);gap:4vw}" +
  ".pb-language{display:flex;align-items:center;gap:5px}.pb-language a[aria-current=page]{color:var(--pb-lime)}" +
  ".pb-menu-language{display:flex;align-items:center;gap:6px}.pb-menu-language a[aria-current=page]{color:var(--pb-lime)}" +
  ".pb-third-project{display:flex;flex-direction:column;gap:10px;color:#f4f3f7}" +
  ".pb-c1{left:calc(-160px * var(--pb-k));top:calc(24px * var(--pb-k));width:calc(204px * var(--pb-k));height:auto}" +
  ".pb-c2{left:calc(-138px * var(--pb-k));top:calc(248px * var(--pb-k));width:calc(188px * var(--pb-k));height:auto}" +
  ".pb-add{left:calc(-262px * var(--pb-k));top:calc(210px * var(--pb-k));display:inline-flex;align-items:center;gap:calc(8px * var(--pb-k));height:calc(40px * var(--pb-k));padding:0 calc(14px * var(--pb-k));white-space:nowrap}" +
  ".pb-add i{width:6px;height:6px;border-radius:50%;background:var(--pb-lime);box-shadow:0 0 0 3px rgba(231,236,60,.14);flex:none}" +
  ".pb-tools{right:calc(-92px * var(--pb-k));top:calc(22px * var(--pb-k));display:flex;gap:calc(6px * var(--pb-k));padding:calc(6px * var(--pb-k));white-space:nowrap}" +
  ".pb-tools span{display:inline-flex;align-items:center;gap:calc(8px * var(--pb-k));height:calc(30px * var(--pb-k));padding:0 calc(8px * var(--pb-k)) 0 calc(11px * var(--pb-k));border-radius:calc(9px * var(--pb-k));background:rgba(255,255,255,.06)}" +
  ".pb-key{display:inline-grid;place-items:center;min-width:calc(22px * var(--pb-k));height:calc(20px * var(--pb-k));padding:0 calc(5px * var(--pb-k));border-radius:calc(5px * var(--pb-k));background:rgba(255,255,255,.09);color:#b9b8c2;font-size:calc(11px * var(--pb-k))}" +
  ".pb-focus{right:calc(-196px * var(--pb-k));top:calc(86px * var(--pb-k));width:calc(250px * var(--pb-k));height:calc(168px * var(--pb-k));padding:calc(14px * var(--pb-k));display:flex;flex-direction:column;gap:calc(10px * var(--pb-k))}" +
  ".pb-ch{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:calc(13px * var(--pb-k));color:#ecebf1}" +
  ".pb-ch em{font-style:normal;color:var(--pb-mute);font-size:calc(12px * var(--pb-k))}" +
  ".pb-bars{flex:1;display:flex;align-items:flex-end;gap:calc(6px * var(--pb-k));min-height:0}" +
  ".pb-bars i{flex:1;background:var(--pb-lilac);border-radius:2px 2px 0 0;transform-origin:50% 100%;animation:pb-grow .7s cubic-bezier(.2,.8,.2,1) both}" +
  ".pb-bars i.pb-now{background:var(--pb-lime)}" +
  ".pb-axis{display:flex;justify-content:space-between;font-size:calc(11px * var(--pb-k));color:var(--pb-mute)}" +
  ".pb-compose{left:calc(50% - 270px * var(--pb-k));bottom:calc(-34px * var(--pb-k));width:calc(540px * var(--pb-k));height:calc(58px * var(--pb-k));display:flex;align-items:center;padding:0 calc(18px * var(--pb-k));font-size:calc(14px * var(--pb-k));color:#f1f0f4;white-space:nowrap;overflow:hidden}" +
  ".pb-caret{display:inline-block;width:1.5px;height:1.1em;margin-left:2px;background:#f1f0f4;animation:pb-blink 1s steps(1) infinite}" +
  ".pb-toast{right:calc(-120px * var(--pb-k));bottom:calc(34px * var(--pb-k));display:flex;align-items:center;gap:calc(10px * var(--pb-k));height:calc(44px * var(--pb-k));padding:0 calc(16px * var(--pb-k)) 0 calc(10px * var(--pb-k));border-radius:calc(13px * var(--pb-k));white-space:nowrap}" +
  ".pb-toast b{display:grid;place-items:center;width:calc(22px * var(--pb-k));height:calc(22px * var(--pb-k));border-radius:50%;background:var(--pb-lilac);color:#1b1430}" +
  /* phone layout of the frame scene */
  ".pb-root[data-size=s] .pb-ftitle h2{font-size:18px}" +
  ".pb-root[data-size=s] .pb-c1{left:0;top:auto;bottom:calc(100% + 12px);width:128px;height:auto}" +
  ".pb-root[data-size=s] .pb-c2{left:0;top:calc(100% + 36px);bottom:auto;width:128px;height:auto}" +
  ".pb-root[data-size=s] .pb-add{left:138px;top:calc(100% + 36px);bottom:auto;height:36px;padding:0 12px}" +
  ".pb-root[data-size=s] .pb-project-caption{padding:7px 4px 4px}" +
  ".pb-root[data-size=s] .pb-project-caption span:first-child{font-size:11px}" +
  ".pb-root[data-size=s] .pb-project-caption span:last-child{font-size:9px}" +
  ".pb-root[data-size=s] .pb-tools{display:none}" +
  ".pb-root[data-size=s] .pb-focus{right:0;top:auto;bottom:calc(100% + 12px);width:calc(100% - 138px);height:112px;padding:10px;gap:6px}" +
  ".pb-root[data-size=s] .pb-compose{left:12px;right:12px;width:auto;bottom:-26px;height:48px;font-size:12px;padding:0 12px}" +
  ".pb-root[data-size=s] .pb-toast{right:0;bottom:-104px;height:38px;font-size:12px}" +
  /* panes */
  ".pb-pane{position:absolute;top:calc(90px * var(--pb-k));bottom:0;z-index:3;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 calc(28px * var(--pb-k)),#000 calc(100% - 28px * var(--pb-k)),transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 calc(28px * var(--pb-k)),#000 calc(100% - 28px * var(--pb-k)),transparent 100%)}" +
  ".pb-right{left:54%;right:calc(40px * var(--pb-k))}" +
  ".pb-left{left:calc(40px * var(--pb-k));right:54%}" +
  ".pb-flow{position:absolute;left:0;right:0;top:0;display:flex;flex-direction:column;gap:calc(18px * var(--pb-k));padding-bottom:calc(28px * var(--pb-k))}" +
  ".pb-flow .pb-pills{margin:0}" +
  ".pb-h2{font-size:calc(30px * var(--pb-k));line-height:1.22;font-weight:400;letter-spacing:-.018em;color:#f4f3f7;text-wrap:balance}" +
  ".pb-p{max-width:calc(440px * var(--pb-k));font-size:calc(15px * var(--pb-k));line-height:1.55;color:#a9a8b2}" +
  ".pb-tags,.pb-keys{display:flex;flex-wrap:wrap;gap:calc(8px * var(--pb-k))}" +
  ".pb-tags span,.pb-keys>*{display:inline-flex;align-items:center;gap:calc(8px * var(--pb-k));height:calc(34px * var(--pb-k));padding:0 calc(12px * var(--pb-k));border-radius:calc(9px * var(--pb-k));background:rgba(255,255,255,.07);border:1px solid var(--pb-line);font-size:calc(13px * var(--pb-k));color:#dedde4;white-space:nowrap}" +
  ".pb-keys>*{padding-right:calc(6px * var(--pb-k))}" +
  ".pb-box{display:flex;flex-direction:column;gap:calc(12px * var(--pb-k));padding:calc(18px * var(--pb-k));border-radius:calc(18px * var(--pb-k));background:rgba(28,28,33,.86);border:1px solid var(--pb-line)}" +
  ".pb-seg{display:flex;gap:2px;padding:3px;border-radius:calc(9px * var(--pb-k));background:rgba(255,255,255,.05)}" +
  ".pb-seg button{height:calc(28px * var(--pb-k));padding:0 calc(12px * var(--pb-k));border-radius:calc(7px * var(--pb-k));font-size:calc(12px * var(--pb-k));color:var(--pb-mute);transition:background .3s,color .3s}" +
  ".pb-seg button.pb-on{background:rgba(255,255,255,.1);color:#f1f0f4}" +
  ".pb-big{height:calc(116px * var(--pb-k));flex:none}" +
  ".pb-thin{gap:calc(3px * var(--pb-k))}" +
  ".pb-hours{height:calc(100px * var(--pb-k));flex:none;gap:calc(4px * var(--pb-k))}" +
  ".pb-hours i.pb-idle{height:calc(9px * var(--pb-k));background:rgba(255,255,255,.07)}" +
  ".pb-axis5 span{flex:1;text-align:center}.pb-axis5 span:first-child{text-align:left}.pb-axis5 span:last-child{text-align:right}" +
  ".pb-foot{font-size:calc(12px * var(--pb-k));color:var(--pb-mute)}" +
  ".pb-tight{margin-top:calc(-12px * var(--pb-k))}" +
  ".pb-badge{display:inline-flex;align-items:center;height:calc(26px * var(--pb-k));padding:0 calc(10px * var(--pb-k));border-radius:calc(8px * var(--pb-k));background:rgba(255,255,255,.08);font-size:calc(12px * var(--pb-k));color:#d5d4dc;white-space:nowrap}" +
  ".pb-lime{color:var(--pb-lime)}" +
  ".pb-meter{height:calc(22px * var(--pb-k));border-radius:99px;background:rgba(255,255,255,.06);overflow:hidden}" +
  ".pb-meter i{display:block;height:100%;width:100%;border-radius:99px;background:var(--pb-lilac)}" +
  ".pb-legend{display:flex;flex-wrap:wrap;gap:calc(8px * var(--pb-k)) calc(22px * var(--pb-k));font-size:calc(12px * var(--pb-k));color:#c2c1ca}" +
  ".pb-legend span{display:inline-flex;align-items:center;gap:7px}" +
  ".pb-dot{width:7px;height:7px;border-radius:50%;background:var(--pb-lilac)}.pb-dot.pb-off{background:#4a4952}" +
  ".pb-big-n{font-size:calc(34px * var(--pb-k));line-height:1;color:#f4f3f7}.pb-big-n small{font-size:.45em;color:var(--pb-mute);margin-left:2px}" +
  ".pb-ticks{display:flex;justify-content:space-between;height:calc(26px * var(--pb-k))}" +
  ".pb-ticks i{width:2px;border-radius:1px;background:var(--pb-lilac);opacity:.85}.pb-ticks i.pb-y{background:var(--pb-lime)}" +
  ".pb-chip i.pb-live{background:var(--pb-lime);box-shadow:0 0 0 3px rgba(231,236,60,.14)}" +
  ".pb-root[data-size=s] .pb-pane{top:53%;left:16px;right:16px}" +
  ".pb-root[data-short] .pb-pane{bottom:56px}" +
  ".pb-root[data-size=m] .pb-tools{top:calc(-58px * var(--pb-k))}" +
  ".pb-root[data-size=s] .pb-h2{font-size:22px}" +
  /* experience panes: one internship on either side of the face */
  ".pb-exp-flow,.pb-exp-fallback{font-family:var(--font-pixel),'Courier New',monospace}" +
  ".pb-exp-flow{gap:calc(16px * var(--pb-k));padding:calc(24px * var(--pb-k)) calc(4px * var(--pb-k)) calc(36px * var(--pb-k))}" +
  ".pb-exp-flow .pb-pills{margin:0}" +
  ".pb-exp-flow .pb-chip{font-size:calc(14px * var(--pb-k));height:calc(32px * var(--pb-k))}" +
  ".pb-exp-flow .pb-meta{font-size:calc(14px * var(--pb-k))}" +
  ".pb-exp-flow .pb-h2{font-size:calc(38px * var(--pb-k));line-height:1.16;font-weight:600;letter-spacing:0}" +
  ".pb-exp-org{font-size:calc(19px * var(--pb-k));line-height:1.45;font-weight:600;color:var(--pb-lime);letter-spacing:0}" +
  ".pb-exp-flow .pb-p{max-width:36ch;font-size:calc(18px * var(--pb-k));line-height:1.65;color:#b4b3bd;letter-spacing:.01em}" +
  ".pb-exp-link{align-self:flex-start;display:inline-flex;align-items:center;gap:8px;height:calc(42px * var(--pb-k));padding:0 calc(16px * var(--pb-k));border-radius:calc(10px * var(--pb-k));background:var(--pb-lime);color:#121208;font-size:calc(14px * var(--pb-k));font-weight:600;transition:filter .25s}" +
  ".pb-exp-link b{display:inline-block;font-weight:400;transition:transform .35s cubic-bezier(.2,.8,.2,1)}" +
  ".pb-about-box{padding:calc(14px * var(--pb-k)) calc(16px * var(--pb-k));border-radius:calc(12px * var(--pb-k));border:1px solid rgba(199,170,243,.28);background:rgba(199,170,243,.06)}" +
  ".pb-about-box-label{display:block;font-size:calc(12px * var(--pb-k));color:var(--pb-lime);text-transform:uppercase;letter-spacing:.08em;margin-bottom:calc(10px * var(--pb-k))}" +
  ".pb-about-box-text{font-size:calc(15px * var(--pb-k));line-height:1.55;color:#dcdbe3}" +
  ".pb-stack-groups{display:flex;flex-direction:column;gap:calc(12px * var(--pb-k))}" +
  ".pb-stack-group{display:flex;flex-direction:column;gap:calc(7px * var(--pb-k))}" +
  ".pb-stack-role{font-size:calc(11px * var(--pb-k));font-weight:600;color:#b4b3bd;letter-spacing:.06em;text-transform:uppercase}" +
  ".pb-stack-grid{display:flex;flex-wrap:wrap;gap:calc(7px * var(--pb-k))}" +
  ".pb-stack-chip{display:inline-flex;align-items:center;gap:calc(6px * var(--pb-k));padding:calc(5px * var(--pb-k)) calc(9px * var(--pb-k));border-radius:calc(8px * var(--pb-k));border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);font-size:calc(12.5px * var(--pb-k));color:#e6e5eb;transition:border-color .2s,background .2s,transform .2s}" +
  ".pb-stack-chip:hover{border-color:rgba(232,255,107,.5);background:rgba(255,255,255,.08);transform:translateY(-1px)}" +
  ".pb-stack-icon{width:calc(14px * var(--pb-k));height:calc(14px * var(--pb-k));flex-shrink:0;color:var(--tech-color,#e6e5eb)}" +
  ".pb-about-tools{display:flex;flex-wrap:wrap;gap:8px}" +
  ".pb-about-tools span{padding:calc(6px * var(--pb-k)) calc(10px * var(--pb-k));border-radius:calc(8px * var(--pb-k));border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);font-size:calc(13px * var(--pb-k));color:#e6e5eb}" +
  ".pb-exp-stack-wrap{gap:calc(12px * var(--pb-k))}" +
  ".pb-exp-stack{display:flex;flex-direction:column;gap:calc(12px * var(--pb-k))}" +
  ".pb-exp-card{display:flex;flex-direction:column;gap:calc(8px * var(--pb-k));padding:calc(16px * var(--pb-k)) calc(18px * var(--pb-k));border-radius:calc(16px * var(--pb-k));border:1px solid rgba(255,255,255,.12);background:linear-gradient(150deg,rgba(199,170,243,.07),rgba(255,255,255,.025))}" +
  ".pb-exp-card-top{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap}" +
  ".pb-exp-card-title{font-size:calc(24px * var(--pb-k));line-height:1.15;font-weight:600;color:#f3f2f6}" +
  ".pb-exp-card-desc{font-size:calc(14.5px * var(--pb-k));line-height:1.55;color:#b4b3bd}" +
  ".pb-root[data-size=s] .pb-exp-flow{padding:calc(8px * var(--pb-k)) 0 calc(24px * var(--pb-k));gap:calc(12px * var(--pb-k))}" +
  ".pb-root[data-size=s] .pb-exp-flow .pb-h2{font-size:calc(27px * var(--pb-k))}" +
  ".pb-root[data-size=s] .pb-exp-org{font-size:calc(16px * var(--pb-k))}" +
  ".pb-root[data-size=s] .pb-exp-flow .pb-p{font-size:calc(15px * var(--pb-k))}" +
  ".pb-root[data-size=s] .pb-exp-link{height:calc(42px * var(--pb-k));font-size:calc(14px * var(--pb-k))}" +
  /* anchor that lands the Experience links inside the scrolling stage */
  ".pb-anchor{position:absolute;left:0;width:1px;height:1px;pointer-events:none}" +
  /* static experience list for reduced motion */
  ".pb-exp-fallback{display:none;background:var(--pb-ink);padding:clamp(72px,9vw,120px) 24px;color:var(--pb-text)}" +
  ".pb-exp-fb-inner{max-width:1120px;margin:0 auto}" +
  ".pb-exp-fb-head{max-width:720px;margin-bottom:48px}" +
  ".pb-eyebrow{color:var(--pb-lilac);font-size:12px;font-weight:600;letter-spacing:.13em;text-transform:uppercase}" +
  ".pb-exp-fb-head h2{margin:16px 0;font-size:clamp(38px,6vw,72px);line-height:1.04;letter-spacing:-.05em;font-weight:600}" +
  ".pb-exp-fb-head p{color:#aaa9b3;font-size:16px;line-height:1.65}" +
  ".pb-exp-fb-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}" +
  ".pb-exp-fb-card{display:flex;flex-direction:column;justify-content:space-between;gap:32px;padding:32px;border:1px solid rgba(255,255,255,.12);border-radius:24px;background:linear-gradient(150deg,rgba(199,170,243,.075),rgba(255,255,255,.025))}" +
  ".pb-exp-fb-index{color:var(--pb-lilac);font-size:12px;letter-spacing:.1em}" +
  ".pb-exp-fb-period{color:var(--pb-lime);font-size:12px}" +
  ".pb-exp-fb-card h3{margin:12px 0 6px;font-size:clamp(24px,2.6vw,38px);line-height:1.1;letter-spacing:-.04em;font-weight:600}" +
  ".pb-exp-fb-contribution{margin-top:20px;max-width:52ch;color:#aaa9b3;font-size:15px;line-height:1.7}" +
  ".pb-root[data-size=s] .pb-exp-fb-grid{grid-template-columns:1fr}" +
  /* footer */
  ".pb-footer{position:relative;padding:calc(72px * var(--pb-k)) calc(40px * var(--pb-k)) calc(28px * var(--pb-k));border-top:1px solid var(--pb-line);background:radial-gradient(70% 120% at 0% 0%,rgba(199,170,243,.07),transparent 60%),var(--pb-ink);font-size:calc(13px * var(--pb-k));color:var(--pb-mute)}" +
  ".pb-fmain{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:calc(48px * var(--pb-k));align-items:end}" +
  ".pb-fcall{display:flex;flex-direction:column;align-items:flex-start;gap:calc(20px * var(--pb-k))}" +
  ".pb-fcall .pb-h2{font-size:calc(40px * var(--pb-k))}" +
  ".pb-fcta{height:calc(46px * var(--pb-k));padding:0 calc(20px * var(--pb-k));border-radius:calc(12px * var(--pb-k));gap:10px;font-size:calc(15px * var(--pb-k))}" +
  ".pb-fcta b{display:inline-block;transition:transform .35s cubic-bezier(.2,.8,.2,1)}" +
  ".pb-fcols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(24px * var(--pb-k))}" +
  ".pb-fcols div{display:flex;flex-direction:column;align-items:flex-start;gap:calc(10px * var(--pb-k));min-width:0}" +
  ".pb-fcols h3{font-size:calc(11px * var(--pb-k));font-weight:500;letter-spacing:.02em;color:var(--pb-mute);margin-bottom:calc(4px * var(--pb-k))}" +
  ".pb-fcols a{color:#f1f0f4;overflow-wrap:anywhere;transition:color .25s}" +
  ".pb-fbar{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:calc(64px * var(--pb-k));padding-top:calc(20px * var(--pb-k));border-top:1px solid var(--pb-line)}" +
  ".pb-fbar a{color:#e9e8ee}" +
  ".pb-fbar a b{display:inline-block;transition:transform .35s cubic-bezier(.2,.8,.2,1)}" +
  ".pb-root[data-size=s] .pb-footer,.pb-root[data-size=m] .pb-footer{padding:48px 16px 72px}" +
  ".pb-root[data-size=s] .pb-fmain{grid-template-columns:1fr;gap:40px}" +
  ".pb-root[data-size=s] .pb-fcall .pb-h2{font-size:28px}" +
  /* the bar's right end sits in 21st's preview-button corner on small frames, so it stacks to the left there */
  ".pb-root[data-size=s] .pb-fbar,.pb-root[data-size=m] .pb-fbar{flex-direction:column;align-items:flex-start;margin-top:40px}" +
  "@keyframes pb-blink{0%,100%{opacity:1}50%{opacity:.35}}" +
  "@keyframes pb-grow{from{transform:scaleY(.04)}to{transform:scaleY(1)}}" +
  "@media (hover:hover) and (pointer:fine){.pb-link:hover{color:#fff;background:rgba(255,255,255,.1)}.pb-sub a:hover{color:#fff;background:rgba(255,255,255,.09)}.pb-sub a:hover b{color:var(--pb-lime);transform:translate(2px,-2px)}.pb-language a:hover{color:#fff;background:rgba(255,255,255,.09)}.pb-exp-link:hover{filter:brightness(1.06)}.pb-exp-link:hover b{transform:translate(2px,-2px)}.pb-cta:hover{filter:brightness(1.06);transform:translateY(-1px)}.pb-fcta:hover b{transform:translateX(4px)}.pb-fbar a:hover b{transform:translateY(-3px)}.pb-fcols a:hover{color:var(--pb-lime)}.pb-menu li a:hover{background:rgba(255,255,255,.06)}.pb-grid:hover{color:#fff;background:rgba(255,255,255,.14)}.pb-tags span:hover,.pb-keys>*:hover{background:rgba(255,255,255,.12)}.pb-seg button:hover{color:#f1f0f4}}" +
  "@media (prefers-reduced-motion:reduce){.pb-bars i,.pb-status i,.pb-chip i,.pb-caret{animation:none}.pb-pill,.pb-badges,.pb-tag,.pb-menu,.pb-menu li,.pb-menu-foot,.pb-dots i{transition:none;filter:none}.pb-track{height:auto!important}.pb-stage{position:relative}.pb-pane{display:none}.pb-anchor{position:relative;top:auto!important}.pb-exp-fallback{display:block}.pb-exp-fb-grid{grid-template-columns:1fr}}"
