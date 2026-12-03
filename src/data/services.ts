// Service page definitions. One entry = one page at /<slug>/ built by src/pages/[slug].astro.
// Nothing here is published until `published: true`. See docs/SERVICE_PAGES.md.
import { SITE } from './site';

export type NavKey = 'theme-park' | 'cruises' | 'all-inclusive' | 'group-travel';

export interface Block {
  /** Small label above the heading, e.g. "Getting there". */
  kicker?: string;
  h2: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
  /** Highlighted callout under the block. */
  note?: string;
}

export interface ServicePage {
  slug: string;
  /** false = draft: built only in dev or with SHOW_DRAFTS=1, marked noindex, not in sitemap/llms/nav. */
  published: boolean;
  /** ISO date of the last content review (shown on the page and in the sitemap). */
  updated: string;
  /** Show "Reviewed by Jaz" only after Jaz has approved the page. */
  reviewedByJaz?: boolean;
  /** Which home section / nav item this page belongs to. */
  nav: NavKey;
  pillar: string; // eyebrow above the H1
  /** KB rule: the ONE primary keyword. Must appear in title, description, H1 and the first intro paragraph. */
  primaryKeyword: string;
  /** Documentation only (not rendered): secondaries to place once each, naturally. */
  secondaryKeywords: string[];
  title: string; // <title>, aim for 50–60 chars
  description: string; // meta description, aim for 140–160 chars
  h1: string;
  intro: string[];
  serviceType: string; // schema.org Service.serviceType
  image?: { src: string; alt: string };
  /** [value, label] cards shown under the hero. */
  glance: [string, string][];
  blocks: Block[];
  faqs: [string, string][];
  /** Nav keys of other services to cross-link. */
  related: NavKey[];
}

// ---------------------------------------------------------------------------------------------
// Drafts / pages. Copy the draft below to add a page. Replace every [TODO ...] with real,
// Jaz-confirmed content before setting published: true (the build refuses to publish a page that
// still contains "[TODO").
// ---------------------------------------------------------------------------------------------
export const servicePages: ServicePage[] = [
  {
    slug: 'cruises-from-galveston',
    published: false,
    updated: '2026-12-03',
    nav: 'cruises',
    pillar: 'Cruise planning',
    primaryKeyword: 'cruises from galveston',
    secondaryKeywords: [
      'cruises from galveston port',
      'western caribbean cruises from galveston',
      'cruises from galveston to bahamas',
      'cruises from galveston to mexico',
      '3 day cruises from galveston',
      '4 day cruises from galveston',
      'family cruises from galveston',
    ],
    title: 'Cruises from Galveston: Planned Around Your Budget | Journeys by Jaz',
    description:
      'Planning cruises from Galveston? Jaz compares ships, cabins, parking and a pre-cruise hotel night, and sends 2–3 custom options in 3 days for a $35 planning fee.',
    h1: 'Cruises from Galveston, planned around your budget',
    intro: [
      'Cruises from Galveston let Houston-area travelers drive to the port instead of flying. The Port of Galveston is about an hour from Houston, and several cruise lines sail from it.',
      'I’m Jaz, a vacation planner and travel agent. Tell me your dates and your budget, and in 3 days you’ll get 2–3 custom options with what’s included spelled out.',
    ],
    serviceType: 'Cruise planning',
    image: undefined,
    glance: [
      ['~1 hr', 'Drive from Houston to the Port of Galveston'],
      ['$35', 'Planning fee, separate from your cruise cost'],
      ['3 days', 'Until your 2–3 options arrive'],
      ['[TODO]', '[TODO: a fourth quick fact, e.g. number of lines that sail from Galveston, confirmed by Jaz]'],
    ],
    blocks: [
      {
        kicker: 'Why Galveston',
        h2: 'Why sail from Galveston instead of flying',
        paragraphs: [
          'Several cruise lines sail from the Port of Galveston, about an hour from Houston, so you can drive instead of fly. Disney Magic has run 4-, 5- and 7-night trips there. Dates change, so I check the current schedule before I send options.',
          '[TODO: Jaz’s own reasons and experience, in her words (2–3 sentences).]',
        ],
      },
      {
        kicker: 'Cruise lines',
        h2: 'Cruise lines that sail from Galveston',
        paragraphs: ['[TODO: one sentence intro. Confirm current lines and terminals on the Port of Galveston website and each cruise line page. Do not copy from third-party blogs.]'],
        table: {
          head: ['Cruise line', 'Typical trip lengths', 'Good fit for'],
          rows: [
            ['[TODO line]', '[TODO]', '[TODO]'],
            ['[TODO line]', '[TODO]', '[TODO]'],
          ],
        },
        note: '[TODO: dated note, e.g. “Schedules and terminals change. Updated December 2026.”]',
      },
      {
        kicker: 'Routes',
        h2: 'Popular routes from Galveston',
        paragraphs: ['[TODO: western Caribbean, Bahamas, Mexico. Short, specific, first-hand. Use route phrases only where they read naturally.]'],
      },
      {
        kicker: 'Getting there',
        h2: 'Parking, your hotel night and embarkation day',
        bullets: [
          '[TODO: where I tell clients to park and why. Link to the Port of Galveston parking page. No prices on this page.]',
          '[TODO: pre-cruise hotel night. When it’s worth it, what to look for, shuttle to the port.]',
          '[TODO: embarkation day tips from Jaz.]',
        ],
      },
      {
        kicker: 'How I plan it',
        h2: 'How I plan your Galveston cruise',
        paragraphs: [
          'I compare sailings, cabins, parking and a pre-cruise hotel night, then keep the total in view so you can compare real numbers. I show what’s included and what costs extra before you book, so there are no surprises.',
        ],
      },
    ],
    faqs: [
      [
        'Do you plan cruises from Galveston for Houston-area travelers?',
        'Yes. Several cruise lines sail from the Port of Galveston, about an hour from Houston, so you can drive instead of fly. Disney Magic has run 4-, 5- and 7-night trips there. Dates change, so I check the current schedule, then compare sailings, cabins, parking and a pre-cruise hotel night. I work online with Houston-area travelers and clients across the U.S.',
      ],
      ['[TODO: question 2]', '[TODO: answer]'],
      ['[TODO: question 3]', '[TODO: answer]'],
    ],
    related: ['theme-park', 'all-inclusive', 'group-travel'],
  },
];

