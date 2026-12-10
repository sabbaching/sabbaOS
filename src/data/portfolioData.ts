import type {
  CaseStudy,
  GalleryItem,
  PopupAdItem,
  TimelineEntry,
} from '../types/os';

export const CONTACT_INFO = {
  name: 'Sabba Irfan',
  role: 'Content Strategist, Editor & PR Lead',
  location: 'Hong Kong',
  email: 'sabbaching@gmail.com',
  linkedinLabel: 'linkedin.com/in/sabbairfan',
  linkedinHref: 'https://linkedin.com/in/sabbairfan',
  clippingsLabel: 'clippings.me/sabbai',
  clippingsHref: 'https://clippings.me/sabbai',
};

export const ABOUT_COPY = {
  greeting: 'Hello, I am Sabba Irfan.',
  bio: 'Hong Kong-based content strategist, editor, and PR lead with over five years of experience building research-led digital audiences across Asia and Europe.',
  secondaryBio:
    'I plan editorial programmes, edit flagship publications, write conversion-focused web copy, and place executive commentary in international financial and business media.',
};

// Strictly 4 items (never 3) and zero colons or em dashes
export const CORE_STRENGTHS = [
  {
    title: 'Audience Growth',
    detail: 'Structured YouTube and LinkedIn programming backed by retention data and search demand.',
  },
  {
    title: 'Executive Positioning',
    detail: 'Founder-led thought leadership, speeches, and bestselling business books written for global readers.',
  },
  {
    title: 'Editorial Rigour',
    detail: 'Multi-market governance across 22 languages with clear style standards and sign-off workflows.',
  },
  {
    title: 'Cross-Market PR',
    detail: 'Media relations, rapid-response commentary, and Tier 1 placements across Asia, Europe, and North America.',
  },
];

