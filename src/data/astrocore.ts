export type PageRoute = 'home' | 'about' | 'services' | 'visibility' | 'contact';

export type ServiceId =
  | 'ai-video-ads-reels'
  | 'social-media-management'
  | 'store-setup-fixes'
  | 'google-visibility'
  | 'website-app-design';

export interface ServiceWorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface WebsitePastWork {
  id: string;
  title: string;
  clientType: string;
  deliverables: string;
  summary: string;
  imagePath: string;
  imageAlt: string;
}

export interface VideoPastWork {
  id: string;
  title: string;
  category: string;
  duration: string;
  deliverables: string;
  summary: string;
  videoPath: string;
  posterPath: string;
  posterAlt: string;
}

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  shortMeta: string;
  previewDescription: string;
  subheadline: string;
  description: string;
  platforms?: string[];
  includes: string[];
  idealFor: string[];
  outcomes: string[];
  workflowSteps: ServiceWorkflowStep[];
  reviewMatchKeywords: string[];
  ctaLabel: string;
  contactOption: string;
  imagePath?: string;
  imageAlt?: string;
}

export interface VisibilityPillar {
  id: 'seo' | 'aeo' | 'geo';
  code: 'SEO' | 'AEO' | 'GEO';
  fullName: string;
  outcomeLabel: string;
  summary: string;
  description: string;
  areas: string[];
}

export interface HeroSlide {
  id: string;
  label: string;
  detail: string;
  imagePath: string;
  imageAlt: string;
  targetPage: PageRoute;
  targetService?: ServiceId;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'ai-video-reels',
    label: 'AI Video Ads',
    detail: 'AI Commercials · Promo Videos · Paid Ads',
    imagePath: '/src/assets/images/hero_people_video_reels_1795468184896.jpg',
    imageAlt:
      'Creative director and videographer filming a commercial product video ad together on a studio set with a gimbal camera rig and softbox lighting',
    targetPage: 'services',
    targetService: 'ai-video-ads-reels',
  },
  {
    id: 'social-media-management',
    label: 'Social Media Management',
    detail: 'Planning · Publishing · Growth',
    imagePath: '/src/assets/images/hero_people_social_media_1795468183781.jpg',
    imageAlt:
      'Two social media strategists collaborating in a modern studio beside a visual campaign storyboard while reviewing a live social feed on a smartphone',
    targetPage: 'services',
    targetService: 'social-media-management',
  },
  {
    id: 'store-setup',
    label: 'Store Setup',
    detail: 'Shopify · Stan · Gumroad · WooCommerce',
    imagePath: '/src/assets/images/hero_people_store_setup_v2_1795468210575.jpg',
    imageAlt:
      'E-commerce store founder and retail launch specialist preparing branded product packaging and reviewing live storefront orders on a tablet in a studio loft',
    targetPage: 'services',
    targetService: 'store-setup-fixes',
  },
  {
    id: 'website-design',
    label: 'Website Design',
    detail: 'Websites · App UI/UX · Conversion',
    imagePath: '/src/assets/images/hero_people_web_coding_1795468534941.jpg',
    imageAlt:
      'Web designer and developer collaborating in a studio while coding a website and reviewing the live site layout across dual monitors',
    targetPage: 'services',
    targetService: 'website-app-design',
  },
];

