/**
 * Content for the Desktop Drawer UI. Keep factual copy in one place.
 */
export type ProjectKind = 'Personal build' | 'Product design' | 'Product strategy';
export type ProjectStatus = 'Complete' | 'In progress';

export type FeaturedProject = {
  id: string;
  title: string;
  category: ProjectKind;
  status: ProjectStatus;
  headline: string;
  intro: string;
  shipped: string;
  problem: string;
  decision: string;
  result: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  live?: string;
  order: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'kind-lines', title: 'Kind Lines', category: 'Personal build', status: 'In progress',
    headline: 'Giving everyday kindness a place to leave a trace.',
    intro: 'A shared meadow where small acts of kindness inspire friends to do the same, creating a lasting world.',
    shipped: 'A deployed V1 demo with private shared meadows, kindness logs, paths, and inventory.',
    problem: 'Regular acts of kindness can be hard to sustain when its impact can’t be seen, but like desire lines, they create lasting impact by inspiring those around them to follow in their foosteps.',
    decision: 'Made logging lightweight and let a shared world tell the longer story.',
    result: 'A living, playful space that grows with the group.',
    image: '/kindlines_desktop.png',
    mobileImage: '/kindlines_mobile.png',
    imageAlt: 'Existing Kind Lines pixel-art world illustration',
    live: 'https://kind-lines.vercel.app', order: '01',
  },
  {
    id: 'campus-capsule', title: 'Campus Capsule', category: 'Personal build', status: 'In progress',
    headline: 'A campus map for the stories you want to keep.',
    intro: 'A map-first memory diary and exploration companion, starting with Western University.',
    shipped: 'A private-testing build featuring 54 manually curated places.',
    problem: 'Many students don’t realize they still have so many parts of their campus they haven’t explored until it’s time to leave it.',
    decision: 'Prioritized memories anchored to places over another generic campus checklist.',
    result: 'Drop-a-pin memories, visited places, and a fridge-magnet-inspired time capsule.',
    image: '/campuscapsule_desktop.png',
    mobileImage: '/campuscapsule_mobile.png',
    imageAlt: 'Existing map illustration', order: '02',
  },
  {
    id: 'million-ways', title: 'Million Ways', category: 'Personal build', status: 'In progress',
    headline: 'What if financial planning felt less abstract?',
    intro: 'An interactive assessment with a living blueprint object, projections, and what-if scenarios.',
    shipped: 'A working assessment, results journey, and adjustable investment scenarios.',
    problem: 'Financial planning is often abstract and overwhelming, making it hard to make meaningful decisions, especially when time horizon for achieving financial goals is so uncertain.',
    decision: 'Let the object assemble alongside the assessment, then shift into a flexible results view.',
    result: 'An exploratory model built to make choices easier to examine—not to promise outcomes.',
    image: '/millionways.png',
    mobileImage: '/millionways.png',
    imageAlt: 'Existing blueprint illustration', order: '03',
  },
  {
    id: 'lilaccare', title: 'Lilac Care', category: 'Product design', status: 'Complete',
    headline: 'A calmer way to practice letting go.',
    intro: 'A guided mindfulness intervention for patients between therapy sessions.',
    shipped: 'An interaction designed and implemented in the app used by clinics.',
    problem: 'Therapists struggle to track their patients’ progress between sessions, but patients need low-friction, low-pressure ways to complete assigned intervnetions.',
    decision: 'Chose ink dissolving in water over more text-heavy metaphors.',
    result: 'A low-friction, visually guided moment within Lilac Care.',
    image: '/lilac_desktop.png',
    mobileImage: '/lilac_mobile.png',
    imageAlt: 'Lilac Care mindfulness intervention icon', order: '04',
  },
  {
    id: 'minit', title: 'Minit', category: 'Product strategy', status: 'Complete',
    headline: 'Creative habits, minus the pressure to be good at them.',
    intro: 'A product concept developed through a BrainStation PM certification project.',
    shipped: 'A product strategy presentation and front-end prototype.',
    problem: 'Starting a hobby often feels harder than scrolling instead, but creativity is also a habit, so starting with small acts can still combat "autopilot" living.',
    decision: 'Make the first creative step intentionally small and approachable.',
    result: 'A research-led concept focused on lowering the barrier to beginning.',
    image: '/minit_desktop.png',
    mobileImage: '/minit_mobile.png',
    imageAlt: 'Minit app logo', order: '05',
  },
  {
    id: 'duolingo', title: 'Duolingo', category: 'Product strategy', status: 'Complete',
    headline: 'Beyond the streak: learning that sticks.',
    intro: 'A Duolingo product case study completed for the Ivey Product Management Society Fellowship.',
    shipped: 'A proposed ML-assisted feature, mockups, and product requirements document.',
    problem: 'Many users, especially those on the Free tier, easily maintain a daily streak, but they do not meaningfully learn.',
    decision: 'Explore ways to optimize for actual learning, not only lesson completion.',
    result: 'A product proposal and documented requirements, not a shipped Duolingo feature.',
    image: '/duolingo_desktop.png',
    mobileImage: '/duolingo_mobile.png',
    imageAlt: 'Duolingo app logo', order: '06',
  },
];


