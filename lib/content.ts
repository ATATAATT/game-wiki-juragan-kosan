import { CONTACT_EMAIL, GAME_NAME, indexableRoutes, OFFICIAL_SITE_URL, STORE_URL, TEMPLATE_MODE } from './site'

export type HomeMetadata = {
  title: string
  description: string
  ogDescription?: string
}

export type HomeGalleryItem = {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
  href?: string
}

export type HomeExploreModule = {
  title: string
  summary: string
  route: string
  style?: 'steps' | 'cards'
  items: Array<{ title: string; body: string }>
  ctaLabel?: string
}

export type HomeContent = {
  badgeTag: string
  badgeText: string
  heroLede: string
  secondaryCtaHref?: string
  secondaryCtaLabel?: string
  heroImageAlt: string
  heroSealLabel: string
  atlasKicker: string
  atlasHeading: string
  atlasSummary: string
  exploreModules?: HomeExploreModule[]
  featuredKicker: string
  featuredHeading: string
  featuredSummary: string
  galleryKicker?: string
  galleryHeading?: string
  gallerySummary?: string
  gallery?: HomeGalleryItem[]
  trailer?: ContentVideo
  loopKicker: string
  loopHeading: string
  loopSummary: string
  loopSteps: Array<{ title: string; body: string }>
  spotlightKicker?: string
  spotlightHeading?: string
  spotlightSummary?: string
  spotlightLinks?: Array<[string, string]>
  spotlightCardTitle?: string
  spotlightHighlights?: string[]
  aboutHeading?: string
  aboutParagraphs?: string[]
  aboutStats?: Array<{ label: string; value: string }>
  codesCardTitle?: string
  activeCodesNote?: string
  faqKicker: string
  faqHeading: string
  faqSummary: string
  emitFaqSchema?: boolean
  finalCtaTag: string
  finalCtaHeading: string
  finalCtaSummary: string
  updatedNote: string
}

export type PageKind = 'guide' | 'quick-guide' | 'reference' | 'comparison' | 'checklist' | 'platform' | 'update' | 'review' | 'evidence' | 'policy'

export type ContentTable = {
  caption?: string
  columns: string[]
  rows: string[][]
  filterable?: boolean
  filterPlaceholder?: string
}

export type ContentCodeEntry = {
  code: string
  reward: string
  status: 'active' | 'expired'
  verifiedAt?: string
  note?: string
}

export type ContentSpoiler = {
  summary: string
  body: string
}

export type ContentVideo = {
  youtubeId: string
  title: string
  poster: string
  width?: number
  height?: number
  caption?: string
  description?: string
  uploadDate?: string
  duration?: string
}

export type ContentStep = {
  title: string
  body: string
}

export type ContentCard = {
  label?: string
  title: string
  body: string
  href?: string
  linkLabel?: string
}

export type ContentSection = {
  id: string
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  facts?: Array<[string, string]>
  table?: ContentTable
  codes?: ContentCodeEntry[]
  spoilers?: ContentSpoiler[]
  video?: ContentVideo
  steps?: ContentStep[]
  cards?: ContentCard[]
  note?: string
  links?: Array<[string, string]>
  image?: { src: string; alt: string; width: number; height: number; caption: string }
}

export type ContentPage = {
  route: string
  metaTitle: string
  title: string
  description: string
  label: string
  intent: string
  kind: PageKind
  gameplayGuide?: true
  categoryId?: string
  lede: string
  quickAnswerHeading?: string
  quickAnswers: string[]
  sections: ContentSection[]
  faqs?: Array<[string, string]>
  emitFaqSchema?: boolean
  related: Array<[string, string]>
  sourceIds: string[]
  claimIds: string[]
  publishedIso?: string
  modifiedIso: string
  updatedLabel?: string
  gameVersion?: string
  authorName?: string
  image?: string
  imageAlt?: string
  featured?: boolean
  noindex?: boolean
  navLabel?: string
  navPriority?: number
}

export type ContentCategory = {
  id: string
  route: string
  name: string
  navLabel: string
  metaTitle: string
  kicker: string
  description: string
  purpose: string
  highlights?: Array<{ title: string; body: string }>
  pageRoutes: string[]
  featuredRoutes: string[]
  relatedCategoryIds?: string[]
}

export const homeMeta: HomeMetadata = {
  title: 'Juragan Kosan Wiki: Roblox Guides, Facilities & Passes',
  description: 'Complete English wiki for Juragan Kosan Wiki on Roblox by Nacong Studios: Room 101 beginner guide, rent scaling, tenants, facilities, codes, and all 10 Game.',
  ogDescription: 'Independent English wiki for Juragan Kosan on Roblox: beginner walkthrough, rent tips, tenants, Laundry/Gym/Rooftop facilities, and all 10 Game Passes.',
}

export const homeContent: HomeContent = {
  badgeTag: 'ROBLOX WIKI',
  badgeText: 'Juragan Kosan (Nacong Studios) · ADMIN ABUSE! Event (Dec 26, 2026)',
  heroLede: 'Turn a rundown Indonesian house into a thriving two-story boarding house. Browse practical Juragan Kosan Wiki Roblox guides for Room 101 setup, rent scaling, tenant drama, all four shared facilities, live codes status, and exact Robux Game Pass math.',
  secondaryCtaHref: '/guides/juragan-kosan-beginner-guide/',
  secondaryCtaLabel: 'Start Beginner Guide',
  heroImageAlt: 'Juragan Kosan landlord offering keys outside a two-story teal-railing boarding house at dusk to two tenants',
  heroSealLabel: 'JURAGAN KOSAN',
  atlasKicker: 'EXPLORE JURAGAN KOSAN',
  atlasHeading: 'Juragan Kosan Wiki Topics & Strategy Hubs',
  atlasSummary: 'Jump straight into the landlord task you need—whether renovating Room 101, balancing rent and maintenance, or comparing all 10 Roblox Game Passes on this Juragan Kosan Wiki.',
  exploreModules: [
    {
      title: 'Beginner & Room 101 Walkthrough',
      summary: 'Stop stalling on empty starter rooms. Renovate Room 101 cleanly, time courier deliveries, and sign your first paying tenant fast.',
      route: '/guides/juragan-kosan-beginner-guide/',
      style: 'steps',
      items: [
        { title: 'Finish Room 101 First', body: 'Put all early cash into one complete, move-in-ready room instead of splitting across empty units.' },
        { title: 'Overlap Courier Timers', body: 'Queue furniture deliveries while sweeping rent or greeting applicants at the gate.' },
        { title: 'Reinvest Into Room 102', body: 'Expand rentable doors before spending cash on lobby or exterior cosmetics.' },
      ],
      ctaLabel: 'Read Beginner Guide',
    },
    {
      title: 'Rent Pricing & Fast Money Scaling',
      summary: 'Balance fair starter rent with steady occupancy, recover from late payments, and compare Sewa x2 against free room scaling.',
      route: '/guides/juragan-kosan-rent-and-money-guide/',
      style: 'cards',
      items: [
        { title: 'Occupancy Over Greed', body: 'A full kosan at fair rent earns more than a half-empty building with inflated prices.' },
        { title: 'Tight Patrol Loops', body: 'Sweep ground-floor doors in order, resolve overdue alerts, and reinvest immediately.' },
        { title: 'Sewa x2 vs Tagih Otomatis', body: 'Compare permanent 2x rent (79 R$) against automatic wallet collection (49 R$).' },
      ],
      ctaLabel: 'Read Rent Guide',
    },
    {
      title: 'Tenants, Patience & Drama',
      summary: 'Every resident brings a different story. Keep applicant patience high, stay ahead of repairs, and boost morale with shared spaces.',
      route: '/guides/juragan-kosan-tenants-and-drama/',
      style: 'steps',
      items: [
        { title: 'Greet Applicants Promptly', body: 'Hand over keys before prospective tenant patience runs out at the entrance.' },
        { title: 'Triage Repairs First', body: 'Fix worn fixtures and maintenance alerts before raising rent on any floor.' },
        { title: 'Raise Amenity Satisfaction', body: 'Use Living Room, Laundry, Gym, and Rooftop spaces to keep retention high.' },
      ],
      ctaLabel: 'Read Tenants Guide',
    },
    {
      title: 'All 4 Shared Facilities & Upkeep',
      summary: 'Laundry Room, Fitness Gym, Living Room, and Rooftop Lounge are all buildable free. Plan build order and control machine wear.',
      route: '/gameplay/juragan-kosan-facilities-guide/',
      style: 'cards',
      items: [
        { title: 'Living Room & Laundry First', body: 'Unlock core daily amenities once three to four bedrooms are occupied.' },
        { title: 'Gym & Rooftop Later', body: 'Add high-tier satisfaction spaces after second-floor rent stabilizes.' },
        { title: 'Free vs Luxury Packs', body: 'Compare 30% slower laundry wear and +2 gym/rooftop bonuses against free base builds.' },
      ],
      ctaLabel: 'Read Facilities Guide',
    },
    {
      title: 'All 10 Roblox Game Passes Ranked',
      summary: 'Avoid the VIP Juragan / Copy Room Furniture overlap and save 57 Robux with the Complete Facilities Bundle.',
      route: '/gameplay/juragan-kosan-game-passes/',
      style: 'cards',
      items: [
        { title: 'Sewa x2 (79 Robux)', body: 'Highest Robux-to-income multiplier—permanently doubles all collected rent.' },
        { title: 'Paket Fasilitas Lengkap (129 R$)', body: 'Bundles all four luxury facility packs (186 R$ individually) for 57 R$ off.' },
        { title: 'VIP Juragan Overlap Alert', body: 'Already includes Salin Furnitur Kamar (50 R$)—never buy both passes.' },
      ],
      ctaLabel: 'Compare All 10 Passes',
    },
    {
      title: 'Staff, Two-Story Expansion & Roblox Info',
      summary: 'Know when to hire staff, how to clone upstairs room layouts, and how to separate Juragan Kosan Roblox from mobile APK clones.',
      route: '/guides/juragan-kosan-expansion-and-staff/',
      style: 'steps',
      items: [
        { title: 'Expand With a Cash Buffer', body: 'Keep enough money to furnish your first upstairs room the moment floor two opens.' },
        { title: 'Delegate Routine Upkeep', body: 'Hire staff once repairs and multi-floor travel start delaying move-ins.' },
        { title: 'Verify Place ID 100047252348429', body: 'Launch the official Nacong Studios Roblox game—not third-party mobile APKs.' },
      ],
      ctaLabel: 'Read Expansion Guide',
    },
    {
      title: 'Latest Updates & ADMIN ABUSE! Live Event',
      summary: 'Track Nacong Studios’ December 25 build update (3.12M+ visits) and the December 26 ADMIN ABUSE! live community event.',
      route: '/updates/juragan-kosan-updates-and-changelog/',
      style: 'cards',
      items: [
        { title: 'ADMIN ABUSE! (Dec 26)', body: 'Admins drop directly into Juragan Kosan on Saturday, Dec 26, 2026 starting at 20:00 WIB (13:00 UTC) for community surprises.' },
        { title: 'Dec 25 Live Build & 3.12M+ Visits', body: 'Official Roblox build updated Dec 25, 2026 as visits surpassed 3.12M and Nacong Studios topped 360K members.' },
        { title: 'Live Codes Check (Dec 26)', body: 'Confirmed zero official Roblox redeem codes so far—watch the changelog and codes tracker for milestone drops.' },
      ],
      ctaLabel: 'Read Updates & Changelog',
    },
  ],
  featuredKicker: 'ESSENTIAL GUIDES',
  featuredHeading: 'Trending on Juragan Kosan Wiki',
  featuredSummary: 'Start with the highest-impact walkthroughs for new landlords, shared facilities, live codes status, and Game Pass value.',
  galleryKicker: 'OFFICIAL GAMEPLAY GALLERY',
  galleryHeading: 'Inside Juragan Kosan on Roblox',
  gallerySummary: 'Official artwork from Nacong Studios showing Room 101 move-ins, two-story boarding-house expansions, and upstairs furnishing.',
  gallery: [
    {
      src: '/media/scene-move-in.webp',
      alt: 'Juragan Kosan landlord in batik shirt handing room 101 keys to a new tenant with suitcase',
      caption: 'Handing over Room 101 keys on move-in day in your starter kosan.',
      width: 960,
      height: 540,
      href: '/guides/juragan-kosan-beginner-guide/',
    },
    {
      src: '/media/scene-two-story.webp',
      alt: 'Juragan Kosan landlord offering keys outside a two-story teal-railing boarding house at dusk to two tenants',
      caption: 'Welcoming new residents into an expanded two-story kosan at dusk.',
      width: 960,
      height: 540,
      href: '/guides/juragan-kosan-expansion-and-staff/',
    },
    {
      src: '/media/scene-furnishing.webp',
      alt: 'Juragan Kosan cutaway showing room furnishing upstairs while a landlord hands keys to a female tenant',
      caption: 'Furnishing upstairs bedrooms while downstairs units bring in rent.',
      width: 960,
      height: 540,
      href: '/gameplay/juragan-kosan-room-design-and-furniture/',
    },
  ],
  trailer: {
    youtubeId: 'BJDlzKZbbVM',
    title: 'Juragan Kosan Roblox Gameplay Walkthrough (TAMPAN GAMING)',
    poster: '/media/scene-two-story.webp',
    width: 960,
    height: 540,
    caption: 'Watch real Juragan Kosan Roblox gameplay showing property setup, tenant interactions, and room expansion.',
    description: '35-minute Roblox gameplay showcase of Juragan Kosan by TAMPAN GAMING.',
    uploadDate: '2026-12-17T00:15:25-08:00',
    duration: 'PT35M12S',
  },
  loopKicker: 'CORE GAMEPLAY LOOP',
  loopHeading: 'How to Play Juragan Kosan Step by Step',
  loopSummary: 'Master the four-stage landlord cycle from your rundown starter house to a fully staffed two-story boarding house.',
  loopSteps: [
    { title: '1. Renovate & Furnish', body: 'Order essential room furniture, time courier deliveries, and finish Room 101 cleanly.' },
    { title: '2. Welcome Tenants', body: 'Greet applicants while their patience is high, hand over keys, and set fair rent.' },
    { title: '3. Manage Upkeep & Drama', body: 'Collect rent on schedule, answer maintenance requests, and handle late-rent drama.' },
    { title: '4. Hire Staff & Expand', body: 'Build Laundry, Gym, Lobby, and Rooftop spaces, hire staff, and expand to floor two.' },
  ],
  aboutHeading: 'About Juragan Kosan on Roblox',
  aboutParagraphs: [
    'Juragan Kosan (localized in Indonesian as Bos Kos-kosan) is a Simulation and Tycoon experience on Roblox developed by Nacong Studios. Launched on November 25, 2026, the game puts you in charge of transforming an old Indonesian house into a bustling multi-story kosan—picking room furniture, managing courier deliveries, screening tenants with unique stories, and juggling late rent, repairs, and staff.',
    'All core progression—including rooms, staff hiring, Laundry Room, Fitness Gym, Living Room, and Rooftop Lounge—is buildable without spending Robux. Use this independent English wiki to avoid confusion with unrelated mobile kosan apps and scale your property smoothly.',
  ],
  aboutStats: [
    { label: 'Developer', value: 'Nacong Studios' },
    { label: 'Platform', value: 'Roblox (PC / Mobile / Tablet)' },
    { label: 'Place ID', value: '100047252348429' },
    { label: 'Latest Event', value: 'ADMIN ABUSE! (Dec 26)' },
    { label: 'Visits (Dec 2026)', value: '3,120,000+' },
    { label: 'Game Passes', value: '10 Optional Passes' },
  ],
  codesCardTitle: 'Juragan Kosan Codes Status',
  activeCodesNote: 'No official Roblox codes released yet as of Dec 26, 2026 — beware fake mobile APK code lists.',
  faqKicker: 'COMMON QUESTIONS',
  faqHeading: 'Juragan Kosan Wiki FAQ',
  faqSummary: 'Direct answers to the most searched questions about Juragan Kosan Wiki on Roblox.',
  finalCtaTag: 'START BUILDING',
  finalCtaHeading: 'Ready to Renovate Room 101 in Juragan Kosan?',
  finalCtaSummary: 'Bookmark this Juragan Kosan Wiki — open our step-by-step beginner guide or compare all 10 Roblox Game Passes before expanding your kosan.',
  updatedNote: "Independent Juragan Kosan Wiki — fan-maintained guides and verified references.",
}