export const ECOMMERCE_PLATFORMS = [
  'Shopify',
  'Stan Store',
  'Gumroad',
  'WooCommerce',
  'BigCommerce',
  'Other E-commerce Platforms',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-video-ads-reels',
    number: '01',
    title: 'AI Video Ads & Promotional Videos',
    shortTitle: 'AI Video Ads',
    shortMeta: 'AI Commercials · Promo Videos · Paid Ads',
    previewDescription:
      'Create high-converting AI video ads, brand commercials, and product promotional videos without filming crews or studio overhead.',
    subheadline:
      'High-impact AI video ads and promotional commercials built to sell your offer—without traditional film shoots.',
    description:
      'Turn your product, app, or local service into polished AI-generated commercials and promotional videos. From direct-response paid ads to full product explainers, we handle scripting, visual generation, voiceover, motion captions, and conversion-focused editing.',
    includes: [
      'AI spokesperson & commercial video ads',
      'Product, app & store promotional videos',
      'Direct-response Meta & YouTube ad creatives',
      'Commercial scripting, hooks & clear CTAs',
      'AI voiceovers, kinetic captions & sound design',
      'HD widescreen & multi-placement ad exports',
    ],
    idealFor: [
      'Local service businesses running direct-response video ads and seasonal offers',
      'E-commerce brands and mobile apps launching product or storefront promo videos',
      'Founders scaling commercial ad creatives without booking film crews or studios',
    ],
    outcomes: [
      'Broadcast-ready promotional videos delivered in days instead of weeks',
      'Clear value propositions, strong opening hooks, and direct booking or shop CTAs',
      'Ready-to-run video assets built for paid campaigns, websites, and product launches',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Offer & Ad Angle',
        description:
          'Define your product or service promise, target buyer, and direct-response commercial hook.',
      },
      {
        step: '02',
        title: 'Script & Storyboard',
        description:
          'Write a tight promotional script, voiceover pacing, and scene-by-scene visual plan.',
      },
      {
        step: '03',
        title: 'AI Production & Edit',
        description:
          'Generate commercial visuals, UI showcases, voiceover, kinetic captions, and sound design.',
      },
      {
        step: '04',
        title: 'Export & Launch',
        description:
          'Deliver campaign-ready HD promotional videos formatted for paid ads, websites, and launches.',
      },
    ],
    reviewMatchKeywords: [
      'AI Video Ads & Promotional Videos',
      'AI Video Ads & Reels',
    ],
    ctaLabel: 'Create My Video Ad',
    contactOption: 'AI Video Ads & Promotional Videos',
    imagePath: '/src/assets/images/hero_people_video_reels_1795468184896.jpg',
    imageAlt:
      'Creative director and videographer producing a commercial product promotional video on a studio set with a camera rig and softbox lighting',
  },
  {
    id: 'social-media-management',
    number: '02',
    title: 'Social Media Management',
    shortTitle: 'Social Media Management',
    shortMeta: 'Planning · Publishing',
    previewDescription:
      'Keep your social presence consistent, active, and engaging across platforms without managing it alone.',
    subheadline: 'Stay consistent without having to manage everything yourself.',
    description:
      'End-to-end social channel execution—from content calendars and copywriting to scheduling, publishing, and ongoing optimization so your brand shows up reliably every week.',
    includes: [
      'Content planning & calendars',
      'Content creation & formatting',
      'Captions & messaging',
      'Scheduling & publishing',
      'Social media profile optimization',
      'Consistent cross-channel presence',
    ],
    idealFor: [
      'Growing brands struggling to post consistently every week',
      'Founders who want cohesive Instagram, TikTok, Facebook, and LinkedIn feeds',
      'Online sellers looking to turn social visitors into store traffic',
    ],
    outcomes: [
      'Reliable weekly publishing calendar mapped to your offers',
      'Cohesive visual grid, sharp captions, and clear profile positioning',
      'Hours saved every week while keeping your brand active and visible',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Channel Audit',
        description:
          'Review profiles, messaging, bios, links, and past content performance.',
      },
      {
        step: '02',
        title: 'Monthly Calendar',
        description:
          'Plan structured weekly content pillars, Reels, carousels, and campaign dates.',
      },
      {
        step: '03',
        title: 'Production & Copy',
        description:
          'Design visuals, format short-form clips, and write conversion-aware captions.',
      },
      {
        step: '04',
        title: 'Publish & Refine',
        description:
          'Schedule posts consistently and adjust angles based on audience engagement.',
      },
    ],
    reviewMatchKeywords: ['Social Media Management', 'AI Video Ads & Reels'],
    ctaLabel: 'Manage My Socials',
    contactOption: 'Social Media Management',
    imagePath: '/src/assets/images/hero_people_social_media_1795468183781.jpg',
    imageAlt:
      'Two social media strategists collaborating in a modern studio beside a visual campaign storyboard while reviewing a live social feed on a smartphone',
  },
  {
    id: 'store-setup-fixes',
    number: '03',
    title: 'Store Setup & Fixes for Online Sellers',
    shortTitle: 'Store Setup & Fixes',
    shortMeta: 'Shopify · Stan · Gumroad',
    previewDescription:
      'Launch or repair your online store across Shopify, Stan Store, Gumroad, WooCommerce, BigCommerce, and more.',
    subheadline:
      'Complete storefront setup and technical fixes for online sellers across major e-commerce platforms.',
    description:
      'Whether you are launching a new storefront from scratch or fixing issues hurting your current sales, AstroCore configures, repairs, and optimizes online stores for physical and digital sellers.',
    platforms: [...ECOMMERCE_PLATFORMS],
    includes: [
      'Full store setup & launch configuration',
      'Product listings & digital product delivery',
      'Broken links & navigation fixes',
      'Mobile responsiveness & layout repairs',
      'Checkout, cart & user experience fixes',
      'Conversion-focused storefront optimization',
    ],
    idealFor: [
      'Physical product sellers launching or fixing Shopify, WooCommerce, or BigCommerce stores',
      'Creators and educators selling digital products on Stan Store or Gumroad',
      'Store owners losing mobile sales to broken layouts, slow pages, or checkout friction',
    ],
    outcomes: [
      'Clean, trustworthy storefront architecture across desktop and mobile',
      'Zero broken collection links, layout overlaps, or checkout roadblocks',
      'Streamlined product pages and purchase flows engineered to convert',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Store Diagnostic',
        description:
          'Audit navigation, mobile layouts, product setup, apps, and checkout flows.',
      },
      {
        step: '02',
        title: 'Build or Repair',
        description:
          'Configure themes, products, digital delivery, payment links, and fix bugs.',
      },
      {
        step: '03',
        title: 'Mobile & Checkout QA',
        description:
          'Test every button, cart state, and mobile viewport end-to-end before launch.',
      },
      {
        step: '04',
        title: 'Conversion Polish',
        description:
          'Optimize product clarity, trust signals, and store speed for ready-to-buy shoppers.',
      },
    ],
    reviewMatchKeywords: [
      'Store Setup & Fixes',
      'Stan Store & Gumroad Setup',
      'WooCommerce Store Fixes',
      'BigCommerce & SEO Setup',
    ],
    ctaLabel: 'Set Up or Fix My Store',
    contactOption: 'Store Setup and Fixes for Online Sellers',
    imagePath: '/src/assets/images/hero_people_store_setup_v2_1795468210575.jpg',
    imageAlt:
      'E-commerce store founder and retail launch specialist preparing branded product packaging and reviewing live storefront orders on a tablet in a studio loft',
  },
  {
    id: 'google-visibility',
    number: '04',
    title: 'Google Visibility: SEO, AEO & GEO Setup',
    shortTitle: 'SEO, AEO & GEO Setup',
    shortMeta: 'SEO · AEO · GEO',
    previewDescription:
      'Get found across Google Search, direct answer engines, and AI-powered discovery platforms.',
    subheadline:
      'Structured search visibility engineered for Google rankings, answer engines, and AI recommendations.',
    description:
      'Modern buyers search across Google results, direct Q&A snippets, and generative AI tools. We configure your site structure, technical SEO, answer clarity, and entity signals so your business gets discovered everywhere.',
    includes: [
      'Technical & on-page Google SEO setup',
      'Keyword & local search visibility strategy',
      'AEO question-focused & FAQ structuring',
      'GEO entity clarity & brand authority',
      'Helpful structured content & schema readiness',
      'Search performance & indexing optimization',
    ],
    idealFor: [
      'Businesses invisible on Google for the services and products they sell',
      'Online stores and agencies preparing for AI Overviews and generative answers',
      'Brands that want structured SEO, AEO, and GEO configured together cleanly',
    ],
    outcomes: [
      'Clean technical indexing, metadata, and search-aligned page hierarchy',
      'Question-ready content built to surface in direct answer snippets (AEO)',
      'Clear brand entity signals that help AI search engines cite and recommend you (GEO)',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Visibility Audit',
        description:
          'Analyze current Google indexing, technical gaps, keywords, and entity clarity.',
      },
      {
        step: '02',
        title: 'SEO Foundation',
        description:
          'Optimize site architecture, headings, internal links, metadata, and technical signals.',
      },
      {
        step: '03',
        title: 'AEO & GEO Layer',
        description:
          'Structure direct-answer sections, FAQs, schema readiness, and authoritative brand signals.',
      },
      {
        step: '04',
        title: 'Measure & Expand',
        description:
          'Track search impressions, indexing health, and expand high-intent visibility pages.',
      },
    ],
    reviewMatchKeywords: [
      'Google Visibility (SEO, AEO & GEO)',
      'BigCommerce & SEO Setup',
    ],
    ctaLabel: 'Improve My Visibility',
    contactOption: 'Google Visibility: SEO, AEO and GEO Setup',
  },
  {
    id: 'website-app-design',
    number: '05',
    title: 'Website & App Design',
    shortTitle: 'Website & App Design',
    shortMeta: 'Websites · App UI/UX',
    previewDescription:
      'Modern, conversion-focused websites and digital app interfaces built for clarity, speed, and trust.',
    subheadline:
      'Purposeful website and application design that turns visitors into customers.',
    description:
      'From high-converting business websites to intuitive web and mobile app interfaces, AstroCore designs clean, responsive digital experiences built around clear navigation and user action.',
    includes: [
      'Custom business & landing page design',
      'Web & mobile app UI/UX design',
      'Responsive desktop & mobile layouts',
      'Clear information hierarchy & user flows',
      'Conversion-focused page architecture',
      'Modern design systems & brand consistency',
    ],
    idealFor: [
      'Businesses ready to upgrade an outdated or low-converting website',
      'Product founders designing a clean web app or mobile app experience',
      'Growing brands seeking a cohesive, fast, trustworthy digital flagship',
    ],
    outcomes: [
      'Clear messaging hierarchy so visitors understand your offer in seconds',
      'Polished responsive layouts engineered for both desktop and mobile users',
      'Scalable design systems that keep pages, components, and apps consistent',
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Discovery & Sitemap',
        description:
          'Align on audience goals, core pages, conversion actions, and user journeys.',
      },
      {
        step: '02',
        title: 'Wireframes & UX',
        description:
          'Structure layouts, navigation flows, and responsive screen hierarchy.',
      },
      {
        step: '03',
        title: 'Visual UI Design',
        description:
          'Craft high-fidelity desktop and mobile interfaces with a cohesive design system.',
      },
      {
        step: '04',
        title: 'Build & Launch',
        description:
          'Deliver production-ready pages and interfaces verified across devices.',
      },
    ],
    reviewMatchKeywords: ['Website & App Design'],
    ctaLabel: 'Design My Site or App',
    contactOption: 'Website and App Design',
    imagePath: '/src/assets/images/hero_people_web_coding_1795468534941.jpg',
    imageAlt:
      'Web designer and developer collaborating in a studio while coding a website and reviewing the live site layout across dual monitors',
  },
];

