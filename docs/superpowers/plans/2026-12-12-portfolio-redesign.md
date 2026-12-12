# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign Nafis's portfolio as a bilingual, mobile-friendly editorial site with separate project collections and reusable project case studies.

**Architecture:** Keep the existing Next.js App Router and add locale-prefixed routes for Indonesian and English. Load profile copy from locale dictionaries and project copy from one typed project registry, then render collection and detail pages from reusable components. Use a light visual system, a portrait in the Hero, Lenis for smooth scrolling, and restrained parallax that degrades for mobile and reduced-motion preferences.

**Tech Stack:** Next.js 16.1 App Router, React 19, TypeScript, Tailwind CSS 4, `next/image`, Framer Motion (already installed), Lenis, Lucide React.

## Global Constraints

- Support only locales `id` and `en`; `/` redirects to `/id`.
- Provide localized routes for `/[locale]`, `/[locale]/projects/software-engineering`, `/[locale]/projects/data-science`, and `/[locale]/projects/[slug]`.
- Present Software Engineering and Data Science/Data Engineering with balanced emphasis.
- Keep the Blog and CMS out of this phase.
- Feature Bantuin, Farmer Creditworthiness, Smart-Matching, Perlinsos Jatim Pipeline, and Asisten Artikel Generator.
- Show Smart-Matching in both collections but use one canonical detail page.
- Never link private repositories or expose private datasets, credentials, or uncleared employer/partner details.
- Label private repositories `Source code private`; label Asisten Artikel Generator as an MVP/prototype using simulated data.
- Confirm roles, outcomes, and metrics before publishing; do not invent them.
- Use a light editorial visual system; place the user's portrait in the Hero and remove the Lanyard from About.
- Use Lenis and subtle parallax on selected decorative elements. Do not require horizontal scrolling or pinned sections.
- Keep touch scrolling natural on mobile and respect `prefers-reduced-motion`.
- Do not edit or fabricate the portrait before the user supplies the image.

---

## File map

| File | Responsibility |
|---|---|
| `src/proxy.ts` | Redirect the root URL to `/id` using the Next.js 16 Proxy convention. |
| `src/app/[locale]/layout.tsx` | Locale-aware root layout, document language, fonts, global CSS, navigation, chat, and smooth-scroll provider. |
| `src/app/[locale]/page.tsx` | Localized home page and section composition. |
| `src/lib/i18n/config.ts` | Supported locale list, locale type, and validation. |
| `src/lib/i18n/get-dictionary.ts` | Load the Indonesian or English UI dictionary. |
| `src/messages/id.ts`, `src/messages/en.ts` | Translated navigation and home-section copy. |
| `src/types/portfolio.ts`, `src/data/projects.ts` | Project schema and the five selected project records. |
| `src/components/Navbar.tsx` | Locale-aware section links, project menu, mobile menu, and language switch. |
| `src/components/sections/*.tsx` | Localized home content and featured-project teaser. |
| `src/components/projects/ProjectCard.tsx` | Accessible project-card link. |
| `src/components/projects/ProjectCollection.tsx` | Reusable category listing. |
| `src/components/projects/ProjectCaseStudy.tsx` | Reusable project-detail layout. |
| `src/app/[locale]/projects/software-engineering/page.tsx` | Software Engineering collection route. |
| `src/app/[locale]/projects/data-science/page.tsx` | Data Science/Data Engineering collection route. |
| `src/app/[locale]/projects/[slug]/page.tsx` | Localized case-study route and metadata. |
| `src/components/providers/LenisProvider.tsx` | Root Lenis provider. |
| `src/components/motion/ParallaxElement.tsx` | Small, reduced-motion-aware decorative parallax wrapper. |
| `src/app/globals.css` | Light design tokens, global layout, and responsive motion styles. |
| `src/components/ChatWidget.tsx`, `src/app/api/chat/route.ts`, `src/utils/portfolio-context.ts` | Localized chat UI and answers aligned with the featured project list and privacy rules. |

## Tasks

### Task 1: Add locale routing and a locale-aware root layout