// Strictly 4 items
export const CAREER_TIMELINE: TimelineEntry[] = [
  {
    period: '2026',
    role: 'Content Writer',
    organisation: 'Ultima Markets',
    location: 'Hong Kong / Global',
    summary:
      'Writing multi-region financial PR commentary and managing 22-language editorial governance delivering 43 master assets every month.',
  },
  {
    period: '2021-2025',
    role: 'Head of Marketing',
    organisation: 'Alarice International & ChoZan',
    location: 'Hong Kong',
    summary:
      'Directed flagship research reports, three Amazon bestselling books, the Digital China YouTube channel, and multi-brand web repositioning.',
  },
  {
    period: '2023-2025',
    role: 'Freelance UX & Content Writer',
    organisation: 'Independent Consultancy',
    location: 'Asia & Europe',
    summary:
      'Created information architecture, conversion copy, and editorial launch assets for boutique hospitality and B2B clients.',
  },
  {
    period: '2020-2022',
    role: 'Editor & Journalist',
    organisation: 'The Inside Tribune',
    location: 'Canada / Hong Kong',
    summary:
      'Commissioned, edited, and authored reported features covering culture, business, and regional current affairs.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-01',
    code: '01',
    fileName: '01_Ashley_Dudarenok.doc',
    title: 'Scaling Founder Thought Leadership',
    client: 'Ashley Dudarenok / Digital China',
    period: '2021-2025',
    category: 'editorial',
    browserPath: 'sabba.os/youtube-380k',
    headlineMetric: '9,000 -> 380,000 YouTube subscribers',
    summary:
      'Directed weekly programming on the Digital China YouTube channel and daily LinkedIn strategy to establish Ashley Dudarenok as a leading global authority on Chinese consumer markets.',
    outcomes: [
      'Grew Digital China YouTube channel from 9,000 to 380,000 subscribers in two years',
      'Scaled LinkedIn audience from 59,000 to 100,000 followers via daily editorial calendars',
      'Structured weekly episode formats around searchable China tech and retail trends',
      'Coordinated script editing, thumbnail hooks, and cross-platform distribution',
    ],
    deliverables: [
      'Weekly YouTube Showrunning',
      'Daily LinkedIn Editorial',
      'Audience Retention Audits',
      'Cross-Platform Repurposing',
    ],
    image: '/src/assets/images/sabba_portrait_1796810889406.jpg',
    imageCaption: 'Sabba Irfan in the Hong Kong studio directing editorial strategy',
  },
  {
    id: 'cs-02',
    code: '02',
    fileName: '02_ChoZan_Reports_Books.doc',
    title: 'Flagship Reports & Amazon Bestsellers',
    client: 'ChoZan Research & Publishing',
    period: '2021-2025',
    category: 'editorial',
    browserPath: 'sabba.os/books-and-reports',
    headlineMetric: '18,000+ downloads & 3 Amazon bestsellers',
    summary:
      'Directed primary research, long-form writing, and multi-channel launches for five industry reports including the China Mega Report, while editing three Amazon bestselling business books.',
    outcomes: [
      'Directed research, writing, and launches for five flagship industry reports',
      'Drove over 18,000 downloads for the signature China Mega Report',
      'Edited three Amazon bestselling books from structural outline to final proof',
      'Built launch sequences combining PR pitches, email campaigns, and partner briefings',
    ],
    deliverables: [
      '5 Industry Reports',
      '3 Amazon Bestseller Edits',
      'Research Synthesis',
      'Launch Campaign Copy',
    ],
    image: '/src/assets/images/china_mega_report_1796810890213.jpg',
    imageCaption: 'Flagship research spreads and editorial planning notebooks',
  },
  {
    id: 'cs-03',
    code: '03',
    fileName: '03_Multi_Brand_Web_SEO.doc',
    title: 'Multi-Brand Web Ecosystems & Newsletters',
    client: 'Alarice, ChoZan & Ashley Dudarenok',
    period: '2022-2024',
    category: 'web',
    browserPath: 'sabba.os/web-ux',
    headlineMetric: '15,000+ newsletter subscribers across 3 sites',
    summary:
      'Managed weekly SEO content, MailerLite newsletters reaching over 15,000 subscribers, and the full 2024 brand repositioning across alarice.com.hk, chozan.co, and ashleydudarenok.com.',
    outcomes: [
      'Executed the 2024 strategic repositioning across three interconnected web domains',
      'Grew and retained 15,000+ MailerLite newsletter readers with consistent open rates',
      'Published weekly search-optimised articles targeting commercial buyer intent',
      'Aligned service pages, lead magnets, and speaker booking funnels across all three sites',
    ],
    deliverables: [
      '3-Site 2024 Repositioning',
      'Weekly SEO Publishing',
      'MailerLite Newsletter Ops',
      'Funnel & Landing Page Copy',
    ],
    image: '/src/assets/images/amazon_bestseller_books_1796810889979.jpg',
    imageCaption: 'Editorial book catalogue and multi-brand digital publishing assets',
  },
  {
    id: 'cs-04',
    code: '04',
    fileName: '04_Chateau_de_Lasfonds.doc',
    title: 'Website UX & Conversion Copy',
    client: 'Chateau de Lasfonds',
    period: '2023-2024',
    category: 'web',
    browserPath: 'sabba.os/web-ux',
    headlineMetric: '5 qualified leads in week one',
    summary:
      'Wrote page-by-page navigation copy, headline hierarchies, and launch editorial content for a historic French estate and hospitality site, generating 5 qualified leads in its very first week live.',
    outcomes: [
      'Generated 5 qualified private-hire and hospitality enquiries in week one',
      'Designed page-by-page navigation labels and clear booking pathways',
      'Authored headline hierarchies balancing heritage warmth with practical clarity',
      'Produced launch editorial stories showcasing the estate grounds and seasonal stays',
    ],
    deliverables: [
      'Site Information Architecture',
      'Conversion & UX Copy',
      'Headline Hierarchy',
      'Launch Editorial Features',
    ],
    image: '/src/assets/images/chateau_lasfonds_estate_1796810889708.jpg',
    imageCaption: 'Chateau de Lasfonds estate grounds featured in launch editorial copy',
  },
  {
    id: 'cs-05',
    code: '05',
    fileName: '05_Global_Media_PR.doc',
    title: 'Tier 1 Global Media & Regulated Content Ops',
    client: 'Ultima Markets & Executive PR',
    period: '2024-2026',
    category: 'pr',
    browserPath: 'sabba.os/global-pr',
    headlineMetric: '43 master deliverables/month in 22 languages',
    summary:
      'Authored press releases and executive commentary placed in CNBC, South China Morning Post, Vogue Business, The Straits Times, Yahoo Finance, NBC, and CGTN, alongside multi-region financial PR and 22-language editorial governance.',
    outcomes: [
      'Placed commentary and news in CNBC, SCMP, Vogue Business, and The Straits Times',
      'Secured broadcast and digital coverage across Yahoo Finance, NBC, and CGTN',
      'Governed regulated financial content operations across 22 languages',
      'Delivered 43 master editorial assets per month on strict compliance timelines',
    ],
    deliverables: [
      'Tier 1 Press Placements',
      'Executive Commentary',
      '22-Language Governance',
      '43 Master Assets / Month',
    ],
    image: '/src/assets/images/global_press_clippings_1796810890530.jpg',
    imageCaption: 'International financial press clippings and editorial desk review',
  },
];

