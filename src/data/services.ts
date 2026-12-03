// Service page definitions. One entry = one page at /<slug>/ built by src/pages/[slug].astro.
// Nothing here is published until `published: true`. See docs/SERVICE_PAGES.md.
import { SITE } from './site';

export type NavKey = 'theme-park' | 'cruises' | 'all-inclusive' | 'group-travel';

/** A real-world entity the page is about (helps search and AI engines ground the page). */
export interface Entity {
  type: string; // schema.org type, e.g. 'Place', 'Organization', 'TouristAttraction'
  name: string;
  url: string; // official site
  address?: { streetAddress: string; addressLocality: string; addressRegion: string; postalCode: string; addressCountry: string };
}

export interface Block {
  /** Anchor id for deep links and the "On this page" list, e.g. 'carnival-cruises-from-galveston'. */
  id?: string;
  /** Small label above the heading, e.g. "Getting there". */
  kicker?: string;
  /** Internal links shown under the block (only to pages that are visible/published). */
  links?: { slug: string; label: string }[];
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
  /** AEO: a 40–70 word, answer-first summary shown under the hero and used for the schema abstract. Include the key facts. */
  quickAnswer: string;
  /** GEO: entities the page is about (official URLs). */
  about?: Entity[];
  /** GEO: the place the content is about, if any (e.g. the Port of Galveston). */
  contentLocation?: Entity;
  /** Parent page for breadcrumbs (spokes point to their pillar). */
  parentSlug?: string;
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
  /** Nav keys of other services to cross-link (cards at the bottom). */
  related?: NavKey[];
  /** Slugs of other service pages to cross-link (cards at the bottom). */
  relatedSlugs?: string[];
  /** Spoke pages (e.g. a single cruise line) hang off a pillar; the nav and home card link to the pillar instead. */
  spoke?: boolean;
  /** Title and blurb used when another page links here as a card. */
  cardTitle: string;
  cardBlurb: string;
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
      'carnival cruises from galveston',
      'royal caribbean cruises from galveston',
      'disney cruise from galveston',
      'disney cruise line booking',
    ],
    title: 'Cruises from Galveston on a Budget | Journeys by Jaz',
    description:
      'Planning cruises from Galveston? Jaz compares ships, cabins, parking and a hotel night, then sends 2–3 custom options within 3 days. $35 planning fee per trip.',
    h1: 'Cruises from Galveston, planned around your budget',
    intro: [
      'Cruises from Galveston let Houston-area travelers drive to the port instead of flying. The Port of Galveston is about an hour from Houston, and several cruise lines sail from it.',
      'I’m Jaz, a vacation planner and travel agent. Share your dates and your budget, and within 3 days you’ll get 2–3 custom options with what’s included spelled out.',
    ],
    serviceType: 'Cruise planning',
    quickAnswer:
      'Cruises from Galveston sail from the Port of Galveston, about an hour from Houston, so Houston-area travelers can drive instead of fly. The Port lists six cruise lines (Carnival, Royal Caribbean, Norwegian, Disney, Princess and MSC) across four terminals. I compare sailings, cabins, parking and a hotel night, and send 2–3 options within 3 days for a $35 planning fee per trip.',
    about: [
      { type: 'Place', name: 'Port of Galveston', url: 'https://www.portofgalveston.com/', address: { streetAddress: '123 Rosenberg Ave', addressLocality: 'Galveston', addressRegion: 'TX', postalCode: '77550', addressCountry: 'US' } },
      { type: 'Organization', name: 'Carnival Cruise Line', url: 'https://www.carnival.com/' },
      { type: 'Organization', name: 'Royal Caribbean International', url: 'https://www.royalcaribbean.com/' },
      { type: 'Organization', name: 'Disney Cruise Line', url: 'https://disneycruise.disney.go.com/' },
    ],
    contentLocation: { type: 'Place', name: 'Port of Galveston', url: 'https://www.portofgalveston.com/', address: { streetAddress: '123 Rosenberg Ave', addressLocality: 'Galveston', addressRegion: 'TX', postalCode: '77550', addressCountry: 'US' } },
    image: undefined,
    glance: [
      ['~1 hr', 'Drive from Houston to the Port of Galveston'],
      ['6', 'Cruise lines sail from Galveston, per the Port'],
      ['$35', 'Planning fee per trip, separate from your cruise cost'],
      ['3 days', 'Until your 2–3 options arrive'],
    ],
    blocks: [
      {
        id: 'why-galveston',
        kicker: 'Why Galveston',
        h2: 'Why sail from Galveston instead of flying',
        paragraphs: [
          'Several cruise lines sail from the Port of Galveston, about an hour from Houston, so you can drive instead of fly. Disney Magic has run 4-, 5- and 7-night trips there. Dates change, so I check the current schedule before I send options.',
          'The Port of Galveston says it is the only cruise homeport in Texas and serves more than 3.4 million passengers a year. If you are flying in, Houston Hobby (HOU) is the closest airport at about 45 minutes from the port, and Bush Intercontinental (IAH) is about 1.5 hours away.',
        ],
      },
      {
        id: 'cruise-lines',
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
        id: 'routes',
        kicker: 'Routes',
        h2: 'Where cruises from Galveston go',
        paragraphs: [
          'According to the Port, ships from Galveston sail to Mexico, Belize, Jamaica, Grand Cayman and the Bahamas, and Galveston is best known for Western Caribbean sailings. So whether you want western Caribbean cruises from Galveston, cruises from Galveston to the Bahamas or cruises from Galveston to Mexico, the first step is the same: your dates and your budget. Planning family cruises from Galveston? Tell me who’s going, including the kids’ ages.',
          'Trip lengths and itineraries depend on the cruise line and the season. I check the current schedule and compare sailings for you.',
        ],
      },
      {
        id: 'getting-there',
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
        id: 'parking',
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
        id: 'carnival-cruises-from-galveston',
        kicker: 'Carnival',
        h2: 'Carnival cruises from Galveston',
        paragraphs: [
          'Carnival is one of the cruise lines I mainly book. According to the Port, Terminal 25 (2502 Harborside Drive, previously Terminal 1) primarily serves Carnival, and it sits directly across the street from several cruise parking lots. Dates and itineraries change, so I check the current schedule and compare sailings and cabins for your dates and budget.',
          'For a Carnival sailing, the lots serving Terminals 25 and 28 are the ones to look at: the Express Lot and SMP Garage are a short walk, and Economy Lots A and B have a free shuttle. Confirm your terminal with Carnival before you travel.',
        ],
      },
      {
        id: 'royal-caribbean-cruises-from-galveston',
        kicker: 'Royal Caribbean',
        h2: 'Royal Caribbean cruises from Galveston',
        paragraphs: [
          'Royal Caribbean is another line I mainly book. It sails from Terminal 10, at Pier 10 (1402 Harborside Drive). The Port calls it the newest cruise terminal in Galveston, the first Net-Zero Energy cruise terminal in the world and the first LEED Gold-certified terminal in Texas, and says it currently handles some of the largest Oasis-class ships.',
          'The Port notes that Terminal 10 is slightly farther from the central parking lots, so look at your parking options before sailing day. Which lots have a shuttle can differ, so check the Port’s parking map when you reserve.',
          'The Port also says many cruise lines, including Royal Caribbean, offer direct transfers from the Houston airports that you can book in advance.',
        ],
      },
      {
        id: 'disney-cruise-from-galveston',
        kicker: 'Disney Cruise Line',
        h2: 'Disney cruise from Galveston',
        paragraphs: [
          'Disney Cruise Line sails from the Port of Galveston, and Disney Magic has run 4-, 5- and 7-night trips there. The Port says Terminal 28 (2702 Harborside Drive) is primarily used by Disney, and some Disney sailings use Terminal 25, directly across from it. Confirm your terminal with Disney before you travel.',
          'Here’s how Disney Cruise Line booking works with me:',
        ],
        bullets: [
          'Tell me your dates, your budget and who’s going, including the kids’ ages.',
          'I check the current Disney sailings from Galveston and compare cabins, parking and a pre-cruise hotel night.',
          'You get 2–3 custom options within 3 days, with what’s included spelled out.',
          'You pick one and complete the secure Enchanted Escapes Travel booking form. The supplier charges your card.',
        ],
      },
      {
        id: 'hotels',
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
        id: 'how-i-plan-it',
        kicker: 'How I plan it',
        h2: 'How I plan your Galveston cruise',
        paragraphs: [
          'I compare sailings, cabins, parking and a pre-cruise hotel night, then keep the total in view so you can compare real numbers. I show what’s included and what costs extra before you book, so there are no surprises.',
          'The cruise fare isn’t the whole bill. Cruises can add gratuities, excursions and travel to the port, plus parking and maybe a hotel night. Whether it’s Carnival, Royal Caribbean, Disney or another line sailing from Galveston, I put those extras next to the fare in every option.',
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
        'Which terminal does each cruise line use in Galveston?',
        'According to the Port: Carnival primarily uses Terminal 25, Disney primarily uses Terminal 28 (some sailings use Terminal 25), Royal Caribbean uses Terminal 10, Norwegian and MSC use Terminal 16, and Princess has select sailings at Terminal 25. Assignments can change, so confirm yours with your cruise line.',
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
      [
        'Can you book Carnival cruises from Galveston, Texas for me?',
        'Yes. Tell me when you want to sail and your budget. After I have your signed service agreement and the $35 fee, I send 2–3 options within 3 days, and you finish with the secure Enchanted Escapes Travel booking form.',
      ],
      [
        'Can you book Royal Caribbean cruises from Galveston, TX for me?',
        'Yes. Share your dates, who’s going and your budget. Once I have your signed service agreement and the $35 fee, you’ll get 2–3 options within 3 days, then one secure Enchanted Escapes Travel booking form to finish.',
      ],
      [
        'Does Disney Cruise Line sail from Galveston?',
        'Yes. The Port lists Disney Cruise Line among the six cruise lines that sail from Galveston, and Disney Magic has run 4-, 5- and 7-night trips there. Dates change, so I check the current schedule before I send options.',
      ],
      [
        'Do you charge to plan a cruise?',
        'Yes. A flat, non-refundable $35 planning fee per trip covers your 2–3 custom options. It’s separate from your cruise cost, which you pay directly to the supplier. Please read the service agreement before you pay.',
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
    cardTitle: 'Cruises from Galveston',
    cardBlurb: 'Carnival, Royal Caribbean, Norwegian, MSC and more. I compare sailings, cabins, parking and a hotel night, and for Houston-area travelers, a port you can drive to.',
  },
  // ---------------------------------------------------------------------------------------------
  // THEME PARKS (Disney + Universal merged, per client decision 23 Oct 2026)
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'disney-travel-agent',
    published: true,
    updated: '2026-12-03',
    nav: 'theme-park',
    pillar: 'Theme-park vacations',
    primaryKeyword: 'disney travel agent',
    secondaryKeywords: [
      'disney vacation packages',
      'book disney vacation',
      'universal orlando vacation packages',
      'universal orlando travel agent',
      'disney world vacation packages',
      'disney vacation planner',
      'orlando disney vacation packages',
      'family disney vacation packages',
      'disney vacation packages with flights',
      'disney vacation packages payment plan',
    ],
    title: 'Disney Travel Agent for Budget Trips | Journeys by Jaz',
    description:
      'Looking for a Disney travel agent? Jaz compares resorts, tickets and dining for your budget, then sends 2–3 options within 3 days. $35 planning fee per trip.',
    h1: 'A Disney travel agent who plans around your budget',
    intro: [
      'Looking for a Disney travel agent who works around your budget? That’s what I do. One Disney trip can mean twenty open tabs of resorts, tickets and dining, and I’m the one who compares them so you don’t have to.',
      'I’m Jaz, a vacation planner and travel agent. Share your dates and your budget, and within 3 days you’ll get 2–3 custom options with what’s included spelled out.',
    ],
    serviceType: 'Theme-park vacation planning',
    quickAnswer:
      'A Disney travel agent compares resorts, tickets and dining for you, books the trip and stays reachable if plans change. I do that for Walt Disney World, Disneyland and Universal Orlando. Share your dates and budget and you’ll get 2–3 custom options within 3 days. The planning fee is $35 per trip, separate from your travel costs.',
    about: [
      { type: 'TouristAttraction', name: 'Walt Disney World Resort', url: 'https://disneyworld.disney.go.com/' },
      { type: 'TouristAttraction', name: 'Disneyland Resort', url: 'https://disneyland.disney.go.com/' },
      { type: 'TouristAttraction', name: 'Universal Orlando Resort', url: 'https://www.universalorlando.com/' },
    ],
    glance: [
      ['Florida', 'Walt Disney World and Universal Orlando'],
      ['California', 'Disneyland'],
      ['$35', 'Planning fee per trip, separate from your travel costs'],
      ['3 days', 'Or less, until your 2–3 options arrive'],
    ],
    blocks: [
      {
        kicker: 'What I do',
        h2: 'What a Disney travel agent actually does',
        paragraphs: [
          'I research your options, match them to your budget, book the trip and stay reachable if plans change. For Disney, that means comparing resorts, tickets and dining, then keeping the total in view so you get the magic without overspending or overplanning.',
          'As a Disney vacation planner, I can’t promise you a lower price. Disney sets its own prices, and no agent controls them. What I can do is find the option that fits your budget and show you what’s included before you book, so there are no surprises at checkout.',
        ],
      },
      {
        kicker: 'Packages',
        h2: 'Disney vacation packages: what I compare',
        paragraphs: [
          'When people search for Disney vacation packages, they usually want one price for the whole trip. Depending on what Disney is offering when you book, a package can bundle your resort stay with tickets and sometimes dining. I check what’s currently offered and compare it with booking the pieces separately, so you see real totals side by side.',
          'That goes for Disney World vacation packages and for Orlando Disney vacation packages alike. The total is what matters, not the label on it.',
        ],
        bullets: [
          'Your resort stay, and which resort fits your budget',
          'Park tickets, and how many days you really need',
          'Dining, so you know what’s covered and what isn’t',
          'Getting there: flights or the drive',
        ],
      },
      {
        kicker: 'Where to go',
        h2: 'Walt Disney World, Disneyland or Universal Orlando?',
        paragraphs: [
          'Tell me where you’d like to go and I’ll compare it. Not sure yet? Tell me your budget and who’s coming, and I’ll help you narrow it down.',
        ],
        table: {
          head: ['Destination', 'Where it is', 'What I compare'],
          rows: [
            ['Walt Disney World', 'Florida', 'Resorts, tickets and dining'],
            ['Disneyland', 'California', 'Hotels, tickets and dining'],
            ['Universal Orlando', 'Florida', 'Hotels, tickets and dining'],
          ],
        },
      },
      {
        kicker: 'Universal',
        h2: 'Adding Universal Orlando to the trip',
        paragraphs: [
          'Lots of families want to add Universal Orlando to a Disney trip. I plan both, so I’m your Universal Orlando travel agent too. Universal Orlando vacation packages get the same treatment: I compare what’s offered with booking separately, and I show you what’s included and what costs extra.',
          'Doing both parks on one trip? Send me your dates and I’ll compare the options together.',
        ],
      },
      {
        kicker: 'Families',
        h2: 'Family Disney vacation packages on a budget',
        paragraphs: [
          'Planning for the whole family? Tell me who’s going, including the kids’ ages, and what you want to spend. I’ll build 2–3 options around that and show what’s included and what costs extra, so you can compare real totals.',
        ],
      },
      {
        kicker: 'Getting there and paying',
        h2: 'Flights, getting there and paying for it',
        paragraphs: [
          'Some travelers ask about Disney vacation packages with flights. I compare what’s offered with booking flights on their own, and I add the cost of getting there to your total so you see the real number.',
          'You pay the supplier directly, not me. You may be able to pay a deposit, or a deposit plus remaining payments by the supplier’s due dates. The supplier charges your card, which can take up to 48 hours, and Enchanted Escapes Travel doesn’t charge your card.',
        ],
      },
      {
        kicker: 'How I plan it',
        h2: 'What I ask you for',
        paragraphs: ['It takes about 2 minutes. Then I do the comparing.'],
        bullets: [
          'Your dates, or the window you’re flexible on',
          'Your budget',
          'Who’s going, including the kids’ ages',
          'The kind of trip you want',
        ],
      },
    ],
    faqs: [
      [
        'Do you charge to plan a Disney trip?',
        'Yes. A flat, non-refundable $35 planning fee per trip covers your 2–3 custom options. It’s separate from your travel costs, which you pay directly to Disney or the other supplier. Please read the service agreement before you pay.',
      ],
      [
        'Can you plan Disney and Universal Orlando vacations?',
        'Yes. I plan Walt Disney World, Disneyland and Universal Orlando vacations, comparing resorts, tickets and dining to fit your budget. Tell me your dates, who’s traveling and what you want to spend, and you’ll get 2–3 options that show what’s included and what costs extra.',
      ],
      [
        'Is it cheaper to book Disney through a travel agent?',
        'Not automatically. Disney and Universal set their own prices, so no agent can promise a lower rate. What I can do is find the option that fits your budget and show what’s included before you book, so there are no surprises at checkout.',
      ],
      [
        'How do I book a Disney vacation through you?',
        'Send me your dates, budget and who’s going. Once I have your signed service agreement and the $35 fee, you get 2–3 custom options within 3 days. Pick your favorite, then complete one secure Enchanted Escapes Travel booking form. I handle the booking and stay in touch before, during and after your trip.',
      ],
      [
        'Can I pay for Disney vacation packages with a payment plan?',
        'You may be able to pay a deposit, or a deposit plus remaining payments by the supplier’s due dates. The schedule depends on the supplier, so I show you the dates before you book. You pay the supplier directly.',
      ],
      [
        'Is Journeys by Jaz connected to Disney?',
        'I’m an independent travel advisor affiliated with Enchanted Escapes Travel (Enchanted Escapes, LLC) in Cypress, Texas. The agency states that Disney Destinations designated it an Authorized Disney Vacation Planner. I’m not owned or operated by The Walt Disney Company, and I book through Enchanted Escapes Travel.',
      ],
    ],
    related: ['cruises', 'all-inclusive', 'group-travel'],
    cardTitle: 'Disney and theme-park vacations',
    cardBlurb: 'Walt Disney World, Disneyland or Universal Orlando? I compare resorts, tickets and dining to fit your budget.',
  },

  // ---------------------------------------------------------------------------------------------
  // ALL-INCLUSIVE
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'all-inclusive-vacation-planner',
    published: true,
    updated: '2026-12-03',
    nav: 'all-inclusive',
    pillar: 'All-inclusive resorts',
    primaryKeyword: 'all inclusive vacation planner',
    secondaryKeywords: [
      'cancun all inclusive packages',
      'cancun all inclusive packages with flight',
      'jamaica all inclusive vacation packages',
      'all inclusive vacation packages mexico',
      'all inclusive vacation packages family',
      'all inclusive vacation packages honeymoon',
      'adult only all inclusive vacation packages',
      'all inclusive vacation packages in punta cana',
      'all inclusive vacation packages texas',
    ],
    title: 'All-Inclusive Vacation Planner on a Budget | Journeys by Jaz',
    description:
      'An all-inclusive vacation planner who compares what’s included and what costs extra. Jaz sends 2–3 custom options within 3 days. $35 planning fee per trip.',
    h1: 'All-inclusive vacation planner for budget-friendly trips',
    intro: [
      'Looking for an all-inclusive vacation planner who works around your budget? “All-inclusive” sounds simple, but what’s included changes from resort to resort. I compare it all so you can see what you’re really paying for.',
      'I’m Jaz. Tell me your dates and your budget, and within 3 days I’ll send 2–3 custom resort options, with what’s included clearly spelled out.',
    ],
    serviceType: 'All-inclusive resort planning',
    quickAnswer:
      'An all-inclusive vacation planner compares resorts by what’s included, room types, extras and total price, so you know what you’re really paying for. I plan all-inclusive trips for couples, families and groups, including options in Mexico and the Caribbean. You get 2–3 custom options within 3 days for a $35 planning fee per trip.',
    image: { src: '/img/all-inclusive.webp', alt: 'Resort towers beside a calm lagoon and sandy beach under blue sky' },
    glance: [
      ['2–3', 'Custom resort options built around your budget'],
      ['Total price', 'Compared, not just the nightly rate'],
      ['$35', 'Planning fee per trip, separate from your travel costs'],
      ['3 days', 'Or less, until your options arrive'],
    ],
    blocks: [
      {
        kicker: 'What’s included',
        h2: 'What “all-inclusive” really covers',
        paragraphs: [
          'Resorts don’t all mean the same thing by “all-inclusive.” One might include more dining or activities than another, and some things can cost extra. So before you book, I list what each resort includes and what costs extra, side by side.',
        ],
        bullets: [
          'What’s included: meals, drinks and activities',
          'Room types, and which one fits your group',
          'Extras that cost more',
          'The total price, not just the nightly rate',
        ],
      },
      {
        kicker: 'Who it’s for',
        h2: 'All-inclusive vacation packages for couples, families and friends',
        paragraphs: [
          'I compare all-inclusive resorts for couples, families and groups. Planning a couples getaway? Tell me, and I’ll compare options that fit. Traveling with kids? I’ll look at what each resort offers for families. Planning a honeymoon? I’ll look at all-inclusive vacation packages for a honeymoon too.',
          'Want adults-only? Adult only all-inclusive vacation packages are on the table too. Tell me what you’re after and I’ll show you what fits your budget.',
        ],
      },
      {
        kicker: 'Where to go',
        h2: 'Popular all-inclusive destinations',
        paragraphs: [
          'Whether you’re after Cancun all-inclusive packages, Jamaica all-inclusive vacation packages all-inclusive vacation packages in Mexico more broadly or all-inclusive vacation packages in Punta Cana, I compare them the same way: by what’s included and the total cost. Have somewhere else in mind? Tell me.',
        ],
        table: {
          head: ['Destination', 'Where it is', 'What I compare'],
          rows: [
            ['Cancun', 'Mexico', 'Resorts by what’s included, plus flights and transfers'],
            ['Jamaica', 'Caribbean', 'Resorts by what’s included and the total cost'],
            ['Punta Cana', 'Dominican Republic', 'Resorts by what’s included and the total cost'],
          ],
        },
      },
      {
        kicker: 'Flights',
        h2: 'Flights, transfers and the real total',
        paragraphs: [
          'Plenty of travelers search for all-inclusive packages with flights, like Cancun all-inclusive packages with a flight. I compare those with booking flights and transfers separately, and I put it all in one total so you can compare real numbers.',
          'Looking at all-inclusive vacation packages from Texas? Tell me your closest airport and I’ll factor it in.',
        ],
      },
      {
        kicker: 'Before you go',
        h2: 'A quick checklist before you book',
        bullets: [
          'Make sure every traveler’s passport is valid. Entry rules can change, so check before you book.',
          'Ask what happens if plans change. Each resort and supplier has its own change and cancellation policy.',
          'Think about travel insurance. I can send you a quote so you can decide.',
        ],
      },
      {
        kicker: 'How I plan it',
        h2: 'What I ask you for',
        paragraphs: ['It takes about 2 minutes. Then I do the comparing.'],
        bullets: [
          'Your dates, or the window you’re flexible on',
          'Your budget',
          'Who’s going, including the kids’ ages',
          'Where you’d like to go, or the vibe you want',
        ],
      },
    ],
    faqs: [
      [
        'Can you plan an all-inclusive resort vacation?',
        'Yes. I compare all-inclusive resorts for couples, families and groups, such as options in Mexico and the Caribbean, by what’s included, room types, extras and total price. You’ll see what’s covered and what costs extra before you book, so there are no surprises on arrival.',
      ],
      [
        'How much does an all-inclusive vacation cost?',
        'It depends on your dates, group size, resort and where you’re flying from. Most trips add up from the room, flights or travel to the resort, transfers and extras. I build 2–3 options around your budget and show what’s included and what costs extra, so you can compare real totals.',
      ],
      [
        'Is all-inclusive cheaper than booking everything separately?',
        'It depends on how you travel. All-inclusive puts your stay and usually your meals and drinks into one price, while booking separately means you pay for each piece. I compare both for your dates so you can see the totals.',
      ],
      [
        'Can you plan an adults-only or honeymoon trip?',
        'Tell me what you’re looking for, whether that’s adults-only, a honeymoon or something family-friendly, and I’ll compare resorts that fit your budget. You’ll see what’s included before you book.',
      ],
      [
        'Do you charge to plan an all-inclusive trip?',
        'Yes. A flat, non-refundable $35 planning fee per trip covers your 2–3 custom options. It’s separate from your travel costs, which you pay directly to the resort or other supplier. Please read the service agreement before you pay.',
      ],
    ],
    related: ['cruises', 'theme-park', 'group-travel'],
    cardTitle: 'All-inclusive resorts',
    cardBlurb: 'One price, fewer surprises. I compare all-inclusive resorts by what’s included and the total cost.',
  },

  // ---------------------------------------------------------------------------------------------
  // GROUP TRAVEL
  // ---------------------------------------------------------------------------------------------
  {
    slug: 'group-travel-reunions',
    published: true,
    updated: '2026-12-03',
    nav: 'group-travel',
    pillar: 'Group trips and reunions',
    primaryKeyword: 'group travel planner',
    secondaryKeywords: [
      'group vacation planner',
      'group cruise travel agent',
      'group vacation packages',
      'family reunion cruise',
    ],
    title: 'Group Travel Planner for Reunions | Journeys by Jaz',
    description:
      'Need a group travel planner? Jaz compares options for the whole group and keeps it all in one plan. 2–3 options within 3 days. $35 planning fee per trip.',
    h1: 'Group travel planner for reunions and big trips',
    intro: [
      'Traveling with friends, cousins, grandparents or a whole crowd? A group travel planner keeps the details in one plan, and that’s what I do.',
      'I’m Jaz. Send me your group size, your dates and a budget range, and within 3 days you’ll get 2–3 custom options with the costs spelled out.',
    ],
    serviceType: 'Group travel and reunion planning',
    quickAnswer:
      'A group travel planner compares options for the whole group and keeps the details in one plan. I plan reunions and trips for friends and extended families on cruises, at resorts and at theme parks, and I tell you up front what each choice costs. You get 2–3 custom options within 3 days for a $35 planning fee per trip.',
    image: { src: '/img/group-trips.webp', alt: 'Groups gathered around hot tubs and the pool on a cruise ship deck' },
    glance: [
      ['1 plan', 'One place for all the details'],
      ['Costs upfront', 'What each choice costs, so everyone knows what to expect'],
      ['$35', 'Planning fee per trip, separate from your travel costs'],
      ['3 days', 'Or less, until your 2–3 options arrive'],
    ],
    blocks: [
      {
        kicker: 'What I do',
        h2: 'What a group trip planner takes off your plate',
        paragraphs: [
          'Think of me as your group vacation planner. I compare options for the whole group, keep the details in one plan, and tell you up front what each choice costs, so everyone knows what to expect.',
          'Big trips mean a lot of moving parts and a lot of group texts. I keep the research in one place so you don’t have to.',
        ],
      },
      {
        kicker: 'Trips',
        h2: 'Group trips I plan',
        paragraphs: ['I plan trips for friend groups, extended families and reunions on cruises, at resorts and at theme parks.'],
        table: {
          head: ['Trip', 'Good for', 'What I compare'],
          rows: [
            ['Cruises', 'Reunions and friend groups', 'Ships, cabins and itineraries, and a port you can drive to from Houston'],
            ['All-inclusive resorts', 'Friends, couples and family groups', 'What’s included, room types, extras and the total price'],
            ['Theme parks', 'Extended family trips', 'Resorts, tickets and dining'],
          ],
        },
        links: [
          { slug: 'cruises-from-galveston', label: 'Cruises from Galveston' },
          { slug: 'all-inclusive-vacation-planner', label: 'All-inclusive vacation planning' },
          { slug: 'disney-travel-agent', label: 'Disney and theme-park planning' },
        ],
      },
      {
        kicker: 'Cruises',
        h2: 'Family reunion cruise ideas that work for a crowd',
        paragraphs: [
          'A family reunion cruise puts everyone on one ship, with food, entertainment, activities and relaxation all in one place. I love cruises because you get to see a lot in a short amount of time without constantly packing up and moving from place to place, and that’s a big deal when you’re herding a whole group.',
          'If you’re looking for a group cruise travel agent, I compare sailings for your whole group, including cruises from Galveston for Houston-area families who’d rather drive to the port than fly.',
        ],
      },
      {
        kicker: 'Packages',
        h2: 'Group vacation packages: how I compare them',
        paragraphs: [
          'If you’re searching for group vacation packages, you’re probably after one clear plan and a total everyone understands. I compare what’s offered for your group with booking the pieces separately, and I show what’s included and what costs extra, so you can compare real totals.',
        ],
      },
      {
        kicker: 'Getting started',
        h2: 'How to get a big group started',
        paragraphs: [
          'Pick one person to be the point of contact, send me the basics, and I’ll do the comparing. That keeps the details in one place, so nobody has to guess what’s included.',
        ],
        bullets: [
          'Your group size, and who’s in it, including the kids’ ages',
          'Your dates, and how flexible they are',
          'A budget range everyone is comfortable with',
          'Where you want to go, or the kind of trip you want',
        ],
      },
    ],
    faqs: [
      [
        'Can you plan group trips and reunions?',
        'Yes. I plan trips for friend groups, extended families and reunions on cruises, at resorts and at theme parks. I compare options for the whole group, keep the details in one plan, and tell you up front what each choice costs, so everyone knows what to expect.',
      ],
      [
        'Can you plan a family reunion cruise?',
        'Yes. Tell me your group size, your dates and a budget range, and I’ll compare sailings for the whole group. For Houston-area families, I can include cruises from Galveston, about an hour from Houston, so you can drive to the port.',
      ],
      [
        'Do you charge extra to plan a group trip?',
        'My planning fee is a flat $35 per trip, and it’s non-refundable. It’s separate from your travel costs, which you pay directly to the supplier. I tell you up front what each choice costs, so there are no surprises. Please read the service agreement before you pay.',
      ],
      [
        'How do I start planning a group trip?',
        'Send me your dates, your budget and who’s coming. Once I have your signed service agreement and the $35 fee, you get 2–3 custom options within 3 days. Pick your favorite, then complete one secure Enchanted Escapes Travel booking form.',
      ],
      [
        'Can you plan a group trip from Houston?',
        'Yes. I work online with Houston-area travelers and clients across the U.S. Houston-area groups can drive to the Port of Galveston, about an hour away, for a cruise.',
      ],
    ],
    related: ['cruises', 'all-inclusive', 'theme-park'],
    cardTitle: 'Group trips and reunions',
    cardBlurb: 'Traveling with friends, cousins, grandparents or a whole crowd? I compare options for the whole group and keep the details in one plan.',
  },
];

