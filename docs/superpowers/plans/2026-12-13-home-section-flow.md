# Portfolio Home Section Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the current Point Bust home page into a clear, bilingual story of two internships, selected work, working method, background, and contact that reads well on mobile.

**Architecture:** Keep Next.js App Router, locale routes, the portrait point cloud, and project registry. Limit the existing `PointBustTemplate` to the hero scene and its own visual scroll transition. Compose five content sections beneath it from focused components, shared typed copy, and existing project records. Use native vertical reading order, CSS transforms for light decoration, and reduced-motion fallbacks.

**Tech Stack:** Next.js 16.1, React 19, TypeScript, Tailwind CSS 4, Three.js, Lenis, existing CSS.

## Global Constraints

- Keep `/id` and `/en` equivalent. Keep both project collection routes and reusable case-study routes.
- Preserve the dark Point Bust palette, portrait, dot texture, typography, and rounded-card language.
- Six sections in this order: Hero, Experience in two fields, Selected projects, How I work, About, Contact.
- Software Engineer Intern: PT Mudapedia Digital Indonesia, Feb–May 2026; web features, REST API, Agile collaboration.
- Data Scientist Intern: SEAL on the Diskominfo Jawa Timur project, 2026–present; indicator analysis, BPS/SIMDASI data processing, article-assistant prototype.
- Coding Camp powered by DBS Foundation is training, not an internship.
- Do not expose private data, unpublished metrics, or operational details. Link only to cleared case-study summaries.
- The December 2026 CV lists GPA 3.84/4.00; the site currently says 3.72/4.00. Omit GPA from home until verified, and reconcile old copy before exposing it elsewhere.
- Mobile content and links must be available without hover, sticky scroll, WebGL, or motion. Honor `prefers-reduced-motion`.
- No horizontal scrolling; retain natural touch scrolling.

---

## File map

| File | Responsibility |
|---|---|
| `src/components/ui/point-bust-template.tsx` | Hero canvas and short visual transition; no longer owns experience, projects, process, or about content. |
| `src/app/[locale]/page.tsx` | Compose six sections in reading order and select featured projects. |
| `src/messages/id.ts`, `src/messages/en.ts` | Equal bilingual copy for the new home sections. |
| `src/components/home/HomeExperience.tsx` | Two internship cards with verified contribution and case-study links. |
| `src/components/home/HomeProjects.tsx` | Balanced featured cards and category links. |
| `src/components/home/HomeProcess.tsx` | Five-step method and its software/data distinctions. |
| `src/components/home/HomeAbout.tsx` | Education, direction, training, and project-linked technologies. |
| `src/components/home/HomeSection.css` | Shared dark section tokens, responsive layout, and reduced-motion behavior. |

## Task 1: Separate the hero scene from content

**Files:** Modify `src/components/ui/point-bust-template.tsx`, `src/app/[locale]/page.tsx`.

**Interfaces:** `PointBustTemplate` accepts `headline`, `name`, `locale`, `portrait`, and `heroAction: { label: string; href: string }`. It renders the hero and an accessible fallback; regular content follows as siblings on the page.

- [ ] Record the current scroll milestones (`TRACK`, `scene()`, `poses()`, `ANCHORS`) and remove the old work/process/build panels and their menu links. Retain the portrait canvas, pixel headline, pointer response, and one short hero-to-content transition. Set the transition endpoint to the start of `#experience`.
- [ ] Replace scene-specific props (`projects`, `categoryLinks`, `afterStage`) with `heroAction` and render an ordinary link in the hero. Keep the readable `<h1>` fallback visible if image or WebGL initialization fails.
- [ ] In `page.tsx`, render `<PointBustTemplate ... heroAction={{ label: dictionary.home.viewExperience, href: '#experience' }} />` followed by a temporary `<main id="experience">` landmark. Ensure the existing `Contact` is not duplicated.

```tsx
<PointBustTemplate
  locale={locale}
  portrait="/images/nafis-portrait.png"
  headline={"M NAFIS\nFAKHRUDIN"}
  name="M Nafis Fakhrudin"
  heroAction={{ label: dictionary.home.viewExperience, href: "#experience" }}
/>
<main id="experience">{/* The remaining sections are added in Tasks 2–4. */}</main>
```
- [ ] Manually inspect `/id` and `/en` at desktop and phone widths: the hero reaches the following content via normal scroll; keyboard navigation and fallback name/link work.
- [ ] Commit: `feat: separate point cloud hero from home content`.

## Task 2: Add verified bilingual content and two internship panels

**Files:** Modify `src/messages/id.ts`, `src/messages/en.ts`, `src/app/[locale]/page.tsx`; create `src/components/home/HomeExperience.tsx`, `src/components/home/HomeSection.css`.

**Interfaces:** Add `home` copy with `viewExperience`, `experienceTitle`, `experienceIntro`, and two `internships` entries (`role`, `organization`, `period`, `contribution`, `caseStudyLabel`, `caseStudySlug`). `HomeExperience({ copy, locale })` renders `id="experience"` and ordinary localized links.

