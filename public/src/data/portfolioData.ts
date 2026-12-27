export type WorkCategory =
  | 'Documentary'
  | 'Creator & Viral'
  | 'Posters & Vertical';

export type ArtworkKind = 'image';

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: WorkCategory;
  year: string;
  aspect: '16:9' | '4:3' | '1:1' | '3:4';
  featured?: boolean;
  artworkKind: ArtworkKind;
  imageUrl: string;
  imageAlt: string;
  objectPosition?: 'center' | 'top';
  brief: string;
  approach: string;
  deliverables: string[];
  isCustom?: boolean;
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  turnaround: string;
  deliverables: string[];
  idealFor: string;
}

export interface ClientInquiry {
  id: string;
  name: string;
  email: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  createdAt: string;
}

export const DESIGNER_PROFILE = {
  name: 'Yuvraj Shinde',
  role: 'YouTube Thumbnail & Graphic Designer',
  email: 'yuvrajshindepatil781@gmail.com',
  location: 'Available Worldwide',
  availability: 'Open for Client Projects',
  heroImage: '/assets/aistudio/2a36e2196c737d9093ab65357763d237_36186aea.jpg',
  studioImage: '/src/assets/images/studio_designer_desk_1798373150273.jpg',
};

export const WORK_CATEGORIES: Array<'All' | WorkCategory> = [
  'All',
  'Documentary',
  'Creator & Viral',
  'Posters & Vertical',
];

export const INITIAL_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'starlinks-limit',
    title: "Starlink's Limit",
    client: 'Tech Documentary Thumbnail',
    category: 'Documentary',
    year: '2026',
    aspect: '16:9',
    featured: true,
    artworkKind: 'image',
    imageUrl: '/assets/aistudio/2a36e2196c737d9093ab65357763d237_36186aea.jpg',
    imageAlt:
      "Editorial collage thumbnail titled Starlink's Limit featuring satellite, undersea cable, crimson highlights, and halftone portrait",
    objectPosition: 'center',
    brief:
      'Turn a complex infrastructure story comparing satellites and undersea cables into an unmistakable, scroll-stopping YouTube documentary cover.',
    approach:
      'Layered halftone collage styling combines bold crimson anchor blocks, dramatic subject cutout, and crisp editorial annotations that invite curiosity immediately.',
    deliverables: ['16:9 High-Res Thumbnail (PNG)', 'Layered Source PSD', 'Mobile Feed Contrast Check'],
  },
  {
    id: 'black-swan-theory',
    title: 'The Black Swan Theory',
    client: 'Finance & Essay Thumbnail',
    category: 'Documentary',
    year: '2026',
    aspect: '16:9',
    featured: true,
    artworkKind: 'image',
    imageUrl: '/assets/aistudio/d48a234732e2ee399cf0a5db117d060a_364c3f4d.jpg',
    imageAlt:
      'The Black Swan Theory editorial thumbnail showing a central black swan surrounded by white swans with radar grid rings and a red volatility chart line',
    objectPosition: 'center',
    brief:
      'Visualize rare, unpredictable market events with intellectual authority and immediate visual clarity for long-form essay viewers.',
    approach:
      'Concentric timeline geometry and a sharp crimson chart trajectory weave directly through bold display lettering, framing the solitary black swan at dead center.',
    deliverables: ['16:9 Documentary Cover', 'Typography & Grid System', 'Alternate Title Framing'],
  },
  {
    id: 'joker-behind-mask',
    title: 'Behind the Mask — Cinema Essay',
    client: 'Film Analysis Thumbnail',
    category: 'Documentary',
    year: '2026',
    aspect: '16:9',
    featured: true,
    artworkKind: 'image',
    imageUrl: '/assets/aistudio/42de3bddba272387a1838d047add589f_a79e148e.jpg',
    imageAlt:
      'Cinematic film essay thumbnail showing a dramatic portrait partially revealed behind a painted clown mask over monochrome newspaper headlines',
    objectPosition: 'top',
    brief:
      'Evoke psychological tension and dual identity without relying on loud clickbait text, tailored for movie breakdown audiences.',
    approach:
      'Tight eye-line symmetry draws immediate emotional focus while desaturated newspaper collages build depth and atmosphere behind the subject.',
    deliverables: ['16:9 Cinema Essay Thumbnail', 'Color Grade & Texture Finish', 'Clean Text-Free Master'],
  },
  {
    id: 'luck-hard-work',
    title: "Luck — It's Hard Work",
    client: 'Creator & Mindset Thumbnail',
    category: 'Creator & Viral',
    year: '2026',
    aspect: '16:9',
    featured: true,
    artworkKind: 'image',
    imageUrl: '/assets/aistudio/20c64587433928b2f09b6a951effa2b7_8d945356.jpg',
    imageAlt:
      "Creator mindset thumbnail showing a monochrome portrait flanked by distressed Luck typography, a bold red It's Hard Work block, and floating banknotes",
    objectPosition: 'top',
    brief:
      'Create a sharp visual contrast between myth and effort in under half a second on competitive business and creator feeds.',
    approach:
      'Monochrome portraiture isolates expression over distressed paper texture, while the stark crimson headline block delivers the twist at a glance.',
    deliverables: ['16:9 Viral Thumbnail', 'Red-Box Variant Testing', 'Editable PSD Layers'],
  },
  {
    id: 'designer-30-days',
    title: 'Become a Designer in 30 Days',
    client: 'Education & Tutorial Thumbnail',
    category: 'Creator & Viral',
    year: '2026',
    aspect: '16:9',
    artworkKind: 'image',
    imageUrl: '/assets/aistudio/f008210d382ed4e7c13127421f908ba5_613d6438.jpg',
    imageAlt:
      'Bright educational YouTube thumbnail with excited creator holding a laptop surrounded by floating design tool icons against a dark grid background',
    objectPosition: 'top',
    brief:
      'Drive high click-through curiosity for a beginner design roadmap tutorial aimed at students and aspiring freelancers.',
    approach:
      'Warm rim lighting lifts the expressive subject sharply off a dark perspective grid while bold yellow accents lock attention on the 30-day promise.',
    deliverables: ['16:9 Tutorial Thumbnail', 'Glow & Rim-Light Compositing', 'High-Res PNG Export'],
  },
  {
    id: 'documentary-series-sheet',
    title: 'Documentary Series — Leader & Mansions',
    client: 'Geopolitics & History Pair',
    category: 'Documentary',
    year: '2026',
    aspect: '1:1',
    artworkKind: 'image',
    imageUrl: '/assets/aistudio/ce2acf1a916141dc23a1b0c1e799612c_6c08c73b.jpg',
    imageAlt:
      'Presentation sheet featuring two dark cinematic documentary thumbnails: Next Leader and Abandoned Mansions',
    objectPosition: 'center',
    brief:
      'Showcase consistent art direction across multiple high-stakes documentary episodes covering world leaders and historical stories.',
    approach:
      'Cohesive monochrome subject grading anchored by high-contrast crimson and gold title treatments builds recognizable channel identity.',
    deliverables: ['Dual-Episode Thumbnail Pack', 'Cohesive Series Template', 'Social Presentation Board'],
  },
  {
    id: 'agenda-vertical-poster',
    title: 'The Bill Gates Agenda',
    client: 'Vertical Story & Poster Design',
    category: 'Posters & Vertical',
    year: '2026',
    aspect: '3:4',
    artworkKind: 'image',
    imageUrl: '/assets/aistudio/a36b4ccb0628059926f28cb8be4546e9_9bc1a340.jpg',
    imageAlt:
      'Dramatic vertical documentary poster composition combining black-and-white portraiture, layered color treatments, motion-blurred icons, and bold red and gold typography',
    objectPosition: 'top',
    brief:
      'Deliver dramatic vertical cover art built for Reels, Shorts covers, and long-form investigative social storytelling.',
    approach:
      'Strong vertical hierarchy anchors bold white, crimson, and textured gold display type directly below layered atmospheric storytelling elements.',
    deliverables: ['Vertical Poster (4:5 / 9:16)', 'Motion-Blur Depth Compositing', 'Web & Print Exports'],
  },
];