// ----- helpers ---------------------------------------------------------------------------------
export const showDrafts = (): boolean => process.env.SHOW_DRAFTS === '1' || import.meta.env.DEV;
export const publishedPages = () => servicePages.filter((p) => p.published);
export const visiblePages = () => servicePages.filter((p) => p.published || showDrafts());
export const pageForNav = (nav: NavKey) => publishedPages().find((p) => p.nav === nav && !p.spoke);
export const pageBySlug = (slug: string) => visiblePages().find((p) => p.slug === slug);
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
  // hyphens and spaces are treated the same ("all-inclusive" matches "all inclusive")
  const norm = (s: string) => s.toLowerCase().replace(/-/g, ' ');
  const kw = norm(p.primaryKeyword);
  const has = (s: string) => norm(s).includes(kw);
  if (!has(p.title)) problems.push('primary keyword missing from title');
  if (!has(p.description)) problems.push('primary keyword missing from meta description');
  if (!has(p.h1)) problems.push('primary keyword missing from H1');
  if (!has(p.intro[0] ?? '')) problems.push('primary keyword missing from the first intro paragraph');
  if (p.description.length > 165) problems.push(`meta description is ${p.description.length} chars (max ~160)`);
  if (!p.faqs.length) problems.push('no FAQs');
  const qa = (p.quickAnswer ?? '').trim().split(/\s+/).length;
  if (qa < 30 || qa > 90) problems.push(`quickAnswer is ${qa} words (aim for 40–70)`);
  if (p.parentSlug && !servicePages.some((x) => x.slug === p.parentSlug)) problems.push(`unknown parentSlug "${p.parentSlug}"`);
  for (const b of p.blocks) for (const l of b.links ?? []) if (!servicePages.some((x) => x.slug === l.slug)) problems.push(`block link to unknown slug "${l.slug}"`);
  for (const sl of p.relatedSlugs ?? []) if (!servicePages.some((x) => x.slug === sl)) problems.push(`relatedSlugs has unknown slug "${sl}"`);
  if (p.published && JSON.stringify(p).includes('[TODO')) problems.push('still contains [TODO] placeholders');
  if (!problems.length) return;
  const msg = `Service page "${p.slug}": ${problems.join('; ')}`;
  if (p.published) throw new Error(msg);
  console.warn(`[draft] ${msg}`);
}