**Files:**
- Create: `src/lib/i18n/config.ts`
- Create: `src/proxy.ts`
- Move: `src/app/layout.tsx` to `src/app/[locale]/layout.tsx`
- Move: `src/app/page.tsx` to `src/app/[locale]/page.tsx`
- Modify: `src/app/[locale]/layout.tsx`

**Interfaces:**
- Produces `Locale = "id" | "en"`, `isLocale(value: string): value is Locale`, and a locale-aware root layout.
- Root layout receives Next.js 16 promise-based params and renders `<html lang={locale}>`.

- [ ] Define the locale guard in `src/lib/i18n/config.ts`:

```ts
export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}
```

- [ ] Move the existing root layout and home page under `[locale]`; keep `/api/*` route handlers and `/favicon.ico` at their existing app paths.
- [ ] In the locale root layout, await `params`, call `notFound()` for unsupported locales, set the root HTML `lang`, and retain Geist fonts, global CSS, Navbar, and ChatWidget.
- [ ] Create `src/proxy.ts` with a matcher for `/` only and redirect it to `/id`; do not redirect API, asset, or localized paths.
- [ ] Open `/`, `/id`, `/en`, and `/fr` in a browser: expect redirect to `/id`, Indonesian home, English home, and 404 respectively.

### Task 2: Create typed Indonesian and English UI dictionaries

**Files:**
- Create: `src/lib/i18n/get-dictionary.ts`
- Create: `src/messages/id.ts`
- Create: `src/messages/en.ts`
- Modify: `src/app/[locale]/layout.tsx`

**Interfaces:**
- `getDictionary(locale: Locale)` returns one dictionary with the same TypeScript shape for both languages.
- Dictionary sections: `nav`, `hero`, `about`, `resume`, `skills`, `contact`, `footer`, `chat`, and `projects`.

- [ ] Define a shared `Dictionary` type from the Indonesian dictionary and require the English dictionary to satisfy it with `satisfies Dictionary`.
- [ ] Add localized copy for every visible label, button, field, status message, and page introduction; do not leave Indonesian copy in the English version or vice versa.
- [ ] Implement static dictionary loading without a new i18n dependency:

```ts
import type { Locale } from "./config";
import { id } from "@/messages/id";
import { en } from "@/messages/en";

const dictionaries = { id, en };

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
```

- [ ] Load the dictionary in the locale layout and pass `locale` plus the required copy to client components; keep server-rendered copy on the server where possible.
- [ ] Compare the dictionary keys and confirm both locales render every shared navigation and home-section label.

### Task 3: Localize the home sections and preserve their content

**Files:**
- Modify: `src/app/[locale]/page.tsx`
- Modify: `src/components/sections/Hero.tsx`
- Modify: `src/components/sections/About.tsx`
- Modify: `src/components/sections/Resume.tsx`
- Modify: `src/components/sections/SkillsScroll.tsx`

**Interfaces:**
- Each section receives only the dictionary subset it renders, rather than importing locale-specific text itself.
- Home section IDs remain stable: `home`, `about`, `resume`, `skills`, `projects`, and `contact`.

- [ ] Pass translated section copy from the locale home page into each section.
- [ ] Keep the resume download URL `/Resume_Nafis.pdf` and translate its label; do not replace the document.
- [ ] Keep current social links and verified profile facts; do not add unconfirmed dates or metrics.
- [ ] Visit `/id` and `/en` and verify Hero, About, Resume, and Skills use the selected language.

### Task 4: Localize contact and footer sections

**Files:**
- Modify: `src/app/[locale]/page.tsx`
- Modify: `src/components/sections/Contact.tsx`
- Modify: `src/components/sections/Footer.tsx`

**Interfaces:**
- Contact and Footer receive their translated dictionary subsets and the current locale.
- Contact form field names and the `/api/send` payload stay unchanged.