export const contentCategories: ContentCategory[] = [
  {
    id: 'guides',
    route: '/guides/',
    name: 'Guides',
    navLabel: 'Guides',
    metaTitle: 'Juragan Kosan Guides: Walkthroughs & Strategy',
    kicker: 'LANDLORD STRATEGY',
    description: 'Step-by-step Juragan Kosan Roblox guides covering Room 101 setup, rent scaling, tenant drama, staff hiring, and two-story expansion.',
    purpose: 'Master every stage of boarding-house management from your first move-in to a fully staffed multi-story kosan.',
    highlights: [
      { title: 'Fast Room 101 Setup', body: 'Renovate and rent your first room quickly without stalling on courier timers.' },
      { title: 'Smart Rent Scaling', body: 'Set fair rent, collect on tight loops, and recover smoothly from late payers.' },
      { title: 'Tenants & Staff Balance', body: 'Keep resident satisfaction high and hire staff before chores overwhelm you.' },
    ],
    pageRoutes: [
      '/guides/juragan-kosan-beginner-guide/',
      '/guides/juragan-kosan-rent-and-money-guide/',
      '/guides/juragan-kosan-tenants-and-drama/',
      '/guides/juragan-kosan-expansion-and-staff/',
    ],
    featuredRoutes: [
      '/guides/juragan-kosan-beginner-guide/',
      '/guides/juragan-kosan-rent-and-money-guide/',
    ],
    relatedCategoryIds: ['gameplay', 'platforms'],
  },
  {
    id: 'gameplay',
    route: '/gameplay/',
    name: 'Gameplay & Passes',
    navLabel: 'Gameplay',
    metaTitle: 'Juragan Kosan Gameplay: Facilities & Passes',
    kicker: 'SYSTEMS & UPGRADES',
    description: 'In-depth Juragan Kosan systems covering room furniture, Laundry, Gym, Lobby, Rooftop Lounge, all 10 Roblox Game Passes, and live codes status.',
    purpose: 'Compare room layouts, shared facility bonuses, Robux pass value, and verified Roblox code availability.',
    highlights: [
      { title: 'All 4 Facilities Explained', body: 'Laundry, Gym, Living Room, and Rooftop Lounge—buildable free with optional luxury upgrades.' },
      { title: '10 Game Passes Compared', body: 'Exact Robux prices, overlap warnings, and 57-Robux bundle math.' },
      { title: 'Live Codes Tracker', body: 'Verified Roblox codes status separated from unrelated mobile app scams.' },
    ],
    pageRoutes: [
      '/gameplay/juragan-kosan-room-design-and-furniture/',
      '/gameplay/juragan-kosan-facilities-guide/',
      '/gameplay/juragan-kosan-game-passes/',
      '/gameplay/juragan-kosan-codes/',
    ],
    featuredRoutes: [
      '/gameplay/juragan-kosan-facilities-guide/',
      '/gameplay/juragan-kosan-game-passes/',
    ],
    relatedCategoryIds: ['guides', 'platforms'],
  },
  {
    id: 'platforms',
    route: '/platforms/',
    name: 'Platforms & Servers',
    navLabel: 'Platforms',
    metaTitle: 'Juragan Kosan Platforms, Servers & Controls',
    kicker: 'ACCESS & SETUP',
    description: 'Official Roblox access, 6-player server limits, private server status, PC/mobile controls, and how to tell Juragan Kosan apart from mobile clones.',
    purpose: 'Launch the genuine Nacong Studios Roblox game safely and optimize performance on PC, Android, iOS, and tablet.',
    highlights: [
      { title: 'Roblox vs Mobile Clones', body: 'Verify Place ID 100047252348429 (Bos Kos-kosan) and skip fake APKs.' },
      { title: '6-Player Server Rules', body: 'Join friends in compact R15 lobbies while private VIP servers remain disabled.' },
      { title: 'Smooth Device Controls', body: 'Optimize Roblox graphics settings for large two-story kosan properties.' },
    ],
    pageRoutes: [
      '/platforms/juragan-kosan-roblox-vs-mobile/',
      '/platforms/juragan-kosan-multiplayer-and-servers/',
      '/platforms/juragan-kosan-controls-and-devices/',
    ],
    featuredRoutes: [
      '/platforms/juragan-kosan-roblox-vs-mobile/',
      '/platforms/juragan-kosan-multiplayer-and-servers/',
    ],
    relatedCategoryIds: ['guides', 'gameplay'],
  },
]