// ----- helpers ---------------------------------------------------------------------------------
export const showDrafts = (): boolean => process.env.SHOW_DRAFTS === '1' || import.meta.env.DEV;
export const publishedPages = () => servicePages.filter((p) => p.published);
export const visiblePages = () => servicePages.filter((p) => p.published || showDrafts());
export const pageForNav = (nav: NavKey) => publishedPages().find((p) => p.nav === nav);
export const pageUrl = (p: ServicePage) => `/${p.slug}/`;
export const pageAbsUrl = (p: ServicePage) => `${SITE}/${p.slug}/`;

/** Link target for a service: its page when published, otherwise the matching section on the home page. */
export const serviceHref = (nav: NavKey, fromHome: boolean): string => {
  const p = pageForNav(nav);
  return p ? pageUrl(p) : `${fromHome ? '' : '/'}#${nav}`;
};

/** KB rules, enforced at build time. Throws for published pages, warns for drafts. */
export function validateServicePage(p: ServicePage): void {
  const problems: string[] = [];
  const kw = p.primaryKeyword.toLowerCase();
  const has = (s: string) => s.toLowerCase().includes(kw);
  if (!has(p.title)) problems.push('primary keyword missing from title');
  if (!has(p.description)) problems.push('primary keyword missing from meta description');
  if (!has(p.h1)) problems.push('primary keyword missing from H1');
  if (!has(p.intro[0] ?? '')) problems.push('primary keyword missing from the first intro paragraph');
  if (p.description.length > 165) problems.push(`meta description is ${p.description.length} chars (max ~160)`);
  if (!p.faqs.length) problems.push('no FAQs');
  if (p.published && JSON.stringify(p).includes('[TODO')) problems.push('still contains [TODO] placeholders');
  if (!problems.length) return;
  const msg = `Service page "${p.slug}": ${problems.join('; ')}`;
  if (p.published) throw new Error(msg);
  console.warn(`[draft] ${msg}`);
}