export const PRESS_OUTLETS = [
  'CNBC',
  'South China Morning Post',
  'Vogue Business',
  'The Straits Times',
  'Yahoo Finance',
  'NBC',
  'CGTN',
  'The Inside Tribune',
];

export const BROWSER_BOOKMARKS = [
  {
    path: 'sabba.os/youtube-380k',
    label: 'YouTube 380K',
    caseStudyId: 'cs-01',
  },
  {
    path: 'sabba.os/books-and-reports',
    label: 'Books & Reports',
    caseStudyId: 'cs-02',
  },
  {
    path: 'sabba.os/web-ux',
    label: 'Web & UX Copy',
    caseStudyId: 'cs-03',
  },
  {
    path: 'sabba.os/global-pr',
    label: 'Global PR Ops',
    caseStudyId: 'cs-05',
  },
  {
    path: 'sabba.os/clippings',
    label: 'Clippings Index',
    caseStudyId: 'clippings',
  },
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'img-portrait',
    fileName: 'IMG_001_Sabba_HK.jpg',
    title: 'Sabba Irfan / Hong Kong Studio',
    category: 'Editorial Portrait',
    year: '2026',
    src: '/src/assets/images/sabba_portrait_1796810889406.jpg',
    caption:
      'Content strategist, editor, and PR lead working across Hong Kong, Asia, and European editorial desks.',
    linkedProjectId: 'cs-01',
  },
  {
    id: 'img-report',
    fileName: 'IMG_002_Mega_Report.jpg',
    title: 'China Mega Report Spreads',
    category: 'Flagship Research',
    year: '2024',
    src: '/src/assets/images/china_mega_report_1796810890213.jpg',
    caption:
      'Five flagship research publications directed for ChoZan, anchored by the 18,000+ download China Mega Report.',
    linkedProjectId: 'cs-02',
  },
  {
    id: 'img-books',
    fileName: 'IMG_003_Amazon_Bestsellers.jpg',
    title: 'Three Amazon Bestselling Books',
    category: 'Book Editing',
    year: '2024',
    src: '/src/assets/images/amazon_bestseller_books_1796810889979.jpg',
    caption:
      'Three Amazon bestselling business titles edited from initial manuscript architecture through launch week.',
    linkedProjectId: 'cs-02',
  },
  {
    id: 'img-chateau',
    fileName: 'IMG_004_Chateau_Lasfonds.jpg',
    title: 'Chateau de Lasfonds Estate',
    category: 'Web UX & Hospitality',
    year: '2024',
    src: '/src/assets/images/chateau_lasfonds_estate_1796810889708.jpg',
    caption:
      'French heritage estate website architecture and conversion copy generating 5 qualified leads in week one.',
    linkedProjectId: 'cs-04',
  },
  {
    id: 'img-press',
    fileName: 'IMG_005_Tier1_Press.jpg',
    title: 'Global Media & Financial PR',
    category: 'Press Clippings',
    year: '2026',
    src: '/src/assets/images/global_press_clippings_1796810890530.jpg',
    caption:
      'Executive bylines and rapid-response PR placed in CNBC, SCMP, Vogue Business, The Straits Times, and CGTN.',
    linkedProjectId: 'cs-05',
  },
];

