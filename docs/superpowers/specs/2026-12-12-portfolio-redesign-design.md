# Portfolio Redesign Design

## Big picture

Redesign the existing Next.js portfolio as a light, editorial presentation of Nafis's Software Engineering and Data Science work. The portfolio will keep its main profile sections, move the visual focus from the 3D lanyard to a real portrait, add gentle parallax with Lenis smooth scrolling, and make project discovery and project stories easier to navigate on desktop and mobile.

The blog idea is explicitly deferred. This design covers the portfolio redesign and project information architecture only.

## Goals

- Present Software Engineering and Data Science with balanced emphasis.
- Offer complete Indonesian and English versions with clear locale-specific URLs.
- Make the site responsive and readable on phones.
- Use subtle parallax in several sections and Lenis for smoother scrolling while respecting reduced-motion preferences.
- Remove the 3D lanyard/card from About and feature the user's portrait in the Hero.
- Give Software Engineering and Data Science/Data Engineering projects their own collection pages.
- Give each featured project a dedicated case study page using a reusable layout.
- Show project status, role, and public-safe information accurately, without inventing results or exposing private source material.

## Out of scope

- Blog pages, CMS, or article publishing workflow.
- Rewriting project code, building new project demos, or changing the projects themselves.
- Publishing private repositories or project materials.
- Creating or editing the portrait before the user provides the photo.

## Project selection and disclosure

Featured projects selected so far:

1. **Bantuin Mobile App** — Software Engineering / Mobile. Use the public [E-commerce-Bantuin](https://github.com/nafisfhkr/E-commerce-Bantuin) repository if it is the correct shareable repository. Do not link the separate private `Proyek-Bantuin` repository.
2. **Farmer Creditworthiness System** — Data Science / ML. Public repository: [native-ahp-knn-implementation](https://github.com/nafisfhkr/native-ahp-knn-implementation).
3. **Smart-Matching Influencer and Budget Optimization** — Data Science / Software Engineering. Treat the related [Data Science capstone](https://github.com/nafisfhkr/Capstone-Project-Data-Science---CC26-PSU142) and [Fluensy application](https://github.com/nafisfhkr/Project-Fluensy-Capstone) repositories as one project story, not duplicate projects.
4. **Perlinsos Jatim Pipeline** — Data Engineering. The repository is private and its README describes ingestion from a public API. The portfolio may present a high-level case study without a source-code link or internal details.
5. **Asisten Artikel Generator** — Software Engineering / data-to-article assistant prototype. The repository is private and the README labels it an MVP using simulated data. The portfolio must call it an MVP/prototype and clearly label simulated data; it must not present it as an operational public-data product.

Private repositories are not linked. Public descriptions must omit credentials, private datasets, employer or partner details that are not cleared for release, and non-public implementation information. Any performance metric or personal contribution must be confirmed before publication. Projects with private sources display a clear `Source code private` label.

## Information architecture

### Localized routes

- `/` — Redirect to the default Indonesian home route, `/id`.
- `/id` and `/en` — Localized home pages with Home, About, Experience, Skills, featured projects, and Contact.
- `/[locale]/projects/software-engineering` — localized Software Engineering collection.
- `/[locale]/projects/data-science` — localized Data Science and Data Engineering collection.
- `/[locale]/projects/[slug]` — localized reusable case study page for one project.

Only `id` and `en` are supported locale values; unknown locale values return 404. The global navigation includes a Projects menu with links to both collections and an `ID | EN` language switch. The mobile hamburger menu exposes the same links and switch. Changing language preserves the current page when its translation exists. The Blog menu is not included in this phase.

Smart-Matching may appear in both project collections because it spans software and data work. Both cards resolve to the same canonical case study URL.

### Collection pages

Each collection page contains a page title and short introduction, followed by responsive project cards. A card includes the project name, discipline/status, short description, selected technologies, and a `View case study` action. Links to demos and public repositories appear only when available and appropriate.

### Case study pages

Use a shared page template with these sections:

1. Project snapshot: category, status, confirmed role if available, and technology stack.
2. Context and problem.
3. Personal contribution and approach.
4. System, data, or model workflow at a high level.
5. Verifiable outcome, lesson, or current status.
6. Demo, public source repository, or a `Source code private` note.

Unavailable project slugs return a standard Next.js 404 page. Avoid empty metric sections; omit a result if it cannot be verified.

## Visual design

- Light editorial direction: warm white background, dark ink text, restrained gray tones, and one strong accent color.
- Strong, readable typography and generous spacing; keep decorative effects secondary to project content.
- Move the portrait into a two-column Hero on desktop, beside profile text and actions. On mobile, stack content so the name, focus areas, portrait, and primary action remain easy to scan.
- Remove the Lanyard from About; keep that section focused on biography and stats so the portrait appears only once. Use a natural half-body crop, clean neutral background, and restrained lighting/color correction. Do not apply filters that change skin tone. The actual photo asset is pending from the user.
- Reduce or remove the LiquidEther/WebGL background so the portrait and message remain clear and the first screen stays lighter.

## Motion and mobile behavior

- Use Lenis for page-level smooth scrolling and subtle parallax for selected decorative elements in multiple sections.
- Parallax must not move essential text or controls in ways that impair reading or interaction.
- Preserve normal vertical document flow; do not require horizontal scrolling or pinned sections to reach content.
- Keep touch scrolling natural on mobile and lower or omit parallax amplitude on small screens.
- Respect `prefers-reduced-motion`: disable parallax and smooth interpolation when reduced motion is requested. Ensure anchor navigation still reaches its target with the fixed navbar offset.
- Ensure nested scrollable content such as any retained video viewer can scroll without trapping the page.

## Implementation architecture

Keep the existing Next.js App Router application. Use locale route segments for Indonesian and English content. Store portfolio project content in a typed local data module as the single source for collection cards and detail pages, with explicit copy for each language rather than runtime machine translation. Each project has a stable slug, category tags, status, translated title and summary, an optional confirmed role, technology list, translated case-study sections, and optional public links/media.

Use server-rendered collection and case-study pages where possible. Keep client components limited to interactive navigation and motion behavior. Reuse the project-card and case-study layout components across categories. Use Next.js image optimization for the portrait and project images, with descriptive alt text.

## Error handling and accessibility

- Unknown project slug: return the normal 404 route.
- Missing project image: show a neutral fallback rather than a broken image.
- Missing demo or repository: omit that action and keep the case study readable.
- Private project link: show `Source code private`; never expose a private URL as a public action.
- Use semantic headings, keyboard-accessible navigation, visible focus states, descriptive link labels, and meaningful image alt text.
- Set the document language and page metadata to match the active locale; provide alternate locale metadata for translated pages.
- Do not make motion necessary to understand any project or navigate the site.

## Acceptance criteria

- Visitors can navigate to separate Software Engineering and Data Science/Data Engineering project collections from desktop and mobile navigation.
- Visitors can switch between Indonesian and English while staying on the equivalent page when a translation exists; `/` resolves to `/id`.
- Every selected project has one dedicated detail page; Smart-Matching has one canonical page even if it appears in both collections.
- The five selected projects are represented with the disclosure rules above; private repositories are not linked.
- The site uses a light editorial visual system, the Lanyard is removed, and the portrait appears in the Hero after the user supplies it.
- Lenis and parallax are subtle, mobile-friendly, and reduced when the visitor requests reduced motion.
- Project pages do not invent user roles, project outcomes, or metrics.
- Blog/CMS work remains deferred.

## Verification approach

During implementation, check each locale and route at mobile and desktop widths; verify navigation, language switching, direct loading of case-study URLs, missing-slug behavior, keyboard access, image fallbacks, and reduced-motion behavior. Check that Lenis does not break anchor links or nested video content. Run the existing project lint/build commands only when implementation verification is requested.

## Reference

- [Lenis React integration](https://github.com/darkroomengineering/lenis/blob/main/packages/react/README.md)
- [Lenis reduced-motion behavior and limitations](https://github.com/darkroomengineering/lenis#readme)