- [ ] Translate the contact heading, form labels, placeholders, sending state, success state, error state, and collaboration copy.
- [ ] Keep contact form field names and `/api/send` payload unchanged.
- [ ] Translate footer navigation labels and descriptive copy; keep social links and the current-year display.
- [ ] Inspect both locales for translated contact labels and status messages; confirm by code review that the `/api/send` payload remains unchanged.

### Task 5: Localize navigation and the chatbot

**Files:**
- Modify: `src/components/Navbar.tsx`
- Modify: `src/components/ChatWidget.tsx`
- Modify: `src/app/api/chat/route.ts`

**Interfaces:**
- `Navbar` and `ChatWidget` receive `locale: Locale` and translated UI copy.
- Chat request body becomes `{ message: string; locale: Locale }`; the response remains `{ reply: string }`.

- [ ] Replace section-only navigation with locale-prefixed Home/About/Resume/Skills/Contact links plus a Projects menu linking to both collection routes.
- [ ] Add an `ID | EN` switch that maps the current home, collection, or case-study path to its equivalent locale path; preserve the page slug.
- [ ] Make the mobile hamburger menu expose the same destinations and use `aria-expanded`, visible focus states, and buttons for menu disclosure.
- [ ] Localize chatbot greeting, welcome bubble, input hint, loading text, and connection error. Key the widget by locale so switching languages resets its initial greeting consistently.
- [ ] Send `locale` with each chat request, validate it in `route.ts`, and instruct Gemini to answer in that language while preserving current topic boundaries and the internship privacy guardrail.
- [ ] Verify the language switch works from the mobile menu and that chat replies follow the active locale without weakening existing confidentiality rules.

### Task 6: Define the project schema and the single source of project content

**Files:**
- Create: `src/types/portfolio.ts`
- Create: `src/data/projects.ts`
- Modify: `src/utils/portfolio-context.ts`

**Interfaces:**
- `ProjectCategory = "software-engineering" | "data-science"`.
- `Project` includes stable `slug`, `categories`, optional `status`, optional `featured`, `tech`, optional image, optional public links, source visibility, and `content: Record<Locale, ProjectCopy>`.
- `ProjectCopy` includes translated title, summary, problem, approach, optional confirmed role, and optional verified outcome.
- `getProjectsByCategory(category)` and `getProjectBySlug(slug)` are the only project lookup functions used by pages.
- `getFeaturedProjects()` returns the home-page selection from records marked `featured`.

- [ ] Define the project and source-visibility types; make role and outcome optional so unavailable details are omitted rather than fabricated.
- [ ] Include `featured?: boolean` so the home teaser is selected from the same project registry.
- [ ] Add these records and stable slugs: `bantuin-mobile-app`, `farmer-creditworthiness`, `smart-matching-budget-optimization`, `perlinsos-jatim-pipeline`, and `asisten-artikel-generator`.
- [ ] Assign Bantuin to Software Engineering; Farmer Creditworthiness and Perlinsos to Data Science; Smart-Matching to both collections; Asisten Artikel Generator to Software Engineering.
- [ ] Link only the known public Bantuin, Farmer Creditworthiness, and Smart-Matching repositories/demos. Do not store private repository URLs in public project data.
- [ ] Set Perlinsos source visibility to private and keep its public description high-level. Set Asisten Artikel Generator status to `prototype` and include a translated simulated-data disclosure.
- [ ] Store Indonesian and English descriptions side by side and include only verified claims. Confirm every project resolves by slug and every category returns the intended records.
- [ ] Update `PORTFOLIO_CONTEXT` to match the five selected projects; describe Perlinsos only at a public-safe level and identify Asisten Artikel Generator as an MVP using simulated data. Remove projects no longer featured from the chatbot's featured-project list.

### Task 7: Build project cards and category collection routes

**Files:**
- Create: `src/components/projects/ProjectCard.tsx`
- Create: `src/components/projects/ProjectCollection.tsx`
- Create: `src/app/[locale]/projects/software-engineering/page.tsx`
- Create: `src/app/[locale]/projects/data-science/page.tsx`
- Modify: `src/messages/id.ts`, `src/messages/en.ts`