export const WEBSITE_PAST_WORKS: WebsitePastWork[] = [
  {
    id: 'canyons-church',
    title: 'Canyons Church',
    clientType: 'Community & Nonprofit Website',
    deliverables: 'Custom Website Design · Visitor Journey · Online Community',
    summary:
      'Welcoming multi-section church website built around clear first-time visitor planning, online attendance access, sermon discovery, and direct community connection.',
    imagePath:
      '/assets/aistudio/Home-Canyons-Church-11-24-2026_05_06_PM_2afeab52.png',
    imageAlt:
      'Full-page website design for Canyons Church featuring hero banner, mission overview, online church section, sermon links, and contact form',
  },
  {
    id: 'gurulab-education',
    title: 'GuruLab',
    clientType: 'Online Education Platform',
    deliverables: 'Landing Page Architecture · Course Overview · Conversion UI',
    summary:
      'High-converting online tutoring website highlighting curriculum designers, student and parent testimonials, class package pricing, tutor profiles, and interactive lesson previews.',
    imagePath:
      '/assets/aistudio/screencapture-mygurulab-2026-11-24-17_01_42_aeb8ae0f.png',
    imageAlt:
      'Full-page website design for GuruLab online English education platform featuring hero section, curriculum designers, student reviews, pricing package, and interactive class preview',
  },
  {
    id: 'joy-family-assistant',
    title: 'Joy — AI Family Assistant',
    clientType: 'Consumer AI & Parenting Platform',
    deliverables: 'Product Landing Page · Interactive UI · Expert Showcase',
    summary:
      'Editorial product website for an SMS-based AI family assistant featuring real parent prompt showcases, certified parenting expert profiles, FAQ accordion, and invite-request flows.',
    imagePath:
      '/assets/aistudio/AI-Assistant-for-Parents-Families-_-Joy-11-24-2026_05_00_PM_ac4700b9.png',
    imageAlt:
      'Full-page website design for Joy AI family assistant featuring hero messaging, SMS preview, real parent prompts, parenting experts, and FAQ section',
  },
  {
    id: 'yazam-3-0',
    title: 'Yazam 3.0',
    clientType: 'Executive Entrepreneurship Program',
    deliverables: 'RTL Hebrew Website · Program Architecture · Lead Capture',
    summary:
      'Dark-mode RTL Hebrew landing page for a 1-on-1 entrepreneurship mentoring program featuring structured curriculum milestones, founder bio, pricing breakdown, and lead intake.',
    imagePath: '/assets/aistudio/___-3-0-11-24-2026_04_59_PM_cc0f0c94.png',
    imageAlt:
      'Full-page dark-mode Hebrew RTL website design for Yazam 3.0 entrepreneurship mentoring program featuring hero, program phases, pricing, FAQs, and contact form',
  },
  {
    id: 'civan-lasers',
    title: 'Civan Lasers',
    clientType: 'Industrial Laser Technology',
    deliverables: 'B2B Corporate Website · Industry Showcases · Case Studies',
    summary:
      'High-impact industrial B2B website for Dynamic Beam Laser systems showcasing technical solutions, target industries, shipbuilding and wind tower case studies, and application evaluation.',
    imagePath:
      '/assets/aistudio/HOME-Civan-Lasers-11-24-2026_04_58_PM_46c531b3.png',
    imageAlt:
      'Full-page corporate website design for Civan Lasers featuring dynamic beam laser hero, welding solutions, industries, success stories, and latest news',
  },
  {
    id: 'body-balance-works',
    title: 'Body Balance Works',
    clientType: 'Physiotherapy & Pilates Studio',
    deliverables: 'Local Clinic Website · Service Flows · Booking Conversion',
    summary:
      'Conversion-focused healthcare studio website for a Wellesbourne physiotherapy and Pilates practice featuring treatment pathways, a 3-step patient journey, client reviews, and FAQs.',
    imagePath:
      '/assets/aistudio/Physiotherapy-Wellesbourne-Body-Balance-Works-11-24-2026_05_01_PM_3b79b853.png',
    imageAlt:
      'Full-page website design for Body Balance Works Physiotherapy and Pilates Studio in Wellesbourne featuring hero, clinical services, three-step journey, reviews, and FAQs',
  },
  {
    id: 'agoo-family-photography',
    title: 'Agoo Family Photography',
    clientType: 'Photography Studio & Portfolio',
    deliverables: 'Editorial Portfolio · Package Showcase · Session Booking',
    summary:
      'Warm editorial website for a Metro Detroit newborn, maternity, and family photography studio featuring gallery showcases, story highlights, studio bio, FAQs, and session booking.',
    imagePath:
      '/assets/aistudio/screencapture-agoofamilyphotography-2026-11-24-17_10_48_60fc3e39.png',
    imageAlt:
      'Full-page website design for Agoo Family Photography featuring editorial hero slider, family portrait galleries, owner story, FAQs, client reviews, and booking call to action',
  },
  {
    id: 'big-dog-ranch-rescue',
    title: 'Big Dog Ranch Rescue',
    clientType: 'Nonprofit Animal Rescue',
    deliverables: 'Nonprofit Website · Adoption Discovery · Donation Flows',
    summary:
      'Mission-driven website for the largest cage-free, no-kill dog rescue in the U.S. featuring live impact metrics, training programs, adoptable dog spotlights, fundraising store, and donations.',
    imagePath:
      '/assets/aistudio/Big-Dog-Ranch-Rescue-Largest-Cage-Free-NO-KILL-dog-rescue-in-the-U-S--11-24-2026_05_08_PM_d5d7c8a2.png',
    imageAlt:
      'Full-page nonprofit website design for Big Dog Ranch Rescue featuring mission hero, impact counters, rescue video story, adoption showcase, and donation calls to action',
  },
];