const guidePages: ContentPage[] = [
  {
    route: '/guides/juragan-kosan-beginner-guide/',
    metaTitle: 'Juragan Kosan Beginner Guide & First Room',
    title: 'Juragan Kosan Beginner Guide: First Room, Tenants & Rent',
    description: 'Start strong in Juragan Kosan on Roblox with a practical beginner guide covering Room 101 setup, furniture courier timing, first tenant move-in, and rent.',
    label: 'BEGINNER GUIDE',
    intent: 'juragan kosan beginner guide',
    kind: 'guide',
    gameplayGuide: true,
    categoryId: 'guides',
    featured: true,
    navLabel: 'Beginner Guide',
    navPriority: 100,
    publishedIso: '2026-12-16T09:00:00Z',
    modifiedIso: '2026-12-19T02:00:00Z',
    updatedLabel: 'December 19, 2026',
    gameVersion: 'Dec 2026 Build',
    authorName: 'Juragan Kosan Wiki Editorial',
    image: '/media/scene-move-in.webp',
    imageAlt: 'Juragan Kosan landlord in batik shirt handing room 101 keys to a new tenant with suitcase',
    lede: 'Your first ten minutes in Juragan Kosan decide whether your boarding house generates steady rent or stalls out waiting on empty rooms and courier timers. This Juragan Kosan beginner guide walks you through turning the rundown starter house into a profitable Indonesian kosan, placing essential furniture, signing your Room 101 tenant, and scaling cleanly without wasting early cash.',
    quickAnswerHeading: 'First-session priorities in Juragan Kosan',
    quickAnswers: [
      'Make over Room 101 first with core functional furniture before spending money on exterior cosmetics or lobby decor.',
      'Order furniture in small batches so courier (kurir) delivery times do not block your first move-in.',
      'Screen prospective tenants promptly while their patience meter is high, then lock in a sustainable starting rent.',
      'Reinvest your first three rent cycles into a second rentable room and basic upkeep before building shared amenities.',
    ],
    sections: [
      {
        id: 'first-room-setup',
        heading: 'How to Make Over Your First Room (Room 101)',
        paragraphs: [
          'Every new landlord in Juragan Kosan begins with an old, worn-down house that cannot attract paying residents until you renovate your first unit. Instead of splitting your starter budget across multiple unfinished rooms, put every early Rupiah into making Room 101 move-in ready as quickly as possible. A single occupied room starts your rent clock immediately, whereas two half-furnished rooms earn nothing.',
          'When you order furniture for Room 101, keep the delivery pipeline in mind. Standard orders arrive via an in-game courier rather than snapping into place instantly unless you own the Instant Delivery pass. Place your essential sleep, storage, and study pieces first so you can list the room for prospective tenants right away, then review our [Juragan Kosan furniture and room design guide](/gameplay/juragan-kosan-room-design-and-furniture/) once you have cash reserves to optimize room comfort.',
        ],
        steps: [
          {
            title: 'Inspect and clean Room 101',
            body: 'Clear the starter room and check which mandatory furniture slots must be filled before the unit can accept a tenant.',
          },
          {
            title: 'Order essential furniture first',
            body: 'Buy practical, affordable room basics before decorative accents so your courier delivers a complete, rentable layout on the first wave.',
          },
          {
            title: 'Confirm placement and walkway clearance',
            body: 'Position beds, desks, and cabinets neatly inside the room boundary so tenants can enter and use every piece without clipping or pathing delays.',
          },
          {
            title: 'Open the room to applicants',
            body: 'Switch the completed room to available, meet incoming applicants at the entrance, and hand over the Room 101 keys before their patience runs down.',
          },
        ],
        image: {
          src: '/media/scene-move-in.webp',
          alt: 'Juragan Kosan landlord in batik shirt handing room 101 keys to a new tenant with suitcase',
          width: 960,
          height: 540,
          caption: 'Handing over Room 101 keys on move-in day starts your first reliable rent stream.',
        },
      },
      {
        id: 'beginner-progression-roadmap',
        heading: 'Juragan Kosan Early Progression Roadmap',
        paragraphs: [
          'Once Room 101 is occupied, your gameplay loop settles into a repeatable rhythm: collect rent on schedule, answer maintenance requests before satisfaction drops, resolve tenant drama, and funnel profits into new rooms. Following a disciplined milestone order prevents the classic beginner trap of unlocking expensive shared spaces before you have enough tenants to justify the upkeep.',
          'Use the roadmap below to pace your first hour. If you want to squeeze more profit out of every occupied door as soon as you hit three rooms, pair this plan with our [Juragan Kosan rent and money guide](/guides/juragan-kosan-rent-and-money-guide/).',
        ],
        table: {
          caption: 'Recommended early-game progression milestones in Juragan Kosan',
          columns: ['Stage', 'Primary Goal', 'Key Action', 'Completion Signal'],
          rows: [
            ['Phase 1: Starter Unit', 'Activate first income stream', 'Renovate and furnish Room 101 completely', 'First tenant moves in and rent cycle begins'],
            ['Phase 2: Ground Floor Fill', 'Stabilize cash flow', 'Add Room 102 and Room 103 using collected rent', 'Steady overlapping rent payouts with zero idle rooms'],
            ['Phase 3: Upkeep Control', 'Protect tenant satisfaction', 'Respond to repairs and late-rent events promptly', 'High tenant retention and minimal move-outs'],
            ['Phase 4: Shared Amenities', 'Unlock higher rent ceiling', 'Build free base Laundry and Living Room spaces', 'Tenants actively use amenities and tolerate higher rent'],
            ['Phase 5: Second Story & Staff', 'Scale beyond manual chores', 'Expand upward and hire staff to share workload', 'Multi-story kosan runs smoothly during peak cycles'],
          ],
        },
      },
      {
        id: 'tenant-move-in-and-rent',
        heading: 'Finding Your First Tenant and Setting Fair Rent',
        paragraphs: [
          'Prospective tenants arrive with distinct stories, expectations, and a patience threshold that ticks down if you leave them waiting outside. Greeting applicants quickly and matching them to a clean, fully furnished room keeps your occupancy rate near 100 percent. Do not ignore an applicant while rearranging decorative plants—finish the move-in first, then tweak aesthetics afterward.',
          'Your opening rent price should balance fast cash recovery with tenant retention. Setting rent aggressively high on a bare-bones starter room triggers late-rent warnings, complaints, and sudden move-outs that cost you more in downtime than the extra fee earned. Wait until you upgrade room furniture or open shared facilities before nudging prices upward, and read our [Juragan Kosan tenants and drama guide](/guides/juragan-kosan-tenants-and-drama/) to handle late payers without losing good residents.',
        ],
      },
      {
        id: 'common-beginner-mistakes',
        heading: 'Common Beginner Mistakes That Slow Down Your Kosan',
        paragraphs: [
          'Most early stalls in Juragan Kosan come from spending in the wrong order or neglecting small operational alerts. Because every facility—including the Laundry Room, Fitness Gym, Living Room, and Rooftop Lounge—can be built through normal gameplay without spending Robux, new players never need to stall waiting for premium passes.',
          'Check the comparison table below to spot and fix the five most frequent starter bottlenecks before they drain your wallet.',
        ],
        table: {
          caption: 'Frequent beginner mistakes in Juragan Kosan and how to avoid them',
          columns: ['Mistake', 'Why It Hurts Early Progress', 'Better Beginner Strategy'],
          rows: [
            ['Half-furnishing two rooms at once', 'Neither room can accept a tenant, leaving income at zero', 'Finish Room 101 completely before starting Room 102'],
            ['Overpricing starter rooms', 'Triggers late rent, tenant drama, and faster vacancies', 'Keep starter rent fair until furniture and amenities improve'],
            ['Ignoring maintenance alerts', 'Satisfaction drops and equipment wear snowballs', 'Fix broken items and room requests immediately after collecting rent'],
            ['Buying cosmetics before rooms', 'Facade paint and lobby accents do not replace rental capacity', 'Add rentable doors first; decorate once cash flow is positive'],
            ['Checking fake mobile redeem codes', 'Wastes time on codes built for unrelated Android apps', 'Track real Roblox updates on our Juragan Kosan codes page'],
          ],
        },
      },
      {
        id: 'next-steps-after-first-hour',
        heading: 'Where to Expand After Your First Few Rooms',
        paragraphs: [
          'After three or four ground-floor rooms are bringing in consistent rent, your biggest bottleneck shifts from cash to personal time. Walking between every door to collect rent, chase repairs, and greet applicants gets hectic fast. At that point, follow the second half of this Juragan Kosan beginner guide by planning your [Juragan Kosan staff and expansion path](/guides/juragan-kosan-expansion-and-staff/) and building your first shared amenities using our [Juragan Kosan facilities guide](/gameplay/juragan-kosan-facilities-guide/).',
          'If you are playing alongside friends or wondering whether private servers exist for solo building, check our [Juragan Kosan multiplayer and servers overview](/platforms/juragan-kosan-multiplayer-and-servers/) for current 6-player lobby rules, or verify you launched the official Roblox experience via our [Roblox vs mobile disambiguation page](/platforms/juragan-kosan-roblox-vs-mobile/). Bookmark this Juragan Kosan beginner guide—or browse every walkthrough in the [Juragan Kosan Guides hub](/guides/)—whenever you start a fresh floor so your expansion rhythm stays profitable.',
        ],
      },
    ],
    faqs: [
      [
        'What should I buy first in Juragan Kosan?',
        'Spend your starting money exclusively on renovating and furnishing Room 101 with required essentials. Getting your first tenant moved in immediately starts your rent cycle, which funds Room 102 much faster than splitting cash across multiple empty rooms.',
      ],
      [
        'Do I need Robux to progress in Juragan Kosan?',
        'No. Every core mechanic—including rooms, staff hiring, building expansion, Laundry, Gym, Living Room, and Rooftop Lounge—can be built and played free. Optional Game Passes only add speed, automation, or cosmetic bonuses; see our [Juragan Kosan Game Passes comparison](/gameplay/juragan-kosan-game-passes/) before spending.',
      ],
      [
        'Why do my ordered furniture items not appear immediately?',
        'By default, furniture and decoration orders arrive via an in-game courier (kurir) delivery timer. Plan your orders slightly ahead of room openings so the courier drops items off while you collect rent from existing tenants.',
      ],
      [
        'Can I play Juragan Kosan solo without other players bothering my kosan?',
        'Public servers hold up to 6 players, and private VIP servers are currently turned off by Nacong Studios. Each landlord manages their own kosan plot independently, so you can focus on your own building even inside a populated lobby.',
      ],
    ],
    related: [
      ['/guides/juragan-kosan-rent-and-money-guide/', 'Rent & Money Scaling Guide'],
      ['/gameplay/juragan-kosan-room-design-and-furniture/', 'Room Design & Furniture Guide'],
      ['/guides/juragan-kosan-tenants-and-drama/', 'Tenants & Drama Management'],
    ],
    sourceIds: ['roblox-api-game', 'roblox-api-passes'],
    claimIds: ['jk-identity', 'jk-core-loop', 'jk-passes-facilities'],
  },
  {
    route: '/guides/juragan-kosan-rent-and-money-guide/',
    metaTitle: 'Juragan Kosan Rent & Money Guide (Fast Cash)',
    title: 'Juragan Kosan Rent Guide: Pricing, Collection & Fast Money',
    description: 'Maximize income in Juragan Kosan on Roblox with a clear rent guide covering fair pricing, late-rent recovery, collection timing, and Sewa x2 math.',
    label: 'ECONOMY GUIDE',
    intent: 'juragan kosan rent guide',
    kind: 'guide',
    gameplayGuide: true,
    categoryId: 'guides',
    featured: true,
    navLabel: 'Rent & Money',
    navPriority: 92,
    publishedIso: '2026-12-16T12:00:00Z',
    modifiedIso: '2026-12-18T14:40:00Z',
    updatedLabel: 'December 18, 2026',
    gameVersion: 'Dec 2026 Build',
    authorName: 'Juragan Kosan Wiki Editorial',
    lede: 'Watching ready rent sit uncollected—or pushing room prices so high that tenants refuse to pay—is the fastest way to stall your boarding house growth. This Juragan Kosan rent guide breaks down how to price rooms safely, tighten your collection loop, recover from late payments, and evaluate income multipliers like Sewa x2 and VIP Juragan.',
    quickAnswerHeading: 'Core money-making rules in Juragan Kosan',
    quickAnswers: [
      'Occupancy beats greedy pricing: a full kosan at moderate rent out-earns a half-empty building with inflated rates.',
      'Collect ready rent on a tight loop so cash immediately funds the next room, upgrade, or repair without idle lag.',
      'Raise rent only after adding tangible value—better room furniture, Laundry, Gym, Living Room, or Rooftop Lounge.',
      'If you ever buy one income pass, Sewa x2 (79 Robux) doubles every rent collection permanently for half the cost of VIP Juragan.',
    ],
    sections: [
      {
        id: 'rent-pricing-strategy',
        heading: 'How to Set Rent Without Triggering Vacancies',
        paragraphs: [
          'Setting rent in Juragan Kosan is a balancing act between cash-per-cycle and tenant happiness. New landlords frequently crank rent to the upper limit right after furnishing Room 101, only to spend the next twenty minutes dealing with late rent notices, grumbling residents, and empty doors. Remember that every minute a room sits vacant costs you 100 percent of its cycle income.',
          'Tie every rent increase to an upgrade your tenants can actually feel. Start with an approachable rate on basic rooms, then step rent upward in modest increments as you upgrade interiors and unlock shared amenities described in our [Juragan Kosan facilities guide](/gameplay/juragan-kosan-facilities-guide/). When tenants enjoy higher lobby, gym, and rooftop satisfaction, they stay longer and pay reliably.',
        ],
        table: {
          caption: 'Rent pricing tiers matched to property readiness in Juragan Kosan',
          columns: ['Property Stage', 'Room & Amenity Quality', 'Recommended Pricing Posture', 'Main Risk to Watch'],
          rows: [
            ['Starter Kosan (1–2 rooms)', 'Basic required furniture, no shared amenities', 'Conservative / fair rate', 'Vacancies stall early expansion completely'],
            ['Growing Ground Floor (3–5 rooms)', 'Complete room layouts + base Living Room or Laundry', 'Balanced mid-tier rate', 'Late rent if maintenance falls behind'],
            ['Two-Story Kosan (6+ rooms)', 'Consistent furnished rooms + Laundry + Gym', 'Upper-mid rate', 'Manual collection lag across two floors'],
            ['Full-Amenity Property', 'Upgraded rooms + all 4 shared amenities including Rooftop', 'Premium rate', 'Equipment wear reducing satisfaction'],
          ],
        },
      },
      {
        id: 'collection-loop-and-late-rent',
        heading: 'Tightening Your Rent Collection Loop and Handling Late Rent',
        paragraphs: [
          'Cash sitting uncollected in tenants’ hands does nothing for your expansion timeline. Without automatic collection, build a physical patrol route through your kosan: sweep ground-floor doors from lowest to highest room number, climb to the second floor, check shared facility condition on the way down, and place your next furniture or expansion order before the next rent wave matures.',
          'Late rent is built directly into Juragan Kosan’s landlord drama system. When a resident misses a payment, address the alert promptly instead of letting overdue cycles stack up. Resolving late rent early protects your monthly rhythm and helps you decide whether a struggling tenant deserves leniency or replacement—see our [Juragan Kosan tenants and drama guide](/guides/juragan-kosan-tenants-and-drama/) for handling repeat late payers.',
        ],
        steps: [
          {
            title: 'Sweep ground-floor doors in order',
            body: 'Collect every ready payment on floor one first so you never backtrack across the courtyard.',
          },
          {
            title: 'Resolve overdue alerts immediately',
            body: 'Follow up on late-rent prompts during the same patrol so overdue rooms do not sit unproductive across multiple cycles.',
          },
          {
            title: 'Reinvest cash before walking away',
            body: 'Turn fresh rent into furniture orders, room unlocks, or staff wages immediately so courier timers run while you manage tenants.',
          },
        ],
      },
      {
        id: 'income-multipliers-compared',
        heading: 'Free Income Scaling vs Sewa x2, Tagih Otomatis, and VIP Juragan',
        paragraphs: [
          'You can grow a large, profitable kosan completely free by prioritizing room count and staffing efficiency from our [Juragan Kosan staff and expansion guide](/guides/juragan-kosan-expansion-and-staff/). However, if you play heavily and want to compare how Roblox Game Passes affect your income rate, the math is straightforward.',
          'Sewa x2 (79 Robux) doubles every collected rent permanently (+100% gross rent). VIP Juragan (149 Robux) adds +20% rent alongside Copy Room Furniture, an overhead VIP badge, VIP Gold facade paint, and +1 prospective tenant patience. Tagih Otomatis (49 Robux) does not increase the base rate per door, but it eliminates collection downtime by sending ready rent straight into your wallet.',
        ],
        table: {
          caption: 'Comparison of rent-related scaling options in Juragan Kosan',
          columns: ['Method / Pass', 'Cost', 'Direct Income Impact', 'Best Use Case'],
          rows: [
            ['Adding More Rooms (Free)', 'In-game cash', 'Linearly scales total rent per cycle', 'Best priority for all free-to-play landlords'],
            ['Building Shared Facilities (Free)', 'In-game cash', 'Supports higher rent & better retention', 'Mid-game transition once 3+ rooms are active'],
            ['Tagih Otomatis (Auto Collect)', '49 Robux', '0% rate boost; removes manual collection lag', 'Large two-story layouts with heavy multitasking'],
            ['Sewa x2 (2x Rent)', '79 Robux', '+100% permanent multiplier on all collected rent', 'Highest Robux-to-income efficiency'],
            ['VIP Juragan', '149 Robux', '+20% rent + Copy Furniture + +1 tenant patience', 'All-in-one convenience + cosmetic prestige'],
          ],
        },
      },
      {
        id: 'reinvestment-order',
        heading: 'Smart Reinvestment Order for Compounding Cash Flow',
        paragraphs: [
          'Treat every Rupiah you earn in the first hour like seed capital. Your fastest compounding curve comes from unlocking and furnishing additional rooms first, because each occupied door multiplies your recurring income every cycle. Only after your room count starts creating management friction should you divert money into staff wages and luxury aesthetics.',
          'When you are ready to compare every Robux option beyond rent boosts, check our full [Juragan Kosan Game Passes breakdown](/gameplay/juragan-kosan-game-passes/) or start from the [Juragan Kosan beginner guide](/guides/juragan-kosan-beginner-guide/) if you are still setting up Room 101.',
        ],
      },
    ],
    faqs: [
      [
        'What is the fastest free way to earn money in Juragan Kosan?',
        'Keep 100 percent occupancy across your existing rooms and reinvest every rent wave into unlocking and furnishing the next room before buying cosmetics. More occupied doors compound faster than pushing rent too high on one or two rooms.',
      ],
      [
        'Does Sewa x2 work permanently in Juragan Kosan?',
        'Yes. According to the official Roblox pass listing, Sewa x2 (79 Robux) doubles all rent you collect permanently across your sessions.',
      ],
      [
        'Should I buy Tagih Otomatis or Sewa x2 first?',
        'If your goal is pure cash speed, Sewa x2 (79 Robux) doubles every payment immediately. Tagih Otomatis (49 Robux) shines later when you run a big multi-story kosan and want ready rent deposited automatically while you handle repairs and furnishing.',
      ],
      [
        'Do facility luxury packs directly double my rent?',
        'No. The four facility packs reduce machine or gym wear, speed up laundry cycles by 15 percent, or add +1 to +2 tenant satisfaction. They protect retention and upkeep rather than acting as a flat rent multiplier.',
      ],
    ],
    related: [
      ['/guides/juragan-kosan-beginner-guide/', 'Beginner Guide & First Room'],
      ['/gameplay/juragan-kosan-game-passes/', 'All 10 Game Passes Compared'],
      ['/guides/juragan-kosan-expansion-and-staff/', 'Staff & Two-Story Expansion'],
    ],
    sourceIds: ['roblox-api-game', 'roblox-api-passes'],
    claimIds: ['jk-core-loop', 'jk-passes-economy'],
  },
  {
    route: '/guides/juragan-kosan-tenants-and-drama/',
    metaTitle: 'Juragan Kosan Tenants Guide: Drama & Repairs',
    title: 'Juragan Kosan Tenants Guide: Patience, Requests & Drama',
    description: 'Keep residents happy in Juragan Kosan on Roblox with our tenants guide covering applicant patience, maintenance requests, late rent, and tenant drama.',
    label: 'TENANT GUIDE',
    intent: 'juragan kosan tenants guide',
    kind: 'guide',
    gameplayGuide: true,
    categoryId: 'guides',
    featured: true,
    navLabel: 'Tenants & Drama',
    navPriority: 88,
    publishedIso: '2026-12-16T15:00:00Z',
    modifiedIso: '2026-12-18T14:45:00Z',
    updatedLabel: 'December 18, 2026',
    gameVersion: 'Dec 2026 Build',
    authorName: 'Juragan Kosan Wiki Editorial',
    image: '/media/scene-two-story.webp',
    imageAlt: 'Juragan Kosan landlord offering keys outside a two-story teal-railing boarding house at dusk to two tenants',
    lede: 'An empty room earns nothing, and an angry resident quickly turns a peaceful boarding house into nonstop repair headaches. This Juragan Kosan tenants guide explains how prospective tenant patience works, how to stay ahead of maintenance requests and late rent, and how shared amenities raise resident satisfaction across every floor.',
    quickAnswerHeading: 'How to manage tenants smoothly in Juragan Kosan',
    quickAnswers: [
      'Greet prospective tenants quickly—applicants have a limited patience window before they walk away.',
      'Answer maintenance requests right after rent collection so broken fixtures never drag down satisfaction.',
      'Handle late rent and tenant drama consistently based on your current occupancy and cash buffer.',
      'Build shared facilities (Living Room, Laundry, Gym, Rooftop Lounge) to raise resident satisfaction scores.',
    ],
    sections: [
      {
        id: 'screening-and-patience',
        heading: 'Prospective Tenants and the Patience Stat',
        paragraphs: [
          'Every time you open a newly furnished unit, prospective tenants arrive looking for a room—each carrying a different personal story and a patience limit while waiting for you to show the unit or hand over keys. Leaving applicants standing in the courtyard while you wait for a slow furniture courier is a common reason players lose good move-ins.',
          'Always verify that a room is completely furnished before listing it. If you run a large two-story kosan where walking from the rooftop to the front gate takes extra time, note that the VIP Juragan pass adds +1 patience to prospective tenants, giving you extra breathing room—though disciplined landlords can easily greet every applicant free by staying near the entrance during move-in windows.',
        ],
        image: {
          src: '/media/scene-two-story.webp',
          alt: 'Juragan Kosan landlord offering keys outside a two-story teal-railing boarding house at dusk to two tenants',
          width: 960,
          height: 540,
          caption: 'Welcoming incoming residents promptly prevents patience loss and keeps rooms occupied.',
        },
      },
      {
        id: 'maintenance-and-drama-events',
        heading: 'Handling Maintenance Requests, Late Rent, and Tenant Drama',
        paragraphs: [
          'Juragan Kosan stands out from passive Roblox tycoons because tenants actively react to how you run the house. You will regularly juggle three recurring situations: maintenance requests when room items or shared machines wear down, late-rent excuses when payday arrives, and interpersonal tenant drama that tests what kind of landlord you want to be.',
          'Treat maintenance as your highest-priority chore. Unresolved repairs hurt comfort across the whole house and make residents less willing to tolerate higher rent. Use the triage matrix below to decide what to handle first during busy cycles.',
        ],
        table: {
          caption: 'Tenant event priority matrix in Juragan Kosan',
          columns: ['Tenant Event', 'Urgency', 'Best Landlord Response', 'Consequence of Ignoring'],
          rows: [
            ['Applicant waiting at entrance', 'Immediate', 'Finish move-in and hand over keys right away', 'Applicant patience runs out and room stays empty'],
            ['Maintenance request / broken machine', 'High', 'Repair or service the fixture before next rent wave', 'Satisfaction drops and wear issues compound'],
            ['Late rent alert', 'Medium-High', 'Follow up promptly; decide leniency vs replacement', 'Lost cash flow and unpredictable income timing'],
            ['Tenant drama / story event', 'Medium', 'Resolve based on your landlord style and room stability', 'Lower morale or premature tenant move-out'],
          ],
        },
      },
      {
        id: 'facility-satisfaction-bonuses',
        heading: 'How Shared Facilities Boost Tenant Satisfaction',
        paragraphs: [
          'Room furniture alone only gets tenant happiness so far. As your kosan expands, residents care about shared spaces—specifically the Living Room / Lobby (Ruang Tamu), Laundry Room, Fitness Gym, and Rooftop Lounge. Building these four amenities gives residents daily routines outside their bedrooms and raises overall satisfaction.',
          'Keep an eye on wear rates in high-traffic rooms like Laundry and Gym. When machines wear down, tenant satisfaction dips until they are maintained. Our [Juragan Kosan facilities guide](/gameplay/juragan-kosan-facilities-guide/) details every amenity’s role, and the table below summarizes how each space connects to tenant happiness.',
        ],
        table: {
          caption: 'Shared spaces that directly influence tenant satisfaction in Juragan Kosan',
          columns: ['Shared Space', 'Primary Resident Benefit', 'Free vs Premium Behavior', 'Management Tip'],
          rows: [
            ['Living Room / Lobby', 'Social arrival space and reception comfort', 'Buildable free; Luxury Interior Pack adds +1 satisfaction', 'Keep reception pathways clear near entrance'],
            ['Laundry Room', 'Daily clothing upkeep for residents', 'Buildable free; Luxury Laundry runs 15% faster & wears 30% slower', 'Service washers regularly to prevent queues'],
            ['Fitness Gym', 'Health and recreation amenity', 'Buildable free; Executive Fitness wears 25% slower & adds +2 satisfaction', 'Inspect equipment condition during floor sweeps'],
            ['Rooftop Lounge', 'Evening relaxation and prestige view', 'Buildable free; Rooftop Luxury Pack adds +2 satisfaction', 'Add once lower-floor rooms fund the build cleanly'],
          ],
        },
      },
      {
        id: 'keeping-retention-high',
        heading: 'Keeping Occupancy Near 100% as Your Building Grows',
        paragraphs: [
          'Once you pass five or six occupied doors, trying to greet every applicant, repair every fixture, and chase every late rent alert by yourself gets overwhelming. Combine smart pricing from our [Juragan Kosan rent guide](/guides/juragan-kosan-rent-and-money-guide/) with delegated chores in our [Juragan Kosan staff and expansion guide](/guides/juragan-kosan-expansion-and-staff/) so tenant satisfaction stays high while you build out your second floor.',
          'A reliable landlord routine separates calm properties from chaotic ones: check the courtyard for waiting applicants before starting any upstairs remodel, resolve broken laundry or gym fixtures before opening a new room, and never raise rent across the entire building on the same cycle that a tenant drama event pops up. Staggering rent adjustments room by room lets you test resident tolerance safely without risking multiple simultaneous move-outs.',
          'Remember that every tenant in Juragan Kosan brings a different story and personality, so your landlord style shapes how smooth your sessions feel. Whether you play as a strict rent collector or a flexible, high-amenity host, keeping walkways clear, rooms fully furnished, and maintenance queues empty guarantees strong occupancy. If you are still finishing your very first move-in, revisit our [Juragan Kosan beginner guide](/guides/juragan-kosan-beginner-guide/) for the Room 101 checklist.',
        ],
      },
    ],
    faqs: [
      [
        'Why do prospective tenants leave before renting a room in Juragan Kosan?',
        'Prospective tenants have a patience limit while waiting for you to complete their move-in. If you leave them waiting too long—or open a room before furniture arrives—they will walk away.',
      ],
      [
        'How does VIP Juragan affect tenants?',
        'Alongside +20% rent and Copy Room Furniture, VIP Juragan grants +1 patience to prospective tenants, giving you a longer window to welcome applicants when managing a large building.',
      ],
      [
        'What causes tenant satisfaction to drop?',
        'Ignored maintenance requests, worn-out laundry or gym machines, poorly furnished rooms, and overly aggressive rent hikes are the primary drivers of falling satisfaction.',
      ],
      [
        'Can I keep tenants happy without buying any facility Game Passes?',
        'Yes. All four shared amenities—Living Room, Laundry, Gym, and Rooftop Lounge—can be built and used free. Prompt maintenance and fair rent pricing keep satisfaction high without spending Robux.',
      ],
    ],
    related: [
      ['/gameplay/juragan-kosan-facilities-guide/', 'Facilities & Amenities Guide'],
      ['/guides/juragan-kosan-rent-and-money-guide/', 'Rent & Money Guide'],
      ['/guides/juragan-kosan-expansion-and-staff/', 'Staff & Property Expansion'],
    ],
    sourceIds: ['roblox-api-game', 'roblox-api-passes'],
    claimIds: ['jk-core-loop', 'jk-passes-economy', 'jk-passes-facilities'],
  },
  {
    route: '/guides/juragan-kosan-expansion-and-staff/',
    metaTitle: 'Juragan Kosan Staff & Expansion Guide',
    title: 'Juragan Kosan Staff and Expansion Guide: Two-Story Growth',
    description: 'Scale your Roblox boarding house with our Juragan Kosan staff and expansion guide covering hiring timing, second-floor rooms, and multi-room layouts.',
    label: 'EXPANSION GUIDE',
    intent: 'juragan kosan staff and expansion',
    kind: 'guide',
    gameplayGuide: true,
    categoryId: 'guides',
    featured: false,
    navLabel: 'Staff & Expansion',
    navPriority: 84,
    publishedIso: '2026-12-17T08:00:00Z',
    modifiedIso: '2026-12-18T14:50:00Z',
    updatedLabel: 'December 18, 2026',
    gameVersion: 'Dec 2026 Build',
    authorName: 'Juragan Kosan Wiki Editorial',
    image: '/media/scene-two-story.webp',
    imageAlt: 'Juragan Kosan landlord offering keys outside a two-story teal-railing boarding house at dusk to two tenants',
    lede: 'Expanding from a cozy single-story starter house into a bustling two-story Indonesian kosan is where your income skyrockets—and where solo micromanagement breaks down if you scale in the wrong order. This Juragan Kosan staff and expansion guide shows when to hire staff, how to unlock upstairs rooms smoothly, and how to furnish new wings without burning out.',
    quickAnswerHeading: 'Smart expansion and staffing rules',
    quickAnswers: [
      'Max out your ground-floor rentable rooms before paying for second-story expansion or rooftop construction.',
      'Hire staff once recurring chores and maintenance begin delaying your rent collection or tenant move-ins.',
      'Standardize one proven room layout so furnishing upstairs doors goes quickly—especially if you use Copy Room Furniture.',
      'Keep a cash reserve after expanding so you can furnish new upstairs rooms immediately instead of letting empty shells sit idle.',
    ],
    sections: [
      {
        id: 'when-to-expand',
        heading: 'When to Expand Your Kosan to a Second Story',
        paragraphs: [
          'Expanding your building too early is a classic tycoon mistake. Paying to open an upstairs wing while your wallet hits zero leaves you staring at empty concrete rooms you cannot afford to furnish. Meanwhile, your existing tenants still need maintenance and shared facilities.',
          'Wait until your ground-floor rooms are 100 percent occupied and generating enough surplus cash to pay for both the structural expansion and the furniture for at least one upstairs room on the same day. That way, the moment your second floor opens, you start earning back the expansion cost immediately. Review our [Juragan Kosan rent guide](/guides/juragan-kosan-rent-and-money-guide/) to make sure your cash flow is ready before breaking ground.',
        ],
        table: {
          caption: 'Expansion readiness checklist for Juragan Kosan properties',
          columns: ['Expansion Step', 'Prerequisite', 'Immediate Next Action', 'Warning Sign You Moved Too Early'],
          rows: [
            ['Ground Floor Fill', 'Room 101 occupied and stable', 'Unlock and furnish remaining floor-one rooms', 'Leaving half-furnished rooms empty'],
            ['Core Shared Amenities', '3+ paying tenants on floor one', 'Build base Living Room and Laundry Room', 'Cash drops to zero with repairs pending'],
            ['Second Story Unlock', 'Full ground floor + furnishing reserve', 'Furnish first upstairs room right away', 'Upstairs rooms sit empty for multiple cycles'],
            ['Gym & Rooftop Lounge', 'Steady multi-floor rent stream', 'Add Fitness Gym, then Rooftop Lounge', 'Neglecting downstairs upkeep while decorating roof'],
          ],
        },
      },
      {
        id: 'hiring-and-managing-staff',
        heading: 'Hiring Staff: When Delegation Pays for Itself',
        paragraphs: [
          'The official Juragan Kosan gameplay loop highlights hiring staff right alongside setting rent and expanding your property. In the earliest minutes with one or two rooms, you can easily handle every mop, repair, and door knock yourself. Once your kosan grows into a multi-room two-story operation with Laundry and Gym equipment wearing down, personal travel time becomes your real ceiling.',
          'Hire staff the moment you notice two tasks colliding—for example, a prospective tenant waiting at the front gate while an upstairs room needs maintenance and rent icons are popping across the courtyard. Delegating routine property upkeep frees you to focus on high-value decisions: screening tenants, ordering furniture batches, and timing your next facility build.',
        ],
        steps: [
          {
            title: 'Track your personal bottleneck',
            body: 'Notice whether repairs, cleaning, or multi-floor walking is causing missed move-ins or delayed rent collection.',
          },
          {
            title: 'Hire staff after cash flow turns predictable',
            body: 'Ensure your occupied rooms easily cover ongoing operating costs while still leaving profit for room upgrades.',
          },
          {
            title: 'Shift into landlord oversight',
            body: 'Let staff handle routine upkeep while you expand rooms, adjust rent, and check shared facility condition.',
          },
        ],
      },
      {
        id: 'scaling-multi-room-layouts',
        heading: 'Furnishing Multi-Story Wings Without Tedious Repetition',
        paragraphs: [
          'Furnishing Room 101 by hand is fun; furnishing your sixth, seventh, and eighth upstairs bedrooms piece by piece while waiting on courier timers can slow your momentum. Build one clean, high-satisfaction template room on the ground floor first—documented in our [Juragan Kosan furniture guide](/gameplay/juragan-kosan-room-design-and-furniture/)—so you know the exact item list and spacing that works.',
          'If you plan to build a mega-kosan, two Roblox Game Passes specifically target expansion speed: Salin Furnitur Kamar (Copy Room Furniture, 50 Robux—also bundled inside VIP Juragan at 149 Robux) clones an entire room’s furniture layout instantly, while Instant Delivery (100 Robux) removes the courier wait altogether. Compare both against free play in our [Juragan Kosan Game Passes guide](/gameplay/juragan-kosan-game-passes/).',
        ],
        table: {
          caption: 'Multi-room furnishing workflow: Free play vs convenience passes',
          columns: ['Workflow', 'Robux Cost', 'How You Furnish New Upstairs Rooms', 'Best For'],
          rows: [
            ['Manual Template Batching', '0 Robux', 'Order identical item sets in waves while collecting rent', 'Free-to-play landlords scaling steadily'],
            ['Copy Room Furniture (Salin Furnitur Kamar)', '50 Robux (or VIP)', 'Clone a proven room layout across new rooms in one click', 'Players expanding to 6+ standardized rooms'],
            ['Instant Delivery', '100 Robux', 'Skip courier (kurir) wait timers permanently', 'Fast-paced builders renovating multiple wings'],
          ],
        },
      },
      {
        id: 'device-performance-large-kosan',
        heading: 'Keeping Large Two-Story Properties Running Smoothly',
        paragraphs: [
          'Successful Juragan Kosan staff and expansion planning also means watching how your device handles a busy two-story building. As your property adds two floors, detailed furniture sets, warm lighting, and all four shared amenities, older phones and laptops work harder to render every room. If you notice frame drops while moving between floors, review our [Juragan Kosan controls and devices guide](/platforms/juragan-kosan-controls-and-devices/) for Roblox graphics settings that keep placement crisp.',
          'Before unlocking your next expansion wing, double-check that your staff coverage and rent surplus can absorb both the construction fee and immediate furnishing costs. Following this Juragan Kosan staff and expansion order keeps every newly opened door earning rent from its very first cycle.',
        ],
      },
    ],
    faqs: [
      [
        'Should I hire staff or build a second room first in Juragan Kosan?',
        'Always unlock and furnish a second and third room first. One or two rooms are easy to manage solo, and extra tenants provide the cash cushion that makes hiring staff worthwhile.',
      ],
      [
        'How does Copy Room Furniture (Salin Furnitur Kamar) work?',
        'It lets you copy the full furniture layout from an existing furnished room into another room instantly instead of placing every bed, desk, and decoration manually.',
      ],
      [
        'Does VIP Juragan already include Copy Room Furniture?',
        'Yes. VIP Juragan (149 Robux) includes Salin Furnitur Kamar, so do not buy the standalone 50-Robux Copy Room Furniture pass if you plan to purchase VIP Juragan.',
      ],
      [
        'Can I build a Rooftop Lounge without buying the Rooftop Luxury Pack?',
        'Yes. The official pass description confirms that the Rooftop Lounge can still be built without owning the Rooftop Luxury Pack; the pass upgrades the deck aesthetics and adds +2 rooftop satisfaction.',
      ],
    ],
    related: [
      ['/gameplay/juragan-kosan-room-design-and-furniture/', 'Room Design & Furniture Guide'],
      ['/gameplay/juragan-kosan-facilities-guide/', 'All 4 Shared Facilities'],
      ['/guides/juragan-kosan-tenants-and-drama/', 'Tenants & Drama Guide'],
    ],
    sourceIds: ['roblox-api-game', 'roblox-api-passes'],
    claimIds: ['jk-core-loop', 'jk-passes-economy', 'jk-passes-facilities'],
  },
]