**Interfaces:**
- `ProjectCard` accepts `{ project: Project; locale: Locale }` and renders a `Link` to `/${locale}/projects/${project.slug}`.
- `ProjectCollection` accepts `{ category: ProjectCategory; locale: Locale; title: string; description: string }`.

- [ ] Render a semantic link card with image/fallback, category, status when verified, title, short description, technologies, and a translated `View case study` action.
- [ ] Create the Software Engineering route and filter data with `getProjectsByCategory("software-engineering")`.
- [ ] Create the Data Science/Data Engineering route and filter data with `getProjectsByCategory("data-science")`.
- [ ] Render Smart-Matching in both lists with links to the same canonical localized slug.
- [ ] Add localized title, introduction, and empty-state copy to both dictionaries.
- [ ] Navigate to both category routes in `id` and `en`; verify project counts, links, mobile card layout, and language copy.

### Task 8: Build reusable localized case-study pages

**Files:**
- Create: `src/components/projects/ProjectCaseStudy.tsx`
- Create: `src/app/[locale]/projects/[slug]/page.tsx`
- Modify: `src/messages/id.ts`, `src/messages/en.ts`

**Interfaces:**
- `ProjectCaseStudy` accepts `{ project: Project; locale: Locale }`.
- The route awaits `{ locale, slug }`, validates locale, loads the project by slug, and calls `notFound()` when no project exists.

- [ ] Render snapshot, context/problem, contribution/approach, high-level workflow, verified result or current status, and available demo/public source links.
- [ ] Omit missing roles and outcomes; do not render empty metric blocks.
- [ ] Render `Source code private` for Perlinsos and Asisten Artikel Generator without exposing private URLs.
- [ ] Show the simulated-data notice on the Asisten Artikel Generator detail page in both languages.
- [ ] Open each selected detail route directly in both locales and a nonexistent slug; expect translated content and a 404 for the missing project.