/**
 * Future concepts, not shipped projects. Keep these short: name + one sentence only.
 */
export type FutureIdea = { id: string; name: string; description: string };
export const futureIdeas: FutureIdea[] = [
  {
    id: 'solo-sundays', name: 'Solo Sundays',
    description: 'A community-curated guide to doing things alone, without feeling alone.',
  },
  {
    id: 'no-doom-and-despair-here', name: 'No Doom and Despair Here',
    description: 'Small optimism-building activities and a place to find good news.',
  },
  {
    id: 'human-as-a-second-language', name: 'Human as a Second Language',
    description: 'Playful challenges exploring the intuition that makes us human.',
  },
  {
    id: 'host-helper', name: 'Host Helper',
    description: 'Turn saved gathering inspiration into a plan you can actually host.',
  },
];

export const workItems = [
  {
    id: 'lilac', company: 'Lilac Care', role: 'Product Design Intern', period: 'Oct–Dec 2026',
    text: 'Designed guided therapy exercises to improved patient and therapist experiences in between sessions.',
    note: 'Real product, real constraints.', logo: '/tranquilo_work.jpg',
  },
  {
    id: 'mastercard', company: 'Mastercard', role: 'Associate Consultant Intern', period: 'May–Aug 2026',
    text: 'Analyzed experiments across 1,800+ retail stores and customer spending patterns to inform client decisions.',
    note: 'Retail, payments, analytics.', logo: '/mastercard_work.jpg',
  },
  {
    id: 'rbc', company: 'RBC', role: 'Product Operations Analyst Intern', period: 'May–Aug 2025',
    text: 'Launched a centralized Jira intake process and analyzed automation opportunities.',
    note: 'Systems people actually use.', logo: '/rbc_work.png',
  },
  {
    id: 'ppjv', company: 'Prairie Payments JV', role: 'Internal Audit Intern', period: 'May–Dec 2024',
    text: 'Mapped cross-team processes and recommended controls and operational improvements.',
    note: 'The details matter.', logo: '/ppjv_work.jpg',
  },
];

export const questItems = [
  {
    name: 'Hack Western', role: 'Co-director, Hack Western 14',
    text: 'Building a hackathon that feels like somewhere people belong.',
    image: '/hw-sidequest-optimized.webp', alt: 'Hack Western organizing team',
    url: 'https://www.ivey.uwo.ca/scotiabank-digital-banking-lab/news/2026/12/hack-western-13-discover-the-unknown/',
    urlLabel: 'Read my HW13 recap',
  },
  {
    name: 'Western Founders Network', role: 'Co-president, 2025–26',
    text: 'Led a student community and the people who made it possible.',
    image: '/wfn-sidequest-optimized.webp', alt: 'Western Founders Network group photo',
  },
  {
    name: 'Ivey Product Management Society', role: 'VP Careers, 2026–27',
    text: 'Bringing people and opportunities together through career programming.',
    image: '/ips-sidequest-optimized.webp', alt: 'Ivey Product Management Society community',
  },
  {
    name: 'Public speaking', role: 'Oratorical competitor and chair',
    text: 'Started giving speeches at five. Eventually got to create the stage for others.',
    image: '/optimist_sidequest.png', alt: 'Optimist International emblem',
  },
];

export const contactLinks = [
  { label: 'Email', href: 'mailto:carolinesyge@gmail.com', external: false },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/carolinege', external: true },
  { label: 'GitHub', href: 'https://github.com/caroge13', external: true },
] as const;