const gameplayPages: ContentPage[] = [
  {
    route: '/gameplay/juragan-kosan-room-design-and-furniture/',
    metaTitle: 'Juragan Kosan Furniture & Room Design Guide',
    title: 'Juragan Kosan Furniture Guide: Room Design, Courier & Copy',
    description: 'Plan better rooms in Juragan Kosan on Roblox with our furniture guide covering courier delivery timing, layout tips, Copy Room Furniture, and luxury decor.',
    label: 'DESIGN GUIDE',
    intent: 'juragan kosan furniture guide',
    kind: 'guide',
    gameplayGuide: true,
    categoryId: 'gameplay',
    featured: true,
    navLabel: 'Room Design & Furniture',
    navPriority: 94,
    publishedIso: '2026-12-16T10:30:00Z',
    modifiedIso: '2026-12-18T14:55:00Z',
    updatedLabel: 'December 18, 2026',
    gameVersion: 'Dec 2026 Build',
    authorName: 'Juragan Kosan Wiki Editorial',
    image: '/media/scene-furnishing.webp',
    imageAlt: 'Juragan Kosan cutaway showing room furnishing upstairs while a landlord hands keys to a female tenant',
    lede: 'Ordering five decorative items while your Room 101 bed is still stuck on a delivery truck leaves an empty room earning zero rent. This Juragan Kosan furniture guide explains how room design works, how to schedule courier (kurir) deliveries without downtime, when to use luxury interior pieces in bedrooms, and how Copy Room Furniture speeds up multi-story builds.',
    quickAnswerHeading: 'Room design & furniture essentials in Juragan Kosan',
    quickAnswers: [
      'Furnish functional room essentials first so a unit qualifies for tenants before adding plants, rugs, or accent lamps.',
      'Furniture and decorations arrive via an in-game courier (kurir) unless you own the permanent Instant Delivery pass (100 Robux).',
      'Luxury Interior Pack items—designer sofa, gold marble coffee table, gold arch lamp, and luxury reception desk—can also be placed inside bedrooms.',
      'Standardize one clean room blueprint so you can replicate it quickly across upstairs units or clone it with Salin Furnitur Kamar.',
    ],
    sections: [
      {
        id: 'room-layout-priorities',
        heading: 'Designing Functional Kosan Rooms That Rent Fast',
        paragraphs: [
          'Indonesian kosan rooms are compact by design, which means thoughtful placement matters as much as item count. Start every empty room by anchoring the largest pieces against the walls—bed, desk, and wardrobe—leaving a clear central walkway from the numbered door to every interactive fixture. Cluttered corners make rooms harder to navigate on mobile and slow down your inspection sweeps.',
          'Build your first template in Room 101 using our [Juragan Kosan beginner guide](/guides/juragan-kosan-beginner-guide/). Once you verify that a layout attracts tenants cleanly and supports steady rent without complaints, keep that exact placement blueprint ready for Room 102 and your second-floor rooms.',
        ],
        image: {
          src: '/media/scene-furnishing.webp',
          alt: 'Juragan Kosan cutaway showing room furnishing upstairs while a landlord hands keys to a female tenant',
          width: 960,
          height: 540,
          caption: 'Upstairs room furnishing beside moving boxes while downstairs units bring in active rent.',
        },
      },
      {
        id: 'courier-delivery-workflow',
        heading: 'Managing Courier (Kurir) Delivery Timers Efficiently',
        paragraphs: [
          'Unlike instant-build sandbox games, Juragan Kosan uses a courier delivery loop: after you purchase furniture or decorations, you wait for the kurir to deliver them before installation completes. If you stand idle in an empty room watching the timer, you lose valuable minutes you could spend collecting rent or greeting applicants.',
          'Instead, overlap courier orders with active landlord chores. Place your furniture order right before starting a ground-floor rent sweep or maintenance check; by the time you finish collecting cash, your boxes are ready to unpack. Players who renovate entire multi-story wings in one sitting can optionally bypass the courier permanently with the Instant Delivery pass (100 Robux).',
        ],
        table: {
          caption: 'Furniture ordering strategies in Juragan Kosan',
          columns: ['Ordering Habit', 'How It Works', 'Best Stage of Game', 'Efficiency Rating'],
          rows: [
            ['Single-Room Essential Batch', 'Order only mandatory pieces for one room at a time', 'Starter Room 101–102', 'High — fastest path to first rent'],
            ['Chore-Overlapped Ordering', 'Queue next room’s furniture right before rent patrol', 'Mid-game (3–5 rooms)', 'High — zero wasted waiting time'],
            ['Copy Room Furniture + Batch', 'Clone an existing room layout across upstairs units', 'Two-story expansion (6+ rooms)', 'Very High — saves manual placement'],
            ['Instant Delivery Pass', 'Installs furniture & decor with zero courier wait', 'Heavy builders / late game', 'Maximum — permanent 100 Robux convenience'],
          ],
        },
      },
      {
        id: 'luxury-decor-and-facade',
        heading: 'Bedroom Upgrades, Luxury Interior Pieces, and Facade Paint',
        paragraphs: [
          'Once your base rooms are paying consistent rent, cosmetic and comfort upgrades elevate your boarding house from a budget starter home into a showcase property. Interestingly, the official Luxury Interior Pack (59 Robux, or included in the 129-Robux Complete Facilities Bundle) does not restrict its furniture to the lobby: its designer sofa, gold marble coffee table, gold arch lamp, and luxury reception desk can also be placed inside individual tenant rooms.',
          'On the exterior, facade paint lets you customize the street-facing look of your kosan—including the exclusive VIP Gold facade unlocked through VIP Juragan. Even without passes, pairing clean interior furniture with shared amenities from our [Juragan Kosan facilities guide](/gameplay/juragan-kosan-facilities-guide/) gives you everything required to reach top-tier property performance.',
        ],
        table: {
          caption: 'Key furniture and design tools in Juragan Kosan',
          columns: ['Feature / Item Set', 'Access Method', 'Where It Applies', 'Practical Benefit'],
          rows: [
            ['Standard Room Furniture', 'In-game cash + courier', 'All tenant bedrooms', 'Meets move-in requirements and base comfort'],
            ['Salin Furnitur Kamar (Copy Room)', '50 Robux (or VIP Juragan)', 'Any rentable room', 'Copies an entire room’s furniture layout instantly'],
            ['Instant Delivery', '100 Robux', 'All furniture & decor orders', 'Removes courier wait timers permanently'],
            ['Luxury Interior Pack Pieces', '59 Robux (or 129 Bundle)', 'Living Room / Lobby & bedrooms', 'Marble/walnut floor + 4 luxury pieces + +1 lobby satisfaction'],
            ['VIP Gold Facade Paint', 'Included in VIP Juragan', 'Building exterior facade', 'Exclusive gold cosmetic finish for your kosan'],
          ],
        },
      },
      {
        id: 'linking-design-to-expansion',
        heading: 'Connecting Room Design to Expansion and Rent',
        paragraphs: [
          'Every layout choice in this Juragan Kosan furniture guide connects directly to your bottom line. Clean, well-furnished rooms keep resident satisfaction steady when you raise prices using our [Juragan Kosan rent guide](/guides/juragan-kosan-rent-and-money-guide/), and standardized blueprints make scaling upstairs effortless in our [Juragan Kosan staff and expansion guide](/guides/juragan-kosan-expansion-and-staff/).',
          'When upgrading an occupied wing, renovate one vacant room at a time instead of pulling furniture out of multiple units simultaneously. Leaving a clear aisle between the doorway, bed, and desk prevents tenant pathing snags and makes daily visual inspections faster across both floors. If you play on a smartphone or tablet, zoom your camera slightly closer before rotating corner pieces so furniture snaps neatly against the wall on the first tap.',
          'Once your ground-floor bedrooms run smoothly and your cash buffer comfortably covers new deliveries, experiment with accent lighting, potted plants, and lobby furniture to give your kosan a signature look without ever starving your room-expansion budget.',
        ],
      },
    ],
    faqs: [
      [
        'How do I skip the furniture courier wait in Juragan Kosan?',
        'For free players, place furniture orders right before doing a rent collection or maintenance sweep so the courier delivers while you stay busy. If you want zero wait permanently, the Instant Delivery Game Pass costs 100 Robux.',
      ],
      [
        'Can I copy a room layout to another room in Juragan Kosan?',
        'Yes, using the Salin Furnitur Kamar (Copy Room Furniture) feature, which is available standalone for 50 Robux or bundled inside the VIP Juragan pass for 149 Robux.',
      ],
      [
        'Can Luxury Interior Pack furniture be used inside bedrooms?',
        'Yes. The official Roblox description confirms that the designer sofa, gold marble coffee table, gold arch lamp, and luxury reception desk can also be placed inside tenant rooms, not just the lobby.',
      ],
      [
        'Should I decorate the lobby before furnishing Room 101?',
        'No. Always finish Room 101 and get your first paying tenant moved in before spending money on lobby or exterior aesthetics.',
      ],
    ],
    related: [
      ['/gameplay/juragan-kosan-facilities-guide/', 'Shared Facilities Guide'],
      ['/gameplay/juragan-kosan-game-passes/', 'Game Passes Breakdown'],
      ['/guides/juragan-kosan-expansion-and-staff/', 'Staff & Two-Story Expansion'],
    ],
    sourceIds: ['roblox-api-game', 'roblox-api-passes'],
    claimIds: ['jk-core-loop', 'jk-passes-economy', 'jk-passes-facilities'],
  },
  {
    route: '/gameplay/juragan-kosan-facilities-guide/',
    metaTitle: 'Juragan Kosan Facilities Guide: All 4 Spaces',
    title: 'Juragan Kosan Facilities Guide: Laundry, Gym, Lobby & Rooftop',
    description: 'Follow this Juragan Kosan facilities guide on Roblox to build Laundry, Gym, Lobby, and Rooftop Lounge free, manage wear, and compare luxury packs.',
    label: 'FACILITIES GUIDE',
    intent: 'juragan kosan facilities guide',
    kind: 'guide',
    gameplayGuide: true,
    categoryId: 'gameplay',
    featured: true,
    navLabel: 'Facilities Guide',
    navPriority: 90,
    publishedIso: '2026-12-17T10:00:00Z',
    modifiedIso: '2026-12-19T02:00:00Z',
    updatedLabel: 'December 19, 2026',
    gameVersion: 'Dec 2026 Build',
    authorName: 'Juragan Kosan Wiki Editorial',
    image: '/media/scene-furnishing.webp',
    imageAlt: 'Juragan Kosan cutaway showing room furnishing upstairs while a landlord hands keys to a female tenant',
    lede: 'Bedrooms bring in rent, but shared facilities turn a basic rental house into a high-satisfaction Indonesian kosan where tenants stay longer and pay more. This Juragan Kosan facilities guide covers all four buildable amenities—Laundry Room, Fitness Gym, Living Room / Lobby, and Rooftop Lounge—including build order, machine wear upkeep, and what the optional luxury packs actually change.',
    quickAnswerHeading: 'Shared facilities overview in Juragan Kosan',
    quickAnswers: [
      'All four shared facilities—Living Room, Laundry Room, Fitness Gym, and Rooftop Lounge—can be built and used without buying any Game Pass.',
      'Laundry washers and Gym equipment experience wear over time, so factor maintenance into your regular patrol loop.',
      'Build the Living Room and Laundry first in mid-game, then add the Fitness Gym and Rooftop Lounge once two-story rent is stable.',
      'Optional luxury packs (39–59 Robux each, or 129 Robux bundled) add black-gold/walnut themes, slower wear, faster wash cycles, or +1 to +2 satisfaction.',
    ],
    sections: [
      {
        id: 'all-four-facilities',
        heading: 'All Four Shared Facilities in Juragan Kosan Compared',
        paragraphs: [
          'As your boarding house expands past its starter rooms, Juragan Kosan lets you construct four distinct shared spaces that serve every resident in the building. Each facility addresses a different side of tenant life: arrival comfort in the Living Room (Ruang Tamu), daily chores in the Laundry Room, active recreation in the Fitness Gym, and evening relaxation in the Rooftop Lounge.',
          'Crucially, none of these four spaces are paywalled. Every official facility Game Pass listing explicitly notes that the Laundry, Gym, and Rooftop can still be built and used without owning the pass. Use the comparison table below to see what each space contributes both free and with its optional luxury upgrade.',
        ],
        table: {
          caption: 'Complete breakdown of the four shared facilities in Juragan Kosan',
          columns: ['Facility', 'Core Role', 'Free Base Version', 'Luxury Pack Bonus (Optional)'],
          rows: [
            ['Living Room / Lobby (Ruang Tamu)', 'Welcome area & social hub', 'Buildable free for all properties', 'Marble & walnut floor, 4 luxury pieces (usable in rooms), +1 lobby satisfaction (59 R$)'],
            ['Laundry Room', 'Resident washing cycles', 'Buildable & usable free; machines wear over time', 'Black-gold style, 15% faster wash cycles, 30% slower machine wear (39 R$)'],
            ['Fitness Gym', 'Exercise & tenant wellness', 'Buildable & usable free; equipment wears over time', 'Black-gold frames & lighting, 25% slower wear, +2 gym satisfaction (49 R$)'],
            ['Rooftop Lounge', 'Top-floor hangout & view', 'Buildable & usable free once property expands', 'Walnut deck, champagne cushions, warm lighting, +2 rooftop satisfaction (39 R$)'],
          ],
        },
      },
      {
        id: 'recommended-build-order',
        heading: 'Best Order to Build Facilities as a Free-to-Play Landlord',
        paragraphs: [
          'Do not rush all four amenities on day one. Every shared room pulls cash away from rentable bedrooms and adds ongoing maintenance chores. Follow a staggered build sequence tied to your occupied room count so each facility arrives right when your cash flow and tenant headcount can support it.',
        ],
        steps: [
          {
            title: '1. Living Room / Lobby (3+ occupied rooms)',
            body: 'Establish a clean, welcoming ground-floor entrance space once your first three bedrooms are bringing in steady rent.',
          },
          {
            title: '2. Laundry Room (4+ occupied rooms)',
            body: 'Add washing access for your growing tenant roster and include washer checks in your rent collection loop to stay ahead of machine wear.',
          },
          {
            title: '3. Fitness Gym (Two-story transition)',
            body: 'Once upstairs rooms expand your income, build the gym to raise resident wellness and justify mid-to-upper rent tiers.',
          },
          {
            title: '4. Rooftop Lounge (Established multi-story kosan)',
            body: 'Crown your expanded kosan with a rooftop hangout space that boosts late-game satisfaction and finishes your property silhouette.',
          },
        ],
      },
      {
        id: 'wear-and-maintenance-math',
        heading: 'Managing Laundry and Gym Wear Without Burning Out',
        paragraphs: [
          'Both the Laundry Room and Fitness Gym introduce equipment wear (mesin aus / alat aus) into your daily routine. As more tenants move into your second floor, foot traffic through these rooms rises sharply. Leaving worn machines unserviced drags down resident satisfaction and triggers more maintenance complaints—detailed in our [Juragan Kosan tenants and drama guide](/guides/juragan-kosan-tenants-and-drama/).',
          'To keep upkeep effortless, inspect the Laundry and Gym at the end of every second rent sweep, and hire staff once multi-floor traffic ramps up (see our [staff and expansion guide](/guides/juragan-kosan-expansion-and-staff/)). If you are considering luxury packs strictly for lower maintenance friction, notice how the wear reductions compare below.',
        ],
        table: {
          caption: 'Maintenance and satisfaction impact of facility luxury upgrades',
          columns: ['Upgrade Pack', 'Individual Price', 'Wear / Speed Effect', 'Satisfaction Bonus'],
          rows: [
            ['Luxury Laundry Pack', '39 Robux', '15% faster wash cycles, 30% slower machine wear', 'Indirect (faster queues, fewer breakdowns)'],
            ['Executive Fitness Pack', '49 Robux', '25% slower equipment wear', '+2 tenant gym satisfaction'],
            ['Luxury Interior Pack', '59 Robux', 'Visual & multi-room furniture upgrade', '+1 living room satisfaction'],
            ['Rooftop Luxury Pack', '39 Robux', 'Walnut deck & warm lighting aesthetic', '+2 tenant rooftop satisfaction'],
            ['Paket Fasilitas Lengkap (All 4)', '129 Robux (saves 57 R$)', 'Combines all wear, speed, and visual upgrades', 'Combines +1 lobby, +2 gym, +2 rooftop'],
          ],
        },
      },
      {
        id: 'combining-facilities-with-rent',
        heading: 'Turning Shared Amenities Into Sustainable Rent Growth',
        paragraphs: [
          'Use this Juragan Kosan facilities guide as a checkpoint every time you expand your building. Treat each newly completed facility as your green light to review room pricing in our [Juragan Kosan rent and money guide](/guides/juragan-kosan-rent-and-money-guide/). If you decide to upgrade multiple amenities with Robux later, check our [Juragan Kosan Game Passes comparison](/gameplay/juragan-kosan-game-passes/) first so you never pay 186 Robux separately when the 129-Robux bundle covers all four.',
          'Whenever Nacong Studios adjusts facility wear rates or introduces new shared spaces, revisit this Juragan Kosan facilities guide—or browse room design, codes, and Game Passes in the [Juragan Kosan Gameplay hub](/gameplay/)—to keep your build order and upkeep loop aligned with the latest patch.',
        ],
      },
    ],
    faqs: [
      [
        'Can I build the Laundry, Gym, and Rooftop in Juragan Kosan for free?',
        'Yes. Nacong Studios confirms on every facility pass listing that the Laundry Room, Fitness Gym, Living Room, and Rooftop Lounge can all be built and used without purchasing any Game Pass.',
      ],
      [
        'Which shared facility should I build first?',
        'Start with the Living Room / Lobby and Laundry Room once you have three to four occupied bedrooms, then save the Fitness Gym and Rooftop Lounge for after your second floor is generating steady cash.',
      ],
      [
        'Which facility pass saves the most maintenance time?',
        'Luxury Laundry Pack cuts machine wear by 30 percent and speeds wash cycles by 15 percent, while Executive Fitness Pack reduces gym equipment wear by 25 percent. If you want more than two packs, the 129-Robux Complete Facilities Bundle saves up to 57 Robux.',
      ],
      [
        'Do facility satisfaction bonuses stack across the property?',
        'Each pack applies its bonus to its own amenity area: +1 to living room satisfaction, +2 to gym satisfaction, and +2 to rooftop satisfaction, supporting stronger overall resident morale.',
      ],
    ],
    related: [
      ['/gameplay/juragan-kosan-game-passes/', 'All 10 Game Passes Compared'],
      ['/guides/juragan-kosan-tenants-and-drama/', 'Tenants & Satisfaction Guide'],
      ['/gameplay/juragan-kosan-room-design-and-furniture/', 'Room Design & Furniture'],
    ],
    sourceIds: ['roblox-api-game', 'roblox-api-passes'],
    claimIds: ['jk-core-loop', 'jk-passes-facilities'],
  },
  {
    route: '/gameplay/juragan-kosan-game-passes/',
    metaTitle: 'Juragan Kosan Game Passes: All 10 Ranked',
    title: 'Juragan Kosan Game Passes: Complete Price List & Best Value',
    description: 'Compare all 10 Juragan Kosan Game Passes on Roblox with exact Robux prices, bundle savings, overlap warnings, and the best order to buy.',
    label: 'PASS COMPARISON',
    intent: 'juragan kosan game passes',
    kind: 'comparison',
    gameplayGuide: true,
    categoryId: 'gameplay',
    featured: true,
    navLabel: 'Game Passes',
    navPriority: 86,
    publishedIso: '2026-12-17T16:00:00Z',
    modifiedIso: '2026-12-18T15:05:00Z',
    updatedLabel: 'December 18, 2026',
    gameVersion: 'Dec 2026 Build',
    authorName: 'Juragan Kosan Wiki Editorial',
    lede: 'Buying two overlapping passes—or purchasing all four luxury facility packs separately instead of the bundle—can waste over 100 Robux in seconds. This Juragan Kosan game passes guide lists all 10 official Roblox passes with exact prices, verified effects, overlap warnings, and clear recommendations for every budget.',
    quickAnswerHeading: 'Best-value Juragan Kosan Game Passes at a glance',
    quickAnswers: [
      'Best pure income pass: Sewa x2 (79 Robux) doubles all collected rent permanently.',
      'Best quality-of-life pass under 50 Robux: Tagih Otomatis (49 Robux) auto-collects ready rent into your wallet.',
      'Biggest overlap trap: VIP Juragan (149 Robux) already includes Salin Furnitur Kamar (50 Robux)—never buy both.',
      'Biggest bundle savings: Paket Fasilitas Lengkap (129 Robux) includes all four luxury facility packs, saving 57 Robux vs 186 Robux individually.',
    ],
    sections: [
      {
        id: 'complete-game-pass-table',
        heading: 'All 10 Juragan Kosan Game Passes and Exact Robux Prices',
        paragraphs: [
          'Every entry in the searchable table below reflects the live Roblox Game Pass catalog published by Nacong Studios as of December 18, 2026. Remember that Juragan Kosan is completely playable free—every room and all four shared facilities can be built using in-game earnings—so treat these passes strictly as optional progression accelerators or cosmetic upgrades.',
        ],
        table: {
          caption: 'All 10 official Juragan Kosan Roblox Game Passes (filter by name, Robux, or category)',
          columns: ['Pass Name', 'English Meaning', 'Price (Robux)', 'Category', 'Exact Verified Effect'],
          filterable: true,
          filterPlaceholder: 'Filter passes by name, Robux, or bonus...',
          rows: [
            ['Tagih Otomatis', 'Auto Collect Rent', '49', 'QoL / Economy', 'Ready rent transfers straight into your wallet automatically'],
            ['Salin Furnitur Kamar', 'Copy Room Furniture', '50', 'Building QoL', 'Instantly copy an entire room furniture layout from another room'],
            ['Sewa x2', '2x Rent', '79', 'Economy', 'Permanently doubles all rent collected'],
            ['Instant Delivery', 'Instant Delivery', '100', 'Building QoL', 'Furniture & decorations install immediately without waiting for the courier'],
            ['VIP Juragan', 'VIP Landlord', '149', 'All-in-One / VIP', '+20% rent, Copy Room Furniture, gold VIP badge, VIP Gold facade paint, +1 applicant patience'],
            ['Luxury Laundry Pack', 'Luxury Laundry', '39', 'Facility Pack', 'Black-gold laundry, 15% faster wash cycles, 30% slower machine wear'],
            ['Rooftop Luxury Pack', 'Rooftop Luxury', '39', 'Facility Pack', 'Walnut deck, champagne cushions, warm lighting, +2 rooftop satisfaction'],
            ['Executive Fitness Pack', 'Executive Fitness', '49', 'Facility Pack', 'Black-gold gym frames & lighting, 25% slower wear, +2 gym satisfaction'],
            ['Luxury Interior Pack', 'Luxury Interior', '59', 'Facility Pack', 'Marble/walnut lobby floor, 4 luxury pieces (usable in rooms), +1 lobby satisfaction'],
            ['Paket Fasilitas Lengkap', 'Complete Facilities Bundle', '129', 'Facility Bundle', 'Includes all 4 facility packs above (saves 57 Robux vs 186 individually)'],
          ],
        },
      },
      {
        id: 'overlap-warnings-and-bundle-math',
        heading: 'Two Robux Traps to Avoid Before Buying',
        paragraphs: [
          'First, watch out for the VIP Juragan overlap. Salin Furnitur Kamar (Copy Room Furniture) sells individually for 50 Robux, yet VIP Juragan (149 Robux) already includes Copy Room Furniture alongside +20% rent, the gold VIP badge, VIP Gold facade paint, and +1 prospective tenant patience. If you think you will ever want VIP Juragan, skip the standalone 50-Robux pass.',
          'Second, do the bundle math on the four facility packs. Buying Luxury Laundry (39), Rooftop Luxury (39), Executive Fitness (49), and Luxury Interior (59) separately totals 186 Robux. Paket Fasilitas Lengkap gives you all four for 129 Robux—an immediate 57-Robux discount. Even if you only care about three of the four packs, the bundle already beats individual pricing.',
        ],
      },
      {
        id: 'best-passes-by-budget',
        heading: 'Which Juragan Kosan Game Pass Should You Buy First?',
        paragraphs: [
          'The right pass depends on what frustrates you most in your current session: slow cash growth, tedious rent sweeps across two stories, or waiting on furniture couriers. Compare our budget tiers below alongside our [Juragan Kosan rent guide](/guides/juragan-kosan-rent-and-money-guide/) and [facilities guide](/gameplay/juragan-kosan-facilities-guide/).',
        ],
        table: {
          caption: 'Recommended Juragan Kosan Game Pass picks by Robux budget',
          columns: ['Budget Tier', 'Recommended Pass(es)', 'Total Robux', 'Why This Pick Wins'],
          rows: [
            ['Free-to-Play (0 R$)', 'None required', '0', 'All rooms, staff, and 4 shared facilities are buildable with in-game cash'],
            ['Low Budget (~50 R$)', 'Tagih Otomatis', '49', 'Removes manual rent walking across multi-floor kosan layouts'],
            ['Best Value (~80 R$)', 'Sewa x2', '79', 'Doubles all rent forever—strongest cash-per-Robux multiplier in the game'],
            ['Balanced Duo (~130 R$)', 'Sewa x2 + Tagih Otomatis', '128', 'Doubles rent and collects it automatically while you furnish and expand'],
            ['Amenity Focus (~130 R$)', 'Paket Fasilitas Lengkap', '129', 'Unlocks all 4 luxury facility upgrades with 57 Robux in bundle savings'],
            ['Mega Builder (~230 R$)', 'Sewa x2 + VIP Juragan', '228', 'Combines 2x rent, +20% VIP bonus, Copy Room Furniture, and +1 patience'],
          ],
        },
      },
      {
        id: 'how-passes-fit-gameplay',
        heading: 'Do Game Passes Make Juragan Kosan Pay-to-Win?',
        paragraphs: [
          'Because Juragan Kosan is a cooperative-vibe boarding-house simulator where each player manages their own plot—not a PvP battleground—these Juragan Kosan game passes function as time-savers rather than unfair competitive weapons. Every pass listed in the catalog is a permanent unlock tied to your Roblox account, meaning bonuses like Sewa x2, Tagih Otomatis, Instant Delivery, and your luxury facility upgrades carry across every session on PC, mobile, and tablet.',
          'Before buying any pass, play at least two or three full rent cycles completely free so you know which part of the landlord loop actually slows you down. Players who love hand-decorating rooms rarely need Copy Room Furniture early, while players managing two full stories often appreciate Tagih Otomatis far more than cosmetic facade paint. Read our full [Is Juragan Kosan Worth Playing review](/reviews/juragan-kosan-worth-playing/) for a balanced look at free vs paid progression, or check [room design and furniture workflows](/gameplay/juragan-kosan-room-design-and-furniture/) to maximize efficiency at zero Robux.',
        ],
      },
    ],
    faqs: [
      [
        'What is the single best Game Pass in Juragan Kosan?',
        'For most players, Sewa x2 (79 Robux) delivers the highest impact because it permanently doubles all rent collected, accelerating every room unlock, staff hire, and facility build.',
      ],
      [
        'Is Paket Fasilitas Lengkap worth it over buying facility packs one by one?',
        'Yes, if you want three or all four facility packs. Buying all four individually costs 186 Robux, whereas Paket Fasilitas Lengkap costs 129 Robux—saving 57 Robux.',
      ],
      [
        'Does Instant Delivery affect rent collection or only furniture?',
        'Instant Delivery (100 Robux) applies specifically to furniture and decorations, installing them immediately without waiting for the courier. For automatic rent collection, you need Tagih Otomatis (49 Robux).',
      ],
      [
        'If I buy VIP Juragan, do I still need Salin Furnitur Kamar?',
        'No. VIP Juragan (149 Robux) already includes Salin Furnitur Kamar (Copy Room Furniture), so you do not need to buy the 50-Robux standalone pass.',
      ],
    ],
    related: [
      ['/guides/juragan-kosan-rent-and-money-guide/', 'Rent & Money Scaling Guide'],
      ['/gameplay/juragan-kosan-facilities-guide/', 'Shared Facilities Guide'],
      ['/reviews/juragan-kosan-worth-playing/', 'Is Juragan Kosan Worth Playing?'],
    ],
    sourceIds: ['roblox-api-passes'],
    claimIds: ['jk-passes-economy', 'jk-passes-facilities'],
  },
  {
    route: '/gameplay/juragan-kosan-codes/',
    metaTitle: 'Juragan Kosan Codes (Roblox Status Dec 2026)',
    title: 'Juragan Kosan Codes: Current Roblox Status & Fake Code Warning',
    description: 'Check the live Juragan Kosan codes status for Roblox (Dec 2026), learn why mobile redeem codes do not work here, and see where Nacong Studios posts updates.',
    label: 'CODES STATUS',
    intent: 'juragan kosan codes',
    kind: 'quick-guide',
    gameplayGuide: true,
    categoryId: 'gameplay',
    featured: true,
    navLabel: 'Codes',
    navPriority: 96,
    publishedIso: '2026-12-17T18:00:00Z',
    modifiedIso: '2026-12-26T02:35:00Z',
    updatedLabel: 'December 26, 2026',
    gameVersion: 'ADMIN ABUSE! Event (Dec 26, 2026)',
    authorName: 'Juragan Kosan Wiki Editorial',
    lede: 'If you are hunting for working Juragan Kosan codes on Roblox to boost your starting cash, here is the direct answer: Nacong Studios has not released any active Roblox redeem codes as of December 26, 2026, including alongside the ADMIN ABUSE! community event. Most "kode redeem Juragan Kosan" lists floating around TikTok and YouTube belong to completely different Android mobile games.',
    quickAnswerHeading: 'Juragan Kosan Roblox codes summary',
    quickAnswers: [
      'Active Roblox codes (December 26, 2026): None released yet by Nacong Studios.',
      'Do not waste time typing TikTok "kode redeem Aku Si Juragan Kosan" strings—those belong to a separate Android app.',
      'Check the official Juragan Kosan Roblox description and Nacong Studios community page first whenever a major milestone or live event hits.',
      'Earn fast early cash reliably using our Rent & Money Guide instead of waiting on promo codes.',
    ],
    sections: [
      {
        id: 'current-codes-status',
        heading: 'Current Juragan Kosan Roblox Codes Status',
        paragraphs: [
          'Unlike many older Roblox simulators that ship with a promo-code box on day one, Juragan Kosan launched on November 25, 2026 focused on its core renovation, furniture courier, and tenant management loop. As of December 26, 2026—with over 3.12 million visits, 15,800 favorites, and the live ADMIN ABUSE! community event—Nacong Studios has not published any official redeem codes on the Roblox experience page, event log, or group.',
        ],
        table: {
          caption: 'Official Juragan Kosan Roblox codes tracker (checked December 26, 2026)',
          columns: ['Status', 'Code', 'Reward', 'Notes'],
          rows: [
            ['None Active', 'No official Roblox codes yet', '—', 'Checked Roblox game description, ADMIN ABUSE! event log & Nacong Studios group on Dec 26, 2026'],
            ['Incompatible (Wrong Game)', 'Mobile "Aku Si Juragan Kosan" codes', 'Does not work on Roblox', 'Targets an unrelated Android/Google Play mobile app'],
          ],
        },
      },
      {
        id: 'avoid-mobile-code-confusion',
        heading: 'Why Most Online "Juragan Kosan Codes" Fail on Roblox',
        paragraphs: [
          'Search engines frequently mix **Juragan Kosan on Roblox** (Place ID `100047252348429`, also shown as *Bos Kos-kosan* in Indonesian) with standalone mobile titles like *Aku Si Juragan Kosan* and *Juragan Kosan Kos Simulator 3D*. Any video advertising "kode redeem 2026" or "MOD APK unlimited money" is talking about those mobile apps—never download third-party APKs or scripts for Roblox. See our [Roblox vs Mobile disambiguation guide](/platforms/juragan-kosan-roblox-vs-mobile/) to tell them apart instantly.',
        ],
      },
      {
        id: 'where-codes-will-appear',
        heading: 'Where Official Juragan Kosan Codes Will Appear First',
        paragraphs: [
          'When Roblox tycoon studios celebrate 1M visits or holiday updates with codes, they almost always post them directly in the game description and official Roblox community group. Follow the steps below to check safely, and in the meantime use our [Juragan Kosan rent and money guide](/guides/juragan-kosan-rent-and-money-guide/) and [beginner guide](/guides/juragan-kosan-beginner-guide/) to grow your cash balance legitimately.',
        ],
        steps: [
          {
            title: 'Check the official Roblox experience description',
            body: 'Open Place ID 100047252348429 (Juragan Kosan by Nacong Studios) and look for newly added milestone or update lines.',
          },
          {
            title: 'Monitor the Nacong Studios Roblox community',
            body: 'Developers regularly post milestone announcements and patch highlights on Group ID 402605831 (360,000+ members).',
          },
          {
            title: 'Track patch history here',
            body: 'Bookmark our [Juragan Kosan updates and changelog](/updates/juragan-kosan-updates-and-changelog/) for dated release tracking.',
          },
        ],
      },
    ],
    faqs: [
      [
        'Are there any working Juragan Kosan codes on Roblox right now?',
        'No. As of December 26, 2026, Nacong Studios has not published any active redeem codes for Juragan Kosan on Roblox.',
      ],
      [
        'Why did a Juragan Kosan redeem code I found on TikTok not work?',
        'TikTok and YouTube code lists usually belong to the separate Android game Aku Si Juragan Kosan, not Nacong Studios’ Roblox experience.',
      ],
      [
        'How can I get fast cash without codes in Juragan Kosan?',
        'Finish Room 101 first, keep 100 percent occupancy, reinvest every rent cycle into new rooms before cosmetics, and follow our [Juragan Kosan rent guide](/guides/juragan-kosan-rent-and-money-guide/).',
      ],
    ],
    related: [
      ['/guides/juragan-kosan-rent-and-money-guide/', 'Fast Cash & Rent Guide'],
      ['/platforms/juragan-kosan-roblox-vs-mobile/', 'Roblox vs Mobile Game Guide'],
      ['/updates/juragan-kosan-updates-and-changelog/', 'Updates & Changelog'],
    ],
    sourceIds: ['roblox-api-game', 'roblox-group-nacong'],
    claimIds: ['jk-identity', 'jk-codes-status'],
  },
]

