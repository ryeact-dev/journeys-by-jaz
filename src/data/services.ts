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
  /** Official sources the facts came from (rendered as a Sources list). */
  sources?: { label: string; href: string }[];
  /** ISO date the sources were last checked. */
  sourcesChecked?: string;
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
    published: true,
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
      'Planning cruises from Galveston? Jaz compares ships, cabins, parking and a hotel night, then sends 2–3 custom options within 3 days. $35 planning fee per trip.',
    h1: 'Cruises from Galveston, planned around your budget',
    intro: [
      'Cruises from Galveston let Houston-area travelers drive to the port instead of flying. The Port of Galveston is about an hour from Houston, and several cruise lines sail from it.',
      'I’m Jaz, a vacation planner and travel agent. Share your dates and your budget, and within 3 days you’ll get 2–3 custom options with what’s included spelled out.',
    ],
    serviceType: 'Cruise planning',
    image: undefined,
    glance: [
      ['~1 hr', 'Drive from Houston to the Port of Galveston'],
      ['6', 'Cruise lines sail from Galveston, per the Port'],
      ['$35', 'Planning fee per trip, separate from your cruise cost'],
      ['3 days', 'Until your 2–3 options arrive'],
    ],
    blocks: [
      {
        kicker: 'Why Galveston',
        h2: 'Why sail from Galveston instead of flying',
        paragraphs: [
          'Several cruise lines sail from the Port of Galveston, about an hour from Houston, so you can drive instead of fly. Disney Magic has run 4-, 5- and 7-night trips there. Dates change, so I check the current schedule before I send options.',
          'The Port of Galveston says it is the only cruise homeport in Texas and serves more than 3.4 million passengers a year. If you are flying in, Houston Hobby (HOU) is the closest airport at about 45 minutes from the port, and Bush Intercontinental (IAH) is about 1.5 hours away.',
        ],
      },
      {
        kicker: 'Cruise lines',
        h2: 'Cruise lines that sail from Galveston, and their terminals',
        paragraphs: [
          'The Port lists six cruise lines and four cruise terminals. Here is which line uses which terminal, according to the Port. Always confirm your terminal with your cruise line before you travel, because assignments change.',
        ],
        table: {
          head: ['Cruise line', 'Terminal', 'Notes from the Port'],
          rows: [
            ['Carnival Cruise Line', 'Terminal 25', 'Primarily serves Carnival.'],
            ['Disney Cruise Line', 'Terminal 28', 'Primarily used by Disney. Some Disney sailings use Terminal 25.'],
            ['Princess Cruises', 'Terminal 25', 'Select sailings.'],
            ['Royal Caribbean International', 'Terminal 10', 'Hosts some of the largest Oasis-class ships.'],
            ['Norwegian Cruise Line', 'Terminal 16', 'Shares Terminal 16 with MSC.'],
            ['MSC Cruises', 'Terminal 16', 'The Port lists MSC as sailing from Galveston from late November 2025.'],
          ],
        },
        note: 'Terminals and schedules change. Source: Port of Galveston, checked December 3, 2026.',
      },
      {
        kicker: 'Routes',
        h2: 'Where cruises from Galveston go',
        paragraphs: [
          'According to the Port, ships from Galveston sail to Mexico, Belize, Jamaica, Grand Cayman and the Bahamas, and Galveston is best known for Western Caribbean sailings. So whether you want a Western Caribbean cruise from Galveston, a cruise from Galveston to the Bahamas or a trip to Mexico, the first step is the same: your dates and your budget.',
          'Trip lengths and itineraries depend on the cruise line and the season. I check the current schedule and compare sailings for you.',
        ],
      },
      {
        kicker: 'Getting there',
        h2: 'Getting to the Port of Galveston',
        bullets: [
          'Driving: from the north and west, take Interstate 45 South to Galveston Island, then follow Harborside Drive to the port. Signs direct you to the right terminal.',
          'Flying in: Houston Hobby (HOU) is about 45 minutes from the port and Bush Intercontinental (IAH) is about 1.5 hours. Some cruise lines sell airport transfers, which you can book in advance.',
          'Rideshare and taxis: Uber and Lyft serve the port, and taxis are available at the Houston airports and on the island. The Galveston Island Trolley does not stop at the port.',
          'Check-in: arrive in the check-in slot your cruise line gives you. Bring your cruise documents and a photo ID or passport. You pass a quick security screening, and porters are available for your luggage.',
        ],
      },
      {
        kicker: 'Parking',
        h2: 'Cruise parking at the Port of Galveston',
        paragraphs: [
          'The Port runs the official cruise parking lots, all on port property and patrolled 24/7 by port police. The Port strongly suggests reserving online in advance. Rates depend on the lot and the date, so check the Port’s reservation page for the current price instead of relying on a number you read elsewhere.',
        ],
        table: {
          head: ['Terminal', 'Official lots', 'Walk or shuttle'],
          rows: [
            ['Terminals 25 and 28', 'Express Lot (680 spaces) and SMP Garage (400 spaces, 6 levels, 6 ft 8 in clearance)', 'Short walk, no shuttle'],
            ['Terminals 25 and 28', 'Economy Lot A (850 spaces) and Economy Lot B (1,250 spaces)', 'Free shuttle'],
            ['Terminal 10', 'North Premium Lot, North Lot, South Lot, Pier 10 and Pier 12 lots, plus the Pier 14 lot and the Terminal 16 garage', 'Walk or free shuttle, depending on the lot. Check the Port’s parking map'],
            ['Terminal 16', 'Lot 1, Lot 2, VIP Lot and VIP Garage', 'Short walk'],
          ],
        },
        bullets: [
          'Economy lot shuttles are free and run about every 5 to 7 minutes.',
          'Lots usually open at 9 a.m. on sailing days. Only credit cards are accepted, not cash.',
          'You can cancel a reservation online up to 24 hours before your sail date without a fee.',
          'You can drop your luggage at the terminal before you go park. Accessible spaces are first-come, first-served and cannot be reserved ahead.',
          'Parking questions: the Port’s parking team is at (409) 766-6163, 8 a.m. to 5 p.m. daily.',
        ],
        note: 'Source: Port of Galveston, checked December 3, 2026. Details change, so confirm on the Port’s website before you travel.',
      },
      {
        kicker: 'Hotels',
        h2: 'Your hotel night before a Galveston cruise',
        paragraphs: [
          'The Port suggests staying at a hotel near the port if you are arriving a day or more before your cruise departs. Many Galveston Island hotels offer a shuttle to the port on departure day, but shuttle availability, cost and schedules differ from hotel to hotel.',
        ],
        bullets: [
          'Ask the hotel whether it runs a shuttle to your terminal, what it costs and what time it leaves.',
          'Ask whether parking is included if you are driving and leaving your car at the hotel.',
          'Check how far the hotel is from your terminal. The Port is adjacent to Galveston’s historic downtown.',
          'If you want time on the island, the Port suggests the Strand Historic District, Moody Gardens and the Pleasure Pier.',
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
      [
        'Which cruise lines sail from Galveston?',
        'According to the Port of Galveston: Carnival, Royal Caribbean, Norwegian, Disney, Princess and MSC. They use four terminals (10, 16, 25 and 28), and which line uses which terminal can change, so confirm yours with your cruise line.',
      ],
      [
        'Do I need to reserve cruise parking at Galveston in advance?',
        'The Port strongly suggests it. If you do not reserve and there is space when you arrive, the Port accepts payment on site, but only by credit card. You can cancel a reservation online up to 24 hours before your sail date. Rates depend on the lot and date, so check the Port’s reservation page.',
      ],
      [
        'How do I get from the Houston airport to the Galveston cruise port?',
        'Houston Hobby (HOU) is about 45 minutes from the port and Bush Intercontinental (IAH) is about 1.5 hours. Some cruise lines sell airport transfers, and taxis and rideshare (Uber and Lyft) also serve the port. I can include the transfer when I compare your options.',
      ],
      [
        'Should I stay in a hotel the night before my Galveston cruise?',
        'The Port suggests it if you are arriving a day or more early. Many Galveston Island hotels offer a shuttle to the port on departure day, but not all, and cost and schedules differ. I include a pre-cruise hotel night in your options when it makes sense, and I show whether a shuttle is available.',
      ],
    ],
    sources: [
      { label: 'Port of Galveston: cruise terminals and port information', href: 'https://www.portofgalveston.com/cruise-parking/explore-the-port/' },
      { label: 'Port of Galveston: cruise parking reservations and lots', href: 'https://www.portofgalveston.com/cruise-parking/cruise-parking-reservations/' },
      { label: 'Port of Galveston: arrival and departure guide', href: 'https://www.portofgalveston.com/cruise-parking/arrival-departure-guide/' },
      { label: 'Port of Galveston: cruise parking FAQs', href: 'https://www.portofgalveston.com/cruise-parking/faq/' },
    ],
    sourcesChecked: '2026-12-03',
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
