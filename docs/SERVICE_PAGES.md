# Service pages: how to add one

Pages live in `src/data/services.ts` (one entry per page). The template is `src/pages/[slug].astro`.
The URL is `/<slug>/` (apex host, trailing slash).

## Add a page
1. Copy an entry in `servicePages`, set a new `slug`, `nav` (which home section it belongs to) and `primaryKeyword`.
2. Keyword rule (from the keyword map): **one primary keyword per page**, used once each in the
   `title`, `description`, `h1` and the first `intro` paragraph. Secondaries go in a section or FAQ, once each. No stuffing.
3. Write the content from Jaz's first-hand knowledge. Do not copy third-party blogs. Do not put prices that change
   (parking, fares) on the page; link to the official source and date-stamp with `updated`.
4. Preview drafts: `npm run dev`, or `npm run build:drafts && npm run preview`. Drafts are `noindex`, excluded from the sitemap,
   `llms.txt` and the nav, and show a red DRAFT banner.
5. When Jaz approves: set `reviewedByJaz: true` (shows "Reviewed by Jaz"), update `updated`, then `published: true`.
   The build **fails** if a published page still has `[TODO` text, is missing its primary keyword in the
   title, description, H1 or first paragraph, or has no FAQs.

## What publishing does automatically
- Page appears at `/<slug>/` with Service, FAQPage, BreadcrumbList and WebPage JSON-LD.
- Added to `sitemap.xml` and `llms.txt`.
- The Services menu and the matching home card link to the page ("Learn more →").

## Checklist before publishing
- [ ] Primary keyword in title, description, H1, first paragraph (once each)
- [ ] Facts verified on official sources (Port of Galveston, cruise line, Disney) and dated
- [ ] No promises ("cheapest", "best price"), no "official/authorized" as Jaz's own title
- [ ] FAQ answers are real, not filler
- [ ] Jaz reviewed and approved

## Extra fields (added with the first 7 pages)
- `spoke: true`: a page that hangs off a pillar (e.g. one cruise line). The nav and home card keep pointing to the pillar page; spokes are listed under "Cruise guides" in `llms.txt`.
- `relatedSlugs`: cross-link cards to other pages by slug. `blocks[].links`: inline links under a block. Both only render for pages that are published (or visible in draft mode), so you never ship a link to an unpublished page.
- `cardTitle` / `cardBlurb`: how this page appears when another page links to it.
- `sources` / `sourcesChecked`: renders a "Sources" list with the date the facts were checked.
- Keyword checks treat hyphens and spaces the same ("all-inclusive" matches "all inclusive").
- Keep wording distinct between sibling pages (especially the cruise-line pages) to avoid duplicate content.

## Status (3 Dec 2026)
Exactly four service pages (client decision): `cruises-from-galveston`, `disney-travel-agent`,
`all-inclusive-vacation-planner`, `group-travel-reunions`. Related topics are sections of these pages, not separate pages
(e.g. Carnival, Royal Caribbean and Disney Cruise Line are sections of the cruise page, with `id`s for deep links and an
"On this page" list). The old line pages redirect to those sections (`public/_redirects`).

## SEO, AEO and GEO built into every service page
- **SEO:** unique title (<=61 chars) and description (<=160), one H1, canonical on the apex host with trailing slash, OG/Twitter with a per-page 1200x630 image (`public/og/<slug>.jpg`), hreflang, parent breadcrumbs (visible and in schema), internal links between pillar and spokes, sitemap entry with `lastmod` and images, responsive images (`srcset`, explicit width/height, hero preloaded).
- **AEO (answer engines):** a "quick answer" box under the hero (40-70 words, answer first, key facts) that is also the schema `abstract` and is marked `speakable`; FAQ answers start with the direct answer; FAQPage schema matches the visible FAQ.
- **GEO (generative engines):** entities with official URLs (`about`, `contentLocation`, e.g. Port of Galveston as a Place with its address), `citation` for the official sources, author (Jaz, Person) and publisher (Organization), visible sources and dates, `llms.txt` and `llms-full.txt` (which includes the full text of every published page), AI crawlers allowed in `robots.txt`.
- **Technical:** 404 page (noindex), skip link, focus styles, security and cache headers (`public/_headers`), redirects (`public/_redirects`), no layout shift.

Run `npm run build && npm run audit` before publishing. It must print `ALL CHECKS PASS`.