const morePages: ContentPage[] = [
  {
    route: '/platforms/juragan-kosan-roblox-vs-mobile/',
    metaTitle: 'Juragan Kosan Roblox vs Mobile Games Guide',
    title: 'Juragan Kosan Roblox vs Mobile: How to Find the Real Game',
    description: 'Compare Juragan Kosan Roblox vs mobile kosan games like Aku Si Juragan Kosan so you launch Nacong Studios’ official Place ID 100047252348429 safely.',
    label: 'PLATFORM GUIDE',
    intent: 'juragan kosan roblox vs mobile',
    kind: 'quick-guide',
    categoryId: 'platforms',
    featured: false,
    navLabel: 'Roblox vs Mobile',
    navPriority: 82,
    publishedIso: '2026-12-16T14:00:00Z',
    modifiedIso: '2026-12-18T15:00:00Z',
    updatedLabel: 'December 18, 2026',
    gameVersion: 'Dec 2026 Build',
    authorName: 'Juragan Kosan Wiki Editorial',
    lede: 'Searching for Juragan Kosan on Google or YouTube pulls up two completely different games: Nacong Studios’ trending Roblox tycoon (also localized as Bos Kos-kosan) and older standalone Android titles such as Aku Si Juragan Kosan. This Juragan Kosan Roblox vs mobile guide helps you launch the right official experience and avoid misleading APK downloads.',
    quickAnswerHeading: 'How to identify the official Roblox Juragan Kosan',
    quickAnswers: [
      'Official Roblox title: Juragan Kosan (displayed as Bos Kos-kosan when Roblox is set to Indonesian).',
      'Official developer: Nacong Studios (Roblox Group ID 402605831), Place ID 100047252348429.',
      'There is no standalone APK for this Roblox game—mobile players launch it directly inside the official Roblox app on Android or iOS.',
      'Guides mentioning "kode redeem Aku Si Juragan Kosan" or offline APK installs belong to unrelated mobile games, not this Roblox title.',
    ],
    sections: [
      {
        id: 'roblox-vs-mobile-comparison',
        heading: 'Juragan Kosan on Roblox vs Unrelated Mobile Kosan Games',
        paragraphs: [
          'Because "juragan kosan" is everyday Indonesian slang for a boarding-house landlord, multiple developers have used similar titles across Roblox and Google Play. Checking the developer name and platform before you download anything or follow a guide saves you from broken tips and unsafe third-party APK sites.',
        ],
        table: {
          caption: 'Key differences between Juragan Kosan (Roblox) and standalone mobile kosan apps',
          columns: ['Feature', 'Juragan Kosan (Roblox — This Wiki)', 'Standalone Mobile Kosan Apps (e.g., Aku Si Juragan Kosan)'],
          rows: [
            ['Platform', 'Roblox (PC, Android, iOS, Tablet)', 'Separate Google Play / App Store mobile apps'],
            ['Developer', 'Nacong Studios (Group ID 402605831)', 'Unrelated mobile studios'],
            ['Official ID / Name', 'Place ID 100047252348429 (ID title: Bos Kos-kosan)', 'Various standalone app store listings'],
            ['Multiplayer', 'Online 6-player Roblox lobbies', 'Typically single-player / offline mobile sessions'],
            ['Safe Access', 'Free via official Roblox app or website', 'Official app stores only (avoid MOD APKs)'],
          ],
        },
      },
      {
        id: 'how-to-launch-safely',
        heading: 'How to Play Juragan Kosan Safely on Phone or PC',
        paragraphs: [
          'You do not need an emulator or external download to play Juragan Kosan on Android, iOS, or Windows. Simply open the official Roblox client, search for **Juragan Kosan**, and confirm the creator reads **Nacong Studios** with Place ID `100047252348429`. Once inside, follow our [Juragan Kosan beginner guide](/guides/juragan-kosan-beginner-guide/) for Room 101 setup, check our [controls and devices guide](/platforms/juragan-kosan-controls-and-devices/) for mobile placement tips, and verify code legitimacy on our [Juragan Kosan codes page](/gameplay/juragan-kosan-codes/).',
        ],
      },
    ],
    faqs: [
      [
        'Is Juragan Kosan on Roblox the same as Bos Kos-kosan?',
        'Yes. Bos Kos-kosan is the Indonesian localized title for the exact same Roblox experience (Place ID 100047252348429) by Nacong Studios.',
      ],
      [
        'Can I play Juragan Kosan offline on Android?',
        'No. Because Juragan Kosan runs inside Roblox, it requires an active internet connection on PC, Android, iOS, or tablet.',
      ],
      [
        'Is there an official Juragan Kosan APK download?',
        'No. Never install third-party APKs claiming to be Juragan Kosan Roblox; install the official Roblox app from Google Play or the Apple App Store instead.',
      ],
    ],
    related: [
      ['/platforms/juragan-kosan-controls-and-devices/', 'Controls & Device Support'],
      ['/gameplay/juragan-kosan-codes/', 'Roblox Codes Status'],
      ['/guides/juragan-kosan-beginner-guide/', 'Beginner Guide'],
    ],
    sourceIds: ['roblox-api-game', 'roblox-group-nacong'],
    claimIds: ['jk-identity', 'jk-codes-status'],
  },
  {
    route: '/platforms/juragan-kosan-multiplayer-and-servers/',
    metaTitle: 'Juragan Kosan Multiplayer & Server Rules',
    title: 'Juragan Kosan Multiplayer and Servers: Player Cap & VIP Status',
    description: 'Everything you need to know about Juragan Kosan multiplayer and servers on Roblox: 6-player server cap, private VIP server status, and playing with friends.',
    label: 'MULTIPLAYER GUIDE',
    intent: 'juragan kosan multiplayer and servers',
    kind: 'quick-guide',
    categoryId: 'platforms',
    featured: false,
    navLabel: 'Multiplayer & Servers',
    navPriority: 78,
    publishedIso: '2026-12-16T16:30:00Z',
    modifiedIso: '2026-12-18T15:00:00Z',
    updatedLabel: 'December 18, 2026',
    gameVersion: 'Dec 2026 Build',
    authorName: 'Juragan Kosan Wiki Editorial',
    lede: 'Trying to spin up a private VIP server to build your boarding house in peace—or wondering how many friends fit in one lobby? This Juragan Kosan multiplayer and servers guide covers the exact 6-player server cap, why private servers are currently unavailable, and the easiest way to join the same lobby as friends.',
    quickAnswerHeading: 'Juragan Kosan server facts (December 2026)',
    quickAnswers: [
      'Maximum server size: 6 players per Roblox server.',
      'Private / VIP servers: Currently disabled (createVipServersAllowed is false).',
      'Avatar type: MorphToR15 (standard R15 Roblox characters).',
      'Playing with friends: Join a public server with open slots (fewer than 6 players) via your Roblox Friends list or the Servers tab.',
    ],
    sections: [
      {
        id: 'server-specifications',
        heading: 'Official Juragan Kosan Server Specifications',
        paragraphs: [
          'Juragan Kosan keeps lobbies intentionally compact at six landlords per server. Smaller lobbies reduce lag when multiple players expand into two-story buildings with furnished rooms and lighting, while still letting you visit neighbors and compare facade styles.',
        ],
        table: {
          caption: 'Verified Roblox server settings for Juragan Kosan (December 18, 2026)',
          columns: ['Server Setting', 'Current Value', 'What It Means for Players'],
          rows: [
            ['Max Players per Server', '6 players', 'Compact lobbies keep frame rates smoother around large kosan builds'],
            ['Private / VIP Servers', 'Disabled', 'Cannot rent a private server yet; use low-population public servers instead'],
            ['Avatar Rig', 'MorphToR15', 'Standard R15 animations and accessories work normally'],
            ['Cross-Platform Play', 'Supported via Roblox', 'PC, mobile, and tablet friends can join the same 6-player lobby'],
          ],
        },
      },
      {
        id: 'playing-with-friends',
        heading: 'How to Join the Same Server With Friends',
        paragraphs: [
          'Because private servers are disabled, the cleanest way to play Juragan Kosan with friends is to pick a low-population public lobby from the **Servers** tab on the Roblox experience page (Place ID `100047252348429`), then have your friends click **Join** from your Roblox profile before the 6-player cap fills up. If you want to compare device performance across PC and mobile friends in the same lobby, check our [controls and devices guide](/platforms/juragan-kosan-controls-and-devices/) or start building together with our [Juragan Kosan beginner guide](/guides/juragan-kosan-beginner-guide/).',
        ],
        steps: [
          {
            title: 'Open the Roblox Servers tab',
            body: 'Scroll to Servers on the Juragan Kosan Roblox page and pick a lobby showing 1–3 players so your group has room.',
          },
          {
            title: 'Join first and let friends follow',
            body: 'Once your kosan plot loads, tell friends to join via your Roblox Friends bar before public matchmaking fills slot 6.',
          },
          {
            title: 'Compare builds and amenities',
            body: 'Tour each other’s room layouts, VIP Gold facades, and rooftop lounges for design inspiration.',
          },
        ],
      },
    ],
    faqs: [
      [
        'Does Juragan Kosan have private servers?',
        'No. Private VIP servers are currently disabled on Roblox (createVipServersAllowed is false). Join a low-population public server if you want a quieter session.',
      ],
      [
        'How many players can join one Juragan Kosan server?',
        'Up to 6 players can share a single Juragan Kosan server on Roblox.',
      ],
      [
        'Can PC and mobile players play Juragan Kosan together?',
        'Yes. Roblox supports full cross-platform play across PC, Android, iOS, and tablet inside the same 6-player server.',
      ],
    ],
    related: [
      ['/platforms/juragan-kosan-controls-and-devices/', 'Controls & Devices Guide'],
      ['/platforms/juragan-kosan-roblox-vs-mobile/', 'Roblox vs Mobile Guide'],
      ['/guides/juragan-kosan-expansion-and-staff/', 'Two-Story Expansion Guide'],
    ],
    sourceIds: ['roblox-api-game'],
    claimIds: ['jk-identity', 'jk-servers'],
  },
  {
    route: '/platforms/juragan-kosan-controls-and-devices/',
    metaTitle: 'Juragan Kosan Controls & Device Setup Guide',
    title: 'Juragan Kosan Controls and Devices: PC, Mobile & Lag Fixes',
    description: 'Smooth out room furnishing and multi-floor navigation in Juragan Kosan on Roblox with our controls and devices guide for PC, Android, iOS, and tablet.',
    label: 'CONTROLS & DEVICES',
    intent: 'juragan kosan controls and devices',
    kind: 'quick-guide',
    categoryId: 'platforms',
    featured: false,
    navLabel: 'Controls & Devices',
    navPriority: 74,
    publishedIso: '2026-12-17T11:00:00Z',
    modifiedIso: '2026-12-19T02:00:00Z',
    updatedLabel: 'December 19, 2026',
    gameVersion: 'Dec 2026 Build',
    authorName: 'Juragan Kosan Wiki Editorial',
    lede: 'Placing beds and desks cleanly inside a tight kosan bedroom feels effortless on a mouse, yet can turn fiddly on a small phone screen once you expand to a second floor. This Juragan Kosan controls and devices guide outlines how PC, mobile, and tablet sessions compare and how to fix frame drops on large properties.',
    quickAnswerHeading: 'Best device & settings tips for Juragan Kosan',
    quickAnswers: [
      'Supported devices: Windows/macOS PC, Android phones, iPhones, and tablets through the official Roblox client.',
      'PC mouse + keyboard gives the fastest precision when aligning tight room furniture and sweeping two-story corridors.',
      'On older phones, lower Roblox Graphics Mode to Manual (level 2–4) once your kosan reaches two stories with warm rooftop lighting.',
      'If furniture placement feels tedious on touchscreens, standardize one room blueprint or consider Copy Room Furniture (Salin Furnitur Kamar).',
    ],
    sections: [
      {
        id: 'device-comparison',
        heading: 'Playing Juragan Kosan on PC vs Mobile and Tablet',
        paragraphs: [
          'Because Juragan Kosan blends third-person walking (R15 avatar movement) with interior furniture placement and quick UI menus for rent and applicants, each device brings clear strengths. Choose the setup that matches whether you are actively redesigning rooms or casually collecting rent.',
        ],
        table: {
          caption: 'Device comparison for Juragan Kosan on Roblox',
          columns: ['Device', 'Movement & Collection', 'Furniture Placement', 'Recommended Graphics Setting'],
          rows: [
            ['PC (Windows / Mac)', 'WASD + mouse camera; fastest floor sweeps', 'Highest precision for tight room alignment', 'Automatic or Manual 6–10'],
            ['Tablet (iPad / Android)', 'Comfortable touch controls with wide UI space', 'Accurate drag/tap placement on large screen', 'Automatic or Manual 4–7'],
            ['Smartphone (Android / iOS)', 'Great for quick rent checks and tenant alerts', 'Zoom camera in closely before placing items', 'Manual 2–4 for smooth 6-player lobbies'],
          ],
        },
      },
      {
        id: 'performance-and-lag-fixes',
        heading: 'Fixing Lag on Two-Story Properties and Busy Servers',
        paragraphs: [
          'Frame dips usually appear when several landlords in a 6-player server have fully furnished two-story buildings, laundry rooms, gyms, and evening lighting active at once. Open the Roblox Escape / Menu panel, switch **Graphics Mode** from Automatic to **Manual**, and step down two notches until camera rotation feels responsive again.',
          'Pairing smoother performance with streamlined room templates from our [Juragan Kosan furniture guide](/gameplay/juragan-kosan-room-design-and-furniture/) and [staff and expansion guide](/guides/juragan-kosan-expansion-and-staff/) makes managing a full two-story kosan effortless on any device. Need to verify you installed the right client or compare server rules? Check [Roblox vs Mobile](/platforms/juragan-kosan-roblox-vs-mobile/), [Multiplayer & Servers](/platforms/juragan-kosan-multiplayer-and-servers/), or the full [Juragan Kosan Platforms hub](/platforms/).',
        ],
      },
    ],
    faqs: [
      [
        'Is Juragan Kosan better on PC or mobile?',
        'PC is faster for decorating multiple rooms accurately, while mobile and tablet are very convenient for quick rent collection and responding to tenant alerts.',
      ],
      [
        'Why does Juragan Kosan lag when my boarding house gets big?',
        'Multiple furnished rooms, extra floors, and up to six active kosan plots in one server increase rendering load. Switching Roblox Graphics Mode to Manual (level 2–4) resolves most frame drops.',
      ],
      [
        'Does Juragan Kosan save my progress between PC and mobile?',
        'Yes. Your kosan layout, cash, and Game Passes stay tied to your Roblox account across every device.',
      ],
    ],
    related: [
      ['/platforms/juragan-kosan-multiplayer-and-servers/', 'Multiplayer & 6-Player Servers'],
      ['/gameplay/juragan-kosan-room-design-and-furniture/', 'Room Design & Furniture'],
      ['/platforms/juragan-kosan-roblox-vs-mobile/', 'Roblox vs Mobile Guide'],
    ],
    sourceIds: ['roblox-api-game'],
    claimIds: ['jk-identity', 'jk-servers'],
  },
  {
    route: '/updates/juragan-kosan-updates-and-changelog/',
    metaTitle: 'Juragan Kosan Updates & Patch Timeline (2026)',
    title: 'Juragan Kosan Updates and Changelog: Release & Dec 2026 Patches',
    description: 'Track Juragan Kosan updates and changelog milestones on Roblox by Nacong Studios, from the Nov 25, 2026 launch through December 2026 facility and QoL updates.',
    label: 'UPDATES & CHANGELOG',
    intent: 'juragan kosan updates and changelog',
    kind: 'update',
    featured: false,
    navLabel: 'Updates',
    navPriority: 70,
    publishedIso: '2026-12-17T19:00:00Z',
    modifiedIso: '2026-12-26T02:35:00Z',
    updatedLabel: 'December 26, 2026',
    gameVersion: 'ADMIN ABUSE! Event (Dec 26, 2026)',
    authorName: 'Juragan Kosan Wiki Editorial',
    lede: 'Juragan Kosan surged past 3.12 million visits and 360,000 Nacong Studios community members by late December 2026, highlighted by the December 25 live build update and the December 26 ADMIN ABUSE! community event. This Juragan Kosan updates and changelog page tracks every dated release milestone, live event, pass addition, and recent build change.',
    quickAnswerHeading: 'Latest Juragan Kosan update highlights',
    quickAnswers: [
      'Latest live event: ADMIN ABUSE! scheduled for Saturday, December 26, 2026 at 20:00 WIB (13:00–14:00 UTC), with admins dropping directly into Juragan Kosan for community surprises.',
      'Latest live build update: December 25, 2026 (21:20 UTC), with total visits passing 3.12 million and favorites exceeding 15,800.',
      'Mid-December QoL additions: Copy Room Furniture (Dec 14) and Instant Delivery (Dec 16).',
      'December 17 facility refresh: All four luxury facility packs and Paket Fasilitas Lengkap updated.',
    ],
    sections: [
      {
        id: 'admin-abuse-dec-2026',
        heading: 'ADMIN ABUSE! Live Event (December 26, 2026)',
        paragraphs: [
          'On December 26, 2026, Nacong Studios posted an official Roblox community event titled **ADMIN ABUSE!** inviting players to join Juragan Kosan for a live admin session starting at **20:00 WIB (13:00 UTC)** and running through **21:00 WIB (14:00 UTC)**. According to the official event announcement, developers are dropping directly into the game with live surprises for the community and recommend clicking Interested on the Roblox event page and joining early.',
          'Because Juragan Kosan runs 6-player R15 public lobbies with private VIP servers disabled, joining a few minutes before 20:00 WIB helps ensure you and your friends land in the same server smoothly. No separate redeem codes were announced alongside the event—check our [Juragan Kosan codes status page](/gameplay/juragan-kosan-codes/) if Nacong Studios drops a celebration code later.',
        ],
        facts: [
          ['Event Name', 'ADMIN ABUSE! (Official Roblox Festival Event)'],
          ['Date & Time', 'Saturday, December 26, 2026 · 20:00–21:00 WIB (13:00–14:00 UTC)'],
          ['Host', 'Nacong Studios (Group ID 402605831)'],
          ['How to Prepare', 'Click Interested on the Roblox event page and join early with friends'],
        ],
      },
      {
        id: 'release-and-patch-timeline',
        heading: 'Dated Juragan Kosan Release and Update Timeline',
        paragraphs: [
          'Every timestamp below comes from the official Roblox experience, virtual event, and Game Pass metadata for Universe ID `10778968252`. We keep dated milestones separate from rumors so you can see exactly when each system landed.',
        ],
        table: {
          caption: 'Verified Juragan Kosan Roblox milestones (November–December 2026)',
          columns: ['Date (UTC)', 'Milestone / Update', 'What Changed'],
          rows: [
            ['Dec 26, 2026', 'ADMIN ABUSE! Live Event', 'Official Nacong Studios community event at 20:00 WIB (13:00–14:00 UTC) with admins joining live servers for surprises'],
            ['Dec 25, 2026', 'Late-December Live Build Update', 'Official Roblox experience updated (21:20 UTC); visits passed 3.12M+, favorites topped 15,800+, and community reached 360K+ members'],
            ['Dec 18, 2026', 'Live Build Update & Surge', 'Game updated; visits topped 872,143+ with 9,867–11,851 concurrent players and ~90% rating'],
            ['Dec 17, 2026', 'Facility Packs Refresh', 'Luxury Laundry, Executive Fitness, Luxury Interior, Rooftop Luxury, and Bundle updated'],
            ['Dec 16, 2026', 'Instant Delivery Added', 'Instant Delivery (100 Robux) launched to bypass courier delivery timers permanently'],
            ['Dec 15, 2026', 'Economy Pass Polish', 'VIP Juragan, Sewa x2, Tagih Otomatis, and Copy Room Furniture updated'],
            ['Dec 14, 2026', 'Copy Room Furniture Added', 'Salin Furnitur Kamar (50 Robux) launched for instant multi-room layout copying'],
            ['Nov 26, 2026', 'Core Economy & Facility Packs Added', 'VIP Juragan, Sewa x2, Tagih Otomatis, and all 4 facility packs + bundle published'],
            ['Nov 25, 2026', 'Experience Launch', 'Juragan Kosan created on Roblox by Nacong Studios (Simulation / Tycoon)'],
          ],
        },
      },
      {
        id: 'what-to-watch-next',
        heading: 'How to Follow Upcoming Nacong Studios Updates',
        paragraphs: [
          'With Nacong Studios’ Roblox community surpassing 360,000 members and Juragan Kosan crossing 3.12 million visits, expect ongoing room items, live admin sessions, tenant events, and potential milestone rewards. Check our [Juragan Kosan codes status page](/gameplay/juragan-kosan-codes/) for any future redeem codes, or review our [Game Passes guide](/gameplay/juragan-kosan-game-passes/) and [facilities guide](/gameplay/juragan-kosan-facilities-guide/) whenever new packs drop.',
        ],
      },
    ],
    faqs: [
      [
        'When is the Juragan Kosan ADMIN ABUSE! event?',
        'Nacong Studios scheduled ADMIN ABUSE! for Saturday, December 26, 2026 starting at 20:00 WIB (13:00–14:00 UTC). Players are advised to click Interested on the official Roblox page and join early.',
      ],
      [
        'When was Juragan Kosan last updated?',
        'The official Roblox listing recorded a live build update on December 25, 2026 (21:20 UTC), followed by the December 26 ADMIN ABUSE! community event announcement.',
      ],
      [
        'Did the December 2026 updates or ADMIN ABUSE! event add redeem codes?',
        'No. As of December 26, 2026, no official Roblox redeem codes have been published yet.',
      ],
    ],
    related: [
      ['/gameplay/juragan-kosan-codes/', 'Codes Status Tracker'],
      ['/gameplay/juragan-kosan-game-passes/', 'All 10 Game Passes'],
      ['/reviews/juragan-kosan-worth-playing/', 'Is Juragan Kosan Worth Playing?'],
    ],
    sourceIds: ['roblox-api-game', 'roblox-api-passes', 'roblox-group-nacong'],
    claimIds: ['jk-identity', 'jk-timeline', 'jk-codes-status'],
  },
  {
    route: '/reviews/juragan-kosan-worth-playing/',
    metaTitle: 'Is Juragan Kosan Worth Playing? 2026 Review',
    title: 'Is Juragan Kosan Worth Playing? Honest Roblox Review & Verdict',
    description: 'Is Juragan Kosan worth playing on Roblox in 2026? Read our honest review covering the boarding-house loop, F2P fairness, Game Pass monetization, and pros/cons.',
    label: 'GAME REVIEW',
    intent: 'is juragan kosan worth playing',
    kind: 'review',
    featured: true,
    navLabel: 'Worth Playing?',
    navPriority: 72,
    publishedIso: '2026-12-17T20:00:00Z',
    modifiedIso: '2026-12-18T15:20:00Z',
    updatedLabel: 'December 18, 2026',
    gameVersion: 'Dec 2026 Build',
    authorName: 'Juragan Kosan Wiki Editorial',
    image: '/media/scene-move-in.webp',
    imageAlt: 'Juragan Kosan landlord in batik shirt handing room 101 keys to a new tenant with suitcase',
    lede: 'Roblox is crowded with passive dropper tycoons where you stand on glowing pads for an hour, so it is fair to ask: is Juragan Kosan worth playing, or is it just another cash-grab simulator? After breaking down its active tenant drama, furniture courier loop, four free shared facilities, and 10 Game Passes, the verdict is clear—Juragan Kosan is one of the freshest cozy management tycoons on Roblox right now.',
    quickAnswerHeading: 'Quick verdict: Is Juragan Kosan worth playing?',
    quickAnswers: [
      'Verdict: Yes—especially if you enjoy hands-on room decorating, landlord roleplay, and active management over AFK clickers.',
      'Free-to-play fairness: Strong. All rooms, staff, Laundry, Gym, Living Room, and Rooftop Lounge can be built without Robux.',
      'Best audience: Simulation fans, interior designers, and friends who like comparing cozy Indonesian kosan builds in 6-player lobbies.',
      'Main drawbacks: No private VIP servers yet, courier wait timers can feel slow without batching, and no redeem codes yet.',
    ],
    sections: [
      {
        id: 'what-makes-it-stand-out',
        heading: 'What Makes Juragan Kosan Different From Standard Roblox Tycoons',
        paragraphs: [
          'Instead of stepping on neon buttons to spawn generic walls, Juragan Kosan puts you in the sandals of an Indonesian boarding-house landlord rebuilding a rundown home room by room. You choose furniture, wait for the courier (kurir) to deliver pieces, greet prospective tenants with distinct stories before their patience fades, set rent, repair worn equipment, and handle late-rent drama.',
          'That hands-on rhythm explains why the game holds a ~90 percent upvote ratio (1,673 upvotes vs 181 downvotes) and climbed past 9,800 concurrent players within weeks of its November 25, 2026 debut. Every system reinforces the next—from [Room 101 basics](/guides/juragan-kosan-beginner-guide/) to [two-story staff expansion](/guides/juragan-kosan-expansion-and-staff/).',
        ],
      },
      {
        id: 'pros-and-cons-table',
        heading: 'Juragan Kosan Pros and Cons',
        paragraphs: [
          'No Roblox management game fits every player. Here is a clear breakdown of where Juragan Kosan shines and where current limitations might test your patience.',
        ],
        table: {
          caption: 'Honest pros and cons of Juragan Kosan on Roblox (December 2026)',
          columns: ['Strengths (Pros)', 'Limitations (Cons)'],
          rows: [
            ['Distinct Indonesian kosan theme with charming batik & courtyard visuals', 'Private / VIP servers are currently disabled (6-player public lobbies only)'],
            ['Active management: tenant stories, late rent, repairs, and drama', 'Furniture courier (kurir) timers feel slow unless you overlap orders with chores'],
            ['All 4 shared facilities (Laundry, Gym, Lobby, Rooftop) are buildable free', '10 Game Passes exist, including 100 R$ Instant Delivery and 149 R$ VIP Juragan'],
            ['High community approval (~90% positive) and active December 2026 updates', 'No official Roblox redeem codes yet; search results are cluttered with mobile apps'],
          ],
        },
      },
      {
        id: 'f2p-vs-robux-verdict',
        heading: 'Free-to-Play Fairness vs Robux Game Passes',
        paragraphs: [
          'The biggest concern with trending Roblox simulators is aggressive paywalling. Credit to Nacong Studios: every major gameplay feature—rooms, staff, Laundry, Gym, Living Room, and Rooftop Lounge—remains fully accessible free. Paid passes like Sewa x2 (79 Robux), Tagih Otomatis (49 Robux), Instant Delivery (100 Robux), and Paket Fasilitas Lengkap (129 Robux) speed up income, reduce machine wear, or add luxury black-gold/walnut aesthetics rather than locking core content behind Robux.',
          'If you do decide to spend a small amount of Robux after trying the game free, check our [Juragan Kosan Game Passes ranking](/gameplay/juragan-kosan-game-passes/) so you avoid the VIP/Copy Furniture overlap and save 57 Robux on the facility bundle.',
        ],
        table: {
          caption: 'Who should play Juragan Kosan—and who should skip it',
          columns: ['Player Type', 'Recommendation', 'Why'],
          rows: [
            ['Cozy Tycoon & Interior Design Fans', 'Strong Recommend', 'Flexible room layouts, 4 shared amenities, and charming Indonesian setting'],
            ['Free-to-Play Roblox Players', 'Recommend', 'Zero paywalled facilities; smart room reinvestment scales smoothly without Robux'],
            ['Friends Looking for Casual Lobbies', 'Recommend', '6-player cross-platform lobbies let friends compare kosan designs side by side'],
            ['Pure AFK / Auto-Clicker Players', 'Skip or Try Briefly', 'Tenant patience, late rent, and maintenance reward active attention over AFK idling'],
            ['Players Requiring Solo Private Servers', 'Wait for Update', 'Private VIP servers are currently turned off in the December 2026 build'],
          ],
        },
      },
      {
        id: 'final-verdict',
        heading: 'Final Verdict: Should You Try Juragan Kosan Today?',
        paragraphs: [
          'Because Juragan Kosan is completely free to launch on Roblox across PC, mobile, and tablet, it is an easy recommendation for anyone who likes management sims with personality. Spend twenty minutes renovating Room 101 using our [Juragan Kosan beginner guide](/guides/juragan-kosan-beginner-guide/) and [tenants guide](/guides/juragan-kosan-tenants-and-drama/)—you will know within your first two rent cycles whether the landlord loop hooks you.',
        ],
      },
    ],
    faqs: [
      [
        'Is Juragan Kosan free to play on Roblox?',
        'Yes. You can play the full game—including rooms, staff, Laundry, Gym, Living Room, and Rooftop Lounge—completely free on Roblox.',
      ],
      [
        'Is Juragan Kosan pay-to-win?',
        'No. Game Passes like Sewa x2, Tagih Otomatis, and Instant Delivery save time or add luxury cosmetics, and there is no PvP advantage over other players.',
      ],
      [
        'Is Juragan Kosan worth playing solo?',
        'Yes. Even though lobbies hold up to 6 players, each landlord manages their own kosan plot independently, making solo progression seamless.',
      ],
      [
        'How active is Juragan Kosan right now?',
        'As of December 18, 2026, Juragan Kosan regularly draws 9,800 to 11,800+ concurrent players with over 872,000 total visits and active mid-December updates.',
      ],
    ],
    related: [
      ['/guides/juragan-kosan-beginner-guide/', 'Start With the Beginner Guide'],
      ['/gameplay/juragan-kosan-game-passes/', 'All 10 Game Passes Compared'],
      ['/updates/juragan-kosan-updates-and-changelog/', 'Updates & Changelog'],
    ],
    sourceIds: ['roblox-api-game', 'roblox-api-passes'],
    claimIds: ['jk-identity', 'jk-core-loop', 'jk-passes-economy', 'jk-passes-facilities', 'jk-timeline'],
  },
  {
    route: '/about/',
    metaTitle: 'About Juragan Kosan Wiki & Editorial Policy',
    title: 'About Juragan Kosan Wiki: Independent Roblox Strategy Guide',
    description: 'Learn about Juragan Kosan Wiki, our independent English coverage of Nacong Studios’ Roblox boarding-house tycoon, update policy, and correction standards.',
    label: 'ABOUT THIS WIKI',
    intent: 'about juragan kosan wiki',
    kind: 'evidence',
    featured: false,
    publishedIso: '2026-12-16T08:00:00Z',
    modifiedIso: '2026-12-18T15:20:00Z',
    updatedLabel: 'December 18, 2026',
    gameVersion: 'Dec 2026 Build',
    authorName: 'Juragan Kosan Wiki Editorial',
    lede: 'Juragan Kosan Wiki is an independent English-language strategy and reference hub dedicated to Juragan Kosan on Roblox (Place ID 100047252348429) by Nacong Studios. We publish practical landlord guides, facility breakdowns, Game Pass comparisons, and dated patch notes so players can find accurate answers without wading through unrelated mobile APK sites.',
    quickAnswerHeading: 'How this wiki operates',
    quickAnswers: [
      'Independent fan resource—not affiliated with, endorsed by, or sponsored by Nacong Studios or Roblox Corporation.',
      'Focused exclusively on Juragan Kosan on Roblox (also localized as Bos Kos-kosan), clearly separated from unrelated Android apps.',
      'All Robux prices, server limits, and facility bonuses are checked directly against live Roblox listings and dated transparently.',
      'Spot a patch change or error? Reach out at contact@juragan-kosan.wiki with the page URL and updated detail.',
    ],
    sections: [
      {
        id: 'scope-and-independence',
        heading: 'Editorial Scope and Independence',
        paragraphs: [
          'Juragan Kosan Wiki exists to help English-speaking Roblox players navigate every part of running a thriving Indonesian boarding house—from [furnishing Room 101](/guides/juragan-kosan-beginner-guide/) and [managing tenant drama](/guides/juragan-kosan-tenants-and-drama/) to comparing [all 10 Roblox Game Passes](/gameplay/juragan-kosan-game-passes/). We never host or link to exploits, scripts, MOD APKs, or unofficial downloads.',
        ],
      },
      {
        id: 'corrections-and-updates',
        heading: 'Corrections and Patch Updates',
        paragraphs: [
          'Roblox experiences evolve rapidly. Whenever Nacong Studios adjusts Game Pass prices, adds official redeem codes, enables private servers, or expands facility tiers, we update affected guides and record the change on our [Updates & Changelog](/updates/juragan-kosan-updates-and-changelog/). If you spot outdated information, send a note via our [Contact page](/contact/).',
        ],
      },
    ],
    related: [
      ['/guides/juragan-kosan-beginner-guide/', 'Beginner Guide'],
      ['/updates/juragan-kosan-updates-and-changelog/', 'Updates & Changelog'],
      ['/contact/', 'Contact & Corrections'],
    ],
    sourceIds: ['roblox-api-game', 'roblox-group-nacong'],
    claimIds: ['jk-identity'],
  },
  {
    route: '/sources/',
    metaTitle: 'Juragan Kosan Wiki References & Data Sources',
    title: 'Juragan Kosan Wiki References and Official Links',
    description: 'Official Roblox experience, developer community, and catalog references used to maintain Juragan Kosan Wiki.',
    label: 'REFERENCES',
    intent: 'juragan kosan references',
    kind: 'evidence',
    noindex: true,
    publishedIso: '2026-12-18T15:00:00Z',
    modifiedIso: '2026-12-18T15:20:00Z',
    updatedLabel: 'December 18, 2026',
    lede: 'This internal reference page lists the official Roblox experience, Nacong Studios community group, and live Game Pass catalog consulted for Juragan Kosan Wiki.',
    quickAnswers: [
      'Official Roblox Experience: https://www.roblox.com/games/100047252348429/Juragan-Kosan (Universe ID 10778968252).',
      'Official Developer Group: Nacong Studios (https://www.roblox.com/communities/402605831).',
      'Official Roblox Game Pass Catalog: 10 passes verified on December 18, 2026.',
    ],
    sections: [
      {
        id: 'official-links',
        heading: 'Official Juragan Kosan Links',
        bullets: [
          'Roblox Experience (Place ID 100047252348429): https://www.roblox.com/games/100047252348429/Juragan-Kosan',
          'Nacong Studios Roblox Community (Group ID 402605831): https://www.roblox.com/communities/402605831',
        ],
      },
    ],
    related: [['/about/', 'About This Wiki'], ['/contact/', 'Contact Us']],
    sourceIds: ['roblox-api-game', 'roblox-group-nacong', 'roblox-api-passes'],
    claimIds: ['jk-identity'],
  },
  {
    route: '/disclaimer/',
    metaTitle: 'Disclaimer | Juragan Kosan Wiki',
    title: 'Juragan Kosan Wiki Disclaimer',
    description: 'Unofficial fan wiki disclaimer covering trademarks, Roblox game updates, and external links on juragan-kosan.wiki.',
    label: 'POLICY',
    intent: 'site disclaimer',
    kind: 'policy',
    noindex: true,
    publishedIso: '2026-12-18T15:00:00Z',
    modifiedIso: '2026-12-18T15:20:00Z',
    updatedLabel: 'December 18, 2026',
    lede: 'Juragan Kosan Wiki (juragan-kosan.wiki) is an independent fan-operated informational website and is not affiliated with, endorsed by, or officially connected to Nacong Studios or Roblox Corporation.',
    quickAnswers: [
      'Juragan Kosan, Nacong Studios, and Roblox are trademarks of their respective owners.',
      'In-game mechanics, Robux prices, and server settings may change with future game patches.',
      'All guides are provided for educational and entertainment reference only.',
    ],
    sections: [
      {
        id: 'trademarks-and-accuracy',
        heading: 'Trademarks and Volatile Game Data',
        paragraphs: [
          'All game titles, screenshots, thumbnails, and related marks belong to Nacong Studios and Roblox Corporation and are used for editorial reference. Because live Roblox experiences receive frequent updates, Robux pricing, server settings, and feature behavior may change at any time.',
        ],
      },
    ],
    related: [['/about/', 'About This Wiki'], ['/privacy/', 'Privacy Policy']],
    sourceIds: [],
    claimIds: [],
  },
  {
    route: '/privacy/',
    metaTitle: 'Privacy Policy | Juragan Kosan Wiki',
    title: 'Privacy Policy',
    description: 'Privacy policy for juragan-kosan.wiki detailing Google Analytics 4 usage, Cloudflare hosting, and contact email handling.',
    label: 'POLICY',
    intent: 'privacy policy',
    kind: 'policy',
    noindex: true,
    publishedIso: '2026-12-18T15:00:00Z',
    modifiedIso: '2026-12-18T15:20:00Z',
    updatedLabel: 'December 18, 2026',
    lede: 'This Privacy Policy explains what limited technical data is processed when you visit juragan-kosan.wiki or email us with corrections.',
    quickAnswers: [
      'We do not offer user accounts, logins, or on-site purchases.',
      'We use Google Analytics 4 (G-BW262Q03DK) to measure aggregate page views and improve guide quality.',
      'The site is served through Cloudflare Workers Static Assets, which processes standard network request logs for security and delivery.',
      'Emails sent to contact@juragan-kosan.wiki are used solely to review and respond to your inquiry.',
    ],
    sections: [
      {
        id: 'analytics-and-hosting',
        heading: 'Analytics, Hosting, and Contact Messages',
        paragraphs: [
          'Juragan Kosan Wiki uses Google Analytics 4 to understand which guides help players most, and loads third-party display and native advertising slots lazily on eligible guide pages to support hosting costs (policy pages remain ad-free). You may block or limit analytics and advertising cookies at any time through your browser settings or privacy extensions. Messages sent to [contact@juragan-kosan.wiki](mailto:contact@juragan-kosan.wiki) are never sold or shared with third-party marketers.',
        ],
      },
    ],
    related: [['/cookies/', 'Cookie Policy'], ['/contact/', 'Contact Us']],
    sourceIds: [],
    claimIds: [],
  },
  {
    route: '/cookies/',
    metaTitle: 'Cookie Policy | Juragan Kosan Wiki',
    title: 'Cookie Policy',
    description: 'Cookie policy explaining first-party theme preferences and Google Analytics 4 cookies used on juragan-kosan.wiki.',
    label: 'POLICY',
    intent: 'cookie policy',
    kind: 'policy',
    noindex: true,
    publishedIso: '2026-12-18T15:00:00Z',
    modifiedIso: '2026-12-18T15:20:00Z',
    updatedLabel: 'December 18, 2026',
    lede: 'Juragan Kosan Wiki keeps browser storage minimal: we use Google Analytics 4 measurement cookies and local browser preferences only.',
    quickAnswers: [
      'Analytics cookies: Google Analytics 4 (G-BW262Q03DK) measures aggregate visits and page performance.',
      'Advertising cookies: Third-party display and native advertising partners may set cookies or read device signals when ad slots load on eligible guide pages.',
      'YouTube embeds: Video facades load a static local image until you click play, preventing premature third-party requests.',
      'Browser controls: Clear or block cookies anytime in your browser privacy settings.',
    ],
    sections: [
      {
        id: 'managing-cookies',
        heading: 'Managing Cookies in Your Browser',
        paragraphs: [
          'Most browsers allow you to refuse or delete cookies through Settings or Privacy menus. Disabling cookies will not prevent you from reading any guide on juragan-kosan.wiki.',
        ],
      },
    ],
    related: [['/privacy/', 'Privacy Policy'], ['/terms/', 'Terms of Use']],
    sourceIds: [],
    claimIds: [],
  },
  {
    route: '/terms/',
    metaTitle: 'Terms of Use | Juragan Kosan Wiki',
    title: 'Terms of Use',
    description: 'Terms of use governing access to guides, editorial content, and external links on juragan-kosan.wiki.',
    label: 'POLICY',
    intent: 'terms of use',
    kind: 'policy',
    noindex: true,
    publishedIso: '2026-12-18T15:00:00Z',
    modifiedIso: '2026-12-18T15:20:00Z',
    updatedLabel: 'December 18, 2026',
    lede: 'By browsing juragan-kosan.wiki, you agree to use our guides for personal, non-commercial reference and respect applicable intellectual property rights.',
    quickAnswers: [
      'Original guide text and tables on juragan-kosan.wiki may not be bulk-scraped or republished without permission.',
      'External links to Roblox or YouTube are governed by those platforms’ own terms and privacy policies.',
      'Content is provided as-is without warranty as Roblox game patches change over time.',
    ],
    sections: [
      {
        id: 'acceptable-use',
        heading: 'Acceptable Use and External Links',
        paragraphs: [
          'You may link freely to any guide on juragan-kosan.wiki. Automated scraping, denial-of-service attempts, or misrepresenting this site as an official Nacong Studios property are prohibited. For rights or content inquiries, email [contact@juragan-kosan.wiki](mailto:contact@juragan-kosan.wiki).',
        ],
      },
    ],
    related: [['/disclaimer/', 'Disclaimer'], ['/contact/', 'Contact Us']],
    sourceIds: [],
    claimIds: [],
  },
  {
    route: '/contact/',
    metaTitle: 'Contact & Corrections | Juragan Kosan Wiki',
    title: 'Contact Juragan Kosan Wiki',
    description: 'Report patch updates, Robux price changes, or factual corrections for Juragan Kosan Wiki via our public editorial email.',
    label: 'CONTACT',
    intent: 'contact juragan kosan wiki',
    kind: 'policy',
    noindex: true,
    publishedIso: '2026-12-18T15:00:00Z',
    modifiedIso: '2026-12-18T15:20:00Z',
    updatedLabel: 'December 18, 2026',
    lede: 'Found a new Juragan Kosan Roblox update, code release, or Game Pass adjustment? Email our editorial inbox directly at [contact@juragan-kosan.wiki](mailto:contact@juragan-kosan.wiki) and we will review the update promptly.',
    quickAnswers: [
      'Public editorial email: contact@juragan-kosan.wiki',
      'Include the page URL, the specific detail that changed, and the date or Roblox patch context.',
      'Do not send Roblox account passwords, recovery codes, or payment details.',
    ],
    sections: [
      {
        id: 'how-to-reach-us',
        heading: 'How to Submit a Correction or Update',
        paragraphs: [
          'Send corrections, new code tips, or rights inquiries to [contact@juragan-kosan.wiki](mailto:contact@juragan-kosan.wiki). Please note that Juragan Kosan Wiki is an independent fan guide and cannot assist with Roblox account recovery, Robux refunds, or in-game moderation appeals—contact Roblox Support directly for account issues.',
        ],
      },
    ],
    related: [['/about/', 'About This Wiki'], ['/privacy/', 'Privacy Policy']],
    sourceIds: [],
    claimIds: [],
  },
]