export const VIDEO_PAST_WORKS: VideoPastWork[] = [
  {
    id: 'local-service-ai-commercials',
    title: 'Local Service AI Commercials',
    category: 'AI Spokesperson Video Ads',
    duration: '0:24',
    deliverables: 'AI Spokesperson · Multi-Industry Spots · Direct Booking CTA',
    summary:
      'High-impact AI-generated commercial vignettes built for real estate, plumbing, and home cleaning businesses—combining lifelike presenters, branded uniforms, and direct booking calls to action.',
    videoPath: '/assets/aistudio/Motion_nija_ad_da048cc2.mp4',
    posterPath: '/assets/aistudio/posters/motion_ninja_poster.jpg',
    posterAlt:
      'Preview frame of AI spokesperson holding house keys poolside for a luxury real estate and local service commercial video ad',
  },
  {
    id: 'koala-insulation-promo',
    title: 'Koala Insulation — Tax Credit Ad',
    category: 'Direct-Response Promotional Video',
    duration: '1:05',
    deliverables: 'Voiceover Script · Kinetic Captions · 3D & Web Showcase',
    summary:
      'Direct-response homeowner promotional commercial explaining Inflation Reduction Act energy-efficiency tax credits and rebates, pairing narration with motion graphics, website walkthrough, and call-to-action cards.',
    videoPath: '/assets/aistudio/Attention_Final_1_d5e9bc67.mp4',
    posterPath: '/assets/aistudio/posters/koala_insulation_poster.jpg',
    posterAlt:
      'Preview frame of Koala Insulation promotional video ad featuring a residential home with Attention Homeowners headline',
  },
  {
    id: 'fitone-app-promo',
    title: 'FitOne — Mobile App Commercial',
    category: 'Product & App Promotional Video',
    duration: '1:33',
    deliverables: 'App UI Mockups · Dynamic Typography · Store Download CTA',
    summary:
      'Full-length promotional video for the FitOne fitness platform blending live mobile interface demos, workout and meal-planning highlights, expert coaching segments, and App Store and Google Play end cards.',
    videoPath: '/assets/aistudio/FitOne_03__1___1___1__0f03c9cc.mp4',
    posterPath: '/assets/aistudio/posters/fitone_app_poster.jpg',
    posterAlt:
      'Preview frame of FitOne mobile app promotional video showing smartphone workout levels interface over a gym training scene',
  },
  {
    id: 'fitnessinspo-store-ad',
    title: 'FitnessInspo — Activewear Brand Ad',
    category: 'E-Commerce Promotional Video',
    duration: '0:32',
    deliverables: 'Apparel Showcase · Storefront Walkthrough · Shop Now CTA',
    summary:
      'Fast-paced e-commerce promotional commercial for FitnessInspo activewear highlighting apparel collections, training footage, live online store browsing, and a conversion-driven Shop Now finale.',
    videoPath: '/assets/aistudio/Fitnessinspo_Revised_fb0d6e23.mp4',
    posterPath: '/assets/aistudio/posters/fitnessinspo_store_poster.jpg',
    posterAlt:
      'Preview frame of FitnessInspo activewear promotional video showcasing graphic fitness apparel collage and brand messaging',
  },
];