export const HERO_REEL_IDS = [
  'starlinks-limit',
  'black-swan-theory',
  'joker-behind-mask',
  'luck-hard-work',
];

export const STUDIO_COMMITMENTS = [
  {
    metric: '24–48 hrs',
    label: 'Fast first concept turnaround for creator uploads',
  },
  {
    metric: '3 Rounds',
    label: 'Dedicated polish revisions included on every project',
  },
  {
    metric: '16:9 & 9:16',
    label: 'Built for YouTube, Shorts, Reels & documentary covers',
  },
  {
    metric: 'PSD + PNG',
    label: 'Clean layered source files ready when approved',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Documentary & Essay Thumbnails',
    summary:
      'Editorial collage, cinema portraiture, and data-driven visual hooks crafted to make investigative, tech, and history videos feel impossible to scroll past.',
    turnaround: '24–48 hours per concept',
    deliverables: ['4K high-contrast PNG export', 'Mobile feed size audit', 'Layered PSD source file'],
    idealFor: 'Documentary channels, video essayists & media brands',
  },
  {
    number: '02',
    title: 'Creator & Viral YouTube Thumbnails',
    summary:
      'Bold expressions, clean rim lighting, and unmistakable two-second storytelling tailored to win clicks in crowded creator feeds.',
    turnaround: '24 hours fast delivery',
    deliverables: ['Primary + A/B title concepts', 'Subject cutout & color grading', 'Editable project files'],
    idealFor: 'Creators, educators, business channels & podcasters',
  },
  {
    number: '03',
    title: 'Vertical Covers, Posters & Social Art',
    summary:
      'Scroll-stopping vertical poster compositions, Shorts/Reels covers, and cohesive episode showcase sheets built to unify your visual brand.',
    turnaround: '2–3 days per campaign set',
    deliverables: ['9:16 & 4:5 platform exports', 'Series visual system', 'High-resolution master art'],
    idealFor: 'Launches, investigative threads & series branding',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Share Title & Angle',
    description:
      'Send your video title, script hook, or raw footage frame. Knowing the story lets the visual carry half the click.',
  },
  {
    number: '02',
    title: 'Concept, Grade & Refine',
    description:
      'I build high-contrast compositions checked at real mobile feed scale, then sharpen lighting, depth, and typography together.',
  },
  {
    number: '03',
    title: 'Export Ready to Publish',
    description:
      'Receive crisp 4K PNGs alongside organized PSD layers so you can upload immediately or A/B test with zero friction.',
  },
];

export const STORAGE_KEYS = {
  portfolio: 'yuvraj_portfolio_items_v2',
  inquiries: 'yuvraj_portfolio_inquiries_v1',
};

export const MARQUEE_ITEMS = [
  'Documentary Thumbnails',
  'Editorial Collages',
  'Viral YouTube Hooks',
  'Cinema Essay Covers',
  'Vertical Posters',
  'Series Art Direction',
  'Photo Manipulation',
];