const allPages: ContentPage[] = [...guidePages, ...gameplayPages, ...morePages]

export const pages: Record<string, ContentPage> = Object.fromEntries(allPages.map(page => [page.route, page]))
export const categoryByRoute: Record<string, ContentCategory> = Object.fromEntries(contentCategories.map(category => [category.route, category]))

export function isNavigablePage(page: ContentPage) {
  return indexableRoutes.includes(page.route) && page.kind !== 'policy' && (TEMPLATE_MODE || !page.noindex)
}

export function pagesForCategory(category: ContentCategory, pagesByRoute = pages) {
  const members = category.pageRoutes.filter(route => indexableRoutes.includes(route)).map(route => {
    const page = pagesByRoute[route]
    if (!page) throw new Error(category.route + ' references a missing guide: ' + route)
    return page
  }).filter(isNavigablePage)
  const intents = new Set(members.map(page => page.intent.trim().replace(/\s+/g, ' ').toLowerCase()))
  if (!indexableRoutes.includes(category.route)) {
    throw new Error(category.route + ' must be registered as an indexable hub')
  }
  if (intents.has('') || intents.size !== members.length) {
    throw new Error(category.route + ' requires a distinct search intent for each guide')
  }
  if (members.length < 2) {
    throw new Error(category.route + ' needs at least two indexable guides. Link to a standalone guide directly.')
  }
  return members
}