- [ ] Add the factual internship copy from the approved spec to both dictionaries. Use `perlinsos-jatim-pipeline` as the data example only if its existing case study remains cleared. Use an existing software case study for Mudapedia only when that project is truly associated with the internship; otherwise link to the Software Engineering collection.
- [ ] Build two semantic `<article>` cards under one `<h2>`. Import `Dictionary` from `@/messages/id` and `Locale` from `@/lib/i18n/config`. Move `id="experience"` from the temporary Task 1 landmark onto this section. Show role, organization, period, one concise contribution, and one link. On wide screens use a balanced two-column grid; below 768px use one column. Do not hide key copy on hover.

```tsx
export function HomeExperience({ copy, locale }: {
  copy: Dictionary["home"];
  locale: Locale;
}) {
  return <section id="experience" aria-labelledby="experience-title">
    <h2 id="experience-title">{copy.experienceTitle}</h2>
    <div className="home-experience-grid">{copy.internships.map((item) =>
      <article key={item.role}>
        <h3>{item.role}</h3><p>{item.organization} · {item.period}</p>
        <p>{item.contribution}</p>
        <a href={item.caseStudySlug.startsWith("/") ? item.caseStudySlug : `/${locale}/projects/${item.caseStudySlug}`}>{item.caseStudyLabel}</a>
      </article>
    )}</div>
  </section>;
}
```
- [ ] Add an unobtrusive reveal/parallax transform to decorative card surfaces only. Disable it under `prefers-reduced-motion`; keep card text and links stationary.
- [ ] Manually compare both locales and inspect at 360px and 1280px; verify long names wrap and no card overflows.
- [ ] Commit: `feat: show two verified internship paths`.

## Task 3: Add evidence and method sections

**Files:** Create `src/components/home/HomeProjects.tsx`, `src/components/home/HomeProcess.tsx`; modify `src/messages/id.ts`, `src/messages/en.ts`, `src/app/[locale]/page.tsx`, `src/components/home/HomeSection.css`.

**Interfaces:** `HomeProjects({ projects, locale, copy, categoryLinks })` accepts project records from `getFeaturedProjects()` and localized collection links. `HomeProcess({ copy })` renders a five-step sequence. Each owns a unique section ID (`projects`, `process`).

- [ ] Select a balanced visible set from the existing registry: at least one Software Engineering case study and one Data Science/Data Engineering case study. Show title, category, short problem/approach text from the registry, and a standard case-study link. Keep private-source notices on detail pages.
- [ ] Add the two category links after the featured cards. Cards use one column on phones, two at tablet widths, and no horizontal carousel.
- [ ] Render the method sequence as five ordered steps: understand, explore, build, evaluate, iterate. Include one compact note distinguishing software validation from data evaluation. Use a semantic `<ol>` so the sequence remains clear without animation.

```tsx
<section id="process" aria-labelledby="process-title">
  <h2 id="process-title">{copy.processTitle}</h2>
  <ol>{copy.processSteps.map((step) =>
    <li key={step.title}><h3>{step.title}</h3><p>{step.description}</p></li>
  )}</ol>
</section>
```
- [ ] Use small depth shifts only on decorative frames or card backgrounds on desktop; let all text follow normal document flow. Verify touch scroll and reduced-motion styles.
- [ ] Commit: `feat: connect selected work with working method`.

## Task 4: Finish About, contact, navigation, and copy consistency

**Files:** Create `src/components/home/HomeAbout.tsx`; modify `src/app/[locale]/page.tsx`, `src/components/ui/point-bust-template.tsx`, `src/messages/id.ts`, `src/messages/en.ts`, `src/components/home/HomeSection.css`, `src/components/sections/Contact.tsx` only if required for style consistency.

**Interfaces:** `HomeAbout({ copy })` owns `id="about"`; existing `Contact` owns one `id="contact"`. The home navigation lists the six section IDs and the two collection routes.

- [ ] Build About with Politeknik Negeri Banyuwangi D4 education, career direction, DBS Coding Camp as training, and a small technology set tied to shown projects. Omit GPA from home. Correct stale GPA and stale “Data Scientist Trainee as current role” copy in locale dictionaries where still surfaced.
- [ ] Render one contact section after About and remove duplicate contact call-to-action blocks. Ensure the template navigation and footer point to real IDs (`#experience`, `#projects`, `#process`, `#about`, `#contact`) and localized collection routes.

```tsx
<main>
  <HomeExperience copy={dictionary.home} locale={locale} />
  <HomeProjects projects={featuredProjects} locale={locale} copy={dictionary.home} categoryLinks={categoryLinks} />
  <HomeProcess copy={dictionary.home} />
  <HomeAbout copy={dictionary.home} />
  <section id="contact"><Contact copy={dictionary.contact} /></section>
</main>
```
- [ ] Review all section headings as a coherent story in `/id` and `/en`. Check 360px phone, tablet, desktop, keyboard focus, image failure fallback, and reduced-motion mode. Run `npx tsc --noEmit` and `npm run lint`; resolve new errors.
- [ ] Commit: `feat: complete bilingual responsive home narrative`.

## Final review

- [ ] Compare each requirement in the approved spec against the live page. Confirm the first three sections establish both internships and their evidence.
- [ ] Check `git diff --check`, working-tree status, and summarize any remaining factual limitations to the user.