export interface GoogleReview {
  id: string;
  author: string;
  role: string;
  avatarPath: string;
  rating: number;
  timeframe: string;
  service: string;
  quote: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'Hannah Brooks',
    role: 'Founder, Vella Skincare',
    avatarPath: '/src/assets/images/avatar_hannah_brooks_1795467487885.jpg',
    rating: 5,
    timeframe: '2 weeks ago',
    service: 'AI Video Ads & Promotional Videos',
    quote:
      'AstroCore turned our product lineup into polished AI promotional video ads in days without booking a studio shoot. Our paid ad click-through rate climbed immediately after launch.',
  },
  {
    id: 'rev-2',
    author: 'Marcus Bennett',
    role: 'Owner, Northline Coffee Roasters',
    avatarPath: '/src/assets/images/avatar_marcus_bennett_1795467488692.jpg',
    rating: 5,
    timeframe: '3 weeks ago',
    service: 'Store Setup & Fixes',
    quote:
      'Our Shopify mobile checkout had broken collection links and layout glitches we could not diagnose. AstroCore fixed every issue cleanly and sped up the whole buying flow.',
  },
  {
    id: 'rev-3',
    author: 'Nadia Okafor',
    role: 'Creator & Educator, Studio Nadia',
    avatarPath: '/src/assets/images/avatar_nadia_okafor_1795467489135.jpg',
    rating: 5,
    timeframe: '1 month ago',
    service: 'Stan Store & Gumroad Setup',
    quote:
      'They set up my Stan Store and Gumroad digital product bundles from scratch, organized the checkout flow, and made everything look cohesive on mobile.',
  },
  {
    id: 'rev-4',
    author: 'Daniel Park',
    role: 'Director, Harbor Home Supply',
    avatarPath: '/src/assets/images/avatar_daniel_park_1795467488726.jpg',
    rating: 5,
    timeframe: '1 month ago',
    service: 'Google Visibility (SEO, AEO & GEO)',
    quote:
      'Working with AstroCore on our SEO, AEO, and GEO structure finally got our catalog showing up in Google answer snippets and AI search recommendations.',
  },
  {
    id: 'rev-5',
    author: 'Claire Henderson',
    role: 'Co-Founder, Atelier Forma',
    avatarPath: '/src/assets/images/avatar_claire_henderson_1795467488492.jpg',
    rating: 5,
    timeframe: '2 months ago',
    service: 'Website & App Design',
    quote:
      'Our redesigned website feels modern, fast, and effortless to navigate. Visitors immediately understand what we offer and our inquiry rate went up within the first month.',
  },
  {
    id: 'rev-6',
    author: 'Toby Alvarez',
    role: 'Founder, Kinfolk Athletics',
    avatarPath: '/src/assets/images/avatar_toby_alvarez_1795467487984.jpg',
    rating: 5,
    timeframe: '2 months ago',
    service: 'Social Media Management',
    quote:
      'Before AstroCore, our posting schedule was completely inconsistent. Now our Reels, captions, and weekly content calendar run like clockwork without pulling me away from operations.',
  },
  {
    id: 'rev-7',
    author: 'Priya Nair',
    role: 'Managing Partner, Cedar & Loom',
    avatarPath: '/src/assets/images/avatar_priya_nair_1795467488693.jpg',
    rating: 5,
    timeframe: '3 months ago',
    service: 'WooCommerce Store Fixes',
    quote:
      'AstroCore cleaned up our WooCommerce navigation, repaired mobile product gallery bugs, and reorganized our category pages. Customers actually stay and browse now.',
  },
  {
    id: 'rev-8',
    author: 'Samuel Adeyemi',
    role: 'Founder, CoreFit Digital',
    avatarPath: '/src/assets/images/avatar_samuel_adeyemi_1795467489302.jpg',
    rating: 5,
    timeframe: '3 months ago',
    service: 'Website & App Design',
    quote:
      'They designed both our landing page and companion web app interface with a clean, consistent system. Communication was clear from discovery through handoff.',
  },
  {
    id: 'rev-9',
    author: 'Rachel Zimmerman',
    role: 'Owner, Brightleaf Botanicals',
    avatarPath: '/src/assets/images/avatar_rachel_zimmerman_1795467487984.jpg',
    rating: 5,
    timeframe: '4 months ago',
    service: 'BigCommerce & SEO Setup',
    quote:
      'Getting our BigCommerce store optimized alongside technical Google SEO in one place saved us from juggling multiple freelancers. Practical work and real attention to detail.',
  },
  {
    id: 'rev-10',
    author: 'David Chen',
    role: 'Founder, Apex Audio Gear',
    avatarPath: '/src/assets/images/avatar_david_chen_1795467488197.jpg',
    rating: 5,
    timeframe: '4 months ago',
    service: 'AI Video Ads & Promotional Videos',
    quote:
      'The promotional commercials and AI video ads AstroCore produced looked broadcast-ready, stayed on brand, and gave our product launch campaign the momentum we needed.',
  },
];