export const homeFaqs: Array<[string, string]> = [
  [
    'What is Juragan Kosan on Roblox?',
    'Juragan Kosan (localized as Bos Kos-kosan in Indonesian) is a free-to-play Roblox Simulation and Tycoon game by Nacong Studios where you renovate an old house into a multi-story Indonesian boarding house, furnish rooms, manage tenants, and collect rent.',
  ],
  [
    'Are there working Juragan Kosan Roblox codes right now?',
    'No official Roblox redeem codes have been released by Nacong Studios as of December 26, 2026. Most redeem code lists online target unrelated Android apps like Aku Si Juragan Kosan.',
  ],
  [
    'Can I build the Laundry, Gym, and Rooftop Lounge without spending Robux?',
    'Yes. All four shared facilities—Living Room, Laundry Room, Fitness Gym, and Rooftop Lounge—can be built and used completely free. Optional luxury packs only add cosmetic themes, slower equipment wear, faster wash cycles, or satisfaction bonuses.',
  ],
  [
    'Which Juragan Kosan Game Pass gives the best value?',
    'Sewa x2 (79 Robux) offers the strongest pure income boost by permanently doubling collected rent, while Paket Fasilitas Lengkap (129 Robux) saves 57 Robux compared to buying all four luxury facility packs individually.',
  ],
  [
    'Does Juragan Kosan support private VIP servers?',
    'No. As of December 18, 2026, private VIP servers are disabled and public servers hold up to 6 players with R15 avatars.',
  ],
]

export const templateOfficialLinks = [
  [STORE_URL, 'Play Juragan Kosan on Roblox'],
  [OFFICIAL_SITE_URL, 'Nacong Studios Community'],
]
export const templateContact = CONTACT_EMAIL || 'contact@juragan-kosan.wiki'