// Strictly 4 fun facts (avoid rule of 3)
export const SECRET_FUN_FACTS = [
  'Edited 3 Amazon bestselling books without losing track of a single Oxford comma.',
  'Built a 22-language publishing workflow delivering 43 master assets every month.',
  'Scaled a founder YouTube channel by 42x (from 9,000 to 380,000 subscribers) in 24 months.',
  'Based in Hong Kong (HKT) and regularly coordinates live media hits across Asia and Europe.',
];

export const INITIAL_POPUP_ADS: PopupAdItem[] = [
  {
    id: 'ad-1000th-visitor',
    variant: 'bubblegum',
    title: 'WINNER_ALERT.exe',
    headline: 'CONGRATS! You are the 1,000th visitor!',
    body: 'Click here to hire Sabba for content strategy, editorial leadership, or global PR.',
    ctaLabel: 'Open Contact Window ->',
    actionType: 'contact',
    position: { x: 960, y: 20 },
  },
  {
    id: 'ad-bestseller-dispatch',
    variant: 'lemon',
    title: 'BESTSELLER_RADAR.exe',
    headline: '3 Amazon bestsellers & 18,000+ report downloads',
    body: 'Explore five documented editorial, research, and brand case studies inside Projects.',
    ctaLabel: 'Browse Projects ->',
    actionType: 'projects',
    position: { x: 1030, y: 150 },
  },
  {
    id: 'ad-sunny-alert',
    variant: 'tangerine',
    title: 'SUNNY_ALERT.exe',
    headline: 'SUNNY ALERT / 380,000 YouTube subscribers detected on this machine',
    body: 'See how weekly programming grew Digital China from 9,000 to 380,000 subscribers.',
    ctaLabel: 'Inspect Case Study ->',
    actionType: 'case-study-01',
    position: { x: 945, y: 280 },
  },
  {
    id: 'ad-global-press',
    variant: 'bubblegum',
    title: 'PRESS_WIRE_2000.exe',
    headline: 'Placed in CNBC, SCMP, Vogue Business & CGTN',
    body: 'Read how Sabba writes executive commentary and manages 22-language content ops.',
    ctaLabel: 'View Global PR ->',
    actionType: 'case-study-05',
    position: { x: 1020, y: 405 },
  },
  {
    id: 'ad-chateau-leads',
    variant: 'lemon',
    title: 'UX_CONVERSION.exe',
    headline: '5 qualified leads in week one for a French chateau',
    body: 'See the navigation architecture and launch copy behind Chateau de Lasfonds.',
    ctaLabel: 'See Web & UX Work ->',
    actionType: 'case-study-04',
    position: { x: 925, y: 515 },
  },
];

export const EXTRA_POPUP_ADS: PopupAdItem[] = [
  {
    id: 'ad-fast-track',
    variant: 'tangerine',
    title: 'HKT_DISPATCH.exe',
    headline: 'Hiring in Hong Kong, Asia, or Europe?',
    body: 'Send a brief or copy sabbaching@gmail.com straight from the Contact desk.',
    ctaLabel: 'Message Sabba ->',
    actionType: 'contact',
    position: { x: 950, y: 190 },
  },
];