export const VISIBILITY_PILLARS: VisibilityPillar[] = [
  {
    id: 'seo',
    code: 'SEO',
    fullName: 'Search Engine Optimization',
    outcomeLabel: 'Search Results',
    summary:
      'Help your business appear when people search for the products, services, and information you offer.',
    description:
      'Search Engine Optimization strengthens your website structure, technical health, and content alignment so customers actively looking on Google can find your business first.',
    areas: [
      'Website optimization',
      'Keyword strategy',
      'Content optimization',
      'Technical SEO',
      'On-page SEO',
      'Local visibility',
      'Search performance improvements',
    ],
  },
  {
    id: 'aeo',
    code: 'AEO',
    fullName: 'Answer Engine Optimization',
    outcomeLabel: 'Direct Answers',
    summary:
      'Optimize content so search engines and answer-focused platforms can understand your expertise and surface clear answers.',
    description:
      'Answer Engine Optimization structures your business information around real customer questions, enabling search engines and voice/answer interfaces to extract direct, accurate responses.',
    areas: [
      'Question-focused content',
      'Structured information',
      'Clear answers',
      'Content organization',
      'Search intent optimization',
      'FAQ optimization',
    ],
  },
  {
    id: 'geo',
    code: 'GEO',
    fullName: 'Generative Engine Optimization',
    outcomeLabel: 'AI Recommendations & Generative Results',
    summary:
      'Optimize your online presence for visibility within AI-generated answers and generative search experiences.',
    description:
      'Generative Engine Optimization reinforces entity clarity, authoritative brand signals, and structured digital presence so AI discovery systems understand, cite, and recommend your business.',
    areas: [
      'AI-search visibility',
      'Brand information',
      'Content authority',
      'Entity understanding',
      'Helpful structured content',
      'Digital presence optimization',
    ],
  },
];

