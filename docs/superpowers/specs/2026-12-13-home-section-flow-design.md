# Portfolio Home Section Flow

## Goal

Make the existing Point Bust portfolio tell a clear story of Nafis's Software Engineering and Data Science experience. Keep the dark template, portrait point cloud, bilingual routes, project collections, and case studies. Make the home page useful on mobile even when motion is reduced.

## Content order

1. **Hero:** portrait point cloud, name, and a concise statement connecting Software Engineering and Data Science. Provide a visible route to the selected work.
2. **Experience in two fields:** two equally prominent panels for Software Engineer Intern and current Data Science Intern. Each shows role, verified organization if available, a short contribution, and a relevant case study link. Do not present DBS Foundation Coding Camp training as the current internship. Until the current internship organization and work details are supplied, use only the user-confirmed role and a general description without employer, dates, metrics, or confidential work details.
3. **Selected projects:** show a balanced selection from both fields, each with the problem, contribution/approach, category, and a case study link. Keep links to the two dedicated project collection pages. Private projects expose only cleared general summaries.
4. **How I work:** explain a compact sequence: understand the problem, explore options or data, build, evaluate, and iterate. Show where the process differs between software and data work without duplicating full case studies.
5. **About:** education, career direction, and a short set of technologies tied to actual projects. Keep the complete technology list out of the home page.
6. **Contact:** clear invitation, email/contact form, and professional profile links already present and verified in the project.

## Visual and scroll behavior

Preserve the template's dark palette, type scale, point texture, rounded cards, and spacing language across all sections. Use the portrait as the opening visual anchor. Transition into experience with subtle depth and staggered panels; let selected project cards move at slightly different rates on large screens. Keep body copy static and readable. Use restrained reveal effects in process and about. Do not add horizontal scrolling or additional long pinned sequences.

On narrow screens, stack all content in one column, show full text and links without hover, maintain a sensible reading order, and reduce decorative motion. Touch scrolling remains native and smooth. Respect `prefers-reduced-motion` by displaying the same content with no required scroll animation. Maintain readable contrast, keyboard focus, and semantic headings.

## Content and component boundaries

Keep bilingual copy in the existing `id` and `en` dictionaries and project facts in the project registry. Compose the home page from focused sections with explicit props. The Point Bust scene remains responsible for the hero's canvas and scroll choreography; content sections consume plain copy and project data. Avoid adding employer facts, outcomes, or metrics without confirmation. Existing category and detail routes remain the destination for deeper information.

## Behavior and failure cases

If WebGL, image loading, or JavaScript animation fails, the hero still shows the name and navigation. Project and contact links remain ordinary links. If a project image is absent, the card still displays its title and summary. The layout remains readable at mobile widths and with long translated text.

## Acceptance criteria

- A visitor can identify both fields and find supporting projects within the first three sections.
- Each section answers a different question: who, experience, evidence, method, background, and contact.
- Mobile users can read every section and open each route without relying on hover or animation.
- Indonesian and English versions have equivalent content and working links.
- Private work and unverified internship facts are not invented or exposed.