### Task 9: Redesign the home project section and light visual system

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/sections/Hero.tsx`
- Modify: `src/components/sections/About.tsx`
- Modify: `src/components/sections/Projects.tsx`
- Modify: `src/components/sections/Resume.tsx`
- Modify: `src/components/sections/SkillsScroll.tsx`
- Modify: `src/components/sections/Contact.tsx`
- Modify: `src/components/sections/Footer.tsx`
- Modify: `src/components/Navbar.tsx`
- Modify: `src/components/ChatWidget.tsx`
- Create: `public/images/nafis-portrait.webp` after the user supplies the photo.

**Interfaces:**
- Home `Projects` becomes a short featured-project section with links to both collection routes; it no longer owns modal project data.
- Hero receives an optimized portrait path and descriptive alt text.

- [ ] Replace dark-only global tokens and the universal smooth-scroll rule with warm white, dark ink, gray, and one accent color; keep section spacing and type responsive.
- [ ] Build the Hero as two columns on desktop and a readable vertical stack on mobile; keep the existing resume download action.
- [ ] Ask for the user's image if it is not attached when this task begins. Use the image-generation editing tool to apply only a natural crop, neutral background cleanup, and restrained light/color correction; do not generate a substitute portrait or alter skin tone.
- [ ] Use `next/image` with responsive `sizes`, stable aspect ratio, and alt text; keep a neutral fallback until the final asset is supplied.
- [ ] Remove the Lanyard visual from About and leave biography/highlight stats in that section.
- [ ] Reduce the home Projects section to featured links for Bantuin, Farmer Creditworthiness, and Smart-Matching, with clear links to each collection.
- [ ] Check the Hero, About, section headings, form, cards, and footer at phone and desktop widths for overflow and contrast.

### Task 10: Add Lenis and reduced-motion-aware parallax

**Files:**
- Create: `src/components/providers/LenisProvider.tsx`
- Create: `src/components/motion/ParallaxElement.tsx`
- Modify: `src/app/[locale]/layout.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/components/sections/Hero.tsx`
- Modify: `src/components/sections/About.tsx`
- Modify: `src/components/Videomodal.tsx`
- Modify: `package.json`, `package-lock.json`, `pnpm-lock.yaml`

**Interfaces:**
- `LenisProvider` wraps localized page content and the navbar with `ReactLenis` from `lenis/react`.
- `ParallaxElement` accepts children and a small numeric speed; its default behavior is static when reduced motion is active or the viewport is small.

- [ ] Add `lenis` and keep both tracked lockfiles synchronized.
- [ ] Import `lenis/dist/lenis.css` and remove conflicting global `scroll-behavior: smooth` rules.
- [ ] Mount one root `ReactLenis` instance; enable anchor support and keep default native touch behavior.
- [ ] Add parallax only to decorative Hero/About elements using Framer Motion `useScroll`/`useTransform`; keep copy, buttons, and card hit targets out of the moving layer.
- [ ] Use `useReducedMotion` and a small-screen breakpoint to disable or reduce transform distance; do not add GSAP or another animation dependency.
- [ ] Mark the retained video modal's inner scroll area with Lenis prevention or stop Lenis while the modal is open, then restore it on close.
- [ ] Scroll with wheel, touch, keyboard, anchor links, and reduced-motion settings; confirm no content becomes unreachable.

### Task 11: Remove the now-unused WebGL lanyard and background

**Files:**
- Delete: `src/components/ui/Lanyard.tsx`
- Delete: `src/components/ui/LiquidEther.tsx`
- Delete: `src/style/Lanyard.css`
- Delete: `src/style/LiquidEther.css`
- Delete: `src/types/three-meshline.d.ts`
- Delete: `public/lanyard/card.glb`, `public/lanyard/lanyard.webp`
- Modify: `package.json`, `package-lock.json`, `pnpm-lock.yaml`

**Interfaces:**
- No component imports `three`, `@react-three/*`, or `meshline` after this task.

- [ ] Run a source search for `LiquidEther`, `Lanyard`, `three`, `@react-three`, and `meshline`; ensure only the files listed for deletion reference them.
- [ ] Delete the unused WebGL components, their style/type files, and their lanyard assets after Hero/About no longer import them.
- [ ] Remove `three`, `@react-three/drei`, `@react-three/fiber`, `@react-three/rapier`, `meshline`, and `@types/three` from dependencies.
- [ ] Regenerate `package-lock.json` with npm and `pnpm-lock.yaml` with pnpm lockfile-only mode; confirm no remaining source imports depend on the removed packages.

### Task 12: Finish SEO, accessibility, and cross-route review

**Files:**
- Modify: `src/app/[locale]/layout.tsx`
- Modify: `src/app/[locale]/page.tsx`
- Modify: `src/app/[locale]/projects/software-engineering/page.tsx`
- Modify: `src/app/[locale]/projects/data-science/page.tsx`
- Modify: `src/app/[locale]/projects/[slug]/page.tsx`
- Modify: `src/components/Navbar.tsx`
- Modify: `src/components/projects/ProjectCard.tsx`

- [ ] Add locale-aware title/description metadata and alternate links without inventing a deployment domain.
- [ ] Verify `lang="id"` and `lang="en"` on their respective document roots.
- [ ] Tab through the desktop and mobile navigation, project menu, language switch, cards, resume link, and contact form; confirm focus remains visible and controls have descriptive labels.
- [ ] Verify missing images show the neutral fallback and private projects never expose source links.
- [ ] Manually inspect `/`, all five project detail pages in both locales, the two collection pages in both locales, and the not-found route at phone and desktop widths.
- [ ] If implementation verification is requested, run the existing `npm run lint` and `npm run build` scripts; no new automated test suite is part of this plan.

## References

- [Next.js internationalization guide](https://nextjs.org/docs/app/guides/internationalization) — locale segment, nested root layout, and static dictionaries.
- [Next.js Proxy convention](https://nextjs.org/docs/app/api-reference/file-conventions/proxy) — Next.js 16 root redirect convention.
- [Lenis React integration](https://github.com/darkroomengineering/lenis/blob/main/packages/react/README.md) — React provider and reduced-motion behavior.