export const WHY_ASTROCORE = [
  {
    title: 'AI-Powered',
    description:
      'Use modern AI technology to create and optimize digital content efficiently.',
  },
  {
    title: 'Growth-Focused',
    description:
      'Every service is designed around visibility, engagement, and business growth.',
  },
  {
    title: 'One Digital Partner',
    description:
      'Video ads, social media, store setup, web & app design, and search visibility in one place.',
  },
  {
    title: 'Built for Modern Search',
    description:
      'Prepare your business for traditional Google search and emerging AI-powered discovery.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Understand your business, audience, goals, and current digital presence.',
  },
  {
    step: '02',
    title: 'Build',
    description:
      'Create the content, storefronts, designs, and visibility systems your business needs.',
  },
  {
    step: '03',
    title: 'Launch',
    description:
      'Put your new content, store setup, and digital improvements into action.',
  },
  {
    step: '04',
    title: 'Grow',
    description:
      'Continue optimizing your digital presence as your business evolves.',
  },
];

export const ABOUT_MISSION_FOCUS = [
  'Better digital presence',
  'Better content',
  'Better visibility',
  'Better customer experiences',
  'Smarter use of AI',
  'Sustainable digital growth',
];

export const ABOUT_VALUES = [
  {
    title: 'Clarity',
    description: "Digital marketing shouldn't be confusing.",
  },
  {
    title: 'Innovation',
    description: 'Use modern technology to work smarter.',
  },
  {
    title: 'Visibility',
    description: 'Great businesses need to be discoverable.',
  },
  {
    title: 'Consistency',
    description: 'Growth comes from consistent digital execution.',
  },
  {
    title: 'Results',
    description: 'Every project should have a clear purpose.',
  },
];

export const SERVICE_NEEDED_OPTIONS = [
  'AI Video Ads & Promotional Videos',
  'Social Media Management',
  'Store Setup and Fixes for Online Sellers',
  'Google Visibility: SEO, AEO and GEO Setup',
  'Website and App Design',
  'Not Sure — I Need Guidance',
] as const;

export const BUDGET_RANGE_OPTIONS = [
  'Under $1,000',
  '$1,000 – $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
  'Not Sure Yet',
] as const;

export const CONTACT_METHOD_OPTIONS = [
  'Email',
  'Phone Call',
  'WhatsApp / Messaging',
  'Video Consultation',
] as const;
