/* ==========================================================================
   Portfolio Interactions, Case Study Modal & Filtering
   ========================================================================== */

document.documentElement.classList.remove('no-js');

/* ==========================================================================
   Theme Toggle — dark (default) <-> light, remembered in localStorage
   ========================================================================== */
const THEME_KEY = 'fj-theme';
const themeToggleBtn = document.getElementById('theme-toggle');

const applyTheme = (theme) => {
  const isLight = theme === 'light';
  const root = document.documentElement;

  if (isLight) root.setAttribute('data-theme', 'light');
  else root.removeAttribute('data-theme');

  if (themeToggleBtn) {
    const label = isLight ? 'Switch to dark theme' : 'Switch to light theme';
    themeToggleBtn.setAttribute('aria-pressed', String(isLight));
    themeToggleBtn.setAttribute('aria-label', label);
    themeToggleBtn.setAttribute('title', label);
  }

  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (err) {
    /* storage unavailable (private mode) — theme still applies for this page */
  }
};

let storedTheme = 'dark';
try {
  storedTheme = localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
} catch (err) {
  storedTheme = 'dark';
}
applyTheme(storedTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
  });
}

const CASE_STUDIES = {
  'healthcare-web': {
    live: 'https://www.healthcareinternational.in/',
    title: 'Healthcare Website & Landing Page Design',
    category: 'UI/UX & Web',
    year: 'Selected Project',
    subtitle: 'Structured website and landing-page experiences for healthcare and service-focused clients.',
    image: 'assets/uiux-healthcare.jpg',
    isFullPage: true,
    client: 'Healthcare & Service Clients',
    role: 'UI/UX Designer',
    deliverables: 'Figma, Wireframing, Interactive Prototypes, Responsive Web',
    overview:
      'Planned page hierarchy, content sections, calls to action, navigation patterns, and visual components to make key medical and service information effortless to discover.',
    outcome:
      'Translated design concepts into interactive Figma prototypes with consistent typography, spacing, and visual hierarchy to communicate intended user flows clearly.'
  },
  'dermatology-clinic': {
    live: 'https://drroshniskinclinic.com/',
    title: 'Dermatology Clinic Digital Experience',
    category: 'UI/UX & Web',
    year: 'Selected Project',
    subtitle: 'Accessible clinic website concept centered on clear service presentation and conversion-oriented journeys.',
    image: 'assets/uiux-dermatology.jpg',
    isFullPage: true,
    client: 'Healthcare / Dermatology',
    role: 'UI/UX & Information Architect',
    deliverables: 'Information Architecture, Visual Direction, Interactive Prototype',
    overview:
      'Organized complex clinic treatments into intuitive sections so visitors can quickly understand services, navigate the site, and reach relevant booking or inquiry actions.',
    outcome:
      'Developed a clean, modern healthcare visual direction and interactive prototype demonstrating the complete experience from key entry points through primary user actions.'
  },
  'musical-school': {
    live: 'https://www.rmmusicstudios.net/',
    title: 'Musical School Website Experience',
    category: 'UI/UX & Web',
    year: 'Selected Project',
    subtitle: 'Modern website concept with structured course communication and intuitive navigation.',
    image: 'assets/uiux-music-school.jpg',
    isFullPage: true,
    client: 'Education / Music Academy',
    role: 'Web & UI/UX Designer',
    deliverables: 'Web Design, Responsive Layouts, Interactive Prototype',
    overview:
      'Designed page sections to communicate courses, schedules, and key actions clearly while maintaining a consistent, visually engaging layout system.',
    outcome:
      'Focused on responsive-friendly structure, clear visual hierarchy, and smooth interaction flow, packaged into an interactive prototype for stakeholder presentation.'
  },
  'forest-resort': {
    live: 'https://thewhisperingforest.in/',
    title: 'The Whispering Forest — Farmland & Resorts',
    category: 'UI/UX & Web',
    year: 'Selected Project',
    subtitle: 'Eco-resort and managed farmland web experience showcasing masterplans, site maps, and clubhouse living.',
    image: 'assets/uiux-forest-resort.jpg',
    isFullPage: true,
    client: 'Real Estate & Hospitality',
    role: 'UI/UX & Web Designer',
    deliverables: 'Web Design, Landing Page Architecture, Responsive UI',
    overview:
      'Structured a comprehensive scrolling experience covering vision, site highlights, interactive location maps, image galleries, plot profiles, and clubhouse amenities.',
    outcome:
      'Paired earth-toned visual storytelling with clear architectural sections and inquiry calls to action to drive site-visit bookings and investor trust.'
  },
  'graphic-casa-di-gelatos': {
    title: 'Casa Di Gelatos — Social & Brand Creatives',
    category: 'Graphic Design',
    year: '3 Creatives',
    subtitle: 'Artisanal dessert and gelato campaign visuals designed for appetite appeal and brand recall.',
    image: 'assets/portfolio/graphic/Casa Di Gelatos/01.jpg',
    gallery: [
      'assets/portfolio/graphic/Casa Di Gelatos/01.jpg',
      'assets/portfolio/graphic/Casa Di Gelatos/02.jpg',
      'assets/portfolio/graphic/Casa Di Gelatos/03.jpg'
    ],
    client: 'Casa Di Gelatos',
    role: 'Graphic & Social Media Designer',
    deliverables: 'Adobe Photoshop, Social Campaign Creatives, Visual Direction',
    overview:
      'Crafted rich, food-focused social media creatives highlighting signature gelato flavors with clean typography and cohesive color grading.',
    outcome:
      'Delivered a consistent 3-part social visual series tailored for Instagram engagement and seasonal brand promotions.'
  },
  'graphic-ecoline': {
    title: 'Ecoline Clothing — Apparel & Accessories',
    category: 'Graphic Design',
    year: 'Selected Project',
    subtitle: 'E-commerce product banners, Valentine’s campaign drops, and Luxe Edition accessory creatives.',
    image: 'assets/portfolio/graphic/ecoline clothing/Collared T-Shirt 1.png',
    gallery: [
      'assets/portfolio/graphic/ecoline clothing/Collared T-Shirt 1.png',
      'assets/portfolio/graphic/ecoline clothing/Couple Valentine\'s 3.png',
      'assets/portfolio/graphic/ecoline clothing/Men\'s Valentine\u2019s 2.png',
      'assets/portfolio/graphic/ecoline clothing/Womens\'s Valentine\'s 1.png',
      'assets/portfolio/graphic/ecoline clothing/Quilted Jacket - Men 1 - Ecoline.png',
      'assets/portfolio/graphic/ecoline clothing/Quilted Jacket - Women 3 - Ecoline.png',
      'assets/portfolio/graphic/ecoline clothing/Sweetheart Top with tie Up Bow 2.png',
      'assets/portfolio/graphic/ecoline clothing/Women\'s Cotton Dual Neck Tank Top 2.png',
      'assets/portfolio/graphic/ecoline clothing/Vegan Leather based Adjustable Crossbody Sling Bag - Luxe Edition 5.png',
      'assets/portfolio/graphic/ecoline clothing/Vegan Leather based Laptop Bag - Luxe Edition 3.png',
      'assets/portfolio/graphic/ecoline clothing/Vegan Leather based Statement Floral Office Totes - Luxe Edition 6.png'
    ],
    client: 'Ecoline Clothing',
    role: 'Graphic & E-Commerce Designer',
    deliverables: 'Product Launch Graphics, Seasonal Campaigns, Storefront Visuals',
    overview:
      'Designed a product and campaign creative suite covering apparel drops, Valentine’s specials, and vegan leather accessories.',
    outcome:
      'Unified product storytelling across social feeds and catalog listings with crisp typography and lifestyle framing.'
  },
  'graphic-evara': {
    title: 'Evara — Brand Campaign Suite',
    category: 'Graphic Design',
    year: '10 Creatives',
    subtitle: 'Cohesive 10-post brand campaign combining editorial layout, product focus, and clean hierarchy.',
    image: 'assets/portfolio/graphic/evara/03.jpg',
    gallery: [
      'assets/portfolio/graphic/evara/03.jpg',
      'assets/portfolio/graphic/evara/07.jpg',
      'assets/portfolio/graphic/evara/52368261.jpg',
      'assets/portfolio/graphic/evara/52368262.jpg',
      'assets/portfolio/graphic/evara/52368263.jpg',
      'assets/portfolio/graphic/evara/52368264.jpg',
      'assets/portfolio/graphic/evara/52368265.jpg',
      'assets/portfolio/graphic/evara/52368266.jpg',
      'assets/portfolio/graphic/evara/52368267.jpg',
      'assets/portfolio/graphic/evara/52368268.jpg'
    ],
    client: 'Evara',
    role: 'Visual & Graphic Designer',
    deliverables: 'Social Media Grid, Campaign Creatives, Brand Consistency',
    overview:
      'Built a 10-asset visual campaign balancing minimal typography, warm lighting, and clear product positioning.',
    outcome:
      'Established a recognizable feed aesthetic ready for paid social and organic brand awareness.'
  },
  'graphic-mak-home': {
    title: 'MAK Home — Interiors & Lifestyle',
    category: 'Graphic Design',
    year: '4 Creatives',
    subtitle: 'Carousel and social post designs crafted for modern home and interior collections.',
    image: 'assets/portfolio/graphic/MAK Home/01.png',
    gallery: [
      'assets/portfolio/graphic/MAK Home/01.png',
      'assets/portfolio/graphic/MAK Home/02.png',
      'assets/portfolio/graphic/MAK Home/Carousal 06.jpg',
      'assets/portfolio/graphic/MAK Home/post 02.png'
    ],
    client: 'MAK Home',
    role: 'Graphic Designer',
    deliverables: 'Instagram Carousels, Social Posts, Adobe Photoshop',
    overview:
      'Designed clean interior showcase posts and carousel slides emphasizing spatial warmth, material detail, and brand elegance.',
    outcome:
      'Provided ready-to-publish social assets built for high save and share rates.'
  },
  'graphic-recharge-kit': {
    title: 'Recharge Kit — Product & Social Series',
    category: 'Graphic Design',
    year: '14 Creatives',
    subtitle: 'High-energy 14-piece digital campaign highlighting benefits, usage, and product packaging.',
    image: 'assets/portfolio/graphic/recharge kit/73289428.jpg',
    gallery: [
      'assets/portfolio/graphic/recharge kit/73289428.jpg',
      'assets/portfolio/graphic/recharge kit/73289429.jpg',
      'assets/portfolio/graphic/recharge kit/73289430.jpg',
      'assets/portfolio/graphic/recharge kit/73289431.jpg',
      'assets/portfolio/graphic/recharge kit/73289432.jpg',
      'assets/portfolio/graphic/recharge kit/73289433.jpg',
      'assets/portfolio/graphic/recharge kit/73289434.jpg',
      'assets/portfolio/graphic/recharge kit/73289435.jpg',
      'assets/portfolio/graphic/recharge kit/73289436.jpg',
      'assets/portfolio/graphic/recharge kit/73289437.jpg',
      'assets/portfolio/graphic/recharge kit/73289438.jpg',
      'assets/portfolio/graphic/recharge kit/73289439.jpg',
      'assets/portfolio/graphic/recharge kit/73289440.jpg',
      'assets/portfolio/graphic/recharge kit/73289441.jpg'
    ],
    client: 'Recharge Kit',
    role: 'Campaign & Graphic Designer',
    deliverables: '14-Asset Social Campaign, Ad Creatives, Product Highlights',
    overview:
      'Produced a 14-creative performance marketing and social media set designed to communicate product value at a glance.',
    outcome:
      'Maintained visual punch and scannable callouts across every ad variation.'
  },
  'graphic-revaya': {
    title: 'Revaya — E-Commerce & Promo Banners',
    category: 'Graphic Design',
    year: '16 Creatives',
    subtitle: 'Full-funnel promotional suite including desktop/mobile banners, BOGO offers, and social posts.',
    image: 'assets/portfolio/graphic/revaya/BOGO banner (desktop).jpg',
    gallery: [
      'assets/portfolio/graphic/revaya/BOGO banner (desktop).jpg',
      'assets/portfolio/graphic/revaya/Anniversary banner (mobile).jpg',
      'assets/portfolio/graphic/revaya/09.jpg',
      'assets/portfolio/graphic/revaya/14.jpg',
      'assets/portfolio/graphic/revaya/25.jpg',
      'assets/portfolio/graphic/revaya/26.jpg',
      'assets/portfolio/graphic/revaya/27.jpg',
      'assets/portfolio/graphic/revaya/28.jpg',
      'assets/portfolio/graphic/revaya/1486.jpg',
      'assets/portfolio/graphic/revaya/1487.jpg',
      'assets/portfolio/graphic/revaya/1488.jpg',
      'assets/portfolio/graphic/revaya/1489.jpg',
      'assets/portfolio/graphic/revaya/1490.png',
      'assets/portfolio/graphic/revaya/1491.png',
      'assets/portfolio/graphic/revaya/1492.png',
      'assets/portfolio/graphic/revaya/square.png'
    ],
    client: 'Revaya',
    role: 'Brand & Performance Designer',
    deliverables: 'Web Banners, Mobile Promos, Social Creatives (16 Assets)',
    overview:
      'Developed responsive desktop and mobile promotional banners alongside 14 social campaign creatives for anniversary and BOGO launches.',
    outcome:
      'Delivered cohesive conversion-focused visuals across web storefront and social channels.'
  },
  'graphic-skill-masters': {
    title: 'Skill Masters — Education & Growth',
    category: 'Graphic Design',
    year: '5 Creatives',
    subtitle: 'Bold, structured graphics built for student engagement, course highlights, and brand announcements.',
    image: 'assets/portfolio/graphic/Skill Masters/01.jpg',
    gallery: [
      'assets/portfolio/graphic/Skill Masters/01.jpg',
      'assets/portfolio/graphic/Skill Masters/02.jpg',
      'assets/portfolio/graphic/Skill Masters/03.jpg',
      'assets/portfolio/graphic/Skill Masters/004+.jpg',
      'assets/portfolio/graphic/Skill Masters/brand new day.png'
    ],
    client: 'Skill Masters',
    role: 'Graphic Designer',
    deliverables: 'Social Media Graphics, Typography, Campaign Visuals',
    overview:
      'Designed clear, high-contrast educational campaign posts that communicate course value and calls to action immediately.',
    outcome:
      'Strengthened brand recognition across student-facing social announcements.'
  },
  'graphic-steel-pulse': {
    title: 'Steel Pulse — Fitness & Industrial Brand',
    category: 'Graphic Design',
    year: '8 Creatives',
    subtitle: 'High-impact typographic and dark-toned visual series crafted for strength and momentum.',
    image: 'assets/portfolio/graphic/steel pulse/Steel Pulse 8.jpg',
    gallery: [
      'assets/portfolio/graphic/steel pulse/Steel Pulse 8.jpg',
      'assets/portfolio/graphic/steel pulse/Steel Pulse 9.jpg',
      'assets/portfolio/graphic/steel pulse/17.jpg',
      'assets/portfolio/graphic/steel pulse/18.jpg',
      'assets/portfolio/graphic/steel pulse/19.jpg',
      'assets/portfolio/graphic/steel pulse/20.jpg',
      'assets/portfolio/graphic/steel pulse/21.jpg',
      'assets/portfolio/graphic/steel pulse/25.jpg'
    ],
    client: 'Steel Pulse',
    role: 'Visual & Graphic Designer',
    deliverables: 'Campaign Posters, Social Media Visuals (8 Assets)',
    overview:
      'Created an 8-part visual series combining bold kinetic typography, gritty textures, and high-contrast lighting.',
    outcome:
      'Built an unmistakable, energetic visual identity across all digital touchpoints.'
  },
  'graphic-tte-galaxy': {
    title: 'TTE Galaxy — Product & Retail Creatives',
    category: 'Graphic Design',
    year: '6 Creatives',
    subtitle: 'Clean product-centric banners and social creatives engineered for retail clarity.',
    image: 'assets/portfolio/graphic/TTE Galaxy/02.jpg',
    gallery: [
      'assets/portfolio/graphic/TTE Galaxy/02.jpg',
      'assets/portfolio/graphic/TTE Galaxy/04.jpg',
      'assets/portfolio/graphic/TTE Galaxy/10.jpg',
      'assets/portfolio/graphic/TTE Galaxy/B3.jpg',
      'assets/portfolio/graphic/TTE Galaxy/B4.jpg',
      'assets/portfolio/graphic/TTE Galaxy/CH3.jpg'
    ],
    client: 'TTE Galaxy',
    role: 'Graphic Designer',
    deliverables: 'Product Banners, Social Creatives (6 Assets)',
    overview:
      'Designed 6 product and promotional layouts balancing clear pricing/feature callouts with clean product staging.',
    outcome:
      'Ready-to-run retail visuals optimized for fast visual comprehension.'
  },
  'graphic-zavora': {
    title: 'Zavora — Furniture & Storefront Banners',
    category: 'Graphic Design',
    year: '10 Creatives',
    subtitle: 'Desktop hero banners and luxury furniture category visuals for chairs, coffee tables, and sideboards.',
    image: 'assets/portfolio/graphic/zavora/Banner 02 (Desktop).jpg',
    gallery: [
      'assets/portfolio/graphic/zavora/Banner 02 (Desktop).jpg',
      'assets/portfolio/graphic/zavora/Banner 04 (Desktop).jpg',
      'assets/portfolio/graphic/zavora/Banner 15.jpg',
      'assets/portfolio/graphic/zavora/Banner 16.jpg',
      'assets/portfolio/graphic/zavora/Banner 17.jpg',
      'assets/portfolio/graphic/zavora/Banner 18.jpg',
      'assets/portfolio/graphic/zavora/Banner 19.jpg',
      'assets/portfolio/graphic/zavora/Chair.jpg',
      'assets/portfolio/graphic/zavora/Coffee Table.jpg',
      'assets/portfolio/graphic/zavora/Sideboard.jpg'
    ],
    client: 'Zavora',
    role: 'E-Commerce & Brand Designer',
    deliverables: 'Desktop Web Banners, Category Cards, Editorial Layout',
    overview:
      'Crafted 10 storefront banners and category highlights showcasing minimalist furniture pieces with refined editorial typography.',
    outcome:
      'Elevated storefront presentation with cohesive luxury framing across desktop and category pages.'
  },
  'graphic-misu': {
    title: 'Misu — Pet Store Campaign Creatives',
    category: 'Graphic Design',
    year: '18 Creatives',
    subtitle: 'Playful product posts, hero banners, and seasonal promo creatives for the Misu pet store brand.',
    image: 'assets/portfolio/graphic/misu/misu.jpg',
    gallery: [
      'assets/portfolio/graphic/misu/misu.jpg',
      'assets/portfolio/graphic/misu/1470.png',
      'assets/portfolio/graphic/misu/1474.png',
      'assets/portfolio/graphic/misu/1475.jpg',
      'assets/portfolio/graphic/misu/1476.jpg',
      'assets/portfolio/graphic/misu/1477.jpg',
      'assets/portfolio/graphic/misu/1478.jpg',
      'assets/portfolio/graphic/misu/1479.jpg',
      'assets/portfolio/graphic/misu/1480.jpg',
      'assets/portfolio/graphic/misu/1481.jpg',
      'assets/portfolio/graphic/misu/1482.jpg',
      'assets/portfolio/graphic/misu/1483.jpg',
      'assets/portfolio/graphic/misu/1484.jpg',
      'assets/portfolio/graphic/misu/buy 3 @499 - desktop.jpg',
      'assets/portfolio/graphic/misu/hero banner 2 - mobile.jpg',
      'assets/portfolio/graphic/misu/hero banner 4 - mobile.jpg',
      'assets/portfolio/graphic/misu/hero banner 5.jpg',
      'assets/portfolio/graphic/misu/misu - christmas.jpg'
    ],
    client: 'Misu Pet Store',
    role: 'Graphic Designer',
    deliverables: 'Social Posts, Web & Mobile Banners, Seasonal Campaigns (18 Assets)',
    overview:
      'Designed an 18-piece creative set for Misu covering daily product posts, desktop and mobile hero banners, and seasonal promotions in a warm, playful visual language.',
    outcome:
      'Gave the pet retail brand a consistent, scroll-stopping feed and storefront presence across campaigns.'
  },
  'video-ai': {
    title: 'AI Commercial & Generative Video',
    category: 'Video & Motion',
    year: 'AI Video',
    subtitle: 'Generative AI video production combining visual direction, pacing, and sound design.',
    image: 'assets/project-5.svg',
    videos: [
      { label: 'AI Commercial Cut', src: 'assets/portfolio/video/AI/final.mp4' }
    ],
    client: 'AI Production Showcase',
    role: 'AI Video Director & Editor',
    deliverables: 'AI Video Generation, Editing, Sound & Color Grading',
    overview:
      'Directed and edited an AI-generated commercial sequence blending generative shots with tight editorial pacing and audio polish.',
    outcome:
      'Demonstrates rapid, high-impact visual storytelling using modern AI video workflows.'
  },
  'video-influencer': {
    title: 'Influencer Campaign Edits',
    category: 'Video & Motion',
    year: '3 Reels',
    subtitle: 'Creator-led promotional reels edited for retention, captions, and brand integration (TTE & Lakme).',
    image: 'assets/project-5.svg',
    videos: [
      { label: 'Angel x TTE (Cut 01)', src: 'assets/portfolio/video/Influencer/Angel x TTE 01.mp4' },
      { label: 'Angel x TTE (Cut 02)', src: 'assets/portfolio/video/Influencer/Angel x TTE.mp4' },
      { label: 'Kushi x Lakme', src: 'assets/portfolio/video/Influencer/Kushi x  Lakme.mp4' }
    ],
    client: 'TTE & Lakme Collaborations',
    role: 'Video Editor',
    deliverables: 'Reels Editing, Hook Pacing, Subtitles & Color',
    overview:
      'Edited 3 creator collaboration reels featuring fast hook pacing, clean B-roll cutaways, and branded callouts.',
    outcome:
      'Built for high watch-through rates across Instagram Reels and YouTube Shorts.'
  },
  'video-motion': {
    title: 'Motion Graphics & Brand Reels',
    category: 'Video & Motion',
    year: '4 Videos',
    subtitle: 'Kinetic brand animations, logo reveals, and promotional motion reels (Trinetrix, Syncorb & more).',
    image: 'assets/project-6.svg',
    videos: [
      { label: 'Trinetrix Brand Motion', src: 'assets/portfolio/video/Motion/Trinetrix.mp4' },
      { label: 'AR x Syncorb', src: 'assets/portfolio/video/Motion/ar x syncorb.mp4' },
      { label: 'Motion Reference Cut', src: 'assets/portfolio/video/Motion/ref.mp4' },
      { label: 'Motion Reel 720p', src: 'assets/portfolio/video/Motion/fcc59aa32b4cbfe50370894294931c88_720w.mp4' }
    ],
    client: 'Trinetrix, Syncorb & Brand Campaigns',
    role: 'Motion Designer & Video Editor',
    deliverables: 'After Effects, DaVinci Resolve, Motion Graphics',
    overview:
      'Produced 4 motion graphic deliverables ranging from corporate brand explainers to kinetic social animations.',
    outcome:
      'Translated static brand identities into fluid, high-impact motion assets.'
  },
  'profile-explorex': {
    title: 'Explorex — Brand Profile',
    category: 'Brand Profile',
    year: 'PDF Deck',
    subtitle: 'Comprehensive brand profile and visual presentation deck designed for Explorex.',
    image: 'assets/project-2.jpg',
    pdf: 'assets/portfolio/brand-profile/Explorex.pdf',
    client: 'Explorex',
    role: 'Brand & Presentation Designer',
    deliverables: 'Brand Profile PDF, Editorial Grid, Visual System',
    overview:
      'Structured a multi-page brand profile communicating Explorex’s positioning, offerings, and visual identity in a clean editorial layout.',
    outcome:
      'Delivered a print- and screen-ready PDF deck for client pitches and stakeholder reviews.'
  },
  'profile-markhor': {
    title: 'Markhor — Brand Profile',
    category: 'Brand Profile',
    year: 'PDF Deck',
    subtitle: 'Identity showcase and corporate brand profile deck crafted for Markhor.',
    image: 'assets/project-2.jpg',
    pdf: 'assets/portfolio/brand-profile/Markhor Profile.pdf',
    client: 'Markhor',
    role: 'Brand & Editorial Designer',
    deliverables: 'Corporate Profile PDF, Typography, Layout Architecture',
    overview:
      'Designed an authoritative brand profile balancing bold imagery, structured data points, and consistent brand typography.',
    outcome:
      'Equips the brand with a cohesive credential deck for B2B and partner outreach.'
  },
  'carousel-mak-home': {
    title: 'MAK Home — Instagram Carousels',
    category: 'Instagram Carousel',
    year: '1 Carousel · 3 Slides',
    subtitle: 'Swipe-ready Instagram product carousels crafted for MAK Home.',
    image: 'assets/carousels/mak-home-01.webp',
    carousels: [
      {
        title: 'Emerald Luxe Accent Chair',
        subtitle: 'Seamless 3-slide product spotlight',
        slides: [
          'assets/carousels/mak-home-01.webp',
          'assets/carousels/mak-home-02.webp',
          'assets/carousels/mak-home-03.webp'
        ]
      }
    ],
    client: 'MAK Home',
    role: 'Art Direction & Carousel Design',
    deliverables: '1080×1350 Seamless Instagram Carousels (4:5)',
    overview:
      'Grouped brand carousel collection for MAK Home. Each deck highlights product craftsmanship, materials, and seamless slide-to-slide continuity tailored for Instagram discovery.',
    outcome:
      'Click any carousel deck to inspect every slide fullscreen with swipe controls and likes.'
  }
};

/* Icon-only tool badges rendered inside "Tools & Deliverables" on every project */
const TOOL_ICONS = {
  figma: { src: 'assets/logos/figma.svg', alt: 'Figma' },
  photoshop: { src: 'assets/logos/photoshop.svg', alt: 'Adobe Photoshop' },
  illustrator: { src: 'assets/logos/illustrator.svg', alt: 'Adobe Illustrator' },
  indesign: { src: 'assets/logos/adobeindesign.svg', alt: 'Adobe InDesign' },
  canva: { src: 'assets/logos/canva.png', alt: 'Canva' },
  framer: { src: 'assets/logos/framer.svg', alt: 'Framer' },
  webflow: { src: 'assets/logos/webflow.svg', alt: 'Webflow' },
  spline: { src: 'assets/logos/spline.png', alt: 'Spline' },
  premiere: { src: 'assets/logos/premiere.svg', alt: 'Adobe Premiere Pro' },
  aftereffects: { src: 'assets/logos/aftereffects.svg', alt: 'Adobe After Effects' },
  davinci: { src: 'assets/logos/davinci.svg', alt: 'DaVinci Resolve' },
  capcut: { src: 'assets/logos/capcut.svg', alt: 'CapCut', invert: true },
  higgsfield: { src: 'assets/logos/higgsfield.png', alt: 'Higgsfield' },
  gemini: { src: 'assets/logos/gemini.svg', alt: 'Gemini' },
  googleflow: { src: 'assets/logos/google-flow.png', alt: 'Google Flow', round: true },
  googleaistudio: { src: 'assets/logos/google-ai-studio.png', alt: 'Google AI Studio' }
};

const PROJECT_TOOLS_BY_ID = {
  'video-ai': ['higgsfield', 'premiere', 'davinci'],
  'video-influencer': ['premiere', 'aftereffects', 'capcut'],
  'video-motion': ['aftereffects', 'davinci', 'premiere'],
  'profile-explorex': ['indesign', 'illustrator', 'photoshop'],
  'profile-markhor': ['indesign', 'illustrator', 'photoshop']
};

const PROJECT_TOOLS_BY_CATEGORY = {
  'UI/UX & Web': ['figma', 'photoshop'],
  'Graphic Design': ['photoshop', 'illustrator'],
  'Instagram Carousel': ['photoshop', 'illustrator'],
  'Video & Motion': ['premiere', 'aftereffects', 'davinci'],
  'Brand Profile': ['indesign', 'illustrator', 'photoshop']
};

const getProjectToolKeys = (projectId, data) => {
  if (data && Array.isArray(data.tools) && data.tools.length) return data.tools;
  if (projectId && PROJECT_TOOLS_BY_ID[projectId]) return PROJECT_TOOLS_BY_ID[projectId];
  if (data && data.category && PROJECT_TOOLS_BY_CATEGORY[data.category]) {
    return PROJECT_TOOLS_BY_CATEGORY[data.category];
  }
  return ['photoshop', 'illustrator'];
};

const renderDeliverablesWithTools = (targetEl, projectId, data) => {
  if (!targetEl) return;
  targetEl.innerHTML = '';

  const text = document.createElement('span');
  text.className = 'spec__deliverables-text';
  text.textContent = (data && data.deliverables) || '—';
  targetEl.appendChild(text);

  const keys = getProjectToolKeys(projectId, data).filter((k) => Boolean(TOOL_ICONS[k]));
  if (!keys.length) return;

  const row = document.createElement('span');
  row.className = 'spec__tools';
  row.setAttribute('aria-label', 'Tools used');

  keys.forEach((key) => {
    const tool = TOOL_ICONS[key];
    const badge = document.createElement('span');
    badge.className = 'spec__tool-icon';
    badge.title = tool.alt;
    badge.setAttribute('aria-label', tool.alt);

    const img = document.createElement('img');
    img.src = tool.src;
    img.alt = tool.alt;
    img.width = 18;
    img.height = 18;
    img.loading = 'lazy';
    const classes = ['tool-chip__logo'];
    if (tool.invert) classes.push('tool-chip__logo--invert');
    if (tool.round) classes.push('tool-chip__logo--round');
    img.className = classes.join(' ');
    badge.appendChild(img);
    row.appendChild(badge);
  });

  targetEl.appendChild(row);
};

document.addEventListener('DOMContentLoaded', () => {
  /* 1. Live Clock in Hero (with seasonal December snowflake marker) */
  const clockEl = document.getElementById('local-clock');
  const updateClock = () => {
    if (!clockEl) return;
    const now = new Date();
    const formatted = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    if (!clockEl.dataset.festiveReady) {
      clockEl.dataset.festiveReady = '1';
      clockEl.classList.add('hero__clock--festive');
      clockEl.innerHTML =
        '<svg class="hero__season-flake" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
        '<path d="M8 1v14M1.94 4.5l12.12 7M14.06 4.5L1.94 11.5M6.3 2.5L8 4.2l1.7-1.7M6.3 13.5L8 11.8l1.7 1.7" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg><span class="hero__clock-text"></span>';
    }
    const textSpan = clockEl.querySelector('.hero__clock-text');
    if (textSpan) {
      textSpan.textContent = `DEC EDITION · LOCAL ${formatted}`;
    } else {
      clockEl.textContent = `DEC EDITION · LOCAL ${formatted}`;
    }
  };
  updateClock();
  setInterval(updateClock, 30000);

  /* 2. Scroll Reveal Observer (with subtle stagger for cards) */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el, idx) => {
      if (el.classList.contains('project-card')) {
        el.style.transitionDelay = `${(idx % 3) * 80}ms`;
      }
      observer.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* 2b. Scroll-Spy for Section Rail & Navbar */
  const sections = document.querySelectorAll('main > section[id]');
  const railDots = document.querySelectorAll('.rail-dot');

  if (sections.length && railDots.length && 'IntersectionObserver' in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          if (!id) return;

          railDots.forEach((dot) => {
            dot.classList.toggle('is-active', dot.dataset.section === id);
          });
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );
    sections.forEach((sec) => {
      if (sec.id) spyObserver.observe(sec);
    });
  }

  /* 3. Archive Page Cards */
  const projectCards = document.querySelectorAll('.project-card');

  /* Return focus to the element that opened an overlay. If that element is gone
     or not focusable (e.g. <body>), blur out instead so focus is never left
     stranded inside a hidden dialog. */
  const restoreFocus = (el) => {
    const usable = el && el.isConnected && el !== document.body && el.getClientRects().length > 0;
    if (usable) {
      el.focus();
    } else if (document.activeElement && document.activeElement !== document.body) {
      document.activeElement.blur();
    }
  };

  /* 4. Case Study Modal */
  const modal = document.getElementById('project-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  let lastFocusedEl = null;

  const openModal = (projectId) => {
    const data = CASE_STUDIES[projectId];
    if (!data || !modal) return;

    document.getElementById('modal-category').textContent = data.category;
    document.getElementById('modal-year').textContent = data.year;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-subtitle').textContent = data.subtitle;
    const liveLink = document.getElementById('modal-live');
    if (liveLink) {
      liveLink.hidden = !data.live;
      if (data.live) liveLink.href = data.live;
    }
    const img = document.getElementById('modal-image');
    const imageWrap = img ? img.closest('.modal__image-wrap') : null;

    // Clean up any previous dynamic media (gallery strip, video player, pdf viewer)
    document.querySelectorAll('.modal__dynamic-media').forEach((el) => el.remove());

    if (imageWrap) {
      imageWrap.classList.toggle('modal__image-wrap--scroll', Boolean(data.isFullPage));
      imageWrap.classList.toggle('modal__image-wrap--media', Boolean(data.videos || data.pdf));
      imageWrap.scrollTop = 0;
    }

    if (data.videos && data.videos.length && imageWrap) {
      if (img) img.style.display = 'none';
      const wrap = document.createElement('div');
      wrap.className = 'modal__dynamic-media modal__video-box';
      const video = document.createElement('video');
      video.className = 'modal__video';
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.src = encodeURI(data.videos[0].src);
      wrap.appendChild(video);

      if (data.videos.length > 1) {
        const tabs = document.createElement('div');
        tabs.className = 'modal__media-tabs';
        data.videos.forEach((v, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'modal__media-tab' + (idx === 0 ? ' is-active' : '');
          btn.textContent = v.label;
          btn.addEventListener('click', () => {
            tabs.querySelectorAll('.modal__media-tab').forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            video.src = encodeURI(v.src);
            video.play().catch(() => {});
          });
          tabs.appendChild(btn);
        });
        wrap.appendChild(tabs);
      }
      imageWrap.appendChild(wrap);
    } else if (data.pdf && imageWrap) {
      if (img) img.style.display = 'none';
      const wrap = document.createElement('div');
      wrap.className = 'modal__dynamic-media modal__pdf-box';
      const pdfUrl = encodeURI(data.pdf);
      const frame = document.createElement('iframe');
      frame.className = 'modal__pdf-frame';
      frame.src = pdfUrl;
      frame.title = data.title;
      const bar = document.createElement('div');
      bar.className = 'modal__pdf-bar';
      bar.innerHTML = `<a href="${pdfUrl}" target="_blank" rel="noopener" class="btn btn--primary btn--sm">Open Full PDF &nearr;</a>`;
      wrap.appendChild(frame);
      wrap.appendChild(bar);
      imageWrap.appendChild(wrap);
    } else {
      if (img) {
        img.style.display = '';
        img.src = encodeURI(data.image);
        img.alt = data.title;
      }
      if (data.gallery && data.gallery.length > 1 && imageWrap) {
        const strip = document.createElement('div');
        strip.className = 'modal__dynamic-media modal__gallery-strip';
        data.gallery.forEach((src, idx) => {
          const thumbBtn = document.createElement('button');
          thumbBtn.type = 'button';
          thumbBtn.className = 'modal__gallery-thumb' + (idx === 0 ? ' is-active' : '');
          thumbBtn.setAttribute('aria-label', `View creative ${idx + 1} of ${data.gallery.length}`);
          const tImg = document.createElement('img');
          tImg.src = encodeURI(src);
          tImg.alt = `${data.title} ${idx + 1}`;
          tImg.loading = 'lazy';
          thumbBtn.appendChild(tImg);
          thumbBtn.addEventListener('click', () => {
            strip.querySelectorAll('.modal__gallery-thumb').forEach((b) => b.classList.remove('is-active'));
            thumbBtn.classList.add('is-active');
            if (img) img.src = encodeURI(src);
          });
          strip.appendChild(thumbBtn);
        });
        imageWrap.insertAdjacentElement('afterend', strip);
      }
    }
    document.getElementById('modal-client').textContent = data.client;
    document.getElementById('modal-role').textContent = data.role;
    renderDeliverablesWithTools(document.getElementById('modal-deliverables'), projectId, data);
    document.getElementById('modal-overview').textContent = data.overview;
    document.getElementById('modal-outcome').textContent = data.outcome;

    lastFocusedEl = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.querySelectorAll('video').forEach((v) => {
      v.pause();
      v.removeAttribute('src');
      v.load();
    });
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    restoreFocus(lastFocusedEl);
  };

  projectCards.forEach((card) => {
    const openCard = () => {
      if (typeof window.openProjectView === 'function' && window.openProjectView(card.dataset.projectId)) return;
      openModal(card.dataset.projectId);
    };
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, .cstack-next, .cstack-toggle')) return; // interactive controls inside the card
      openCard();
    });
    card.addEventListener('keydown', (e) => {
      if (e.target.closest('a, .cstack-next, .cstack-toggle')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCard();
      }
    });
  });

  /* 4b. Full-Page Screenshot Hover Scroll Metrics */
  const scrollMediaWraps = document.querySelectorAll('.project-card__media--scroll');
  const updateScrollMetrics = (wrap) => {
    const img = wrap.querySelector('img');
    if (!img || !img.complete) return;
    const distance = Math.max(0, img.offsetHeight - wrap.clientHeight);
    img.style.setProperty('--scroll-offset', `-${distance}px`);
    // per-wrap tuning: data-scroll-speed = px per second, data-scroll-max = duration cap
    const pxPerSec = Number(wrap.dataset.scrollSpeed) || 170;
    const maxDur = Number(wrap.dataset.scrollMax) || 9.5;
    const duration = Math.max(3.5, Math.min(maxDur, distance / pxPerSec));
    img.style.setProperty('--scroll-duration', `${duration.toFixed(2)}s`);
  };

  if (scrollMediaWraps.length) {
    scrollMediaWraps.forEach((wrap) => {
      const img = wrap.querySelector('img');
      if (!img) return;
      if (img.complete) {
        updateScrollMetrics(wrap);
      } else {
        img.addEventListener('load', () => updateScrollMetrics(wrap));
      }
      const card = wrap.closest('.project-card');
      if (card) {
        card.addEventListener('mouseenter', () => updateScrollMetrics(wrap));
        card.addEventListener('focusin', () => updateScrollMetrics(wrap));
      }
    });
    window.addEventListener('resize', () => {
      scrollMediaWraps.forEach(updateScrollMetrics);
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* 4c. Focus Trap for open overlays (project modal, booking modal, nav menu) */
  const FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;

    const openOverlay =
      document.querySelector('.project-fs.is-open') ||
      document.querySelector('.modal.is-open, .nav-overlay.is-open, .project-view.is-open');
    if (!openOverlay) return;

    const focusables = Array.from(openOverlay.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
      (el) => el.getClientRects().length > 0
    );
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    const outside = !openOverlay.contains(active);

    if (e.shiftKey && (active === first || outside)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || outside)) {
      e.preventDefault();
      first.focus();
    }
  });

  /* 5. Copy Email to Clipboard */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyBadge = document.getElementById('copy-badge');
  if (copyBtn && copyBadge) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        copyBadge.textContent = 'Copied!';
        setTimeout(() => {
          copyBadge.textContent = 'Copy';
        }, 2000);
      } catch {
        copyBadge.textContent = 'Select';
      }
    });
  }

  /* 6. Animated Burger Menu Overlay */
  const menuToggle = document.getElementById('menu-toggle');
  const navOverlay = document.getElementById('nav-overlay');
  if (menuToggle && navOverlay) {
    const toggleMenu = (forceClose = false) => {
      const isOpen = forceClose ? false : !navOverlay.classList.contains('is-open');
      const focusWasInside = navOverlay.contains(document.activeElement);
      navOverlay.classList.toggle('is-open', isOpen);
      menuToggle.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      navOverlay.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (isOpen) {
        // Move focus into the menu so keyboard users land on its links
        const firstLink = navOverlay.querySelector('a[href]');
        if (firstLink) firstLink.focus();
      } else if (focusWasInside) {
        menuToggle.focus();
      }
    };

    menuToggle.addEventListener('click', () => toggleMenu());
    navOverlay.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(true));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navOverlay.classList.contains('is-open')) {
        toggleMenu(true);
      }
    });
  }

  /* 6b. Schedule Meeting Modal & Date/Time Picker */
  const openBookingBtn = document.getElementById('open-booking-btn');
  const bookingModal = document.getElementById('booking-modal');
  const bookingBackdrop = document.getElementById('booking-backdrop');
  const bookingClose = document.getElementById('booking-close');
  const calGrid = document.getElementById('cal-grid');
  const calMonthLabel = document.getElementById('cal-month-label');
  const calPrevBtn = document.getElementById('cal-prev');
  const calNextBtn = document.getElementById('cal-next');
  const bookingSummary = document.getElementById('booking-summary');
  const bookingSubmit = document.getElementById('booking-submit');
  const bookingTimeBtns = document.querySelectorAll('.booking-times .booking-pill');

  if (openBookingBtn && bookingModal) {
    let lastBookingFocus = null;
    const openBooking = () => {
      lastBookingFocus = document.activeElement;
      bookingModal.classList.add('is-open');
      bookingModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (bookingClose) bookingClose.focus();
    };
    const closeBooking = () => {
      if (!bookingModal.classList.contains('is-open')) return;
      bookingModal.classList.remove('is-open');
      bookingModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      restoreFocus(lastBookingFocus);
    };

    openBookingBtn.addEventListener('click', openBooking);
    if (bookingClose) bookingClose.addEventListener('click', closeBooking);
    if (bookingBackdrop) bookingBackdrop.addEventListener('click', closeBooking);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeBooking();
    });
  }

  if (calGrid && calMonthLabel && bookingSubmit) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let viewYear = today.getFullYear();
    let viewMonth = today.getMonth();
    let selectedDate = new Date(today);
    let selectedTime = '10 AM';

    const formatDateLabel = (date) =>
      date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });

    const pad2 = (n) => String(n).padStart(2, '0');

    /* Build a Google Calendar event template link:
       - pre-filled date + time slot (1 hour, IST)
       - Google Meet location so a conferencing link can be attached
       - Faheem added as a guest, so booking it sends him the invite by mail */
    const buildGoogleCalendarLink = (dateStr) => {
      const hour12 = parseInt(selectedTime, 10) || 10;
      const isPM = /PM/i.test(selectedTime);
      const startHour = (hour12 % 12) + (isPM ? 12 : 0);

      const start = new Date(selectedDate);
      start.setHours(startHour, 0, 0, 0);
      const end = new Date(start.getTime() + 60 * 60 * 1000);

      const stamp = (d) =>
        `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}` +
        `T${pad2(d.getHours())}${pad2(d.getMinutes())}00`;

      const activeScopeBtn = document.querySelector('.booking-scope.is-active');
      const bookingNoteInput = document.getElementById('booking-note');
      const bookingWaBtn = document.getElementById('booking-wa');
      const selectedScope = activeScopeBtn ? activeScopeBtn.dataset.scope : 'UI/UX & Web';

      const details = [
        'Hi Faheem,',
        '',
        `I would like to book a call on ${dateStr} at ${selectedTime} (IST).`,
        `Project focus: ${selectedScope}`,
        bookingNoteInput && bookingNoteInput.value.trim()
          ? `Note: ${bookingNoteInput.value.trim()}`
          : 'A little about what I am looking for:',
        '',
        'Google Meet: https://meet.google.com/new',
        '',
        'Booked from faheemj.portfolio'
      ].join('\n');

      const params = new URLSearchParams();
      params.set('action', 'TEMPLATE');
      params.set('text', `Meeting with Faheem J — ${selectedScope}`);
      params.set('dates', `${stamp(start)}/${stamp(end)}`);
      params.set('ctz', 'Asia/Kolkata');
      params.set('details', details);
      params.set('location', 'https://meet.google.com/new');
      params.append('add', 'faheemui635@gmail.com');

      if (bookingWaBtn) {
        const noteStr = bookingNoteInput && bookingNoteInput.value.trim() ? ` (${bookingNoteInput.value.trim()})` : '';
        const waText = encodeURIComponent(
          `Hi Faheem, I'd like to book a ${selectedScope} call on ${dateStr} at ${selectedTime} IST${noteStr}.`
        );
        bookingWaBtn.href = `https://wa.me/919176468416?text=${waText}`;
      }

      return `https://calendar.google.com/calendar/render?${params.toString()}`;
    };

    const updateBookingSummary = () => {
      const dateStr = formatDateLabel(selectedDate);
      const activeScope = document.querySelector('.booking-scope.is-active');
      const scopeLabel = activeScope ? activeScope.dataset.scope : 'UI/UX & Web';
      if (bookingSummary) {
        bookingSummary.textContent = `Selected: ${dateStr} at ${selectedTime} • ${scopeLabel}`;
      }
      // mailto fallback in case anything above throws
      const subject = encodeURIComponent(`Meeting Request — ${dateStr} at ${selectedTime}`);
      const body = encodeURIComponent(
        `Hi Faheem,\n\nI would like to schedule a call on ${dateStr} at ${selectedTime}.\n\nBest regards,`
      );
      try {
        bookingSubmit.href = buildGoogleCalendarLink(dateStr);
      } catch {
        bookingSubmit.href = `mailto:faheemui635@gmail.com?subject=${subject}&body=${body}`;
      }
    };

    const bookingScopeBtns = document.querySelectorAll('.booking-scope');
    const bookingNoteInput = document.getElementById('booking-note');
    bookingScopeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        bookingScopeBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        updateBookingSummary();
      });
    });
    if (bookingNoteInput) {
      bookingNoteInput.addEventListener('input', updateBookingSummary);
    }

    const renderCalendar = () => {
      const monthDate = new Date(viewYear, viewMonth, 1);
      calMonthLabel.textContent = monthDate.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
      });

      const isCurrentMonth =
        viewYear === today.getFullYear() && viewMonth === today.getMonth();
      if (calPrevBtn) calPrevBtn.disabled = isCurrentMonth;

      calGrid.innerHTML = '';
      const firstDayIndex = monthDate.getDay();
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

      for (let i = 0; i < firstDayIndex; i++) {
        const spacer = document.createElement('span');
        calGrid.appendChild(spacer);
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const cellDate = new Date(viewYear, viewMonth, day);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calendar__day';
        btn.textContent = String(day);

        const isPast = cellDate < today;
        const isToday = cellDate.getTime() === today.getTime();
        const isSelected = cellDate.getTime() === selectedDate.getTime();

        if (isPast) btn.disabled = true;
        if (isToday) btn.classList.add('is-today');
        if (isSelected) btn.classList.add('is-selected');

        btn.addEventListener('click', () => {
          selectedDate = cellDate;
          renderCalendar();
          updateBookingSummary();
        });

        calGrid.appendChild(btn);
      }
    };

    if (calPrevBtn) {
      calPrevBtn.addEventListener('click', () => {
        if (viewMonth === 0) {
          viewMonth = 11;
          viewYear -= 1;
        } else {
          viewMonth -= 1;
        }
        renderCalendar();
      });
    }

    if (calNextBtn) {
      calNextBtn.addEventListener('click', () => {
        if (viewMonth === 11) {
          viewMonth = 0;
          viewYear += 1;
        } else {
          viewMonth += 1;
        }
        renderCalendar();
      });
    }

    bookingTimeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        bookingTimeBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        selectedTime = btn.dataset.time;
        updateBookingSummary();
      });
    });

    renderCalendar();
    updateBookingSummary();
  }

  /* 7. Custom Cursor (Desktop) */
  const cursor = document.getElementById('cursor');
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (cursor && hasFinePointer) {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let cursorRaf = null;

    const animateCursor = () => {
      cursorX += (mouseX - cursorX) * 0.18;
      cursorY += (mouseY - cursorY) * 0.18;
      cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
      cursorRaf = requestAnimationFrame(animateCursor);
    };

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add('is-visible');
      // Only run the rAF loop while the cursor is actually on screen
      if (cursorRaf === null) {
        cursorX = mouseX;
        cursorY = mouseY;
        cursorRaf = requestAnimationFrame(animateCursor);
      }
    });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-visible');
      if (cursorRaf !== null) {
        cancelAnimationFrame(cursorRaf);
        cursorRaf = null;
      }
    });

    projectCards.forEach((card) => {
      card.addEventListener('mouseenter', () => cursor.classList.add('is-project'));
      card.addEventListener('mouseleave', () => cursor.classList.remove('is-project'));
    });
  }

  /* 8. Right_V3 — Mini Canvas Game: Design Token Catcher */
  const gameCanvas  = document.getElementById('game-canvas');
  const gameWrap    = document.getElementById('game-wrap');
  const startScreen = document.getElementById('game-start');
  const overScreen  = document.getElementById('game-over');
  const startBtn    = document.getElementById('game-start-btn');
  const restartBtn  = document.getElementById('game-restart-btn');
  const finalScore  = document.getElementById('final-score');
  const hudScore    = document.getElementById('hud-score');
  const hudLevel    = document.getElementById('hud-level');
  const hudPips     = document.getElementById('hud-pips');

  if (gameCanvas && gameWrap) {
    const ctx = gameCanvas.getContext('2d');
    // Falling coins: logos of the AI, design and editing tools
    const TOOL_LOGOS = [
      ['assets/logos/figma.svg', 'Figma'],
      ['assets/logos/photoshop.svg', 'Photoshop'],
      ['assets/logos/illustrator.svg', 'Illustrator'],
      ['assets/logos/canva.png', 'Canva'],
      ['assets/logos/aftereffects.svg', 'After Effects'],
      ['assets/logos/premiere.svg', 'Premiere Pro'],
      ['assets/logos/davinci.svg', 'DaVinci'],
      ['assets/logos/capcut.svg', 'CapCut'],
      ['assets/logos/chatgpt.svg', 'ChatGPT'],
      ['assets/logos/claude.svg', 'Claude'],
      ['assets/logos/gemini.svg', 'Gemini'],
      ['assets/logos/cursor.svg', 'Cursor'],
      ['assets/logos/opencode.svg', 'OpenCode'],
      ['assets/logos/freebuff.png', 'Freebuff'],
      ['assets/logos/higgsfield.png', 'Higgsfield'],
      ['assets/logos/antigravity.svg', 'Antigravity']
    ].map(([src, label]) => {
      const img = new Image();
      img.src = src;
      return { img, label };
    });
    const ACCENT = '#d9c3a3';
    const BG     = '#0a0a0c';

    let W, H, dpr, raf;
    let running = false;
    let score = 0, lives = 3, level = 1;
    let celebrated100 = false;
    let tokens = [];
    let sparks = [];

    let activeCelebrationCleanup = null;
    const celebrationSfx = new Audio('assets/audio/celebration-100.mp3');
    celebrationSfx.preload = 'auto';
    celebrationSfx.volume = 0.85;

    const showShareTipToast = (message) => {
      const existing = document.getElementById('share-tip-toast');
      if (existing) existing.remove();
      const tip = document.createElement('div');
      tip.className = 'share-tip-toast';
      tip.id = 'share-tip-toast';
      tip.setAttribute('role', 'status');
      tip.textContent = message;
      document.body.appendChild(tip);
      const removeTip = () => {
        tip.remove();
      };
      tip.addEventListener('click', removeTip);
      setTimeout(removeTip, 6000);
    };

    const launchCelebrationConfetti = () => {
      if (activeCelebrationCleanup) activeCelebrationCleanup();

      try {
        celebrationSfx.currentTime = 0;
        const playPromise = celebrationSfx.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      } catch (err) { /* ignore autoplay restrictions */ }

      const winningScore = score;
      const proofCode = Math.random().toString(36).slice(2, 6).toUpperCase();
      const pageUrl = window.location.origin + window.location.pathname;
      const getSharePayload = () => {
        const displayScore = Math.max(winningScore, score);
        const proofId = `FJ-${displayScore}-${proofCode}`;
        const waText = `Hey Faheem! I just hit ${displayScore} points on your portfolio mini-game and unlocked a free sample work for my business! Proof ID: ${proofId}. I'm attaching my winning screenshot right below — let's connect! ${pageUrl}`;
        const emailSubject = `${displayScore} Points Unlocked (${proofId}) - Free Sample Design`;
        const emailBody = `Hi Faheem,\n\nI just hit ${displayScore} points on your portfolio mini-game and unlocked a free sample design for my business!\n\nProof ID: ${proofId}\nI'm attaching the screenshot of my winning moment as proof. Let me know how we can get started!\n\nPortfolio: ${pageUrl}`;
        return {
          displayScore,
          proofId,
          fileName: `faheem-portfolio-${displayScore}pts-${proofCode}.png`,
          waText,
          waHref: `https://wa.me/919176468416?text=${encodeURIComponent(waText)}`,
          emailSubject,
          emailBody,
          emailHref: `mailto:faheemui635@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`
        };
      };

      const confettiCanvas = document.createElement('canvas');
      confettiCanvas.className = 'confetti-canvas';
      confettiCanvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(confettiCanvas);

      const cctx = confettiCanvas.getContext('2d');
      let cw = window.innerWidth;
      let ch = window.innerHeight;
      let cdpr = Math.min(window.devicePixelRatio || 1, 2);

      const resizeConfetti = () => {
        cw = window.innerWidth;
        ch = window.innerHeight;
        cdpr = Math.min(window.devicePixelRatio || 1, 2);
        confettiCanvas.width = Math.round(cw * cdpr);
        confettiCanvas.height = Math.round(ch * cdpr);
        cctx.setTransform(cdpr, 0, 0, cdpr, 0, 0);
      };
      resizeConfetti();
      window.addEventListener('resize', resizeConfetti);

      const colors = ['#d9c3a3', '#ffffff', '#f59e0b', '#10b981', '#60a5fa', '#f472b6'];
      const makePiece = (startVisible) => ({
        x: Math.random() * cw,
        y: startVisible ? Math.random() * ch * 0.65 - ch * 0.15 : -24 - Math.random() * 90,
        w: 6 + Math.random() * 8,
        h: 4 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 4.2,
        vy: 2.5 + Math.random() * 3.8,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.16,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
      const pieces = Array.from({ length: 170 }, () => makePiece(true));

      const initial = getSharePayload();
      const toast = document.createElement('div');
      toast.className = 'reward-toast';
      toast.id = 'reward-toast';
      toast.innerHTML = `
        <div class="reward-toast__text">
          <span class="mono-label">100 Points Unlocked!</span>
          <p>You won a free sample design for your business &mdash; share your winning screenshot!</p>
        </div>
        <div class="reward-toast__actions">
          <a href="${initial.waHref}" target="_blank" rel="noopener" class="btn btn--primary btn--sm" id="reward-wa-btn">WhatsApp</a>
          <a href="${initial.emailHref}" class="btn btn--ghost btn--sm" id="reward-email-btn">Email</a>
          <button type="button" class="reward-toast__close" id="reward-toast-close" aria-label="Dismiss">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      `;
      document.body.appendChild(toast);

      let confettiActive = true;
      let confettiRaf = 0;
      let captureTimer = 0;
      let winningBlob = null;
      let winningFile = null;
      let capturePromise = null;

      const buildFallbackWinningCanvas = () => {
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const out = document.createElement('canvas');
        out.width = 1200;
        out.height = 675;
        const octx = out.getContext('2d');

        octx.fillStyle = isLight ? '#f8f7f3' : '#0a0a0c';
        octx.fillRect(0, 0, out.width, out.height);

        // Subtle celebratory confetti background
        for (let i = 0; i < 90; i++) {
          octx.save();
          octx.translate(Math.random() * out.width, Math.random() * out.height);
          octx.rotate(Math.random() * Math.PI);
          octx.fillStyle = colors[i % colors.length];
          octx.fillRect(-5, -3, 10 + Math.random() * 8, 5 + Math.random() * 5);
          octx.restore();
        }

        // Game snapshot frame (preserve aspect ratio)
        const gx = 660, gy = 95, gw = 465, gh = 350;
        octx.fillStyle = isLight ? '#ffffff' : '#121216';
        octx.strokeStyle = isLight ? 'rgba(138,106,63,0.45)' : 'rgba(217,195,163,0.45)';
        octx.lineWidth = 2;
        octx.fillRect(gx, gy, gw, gh);
        octx.strokeRect(gx, gy, gw, gh);
        try {
          if (gameCanvas.width > 0 && gameCanvas.height > 0) {
            const fit = Math.min((gw - 16) / gameCanvas.width, (gh - 16) / gameCanvas.height);
            const dw = gameCanvas.width * fit;
            const dh = gameCanvas.height * fit;
            octx.drawImage(gameCanvas, gx + (gw - dw) / 2, gy + (gh - dh) / 2, dw, dh);
          }
        } catch (err) { /* ignore if unavailable */ }

        // Headline & score badge
        const payload = getSharePayload();
        octx.fillStyle = isLight ? '#8a6a3f' : '#d9c3a3';
        octx.font = 'bold 20px monospace';
        octx.fillText('100 POINTS UNLOCKED!', 76, 175);

        octx.fillStyle = isLight ? '#16161a' : '#f4f4f0';
        octx.font = 'bold 88px Georgia, serif';
        octx.fillText(`Score: ${payload.displayScore}`, 76, 280);

        octx.fillStyle = isLight ? '#4d4d56' : 'rgba(244,244,240,0.82)';
        octx.font = '26px sans-serif';
        octx.fillText('Free sample design unlocked for your business', 76, 345);
        octx.fillText('Faheem J — Creative Portfolio', 76, 392);

        return out;
      };

      const stampProofBadge = (canvas, payload) => {
        try {
          const octx = canvas.getContext('2d');
          const badgeText = `PROOF ${payload.proofId}  •  SCORE ${payload.displayScore}`;
          const fontSize = Math.max(13, Math.round(canvas.width * 0.012));
          octx.font = `700 ${fontSize}px monospace`;
          const padX = Math.round(fontSize * 0.9);
          const boxH = Math.round(fontSize * 2.1);
          const boxW = Math.round(octx.measureText(badgeText).width + padX * 2);
          const bx = canvas.width - boxW - 18;
          const by = canvas.height - boxH - 18;
          octx.fillStyle = 'rgba(16, 16, 19, 0.88)';
          octx.fillRect(bx, by, boxW, boxH);
          octx.strokeStyle = '#d9c3a3';
          octx.lineWidth = 1.5;
          octx.strokeRect(bx, by, boxW, boxH);
          octx.fillStyle = '#f4f4f0';
          octx.textBaseline = 'middle';
          octx.textAlign = 'left';
          octx.fillText(badgeText, bx + padX, by + boxH / 2);
        } catch (err) { /* ignore stamp error */ }
      };

      const canvasToBlobSafe = (canvas) => new Promise((resolve) => {
        try {
          canvas.toBlob((b) => resolve(b || null), 'image/png');
        } catch (err) {
          resolve(null);
        }
      });

      const captureWinningMoment = () => {
        if (capturePromise) return capturePromise;
        capturePromise = (async () => {
          const isLight = document.documentElement.getAttribute('data-theme') === 'light';
          const payload = getSharePayload();
          let blob = null;

          if (window.modernScreenshot && typeof window.modernScreenshot.domToCanvas === 'function') {
            try {
              const scale = Math.min(window.devicePixelRatio || 1, 1.5);
              const vw = window.innerWidth;
              const vh = window.innerHeight;
              const scrollY = window.scrollY;
              const scrollX = window.scrollX;

              const renderTask = window.modernScreenshot.domToCanvas(document.documentElement, {
                width: vw,
                height: vh,
                scale,
                backgroundColor: isLight ? '#f8f7f3' : '#0a0a0c',
                style: {
                  width: `${vw}px`,
                  height: `${vh}px`,
                  overflow: 'hidden',
                  margin: '0'
                },
                filter: (node) => {
                  if (!(node instanceof Element)) return true;
                  if (node.classList.contains('confetti-canvas')) return false;
                  if (node.classList.contains('home-intro')) return false;
                  return true;
                },
                onCloneNode: (cloned) => {
                  if (!(cloned instanceof Element)) return;
                  if (scrollY > 0 || scrollX > 0) {
                    const clonedMain = cloned.querySelector('main');
                    if (clonedMain) {
                      clonedMain.style.transform = `translate(${-scrollX}px, ${-scrollY}px)`;
                    }
                  }
                }
              });

              const timeoutTask = new Promise((_, reject) => {
                setTimeout(() => reject(new Error('screenshot-timeout')), 2500);
              });

              const outCanvas = await Promise.race([renderTask, timeoutTask]);
              if (outCanvas) {
                if (confettiCanvas.isConnected) {
                  try {
                    const octx = outCanvas.getContext('2d');
                    octx.drawImage(confettiCanvas, 0, 0, outCanvas.width, outCanvas.height);
                  } catch (err) { /* ignore confetti overlay error */ }
                }
                stampProofBadge(outCanvas, payload);
                blob = await canvasToBlobSafe(outCanvas);
              }
            } catch (err) {
              blob = null;
            }
          }

          if (!blob) {
            const fallbackCanvas = buildFallbackWinningCanvas();
            stampProofBadge(fallbackCanvas, payload);
            blob = await canvasToBlobSafe(fallbackCanvas);
          }

          if (blob) {
            winningBlob = blob;
            try {
              winningFile = new File([blob], payload.fileName, { type: 'image/png' });
            } catch (err) {
              winningFile = null;
            }
          }
          return { blob: winningBlob, file: winningFile };
        })();
        return capturePromise;
      };

      const downloadScreenshot = (blob, fileName) => {
        if (!blob) return false;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
        return true;
      };

      const copyScreenshotToClipboard = async (blob) => {
        if (!blob || !navigator.clipboard || typeof window.ClipboardItem !== 'function') return false;
        try {
          await navigator.clipboard.write([new window.ClipboardItem({ 'image/png': blob })]);
          return true;
        } catch (err) {
          return false;
        }
      };

      const stopCelebration = () => {
        if (!confettiActive) return;
        confettiActive = false;
        if (confettiRaf) cancelAnimationFrame(confettiRaf);
        if (captureTimer) clearTimeout(captureTimer);
        window.removeEventListener('resize', resizeConfetti);
        try {
          celebrationSfx.pause();
          celebrationSfx.currentTime = 0;
        } catch (err) { /* ignore */ }
        confettiCanvas.remove();
        toast.remove();
        activeCelebrationCleanup = null;
      };
      activeCelebrationCleanup = stopCelebration;

      const waBtn = document.getElementById('reward-wa-btn');
      const emailBtn = document.getElementById('reward-email-btn');
      const closeToastBtn = document.getElementById('reward-toast-close');

      const syncLinks = () => {
        const payload = getSharePayload();
        if (waBtn) waBtn.href = payload.waHref;
        if (emailBtn) emailBtn.href = payload.emailHref;
        return payload;
      };

      const openProofModal = async (channel, payload) => {
        const existingModal = document.getElementById('proof-modal');
        if (existingModal) existingModal.remove();

        const isWa = channel === 'wa';
        const channelLabel = isWa ? 'WhatsApp' : 'Email';
        const sendHref = isWa ? payload.waHref : payload.emailHref;
        const sendAttrs = isWa ? 'target="_blank" rel="noopener"' : '';

        const modal = document.createElement('div');
        modal.className = 'proof-modal';
        modal.id = 'proof-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', 'Attach winning screenshot');
        modal.innerHTML = `
          <div class="proof-modal__backdrop" data-proof-close></div>
          <div class="proof-modal__card">
            <div class="proof-modal__head">
              <div>
                <span class="mono-label proof-modal__kicker">Proof ID: ${payload.proofId}</span>
                <h3 class="proof-modal__title">Attach your screenshot in ${channelLabel}</h3>
              </div>
              <button type="button" class="reward-toast__close" data-proof-close aria-label="Close">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                </svg>
              </button>
            </div>
            <div class="proof-modal__preview" id="proof-preview-box">
              <span class="mono-label">Preparing screenshot&hellip;</span>
            </div>
            <p class="proof-modal__desc" id="proof-modal-desc">
              ${channelLabel} links cannot auto-attach images from a browser. Save or copy your winning screenshot below, then paste (Ctrl+V / Cmd+V) or attach it when ${channelLabel} opens.
            </p>
            <div class="proof-modal__actions">
              <button type="button" class="btn btn--ghost btn--sm" id="proof-copy-btn" disabled>Copy Image</button>
              <button type="button" class="btn btn--ghost btn--sm" id="proof-download-btn" disabled>Download PNG</button>
              <a href="${sendHref}" ${sendAttrs} class="btn btn--primary btn--sm proof-modal__send" id="proof-send-btn">Open ${channelLabel}</a>
            </div>
          </div>
        `;
        document.body.appendChild(modal);

        let previewUrl = '';
        const closeModal = () => {
          document.removeEventListener('keydown', onEsc);
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          modal.remove();
        };
        const onEsc = (ev) => {
          if (ev.key === 'Escape') closeModal();
        };
        document.addEventListener('keydown', onEsc);
        modal.querySelectorAll('[data-proof-close]').forEach((el) => {
          el.addEventListener('click', closeModal);
        });

        const captured = winningBlob ? { blob: winningBlob } : await captureWinningMoment();
        const blob = captured && captured.blob;
        if (!modal.isConnected) return;

        const previewBox = document.getElementById('proof-preview-box');
        const copyBtn = document.getElementById('proof-copy-btn');
        const dlBtn = document.getElementById('proof-download-btn');
        const descEl = document.getElementById('proof-modal-desc');

        if (!blob) {
          if (previewBox) previewBox.innerHTML = '<span class="mono-label">Preview unavailable</span>';
          return;
        }

        previewUrl = URL.createObjectURL(blob);
        if (previewBox) {
          previewBox.innerHTML = `<img src="${previewUrl}" alt="Winning moment screenshot proof for ${payload.proofId}" />`;
        }

        if (dlBtn) {
          dlBtn.disabled = false;
          dlBtn.addEventListener('click', () => {
            downloadScreenshot(blob, payload.fileName);
            dlBtn.textContent = 'Downloaded';
            setTimeout(() => { if (dlBtn.isConnected) dlBtn.textContent = 'Download PNG'; }, 2200);
          });
        }

        if (copyBtn) {
          copyBtn.disabled = false;
          copyBtn.addEventListener('click', async () => {
            const ok = await copyScreenshotToClipboard(blob);
            copyBtn.textContent = ok ? 'Copied!' : 'Use Download';
            setTimeout(() => { if (copyBtn.isConnected) copyBtn.textContent = 'Copy Image'; }, 2200);
          });
        }

        // Automatically trigger download right away, then attempt clipboard copy for Ctrl+V / Cmd+V
        downloadScreenshot(blob, payload.fileName);
        const autoCopied = await copyScreenshotToClipboard(blob);
        if (descEl) {
          descEl.textContent = autoCopied
            ? `Your screenshot is downloaded and copied! Click Open ${channelLabel}, then press Ctrl+V (or Cmd+V) to attach it before sending.`
            : `Your screenshot (${payload.fileName}) is downloaded! Click Open ${channelLabel} and attach it to your message as proof.`;
        }
      };

      const handleShareClick = (e, channel) => {
        const payload = syncLinks();
        const isMobileShare = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
          (navigator.maxTouchPoints > 1 && window.innerWidth <= 900);

        // Only invoke native OS share sheet on mobile/touch devices where WhatsApp/Mail
        // reliably accept attached PNG files; on desktop always open the Winning Proof modal.
        const canNativeShare = Boolean(
          isMobileShare &&
          winningFile &&
          typeof navigator.canShare === 'function' &&
          navigator.canShare({ files: [winningFile] }) &&
          typeof navigator.share === 'function'
        );

        e.preventDefault();

        if (canNativeShare) {
          const fileToShare = winningFile;
          const shareText = channel === 'wa' ? payload.waText : payload.emailBody;
          stopCelebration();
          navigator.share({
            title: payload.emailSubject,
            text: shareText,
            files: [fileToShare]
          }).catch((err) => {
            if (err && err.name === 'AbortError') return;
            openProofModal(channel, payload);
          });
          return;
        }

        // Open the Winning Proof modal immediately while keeping any in-flight screenshot capture safe
        if (winningBlob) {
          stopCelebration();
          openProofModal(channel, payload);
        } else {
          const pending = captureWinningMoment();
          openProofModal(channel, payload);
          pending.finally(() => stopCelebration());
        }
      };

      if (waBtn) {
        waBtn.addEventListener('pointerdown', syncLinks);
        waBtn.addEventListener('click', (e) => handleShareClick(e, 'wa'));
      }
      if (emailBtn) {
        emailBtn.addEventListener('pointerdown', syncLinks);
        emailBtn.addEventListener('click', (e) => handleShareClick(e, 'email'));
      }
      if (closeToastBtn) {
        closeToastBtn.addEventListener('click', stopCelebration);
      }

      const renderConfetti = (now) => {
        if (!confettiActive) return;
        cctx.clearRect(0, 0, cw, ch);
        for (let i = 0; i < pieces.length; i++) {
          const p = pieces[i];
          p.x += p.vx + Math.sin(now * 0.003 + p.phase) * 0.7;
          p.y += p.vy;
          p.rot += p.vrot;
          if (p.y > ch + 28 || p.x < -40 || p.x > cw + 40) {
            pieces[i] = makePiece(false);
          }
          cctx.save();
          cctx.translate(p.x, p.y);
          cctx.rotate(p.rot);
          cctx.fillStyle = p.color;
          cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          cctx.restore();
        }
        confettiRaf = requestAnimationFrame(renderConfetti);
      };
      confettiRaf = requestAnimationFrame(renderConfetti);

      // Capture the winning moment once confetti fills the viewport and the popup is visible
      captureTimer = setTimeout(() => {
        if (confettiActive) captureWinningMoment();
      }, 320);
    };
    let paddle = { x: 0.5, w: 0, h: 0 };
    let spawnTimer = 0;
    let spawnRate = 100; // frames between spawns
    const keys = { left: false, right: false };
    const gameSnow = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 1.5,
      vy: 0.0014 + Math.random() * 0.0022,
      vx: (Math.random() - 0.5) * 0.0007,
      a: 0.25 + Math.random() * 0.4
    }));

    const resize = () => {
      const rect = gameWrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width;
      H = rect.height;
      gameCanvas.width  = W * dpr;
      gameCanvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paddle.w = W * 0.22;
      paddle.h = H * 0.038;
    };

    const getPaddleX = () => Math.max(paddle.w / 2, Math.min(W - paddle.w / 2, paddle.x * W));

    const spawnToken = () => {
      const size = W * 0.062;
      const isOrnament = Math.random() < 0.2;
      const tool = TOOL_LOGOS[Math.floor(Math.random() * TOOL_LOGOS.length)];
      tokens.push({
        x: size + Math.random() * (W - size * 2),
        y: -size,
        vy: (1.3 + Math.random() * 0.9) * (1 + level * 0.1),
        logo: isOrnament ? null : tool.img,
        label: isOrnament ? '★' : tool.label,
        kind: isOrnament ? 'ornament' : 'tool',
        points: isOrnament ? 2 : 1,
        size,
        hue: isOrnament ? '#e6c589' : (Math.random() > 0.2 ? ACCENT : '#fff'),
        pulse: Math.random() * Math.PI * 2
      });
    };

    const spawnSparks = (x, y, color, count = 10) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        sparks.push({
          x, y,
          vx: Math.cos(angle) * (1.5 + Math.random() * 2.5),
          vy: Math.sin(angle) * (1.5 + Math.random() * 2.5),
          alpha: 1,
          color
        });
      }
    };

    const setPips = () => {
      if (!hudPips) return;
      const pips = hudPips.querySelectorAll('.pip');
      pips.forEach((p, i) => p.classList.toggle('is-alive', i < lives));
    };

    const setHUD = () => {
      if (hudScore) hudScore.textContent = score;
      if (hudLevel) hudLevel.textContent = level;
      setPips();
    };

    const endGame = () => {
      running = false;
      cancelAnimationFrame(raf);
      if (finalScore) finalScore.textContent = score;
      overScreen.classList.remove('is-hidden');
    };

    const startGame = () => {
      if (activeCelebrationCleanup) activeCelebrationCleanup();
      try { celebrationSfx.load(); } catch (err) { /* ignore */ }
      score = 0; lives = 3; level = 1;
      celebrated100 = false;
      tokens = []; sparks = [];
      spawnRate = 100; spawnTimer = 0;
      paddle.x = 0.5;
      keys.left = false;
      keys.right = false;
      setHUD();
      startScreen.classList.add('is-hidden');
      overScreen.classList.add('is-hidden');
      running = true;
      loop();
    };

    const loop = () => {
      if (!running) return;
      raf = requestAnimationFrame(loop);

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const accentRGB = isLight ? '138,106,63' : '217,195,163';
      const accentColor = isLight ? '#8a6a3f' : ACCENT;

      // Clear
      ctx.fillStyle = isLight ? '#f8f7f3' : BG;
      ctx.fillRect(0, 0, W, H);

      // Grid lines
      ctx.strokeStyle = isLight ? 'rgba(10,10,11,0.055)' : 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += W / 8) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
      }

      // Subtle December snowfall inside game viewport
      for (let i = 0; i < gameSnow.length; i++) {
        const fl = gameSnow[i];
        fl.y += fl.vy;
        fl.x += fl.vx + Math.sin(fl.y * 10 + i) * 0.0004;
        if (fl.y > 1.04) { fl.y = -0.04; fl.x = Math.random(); }
        if (fl.x < -0.02) fl.x = 1.02;
        if (fl.x > 1.02) fl.x = -0.02;
        ctx.beginPath();
        ctx.arc(fl.x * W, fl.y * H, fl.r, 0, Math.PI * 2);
        ctx.fillStyle = isLight ? `rgba(138,106,63,${fl.a * 0.45})` : `rgba(244,244,240,${fl.a * 0.55})`;
        ctx.fill();
      }

      // Keyboard movement (Arrow keys / A-D), only while the game is running
      if (keys.left) paddle.x -= 0.022;
      if (keys.right) paddle.x += 0.022;
      paddle.x = Math.max(0, Math.min(1, paddle.x));

      const px = getPaddleX();
      const py = H - H * 0.07;

      // Spawn
      spawnTimer++;
      if (spawnTimer >= spawnRate) {
        spawnToken();
        spawnTimer = 0;
        // Level up every 10 catches — gentle ramp so 100 is reachable
        level = 1 + Math.floor(score / 10);
        spawnRate = Math.max(55, 100 - level * 4);
      }

      // Update + draw tokens
      for (let i = tokens.length - 1; i >= 0; i--) {
        const t = tokens[i];
        t.y += t.vy;
        t.pulse += 0.08;

        // Catch check
        const dist = Math.abs(t.x - px);
        if (t.y + t.size >= py && t.y - t.size < py + paddle.h * 0.5 && dist < paddle.w / 2 + t.size * 0.5) {
          score += t.points || 1;
          setHUD();
          if (score >= 100 && !celebrated100) {
            celebrated100 = true;
            launchCelebrationConfetti();
          }
          spawnSparks(t.x, py, t.hue, t.kind === 'ornament' ? 16 : 10);
          tokens.splice(i, 1);
          continue;
        }

        // Miss
        if (t.y - t.size > H) {
          lives--;
          setHUD();
          if (lives <= 0) { endGame(); return; }
          tokens.splice(i, 1);
          continue;
        }

        // Coin or Christmas Star Ornament
        const glow = 6 + Math.sin(t.pulse) * 3;
        if (t.kind === 'ornament') {
          ctx.save();
          // Tiny gold hanger cap
          ctx.strokeStyle = isLight ? '#8a6a3f' : '#e6c589';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(t.x, t.y - t.size * 1.06, t.size * 0.22, 0, Math.PI * 2);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
          const oGrad = ctx.createRadialGradient(
            t.x - t.size * 0.3, t.y - t.size * 0.3, t.size * 0.12,
            t.x, t.y, t.size
          );
          oGrad.addColorStop(0, '#f5e6c8');
          oGrad.addColorStop(0.55, '#d9b574');
          oGrad.addColorStop(1, '#9e3b38');
          ctx.fillStyle = oGrad;
          ctx.shadowColor = '#e6c589';
          ctx.shadowBlur = glow + 4;
          ctx.fill();
          ctx.shadowBlur = 0;

          // Crisp 4-point star emblem inside ornament
          const sr = t.size * 0.56;
          ctx.beginPath();
          ctx.moveTo(t.x, t.y - sr);
          ctx.quadraticCurveTo(t.x, t.y, t.x + sr, t.y);
          ctx.quadraticCurveTo(t.x, t.y, t.x, t.y + sr);
          ctx.quadraticCurveTo(t.x, t.y, t.x - sr, t.y);
          ctx.quadraticCurveTo(t.x, t.y, t.x, t.y - sr);
          ctx.fillStyle = '#fff9ee';
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
          ctx.fillStyle = isLight ? '#ffffff' : 'rgba(250, 248, 243, 0.96)';
          ctx.fill();
          ctx.shadowColor = isLight ? 'rgba(10,10,11,0.16)' : t.hue;
          ctx.shadowBlur  = glow;
          ctx.strokeStyle = isLight ? 'rgba(138,106,63,0.65)' : t.hue;
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.shadowBlur = 0;

          // Tool logo (falls back to its name until the image is ready)
          const logo = t.logo;
          if (logo && logo.complete && logo.naturalWidth > 0) {
            const fit = Math.min((t.size * 1.5) / logo.naturalWidth, (t.size * 1.05) / logo.naturalHeight);
            const dw = logo.naturalWidth * fit;
            const dh = logo.naturalHeight * fit;
            ctx.drawImage(logo, t.x - dw / 2, t.y - dh / 2, dw, dh);
          } else {
            ctx.font = `bold ${t.size * 0.42}px 'Space Mono', monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#14141a';
            ctx.fillText(t.label, t.x, t.y);
          }
        }
      }

      // Update + draw sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.alpha -= 0.055;
        if (s.alpha <= 0) { sparks.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentRGB},${s.alpha})`;
        ctx.fill();
      }

      // Draw paddle (festive champagne-gold & subtle holly-crimson tips)
      const pr = paddle.h / 2;
      const gradient = ctx.createLinearGradient(px - paddle.w / 2, 0, px + paddle.w / 2, 0);
      gradient.addColorStop(0, 'rgba(176, 62, 58, 0.72)');
      gradient.addColorStop(0.18, `rgba(${accentRGB},0.42)`);
      gradient.addColorStop(0.5, `rgba(${accentRGB},0.92)`);
      gradient.addColorStop(0.82, `rgba(${accentRGB},0.42)`);
      gradient.addColorStop(1, 'rgba(52, 108, 78, 0.72)');

      ctx.shadowColor = accentColor;
      ctx.shadowBlur  = isLight ? 8 : 14;
      ctx.beginPath();
      ctx.roundRect(px - paddle.w / 2, py, paddle.w, paddle.h, pr);
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.strokeStyle = `rgba(${accentRGB},0.92)`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    // Controls
    gameWrap.addEventListener('mousemove', (e) => {
      if (!running) return;
      const rect = gameWrap.getBoundingClientRect();
      paddle.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    });

    const handleGameTouch = (e) => {
      if (!running || !e.touches || !e.touches.length) return;
      e.preventDefault();
      const rect = gameWrap.getBoundingClientRect();
      paddle.x = Math.max(0, Math.min(1, (e.touches[0].clientX - rect.left) / rect.width));
    };
    gameWrap.addEventListener('touchstart', handleGameTouch, { passive: false });
    gameWrap.addEventListener('touchmove', handleGameTouch, { passive: false });

    // Keyboard controls — Arrow keys or A/D while the game is running
    const isLeftKey = (key) => key === 'ArrowLeft' || key === 'a' || key === 'A';
    const isRightKey = (key) => key === 'ArrowRight' || key === 'd' || key === 'D';

    window.addEventListener('keydown', (e) => {
      if (!running) return;
      if (isLeftKey(e.key)) {
        keys.left = true;
        e.preventDefault(); // stop the page scrolling mid-game
      } else if (isRightKey(e.key)) {
        keys.right = true;
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (isLeftKey(e.key)) keys.left = false;
      else if (isRightKey(e.key)) keys.right = false;
    });

    window.addEventListener('blur', () => {
      keys.left = false;
      keys.right = false;
    });

    if (startBtn)   startBtn.addEventListener('click', startGame);
    if (restartBtn) restartBtn.addEventListener('click', startGame);
    window.addEventListener('resize', resize);

    resize();
  }

  /* ==========================================================================
     10. Footer — particle name (hover & touch/scratch to scatter)
     ========================================================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const footerName = document.getElementById('footer-name');
  const footerCanvas = document.getElementById('footer-name-canvas');

  if (footerName && footerCanvas && !prefersReducedMotion) {
    const fctx = footerCanvas.getContext('2d');
    const NAME = 'Faheem J';
    const REPEL_RADIUS = 82;
    const isCoarseDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const hintEl = footerName.querySelector('.footer-name__hint');
    if (hintEl) {
      hintEl.textContent = isCoarseDevice
        ? 'Season’s Greetings · Touch & scratch across the name'
        : 'Season’s Greetings · Move cursor over the name';
    }

    let parts = [];
    let footerStars = [];
    let fw = 0;
    let fh = 0;
    let fRaf = null;
    let hot = false;
    let isTouchActive = false;
    let lastTouchEnd = 0;
    let onScreen = false;
    let idleFrames = 0;
    let mx = -9999;
    let my = -9999;
    let svx = 0;
    let svy = 0;

    const spawnFooterStar = (x, y) => {
      if (footerStars.length > 48) return;
      footerStars.push({
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 24,
        vx: (Math.random() - 0.5) * 1.4 + svx * 0.08,
        vy: -0.4 - Math.random() * 1.2 + svy * 0.06,
        r: 2.2 + Math.random() * 2.8,
        alpha: 0.95,
        gold: Math.random() > 0.35
      });
    };

    const buildNameParticles = () => {
      const rect = footerName.getBoundingClientRect();
      fw = Math.max(1, Math.round(rect.width));
      fh = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      footerCanvas.width = Math.round(fw * dpr);
      footerCanvas.height = Math.round(fh * dpr);
      fctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement('canvas');
      off.width = fw;
      off.height = fh;
      const octx = off.getContext('2d');

      // Extra-bold name fitted to the full width of the screen (title case)
      const fontAt = (s) => `800 ${s}px "Plus Jakarta Sans", sans-serif`;
      octx.font = fontAt(100);
      const m = octx.measureText(NAME);
      const wRatio = m.width / 100;
      const inkRatio = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / 100 || 0.95;
      const ascRatio = (m.actualBoundingBoxAscent || 72) / 100;

      const targetWidth = fw * 0.96;
      const hintReserve = Math.max(36, Math.round(fh * 0.14));
      const availH = Math.max(48, fh - hintReserve);
      let size = wRatio > 0 ? targetWidth / wRatio : availH * 0.8;
      const maxSize = (availH * 0.92) / inkRatio;
      if (size > maxSize) size = maxSize;

      octx.font = fontAt(size);
      octx.fillStyle = '#fff';
      octx.textAlign = 'center';
      octx.textBaseline = 'alphabetic';
      const baselineY = Math.max(ascRatio * size + 4, (availH - inkRatio * size) / 2 + ascRatio * size);
      octx.fillText(NAME, fw / 2, baselineY);

      const pixels = octx.getImageData(0, 0, fw, fh).data;
      const step = 2;
      parts = [];
      for (let y = 0; y < fh; y += step) {
        for (let x = 0; x < fw; x += step) {
          if (pixels[(y * fw + x) * 4 + 3] > 140) {
            parts.push({ x, y, hx: x, hy: y, vx: 0, vy: 0 });
          }
        }
      }
      idleFrames = 0;
    };

    const startNameLoop = () => {
      if (fRaf === null && (onScreen || hot)) fRaf = requestAnimationFrame(drawName);
    };

    const drawName = () => {
      fctx.clearRect(0, 0, fw, fh);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      fctx.fillStyle = isLight ? 'rgba(138, 106, 63, 0.92)' : 'rgba(217, 195, 163, 0.94)';
      const dot = 1.7;
      const activeRadius = isTouchActive ? Math.max(54, Math.min(84, Math.round(fw * 0.17))) : REPEL_RADIUS;
      const activeR2 = activeRadius * activeRadius;
      const activeStrength = isTouchActive ? 7.2 : 6;
      let moving = false;

      if (hot && Math.random() < 0.45) {
        spawnFooterStar(mx, my);
      }

      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];

        if (hot) {
          const dx = p.x - mx;
          const dy = p.y - my;
          const d2 = dx * dx + dy * dy;
          if (d2 < activeR2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const falloff = 1 - d / activeRadius;
            const force = falloff * activeStrength;
            p.vx += (dx / d) * force + svx * 0.14 * falloff;
            p.vy += (dy / d) * force + svy * 0.14 * falloff;
          }
        }

        p.vx += (p.hx - p.x) * 0.055;
        p.vy += (p.hy - p.y) * 0.055;
        p.vx *= 0.88;
        p.vy *= 0.88;
        p.x += p.vx;
        p.y += p.vy;

        if (Math.abs(p.x - p.hx) > 0.12 || Math.abs(p.vx) > 0.12 || Math.abs(p.y - p.hy) > 0.12 || Math.abs(p.vy) > 0.12) {
          moving = true;
        }
        fctx.fillRect(p.x, p.y, dot, dot);
      }

      // Draw festive 4-point star sparkles along hover / scratch wake
      for (let i = footerStars.length - 1; i >= 0; i--) {
        const st = footerStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.vy += 0.03;
        st.alpha -= 0.025;
        if (st.alpha <= 0) {
          footerStars.splice(i, 1);
          continue;
        }
        moving = true;
        const r = st.r;
        fctx.beginPath();
        fctx.moveTo(st.x, st.y - r);
        fctx.quadraticCurveTo(st.x, st.y, st.x + r, st.y);
        fctx.quadraticCurveTo(st.x, st.y, st.x, st.y + r);
        fctx.quadraticCurveTo(st.x, st.y, st.x - r, st.y);
        fctx.quadraticCurveTo(st.x, st.y, st.x, st.y - r);
        fctx.fillStyle = st.gold
          ? (isLight ? `rgba(138, 106, 63, ${st.alpha})` : `rgba(235, 206, 152, ${st.alpha})`)
          : (isLight ? `rgba(94, 94, 102, ${st.alpha * 0.8})` : `rgba(255, 255, 255, ${st.alpha})`);
        fctx.fill();
      }

      svx *= 0.7;
      svy *= 0.7;

      // Stop the loop once everything has settled and the pointer/touch is away
      if (!hot && !moving) {
        idleFrames++;
        if (idleFrames > 24) {
          cancelAnimationFrame(fRaf);
          fRaf = null;
          return;
        }
      } else {
        idleFrames = 0;
      }
      fRaf = requestAnimationFrame(drawName);
    };

    const bootFooterName = () => {
      buildNameParticles();
      footerName.classList.add('is-active');
      startNameLoop();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(bootFooterName);
    } else {
      bootFooterName();
    }

    const updatePoint = (clientX, clientY, fromTouch) => {
      const rect = footerCanvas.getBoundingClientRect();
      const nx = clientX - rect.left;
      const ny = clientY - rect.top;
      if (hot && mx > -9000) {
        svx = Math.max(-28, Math.min(28, nx - mx));
        svy = Math.max(-28, Math.min(28, ny - my));
      } else {
        svx = 0;
        svy = 0;
      }
      mx = nx;
      my = ny;
      isTouchActive = Boolean(fromTouch);
      if (!hot) {
        hot = true;
        footerName.classList.add('is-hot');
      }
      idleFrames = 0;
      onScreen = true;
      startNameLoop();
    };

    const endInteraction = (fromTouch) => {
      if (fromTouch) lastTouchEnd = Date.now();
      hot = false;
      isTouchActive = false;
      svx = 0;
      svy = 0;
      footerName.classList.remove('is-hot');
      idleFrames = 0;
      startNameLoop();
    };

    footerName.addEventListener('mousemove', (e) => {
      if (isTouchActive || Date.now() - lastTouchEnd < 650) return;
      updatePoint(e.clientX, e.clientY, false);
    });

    footerName.addEventListener('mouseleave', () => {
      if (isTouchActive) return;
      endInteraction(false);
    });

    footerName.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches || !e.touches.length) return;
        e.preventDefault();
        const t = e.touches[0];
        updatePoint(t.clientX, t.clientY, true);
      },
      { passive: false }
    );

    footerName.addEventListener(
      'touchmove',
      (e) => {
        if (!e.touches || !e.touches.length) return;
        e.preventDefault();
        const t = e.touches[0];
        updatePoint(t.clientX, t.clientY, true);
      },
      { passive: false }
    );

    footerName.addEventListener('touchend', (e) => {
      if (e.touches && e.touches.length > 0) {
        const t = e.touches[0];
        updatePoint(t.clientX, t.clientY, true);
      } else {
        endInteraction(true);
      }
    });

    footerName.addEventListener('touchcancel', () => endInteraction(true));

    if ('IntersectionObserver' in window) {
      const nameObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            onScreen = entry.isIntersecting;
            if (onScreen) startNameLoop();
          });
        },
        { rootMargin: '120px' }
      );
      nameObserver.observe(footerName);
    } else {
      onScreen = true;
      startNameLoop();
    }

    let nameResizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(nameResizeTimer);
      nameResizeTimer = setTimeout(() => {
        buildNameParticles();
        startNameLoop();
      }, 180);
    });
  }

  /* ==========================================================================
     11. About page — Interactive 4-Discipline Craft Studio (#hero-stage)
     ========================================================================== */
  const heroStage = document.getElementById('hero-stage');

  if (heroStage && heroStage.classList.contains('craft-studio')) {
    const DISCIPLINES = {
      uiux: {
        title: 'UI/UX Design',
        subtitle: 'Understand \u00b7 Structure \u00b7 Craft \u2014 Websites & conversion flows',
        years: '04',
        unit: 'Years',
        tools: 'Tools: Figma \u00b7 Framer \u00b7 Webflow'
      },
      graphic: {
        title: 'Graphic Design',
        subtitle: 'Original logos, brand systems & campaign visuals',
        years: '04',
        unit: 'Years',
        tools: 'Tools: Illustrator \u00b7 Photoshop \u00b7 InDesign'
      },
      editing: {
        title: 'Video Editing',
        subtitle: 'Rhythmic cuts, pacing & retention-first storytelling',
        years: '03',
        unit: 'Years',
        tools: 'Tools: Premiere Pro \u00b7 DaVinci Resolve'
      },
      motion: {
        title: 'Motion Graphics',
        subtitle: 'Kinetic typography, easing curves & visual polish',
        years: '02',
        unit: 'Years',
        tools: 'Tools: After Effects \u00b7 Spline'
      }
    };

    const tabs = Array.from(heroStage.querySelectorAll('[data-craft-tab]'));
    const panels = {
      uiux: document.getElementById('craft-panel-uiux'),
      graphic: document.getElementById('craft-panel-graphic'),
      editing: document.getElementById('craft-panel-editing'),
      motion: document.getElementById('craft-panel-motion')
    };
    const craftTitle = document.getElementById('craft-title');
    const craftSubtitle = document.getElementById('craft-subtitle');
    const craftYearsNum = document.getElementById('craft-years-num');
    const craftYearsUnit = document.getElementById('craft-years-unit');
    const craftTools = document.getElementById('craft-tools');

    let stopEditingPlayback = () => {};
    let triggerMotionPreview = () => {};

    const switchDiscipline = (key) => {
      const meta = DISCIPLINES[key];
      if (!meta) return;

      if (key !== 'editing') stopEditingPlayback();

      tabs.forEach((tab) => {
        const active = tab.dataset.craftTab === key;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });

      Object.keys(panels).forEach((panelKey) => {
        const panel = panels[panelKey];
        if (!panel) return;
        const active = panelKey === key;
        panel.hidden = !active;
        panel.classList.toggle('is-active', active);
      });

      if (craftTitle) craftTitle.textContent = meta.title;
      if (craftSubtitle) craftSubtitle.textContent = meta.subtitle;
      if (craftYearsNum) craftYearsNum.textContent = meta.years;
      if (craftYearsUnit) craftYearsUnit.textContent = meta.unit;
      if (craftTools) craftTools.textContent = meta.tools;

      if (key === 'motion') {
        requestAnimationFrame(() => triggerMotionPreview());
      }
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => switchDiscipline(tab.dataset.craftTab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const dir = e.key === 'ArrowRight' ? 1 : -1;
          const next = tabs[(index + dir + tabs.length) % tabs.length];
          next.focus();
          switchDiscipline(next.dataset.craftTab);
        }
      });
    });

    /* --- 11a. UI/UX Studio: Fidelity Slider + Hotspots --- */
    const uxStage = document.getElementById('ux-stage');
    const uxSlider = document.getElementById('ux-fidelity-slider');
    const uxFidelityLabel = document.getElementById('ux-fidelity-label');
    const uxMeasureBadge = document.getElementById('ux-measure-badge');
    const uxRationale = document.getElementById('ux-rationale');
    const uxPhases = Array.from(heroStage.querySelectorAll('[data-ux-phase]'));
    const uxHotspots = Array.from(heroStage.querySelectorAll('[data-ux-hotspot]'));

    const UX_NOTES = {
      nav: '<strong>Header Navigation:</strong> Three-zone alignment keeps brand, links, and primary action scannable in one row.',
      hero: '<strong>Type Hierarchy:</strong> Display contrast and balanced line length guide the eye straight to the core value.',
      cta: '<strong>Conversion CTA:</strong> High-contrast primary action with clear next-step framing and tactile feedback.'
    };

    const applyUxFidelity = (val) => {
      const n = Math.max(0, Math.min(100, Number(val)));
      let stageName = 'understand';
      let label = `${n}% Understand`;
      let measure = 'Audit Flow';

      if (n >= 75) {
        stageName = 'craft';
        label = `${n}% Craft`;
        measure = 'Ready for Handoff';
      } else if (n >= 34) {
        stageName = 'structure';
        label = `${n}% Structure`;
        measure = 'Gap 16px \u00b7 12 Col';
      }

      if (uxStage) uxStage.dataset.stage = stageName;
      if (uxFidelityLabel) uxFidelityLabel.textContent = label;
      if (uxMeasureBadge) uxMeasureBadge.textContent = measure;

      uxPhases.forEach((btn) => {
        const target = Number(btn.dataset.uxPhase);
        const active =
          (target === 0 && stageName === 'understand') ||
          (target === 50 && stageName === 'structure') ||
          (target === 100 && stageName === 'craft');
        btn.classList.toggle('is-active', active);
      });
    };

    if (uxSlider) {
      uxSlider.addEventListener('input', (e) => applyUxFidelity(e.target.value));
    }

    uxPhases.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.uxPhase;
        if (uxSlider) uxSlider.value = val;
        applyUxFidelity(val);
      });
    });

    uxHotspots.forEach((spot) => {
      spot.addEventListener('click', () => {
        uxHotspots.forEach((s) => s.classList.remove('is-selected'));
        spot.classList.add('is-selected');
        const key = spot.dataset.uxHotspot;
        if (uxRationale && UX_NOTES[key]) {
          uxRationale.innerHTML = UX_NOTES[key];
        }
      });
    });

    /* --- 11b. Graphic Design Studio: Layout, Grid & Palette --- */
    const gfxStage = document.getElementById('gfx-stage');
    const gfxGuides = document.getElementById('gfx-guides');
    const gfxGridToggle = document.getElementById('gfx-grid-toggle');
    const gfxKicker = document.getElementById('gfx-kicker');
    const gfxMark = document.getElementById('gfx-mark');
    const gfxCaption = document.getElementById('gfx-caption');
    const gfxTrackingSlider = document.getElementById('gfx-tracking-slider');
    const gfxLayouts = Array.from(heroStage.querySelectorAll('[data-gfx-layout]'));
    const gfxSwatches = Array.from(heroStage.querySelectorAll('[data-gfx-palette]'));

    const GFX_COPY = {
      monogram: {
        kicker: 'Identity Specimen \u00b7 01',
        mark: 'FJ',
        caption: 'Visual systems that hold up from favicon to billboard.'
      },
      poster: {
        kicker: 'Editorial Layout \u00b7 02',
        mark: 'FORM & SCALE',
        caption: 'Strong contrast, disciplined whitespace and campaign hierarchy.'
      },
      packaging: {
        kicker: 'Print & Packaging \u00b7 03',
        mark: 'FAHEEM // 04',
        caption: 'Production-ready dielines, type locks and tactile brand marks.'
      }
    };

    gfxLayouts.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.gfxLayout;
        if (!GFX_COPY[key]) return;
        gfxLayouts.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (gfxStage) gfxStage.dataset.layout = key;
        if (gfxKicker) gfxKicker.textContent = GFX_COPY[key].kicker;
        if (gfxMark) gfxMark.textContent = GFX_COPY[key].mark;
        if (gfxCaption) gfxCaption.textContent = GFX_COPY[key].caption;
      });
    });

    if (gfxGridToggle && gfxGuides) {
      gfxGridToggle.addEventListener('click', () => {
        const hidden = gfxGuides.classList.toggle('is-hidden');
        gfxGridToggle.setAttribute('aria-pressed', String(!hidden));
        gfxGridToggle.textContent = hidden ? 'Grid: Off' : 'Grid: On';
      });
    }

    gfxSwatches.forEach((swatch) => {
      swatch.addEventListener('click', () => {
        gfxSwatches.forEach((s) => s.classList.toggle('is-active', s === swatch));
        if (gfxStage) gfxStage.dataset.palette = swatch.dataset.gfxPalette;
      });
    });

    if (gfxTrackingSlider && gfxMark) {
      gfxTrackingSlider.addEventListener('input', (e) => {
        const em = (Number(e.target.value) / 100).toFixed(2);
        gfxMark.style.setProperty('--gfx-tracking', `${em}em`);
      });
    }

    /* --- 11c. Video Editing Studio: Playhead & Timeline Scrubber --- */
    const editPlayBtn = document.getElementById('edit-play-btn');
    const editTimeline = document.getElementById('edit-timeline');
    const editPlayhead = document.getElementById('edit-playhead');
    const editTimecode = document.getElementById('edit-timecode');
    const editClipLabel = document.getElementById('edit-clip-label');
    const editHeadline = document.getElementById('edit-headline');
    const editNote = document.getElementById('edit-note');
    const editBars = Array.from(document.querySelectorAll('#edit-bars span'));
    const editClips = Array.from(heroStage.querySelectorAll('[data-edit-seek]'));
    const editSpeeds = Array.from(heroStage.querySelectorAll('[data-edit-speed]'));

    const EDIT_SEGMENTS = [
      { max: 27, label: '01 Hook \u00b7 00:00', headline: 'Open on motion within 0.8s', note: '<strong>Cut Note:</strong> First frame hooks attention before title card; drag timeline or click any clip to scrub.' },
      { max: 56, label: '02 Pace \u00b7 00:06', headline: 'Tight J-cuts keep narrative moving', note: '<strong>Pacing Note:</strong> Audio leads the visual cut by 6 frames so transitions feel invisible.' },
      { max: 81, label: '03 Climax \u00b7 00:13', headline: 'Match-action cuts on beat drops', note: '<strong>Rhythm Note:</strong> Speed ramps align product reveals directly to percussion transients.' },
      { max: 101, label: '04 Resolve \u00b7 00:19', headline: 'Clean brand lockup & CTA hold', note: '<strong>Resolve Note:</strong> Hold final frame for 2.5s so the brand mark and message land cleanly.' }
    ];

    let editProgress = 0;
    let editPlaying = false;
    let editSpeed = 1;
    let editRaf = null;
    let editLastTs = 0;
    let editDragging = false;

    const renderEditFrame = (pct) => {
      editProgress = Math.max(0, Math.min(100, pct));
      if (editPlayhead) editPlayhead.style.left = `${editProgress.toFixed(2)}%`;

      const totalSeconds = (editProgress / 100) * 24;
      const secs = Math.floor(totalSeconds);
      const frames = Math.floor((totalSeconds - secs) * 24);
      if (editTimecode) {
        editTimecode.textContent = `00:00:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
      }

      let segIndex = 0;
      for (let i = 0; i < EDIT_SEGMENTS.length; i++) {
        if (editProgress <= EDIT_SEGMENTS[i].max) {
          segIndex = i;
          break;
        }
      }
      const seg = EDIT_SEGMENTS[segIndex];
      if (editClipLabel) editClipLabel.textContent = seg.label;
      if (editHeadline) editHeadline.textContent = seg.headline;
      if (editNote) editNote.innerHTML = seg.note;

      editClips.forEach((c, idx) => c.classList.toggle('is-active', idx === segIndex));

      editBars.forEach((bar, i) => {
        const wave = 0.28 + 0.65 * Math.abs(Math.sin(editProgress * 0.24 + i * 0.72));
        bar.style.transform = `scaleY(${wave.toFixed(2)})`;
      });
    };

    const tickEdit = (ts) => {
      if (!editPlaying) return;
      if (!editLastTs) editLastTs = ts;
      const dt = (ts - editLastTs) / 1000;
      editLastTs = ts;
      let next = editProgress + (dt / 24) * 100 * editSpeed * 2.5;
      if (next >= 100) next = 0;
      renderEditFrame(next);
      editRaf = requestAnimationFrame(tickEdit);
    };

    stopEditingPlayback = () => {
      editPlaying = false;
      editLastTs = 0;
      if (editRaf) cancelAnimationFrame(editRaf);
      editRaf = null;
      if (editPlayBtn) {
        editPlayBtn.textContent = 'Play Cut';
        editPlayBtn.classList.add('is-active');
      }
    };

    if (editPlayBtn) {
      editPlayBtn.addEventListener('click', () => {
        if (editPlaying) {
          stopEditingPlayback();
        } else {
          editPlaying = true;
          editLastTs = 0;
          editPlayBtn.textContent = 'Pause Cut';
          editRaf = requestAnimationFrame(tickEdit);
        }
      });
    }

    editSpeeds.forEach((btn) => {
      btn.addEventListener('click', () => {
        editSpeed = Number(btn.dataset.editSpeed) || 1;
        editSpeeds.forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });

    const scrubTimelineAt = (clientX) => {
      if (!editTimeline) return;
      const rect = editTimeline.getBoundingClientRect();
      const pct = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
      renderEditFrame(pct);
    };

    editClips.forEach((clip) => {
      clip.addEventListener('click', (e) => {
        e.stopPropagation();
        renderEditFrame(Number(clip.dataset.editSeek) || 0);
      });
    });

    if (editTimeline) {
      editTimeline.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.edit-clip')) return;
        editDragging = true;
        editTimeline.setPointerCapture(e.pointerId);
        scrubTimelineAt(e.clientX);
      });
      editTimeline.addEventListener('pointermove', (e) => {
        if (editDragging) scrubTimelineAt(e.clientX);
      });
      editTimeline.addEventListener('pointerup', () => {
        editDragging = false;
      });
    }

    renderEditFrame(12);

    /* --- 11d. Motion Graphics Studio: Interactive Bezier Curve --- */
    const motionSvg = document.getElementById('motion-svg');
    const motionP1 = document.getElementById('motion-p1');
    const motionP2 = document.getElementById('motion-p2');
    const motionH1Line = document.getElementById('motion-h1-line');
    const motionH2Line = document.getElementById('motion-h2-line');
    const motionCurvePath = document.getElementById('motion-curve-path');
    const motionReadout = document.getElementById('motion-bezier-readout');
    const motionPuck = document.getElementById('motion-puck');
    const motionWord = document.getElementById('motion-word');
    const motionDurSlider = document.getElementById('motion-dur-slider');
    const motionDurLabel = document.getElementById('motion-dur-label');
    const motionReplayBtn = document.getElementById('motion-replay-btn');
    const motionPresets = Array.from(heroStage.querySelectorAll('[data-bezier]'));

    const BOX = { x0: 16, y0: 104, x1: 144, y1: 16 };
    let bezier = [0.16, 1.0, 0.3, 1.0];
    let motionDur = 0.7;
    let activeKnob = null;

    const toSvgX = (nx) => BOX.x0 + nx * (BOX.x1 - BOX.x0);
    const toSvgY = (ny) => BOX.y0 - ny * (BOX.y0 - BOX.y1);

    const renderBezier = () => {
      const [x1, y1, x2, y2] = bezier;
      const sx1 = toSvgX(x1);
      const sy1 = toSvgY(y1);
      const sx2 = toSvgX(x2);
      const sy2 = toSvgY(y2);

      if (motionP1) {
        motionP1.setAttribute('cx', sx1.toFixed(1));
        motionP1.setAttribute('cy', sy1.toFixed(1));
      }
      if (motionP2) {
        motionP2.setAttribute('cx', sx2.toFixed(1));
        motionP2.setAttribute('cy', sy2.toFixed(1));
      }
      if (motionH1Line) {
        motionH1Line.setAttribute('x2', sx1.toFixed(1));
        motionH1Line.setAttribute('y2', sy1.toFixed(1));
      }
      if (motionH2Line) {
        motionH2Line.setAttribute('x2', sx2.toFixed(1));
        motionH2Line.setAttribute('y2', sy2.toFixed(1));
      }
      if (motionCurvePath) {
        motionCurvePath.setAttribute(
          'd',
          `M ${BOX.x0} ${BOX.y0} C ${sx1.toFixed(1)} ${sy1.toFixed(1)}, ${sx2.toFixed(1)} ${sy2.toFixed(1)}, ${BOX.x1} ${BOX.y1}`
        );
      }
      if (motionReadout) {
        motionReadout.textContent = bezier.map((v) => v.toFixed(2)).join(', ');
      }
    };

    triggerMotionPreview = () => {
      if (!motionPuck) return;
      const track = motionPuck.parentElement;
      if (track) {
        const travel = Math.max(40, track.clientWidth - motionPuck.offsetWidth - 8);
        motionPuck.style.setProperty('--motion-travel', `${travel}px`);
      }

      const curveStr = `cubic-bezier(${bezier.map((v) => v.toFixed(3)).join(',')})`;
      const dur = prefersReducedMotion ? 0.01 : motionDur;

      motionPuck.style.transition = 'none';
      motionPuck.classList.remove('is-moved');
      if (motionWord) {
        motionWord.style.transition = 'none';
        motionWord.style.opacity = prefersReducedMotion ? '1' : '0.25';
        motionWord.style.transform = prefersReducedMotion ? 'none' : 'translateY(6px)';
      }

      void motionPuck.offsetWidth;

      motionPuck.style.transition = `transform ${dur}s ${curveStr}`;
      motionPuck.classList.add('is-moved');
      if (motionWord) {
        motionWord.style.transition = `transform ${dur}s ${curveStr}, opacity ${dur}s ease`;
        motionWord.style.opacity = '1';
        motionWord.style.transform = 'translateY(0)';
      }
    };

    const updateKnobFromPointer = (clientX, clientY, which) => {
      if (!motionSvg) return;
      const rect = motionSvg.getBoundingClientRect();
      const vx = ((clientX - rect.left) / Math.max(1, rect.width)) * 160;
      const vy = ((clientY - rect.top) / Math.max(1, rect.height)) * 120;
      const nx = Math.max(0, Math.min(1, (vx - BOX.x0) / (BOX.x1 - BOX.x0)));
      const ny = Math.max(-0.35, Math.min(1.45, (BOX.y0 - vy) / (BOX.y0 - BOX.y1)));

      if (which === 1) {
        bezier[0] = nx;
        bezier[1] = ny;
      } else {
        bezier[2] = nx;
        bezier[3] = ny;
      }
      motionPresets.forEach((p) => p.classList.remove('is-active'));
      renderBezier();
    };

    if (motionP1 && motionSvg) {
      motionP1.addEventListener('pointerdown', (e) => {
        activeKnob = 1;
        motionSvg.setPointerCapture(e.pointerId);
      });
    }
    if (motionP2 && motionSvg) {
      motionP2.addEventListener('pointerdown', (e) => {
        activeKnob = 2;
        motionSvg.setPointerCapture(e.pointerId);
      });
    }
    if (motionSvg) {
      motionSvg.addEventListener('pointermove', (e) => {
        if (activeKnob) updateKnobFromPointer(e.clientX, e.clientY, activeKnob);
      });
      motionSvg.addEventListener('pointerup', () => {
        if (activeKnob) {
          activeKnob = null;
          triggerMotionPreview();
        }
      });
    }

    motionPresets.forEach((btn) => {
      btn.addEventListener('click', () => {
        bezier = btn.dataset.bezier.split(',').map(Number);
        motionPresets.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderBezier();
        triggerMotionPreview();
      });
    });

    if (motionDurSlider) {
      motionDurSlider.addEventListener('input', (e) => {
        motionDur = Number(e.target.value) / 100;
        if (motionDurLabel) motionDurLabel.textContent = `${motionDur.toFixed(2)}s`;
      });
      motionDurSlider.addEventListener('change', () => triggerMotionPreview());
    }

    if (motionReplayBtn) {
      motionReplayBtn.addEventListener('click', () => triggerMotionPreview());
    }

    renderBezier();
  }

  /* ==========================================================================
     12. Skills page — Interactive Stack & Deliverable Workbench
     ========================================================================== */
  const skillsWorkbench = document.getElementById('skills-workbench');

  if (skillsWorkbench) {
    const TRACKS = {
      uiux: {
        name: 'UI/UX & Digital',
        exp: '04 Years · Primary Core',
        linkText: 'Explore UI/UX work →',
        linkHref: 'archive.html',
        tools: [
          { id: 'figma', name: 'Figma', logo: 'figma.svg', role: 'Component systems, responsive wireframes, and interactive click-through prototypes.' },
          { id: 'framer', name: 'Framer', logo: 'framer.svg', role: 'High-polish marketing sites, scroll choreography, and rapid interactive web builds.' },
          { id: 'webflow', name: 'Webflow', logo: 'webflow.svg', role: 'Production responsive layouts, CMS structures, and clean client handoffs.' },
          { id: 'spline', name: 'Spline', logo: 'spline.png', role: 'Interactive 3D accents and spatial hero visuals for modern web pages.' }
        ],
        deliverables: [
          { title: 'UI/UX & Website Design', tools: ['figma', 'framer', 'webflow'], note: 'Structured from Figma hierarchy into live Framer or Webflow pages.' },
          { title: 'Landing Page Design', tools: ['figma', 'framer', 'spline'], note: 'Focused hero storytelling with Spline depth and clear conversion cues.' },
          { title: 'Wireframing & Interactive Prototyping', tools: ['figma', 'framer'], note: 'Clickable user flows validated early before full production build.' },
          { title: 'Conversion-Oriented Layouts', tools: ['figma', 'webflow'], note: 'Calm visual pacing, scannable sections, and high-intent booking CTAs.' }
        ]
      },
      brand: {
        name: 'Graphic, Brand & Visual',
        exp: '04 Years · Identity & Campaigns',
        linkText: 'Explore Brand & PDFs →',
        linkHref: 'archive.html',
        tools: [
          { id: 'illustrator', name: 'Illustrator', logo: 'illustrator.svg', role: 'Original vector logos, brand marks, and scalable geometric identity grids.' },
          { id: 'photoshop', name: 'Photoshop', logo: 'photoshop.svg', role: 'Campaign key visuals, retouching, mockups, and social creative compositing.' },
          { id: 'indesign', name: 'InDesign', logo: 'adobeindesign.svg', role: 'Multi-page brand profile decks, editorial spreads, and print-ready PDFs.' },
          { id: 'canva', name: 'Canva', logo: 'canva.png', role: 'Fast campaign templates and shareable social kits ready for client teams.' }
        ],
        deliverables: [
          { title: 'Logo Design & Brand Identity', tools: ['illustrator', 'photoshop'], note: 'Precision vector marks paired with real-world brand mockups.' },
          { title: 'Social Media & Marketing Creatives', tools: ['photoshop', 'canva', 'illustrator'], note: 'Scroll-stopping feed creatives built for consistent brand recall.' },
          { title: 'Brand Profile Decks & PDFs', tools: ['indesign', 'illustrator'], note: 'Editorial company profiles structured like Explorex and Markhor.' },
          { title: 'Event Branding & Posters', tools: ['illustrator', 'photoshop'], note: 'Bold typographic compositions engineered for screens and print.' }
        ]
      },
      video: {
        name: 'Video & Motion',
        exp: '03y Editing · 02y Motion',
        linkText: 'Watch Video Reels →',
        linkHref: 'archive.html',
        tools: [
          { id: 'premiere', name: 'Premiere Pro', logo: 'premiere.svg', role: 'Narrative pacing, rhythmic timeline cuts, sound sync, and campaign assembly.' },
          { id: 'davinci', name: 'DaVinci Resolve', logo: 'davinci.svg', role: 'Color grading, tonal consistency, and polished finishing across edits.' },
          { id: 'aftereffects', name: 'After Effects', logo: 'aftereffects.svg', role: 'Kinetic typography, UI motion reveals, and custom brand stings.' },
          { id: 'capcut', name: 'CapCut', logo: 'capcut.svg', cls: 'tool-chip__logo--invert', role: 'Fast-turnaround short-form pacing, captions, and social hook iterations.' }
        ],
        deliverables: [
          { title: 'Video Editing & Visual Pacing', tools: ['premiere', 'davinci', 'capcut'], note: 'Tight story rhythm cut on beat and graded for visual consistency.' },
          { title: 'Motion Graphics & Logo Reveals', tools: ['aftereffects'], note: 'Custom animated brand reveals and kinetic type built in After Effects.' },
          { title: 'Promotional & AI Commercials', tools: ['premiere', 'aftereffects', 'davinci'], note: 'High-retention commercial spots blending motion graphics and color.' },
          { title: 'Social Media Reels', tools: ['capcut', 'premiere', 'aftereffects'], note: 'Vertical hooks structured to hold attention in the first three seconds.' }
        ]
      },
      ai: {
        name: 'AI & Vibe Coding',
        exp: '22-Tool Production Stack',
        linkText: 'Try AI Clone →',
        linkHref: 'clone.html',
        tools: [
          { id: 'cursor', name: 'Cursor', logo: 'cursor.svg', cls: 'tool-chip__logo--invert', role: 'AI-native code editor for shipping interactive web portfolios and custom UIs.' },
          { id: 'claude', name: 'Claude', logo: 'claude.svg', role: 'Architecture reasoning, copy refinement, and clean front-end iteration.' },
          { id: 'gemini', name: 'Gemini', logo: 'gemini.svg', role: 'Multimodal reasoning, voice synthesis, and live AI portfolio guides.' },
          { id: 'googleflow', name: 'Google Flow', logo: 'google-flow.png', cls: 'tool-chip__logo--round', role: 'AI filmmaking and cinematic scene generation for creative storytelling.' },
          { id: 'googleaistudio', name: 'Google AI Studio', logo: 'google-ai-studio.png', role: 'Rapid app building, prototyping, and deploying AI-powered web experiences.' },
          { id: 'chatgpt', name: 'ChatGPT', logo: 'chatgpt.svg', cls: 'tool-chip__logo--invert', role: 'Rapid ideation, content structuring, and automation scripting.' },
          { id: 'higgsfield', name: 'Higgsfield', logo: 'higgsfield.png', role: 'AI-assisted commercial video scenes and kinetic visual exploration.' },
          { id: 'opencode', name: 'OpenCode', logo: 'opencode.svg', cls: 'tool-chip__logo--round', role: 'Terminal coding workflows and fast multi-file prototyping.' },
          { id: 'freebuff', name: 'Freebuff', logo: 'freebuff.png', cls: 'tool-chip__logo--round', role: 'Rapid iterative coding assistance during hands-on web builds.' },
          { id: 'antigravity', name: 'Antigravity', logo: 'antigravity.svg', role: 'Agentic full-stack building and visual layout exploration.' }
        ],
        deliverables: [
          { title: 'Interactive Web Prototypes', tools: ['cursor', 'claude', 'antigravity', 'googleaistudio'], note: 'Turning static Figma directions into live, cursor-reactive web builds.' },
          { title: 'AI Commercial & Visual Experiments', tools: ['higgsfield', 'googleflow', 'gemini', 'chatgpt'], note: 'Exploring AI-assisted video scenes and rapid campaign concepts.' },
          { title: 'Portfolio & Custom AI Guides', tools: ['gemini', 'googleaistudio', 'cursor', 'opencode', 'freebuff'], note: 'Powering live interactive experiences like Faheem’s voice clone.' }
        ]
      }
    };

    const tabButtons = skillsWorkbench.querySelectorAll('.workbench__tab');
    const trackNameEl = document.getElementById('wb-track-name');
    const trackExpEl = document.getElementById('wb-track-exp');
    const toolsWrap = document.getElementById('wb-tools');
    const delivWrap = document.getElementById('wb-deliverables');
    const inspectorTitleEl = document.getElementById('wb-inspector-title');
    const inspectorDetailEl = document.getElementById('wb-inspector-detail');
    const portfolioLinkEl = document.getElementById('wb-portfolio-link');

    let currentTrack = 'uiux';
    let selectedToolId = 'figma';
    let selectedDelivIdx = -1;

    const renderWorkbench = () => {
      const track = TRACKS[currentTrack];
      if (!track || !toolsWrap || !delivWrap) return;

      tabButtons.forEach((btn) => {
        const isActive = btn.getAttribute('data-track') === currentTrack;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      if (trackNameEl) trackNameEl.textContent = track.name;
      if (trackExpEl) trackExpEl.textContent = track.exp;
      if (portfolioLinkEl) {
        portfolioLinkEl.textContent = track.linkText;
        portfolioLinkEl.href = track.linkHref;
      }

      const activeDeliv = selectedDelivIdx >= 0 ? track.deliverables[selectedDelivIdx] : null;
      const activeTool = selectedToolId ? track.tools.find((t) => t.id === selectedToolId) : null;

      toolsWrap.innerHTML = '';
      track.tools.forEach((tool) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'workbench__tool';

        const isToolSelected = activeTool && activeTool.id === tool.id;
        const isToolHighlighted = activeDeliv && activeDeliv.tools.includes(tool.id);
        const isDimmed = (activeDeliv && !isToolHighlighted) || (activeTool && !isToolSelected);

        if (isToolSelected) btn.classList.add('is-selected');
        else if (isToolHighlighted) btn.classList.add('is-highlighted');
        else if (isDimmed) btn.classList.add('is-dimmed');

        btn.setAttribute('aria-pressed', isToolSelected ? 'true' : 'false');

        const img = document.createElement('img');
        img.src = `assets/logos/${tool.logo}`;
        img.alt = '';
        img.width = 16;
        img.height = 16;
        img.className = `tool-chip__logo${tool.cls ? ` ${tool.cls}` : ''}`;

        btn.appendChild(img);
        btn.appendChild(document.createTextNode(tool.name));
        btn.addEventListener('click', () => {
          selectedDelivIdx = -1;
          selectedToolId = selectedToolId === tool.id ? null : tool.id;
          renderWorkbench();
        });
        toolsWrap.appendChild(btn);
      });

      delivWrap.innerHTML = '';
      track.deliverables.forEach((deliv, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'workbench__deliv';

        const isDelivSelected = selectedDelivIdx === idx;
        const isDelivHighlighted = activeTool && deliv.tools.includes(activeTool.id);

        if (isDelivSelected) btn.classList.add('is-selected');
        else if (isDelivHighlighted) btn.classList.add('is-highlighted');

        btn.setAttribute('aria-pressed', isDelivSelected ? 'true' : 'false');

        const titleSpan = document.createElement('span');
        titleSpan.textContent = deliv.title;

        const countSpan = document.createElement('span');
        countSpan.className = 'mono-label workbench__deliv-count';
        countSpan.textContent = `${deliv.tools.length} ${deliv.tools.length === 1 ? 'tool' : 'tools'}`;

        btn.appendChild(titleSpan);
        btn.appendChild(countSpan);
        btn.addEventListener('click', () => {
          selectedToolId = null;
          selectedDelivIdx = selectedDelivIdx === idx ? -1 : idx;
          renderWorkbench();
        });
        delivWrap.appendChild(btn);
      });

      if (inspectorTitleEl && inspectorDetailEl) {
        if (activeTool) {
          inspectorTitleEl.textContent = `${activeTool.name} · Tool Role`;
          inspectorDetailEl.textContent = activeTool.role;
        } else if (activeDeliv) {
          const names = activeDeliv.tools
            .map((id) => track.tools.find((t) => t.id === id)?.name)
            .filter(Boolean)
            .join(' + ');
          inspectorTitleEl.textContent = `${activeDeliv.title} · ${names}`;
          inspectorDetailEl.textContent = activeDeliv.note;
        } else {
          inspectorTitleEl.textContent = `${track.name} · Ready`;
          inspectorDetailEl.textContent = 'Select any software or deliverable above to inspect how it fits into Faheem’s workflow.';
        }
      }
    };

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTrack = btn.getAttribute('data-track');
        if (!nextTrack || !TRACKS[nextTrack] || nextTrack === currentTrack) return;
        currentTrack = nextTrack;
        selectedDelivIdx = -1;
        selectedToolId = TRACKS[nextTrack].tools[0]?.id || null;
        renderWorkbench();
      });
    });

    renderWorkbench();
  }

  /* ==========================================================================
     13. Portfolio page — 3D Vertical Perspective Card Cascade (#work-cascade)
     Receding vertical rolodex deck reading all real project cards from the DOM.
     ========================================================================== */
  const workCascade = document.getElementById('work-cascade');

  if (workCascade) {
    const CATEGORY_META = {
      all: { short: 'All', kicker: 'All Disciplines' },
      uiux: { short: 'UI/UX', kicker: 'UI/UX Design' },
      design: { short: 'Graphic', kicker: 'Graphic Design' },
      carousel: { short: 'Carousels', kicker: 'Instagram Carousel' },
      editing: { short: 'Motion', kicker: 'Video & Motion' },
      profile: { short: 'Profiles', kicker: 'Brand Profile' }
    };

    const MAX_VISIBLE = 9;

    const allItems = Array.from(document.querySelectorAll('#archive-grid .project-card[data-project-id]')).map((card) => {
      const img = card.querySelector('.project-card__media img');
      const vid = card.querySelector('.project-card__media video');
      const mediaWrap = card.querySelector('.project-card__media');
      const titleEl = card.querySelector('.project-card__title');
      const badgeEl = card.querySelector('.project-card__top .mono-label');
      const category = card.dataset.category || 'design';

      return {
        id: card.dataset.projectId,
        category,
        kicker: (badgeEl ? badgeEl.textContent : CATEGORY_META[category]?.kicker || category).trim().toUpperCase(),
        title: (titleEl ? titleEl.textContent : card.dataset.projectId).trim(),
        isVideo: Boolean(vid),
        isScrollShot: Boolean(mediaWrap && mediaWrap.classList.contains('project-card__media--scroll')),
        src: vid ? vid.getAttribute('src') : img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') || '' : titleEl ? titleEl.textContent.trim() : '',
        card
      };
    });

    const stage = document.getElementById('cascade-stage');
    const viewport = document.getElementById('cascade-viewport');
    const head = workCascade.querySelector('.cascade-head');
    const elKicker = document.getElementById('cascade-kicker');
    const elTitle = document.getElementById('cascade-title');
    const elCounter = document.getElementById('cascade-counter');
    const btnPrev = document.getElementById('cascade-prev');
    const btnNext = document.getElementById('cascade-next');
    const btnOpen = document.getElementById('cascade-open');
    const filterBtns = Array.from(workCascade.querySelectorAll('[data-cascade-filter]'));

    let activeFilter = 'all';
    let list = allItems.slice();
    let activeIndex = 0;
    let hoveredIdx = null;
    let cardEls = [];
    let cardHeight = 236;
    let headTimer = null;
    let wheelLock = false;
    let stepTimer = null;
    let touchStartY = null;

    const openItem = (item) => {
      if (!item) return;
      if (typeof window.openProjectView === 'function' && window.openProjectView(item.id)) return;
      if (item.card) item.card.click();
    };

    const populateFilterCounts = () => {
      filterBtns.forEach((btn) => {
        const key = btn.dataset.cascadeFilter;
        const count = key === 'all' ? allItems.length : allItems.filter((i) => i.category === key).length;
        const label = CATEGORY_META[key]?.short || key;
        btn.innerHTML = `<span>${label}</span><span class="cascade-filter__n">${count}</span>`;
      });
    };

    const computeMetrics = () => {
      if (!stage) return;
      const w = Math.min(stage.clientWidth || 416, 416);
      cardHeight = Math.round(w * 0.575);
      const visibleCount = Math.min(list.length, MAX_VISIBLE);
      const maxD = Math.max(0, visibleCount - 1);
      const maxPeek = maxD * 22 - maxD * (maxD - 1) * 0.85;
      const stageH = Math.round(cardHeight + maxPeek + 58);
      stage.style.setProperty('--cascade-card-h', `${cardHeight}px`);
      stage.style.setProperty('--cascade-stage-h', `${stageH}px`);
    };

    const updateHeader = (instant, previewIdx = null) => {
      const displayIdx = previewIdx !== null ? previewIdx : activeIndex;
      const item = list[displayIdx];
      if (!item) return;
      if (elCounter) {
        elCounter.textContent = `${String(displayIdx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
      }

      const applyText = () => {
        if (elKicker) elKicker.textContent = item.kicker;
        if (elTitle) elTitle.textContent = item.title;
      };

      if (instant || prefersReducedMotion || !head) {
        applyText();
        return;
      }

      clearTimeout(headTimer);
      head.classList.add('is-switching');
      headTimer = setTimeout(() => {
        applyText();
        head.classList.remove('is-switching');
      }, 90);
    };

    const syncVideos = () => {
      cardEls.forEach((el, idx) => {
        const vid = el.querySelector('video');
        if (!vid) return;
        if (idx === activeIndex && !prefersReducedMotion) {
          const p = vid.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else {
          vid.pause();
        }
      });
    };

    const layoutCards = (exitingIdx = -1) => {
      const n = list.length;
      if (!n) return;
      const visibleCount = Math.min(n, MAX_VISIBLE);
      const hd = hoveredIdx !== null ? (hoveredIdx - activeIndex + n) % n : -1;
      const isValidHover = hd >= 0 && hd < visibleCount;
      const isFanning = hd > 0 && hd < visibleCount;
      if (stage) stage.classList.toggle('is-fanning', isValidHover);

      cardEls.forEach((el, idx) => {
        const rel = (idx - activeIndex + n) % n;
        const isActive = rel === 0;
        const isHidden = rel >= visibleCount;

        if (idx === exitingIdx) {
          el.classList.remove('is-active', 'is-hidden-slot', 'is-hovered');
          el.classList.add('is-exiting');
          el.setAttribute('aria-hidden', 'true');
          return;
        }

        el.classList.remove('is-exiting');
        el.classList.toggle('is-active', isActive);
        el.classList.toggle('is-hidden-slot', isHidden);
        el.classList.toggle('is-hovered', isValidHover && rel === hd);
        el.setAttribute('aria-hidden', String(isHidden));

        const d = isHidden ? visibleCount : rel;
        let scale = Math.max(0.58, 1 - d * 0.05);
        const peek = d * 22 - d * (d - 1) * 0.85;
        const ty = -peek - cardHeight * (1 - scale);
        const tz = 0;
        let lift = 0;
        let rx = 0;
        const opacity = isHidden ? 0 : Math.max(0.62, 1 - d * 0.045);
        let brightness = Math.max(0.74, 1 - d * 0.03);

        if (isFanning && !isHidden) {
          if (d === hd) {
            lift = -18;
            scale = Math.min(1, scale + 0.036);
            rx = 3.5;
            brightness = 1.1;
          } else if (d > hd) {
            // Part cards behind upward so the hovered card's artwork opens clearly
            lift = -28 * Math.pow(0.84, d - hd - 1);
            brightness = Math.max(0.56, brightness - 0.09);
          } else if (d > 0) {
            // Push intervening front cards downward like thumbing open a rolodex
            lift = 22 * Math.pow(0.82, hd - d - 1);
            brightness = Math.max(0.6, brightness - 0.08);
          } else {
            // Ease front card down subtly so focus lands on the hovered pick
            lift = 10;
            brightness = 0.82;
          }
        } else if (hd === 0 && d === 0 && !isHidden) {
          lift = -6;
          scale = 1.014;
          brightness = 1.05;
        }

        el.style.setProperty('--s', scale.toFixed(4));
        el.style.setProperty('--y', `${ty.toFixed(2)}px`);
        el.style.setProperty('--lift', `${lift.toFixed(2)}px`);
        el.style.setProperty('--z', `${tz.toFixed(1)}px`);
        el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
        el.style.setProperty('--op', opacity.toFixed(3));
        el.style.setProperty('--br', brightness.toFixed(3));
        el.style.setProperty('--zi', String(30 - d));
      });

      syncVideos();
    };

    const stepForward = () => {
      if (list.length < 2) return;
      hoveredIdx = null;
      const prevIdx = activeIndex;
      activeIndex = (activeIndex + 1) % list.length;
      const exitingEl = cardEls[prevIdx];

      layoutCards(prefersReducedMotion ? -1 : prevIdx);
      updateHeader(false);

      if (!prefersReducedMotion && exitingEl) {
        setTimeout(() => {
          if (activeIndex === prevIdx) return;
          exitingEl.classList.add('is-no-transition');
          exitingEl.classList.remove('is-exiting');
          const n = list.length;
          const visibleCount = Math.min(n, MAX_VISIBLE);
          const rel = (prevIdx - activeIndex + n) % n;
          const isHidden = rel >= visibleCount;
          const d = isHidden ? visibleCount : rel;
          const scale = Math.max(0.58, 1 - d * 0.05);
          const peek = d * 22 - d * (d - 1) * 0.85;
          const ty = -peek - cardHeight * (1 - scale);
          exitingEl.classList.toggle('is-hidden-slot', isHidden);
          exitingEl.style.setProperty('--s', scale.toFixed(4));
          exitingEl.style.setProperty('--y', `${ty.toFixed(2)}px`);
          exitingEl.style.setProperty('--lift', '0px');
          exitingEl.style.setProperty('--z', '0px');
          exitingEl.style.setProperty('--rx', '0deg');
          exitingEl.style.setProperty('--op', isHidden ? '0' : Math.max(0.62, 1 - d * 0.045).toFixed(3));
          exitingEl.style.setProperty('--br', Math.max(0.74, 1 - d * 0.03).toFixed(3));
          exitingEl.style.setProperty('--zi', String(30 - d));
          void exitingEl.offsetWidth;
          exitingEl.classList.remove('is-no-transition');
        }, 430);
      }
    };

    const stepBackward = () => {
      if (list.length < 2) return;
      hoveredIdx = null;
      activeIndex = (activeIndex - 1 + list.length) % list.length;
      const incomingEl = cardEls[activeIndex];
      if (!prefersReducedMotion && incomingEl) {
        incomingEl.classList.add('is-no-transition');
        incomingEl.style.setProperty('--s', '0.96');
        incomingEl.style.setProperty('--y', '36px');
        incomingEl.style.setProperty('--lift', '0px');
        incomingEl.style.setProperty('--z', '0px');
        incomingEl.style.setProperty('--rx', '-42deg');
        incomingEl.style.setProperty('--op', '0');
        incomingEl.style.setProperty('--zi', '35');
        void incomingEl.offsetWidth;
        incomingEl.classList.remove('is-no-transition');
      }
      layoutCards(-1);
      updateHeader(false);
    };

    const jumpTo = (targetIdx) => {
      const n = list.length;
      if (n < 2 || targetIdx === activeIndex) return;
      hoveredIdx = null;
      const rel = (targetIdx - activeIndex + n) % n;

      // Cascade smoothly step-by-step for nearby cards, snap cleanly for far jumps
      if (prefersReducedMotion || rel > 5) {
        const prevIdx = activeIndex;
        activeIndex = targetIdx;
        layoutCards(prefersReducedMotion ? -1 : prevIdx);
        updateHeader(false);
        return;
      }

      clearInterval(stepTimer);
      let remaining = rel;
      stepForward();
      remaining -= 1;
      if (remaining > 0) {
        stepTimer = setInterval(() => {
          if (remaining <= 0) {
            clearInterval(stepTimer);
            return;
          }
          stepForward();
          remaining -= 1;
        }, 145);
      }
    };

    const buildCards = () => {
      if (!stage) return;
      clearInterval(stepTimer);
      hoveredIdx = null;
      stage.innerHTML = '';
      cardEls = [];

      list.forEach((item, idx) => {
        const card = document.createElement('article');
        card.className = 'cascade-card' + (item.isScrollShot ? ' is-scroll-shot' : '');
        card.setAttribute('data-project-id', item.id);
        card.setAttribute('data-idx', String(idx));
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '-1');
        card.setAttribute('aria-label', `${item.title} (${item.kicker})`);

        if (item.isVideo) {
          const v = document.createElement('video');
          v.src = item.src;
          v.muted = true;
          v.loop = true;
          v.playsInline = true;
          v.preload = 'metadata';
          card.appendChild(v);

          const badge = document.createElement('span');
          badge.className = 'cascade-card__vid-badge';
          badge.textContent = 'REEL';
          card.appendChild(badge);
        } else {
          const img = document.createElement('img');
          img.src = item.src;
          img.alt = item.alt || item.title;
          img.loading = idx < 5 ? 'eager' : 'lazy';
          card.appendChild(img);
        }

        card.addEventListener('click', () => {
          if (idx === activeIndex) openItem(item);
          else jumpTo(idx);
        });

        stage.appendChild(card);
        cardEls.push(card);
      });

      computeMetrics();
      layoutCards(-1);
      updateHeader(true);
    };

    if (stage) {
      let touchScrubMoved = false;
      let touchScrubStartX = 0;
      let touchScrubStartY = 0;

      const clearHover = () => {
        if (hoveredIdx === null) return;
        hoveredIdx = null;
        layoutCards(-1);
        updateHeader(false);
      };

      const applyCascadeHit = (target) => {
        if (!target || !stage.contains(target)) return false;
        if (target.classList.contains('is-exiting') || target.classList.contains('is-hidden-slot')) return false;
        const idx = Number(target.dataset.idx);
        if (!Number.isInteger(idx)) return false;
        if (idx !== hoveredIdx) {
          hoveredIdx = idx;
          layoutCards(-1);
          updateHeader(false, idx);
        }
        return true;
      };

      const handleStageMove = (e) => {
        if (e.pointerType === 'touch') return;
        const target = e.target && e.target.closest ? e.target.closest('.cascade-card') : null;
        applyCascadeHit(target);
      };

      stage.addEventListener('pointermove', handleStageMove);
      stage.addEventListener('pointerleave', clearHover);

      stage.addEventListener(
        'touchstart',
        (e) => {
          if (!e.touches || !e.touches.length) return;
          const t = e.touches[0];
          touchScrubMoved = false;
          touchScrubStartX = t.clientX;
          touchScrubStartY = t.clientY;
          const hit = document.elementFromPoint(t.clientX, t.clientY);
          const card = hit && hit.closest ? hit.closest('.cascade-card') : null;
          applyCascadeHit(card);
        },
        { passive: true }
      );

      stage.addEventListener(
        'touchmove',
        (e) => {
          if (!e.touches || !e.touches.length) return;
          const t = e.touches[0];
          const dx = Math.abs(t.clientX - touchScrubStartX);
          const dy = Math.abs(t.clientY - touchScrubStartY);
          if (dx > 8 || dy > 8) touchScrubMoved = true;

          const hit = document.elementFromPoint(t.clientX, t.clientY);
          const card = hit && hit.closest ? hit.closest('.cascade-card') : null;
          if (card && applyCascadeHit(card) && e.cancelable) {
            e.preventDefault();
          }
        },
        { passive: false }
      );

      stage.addEventListener('touchend', () => {
        if (touchScrubMoved) {
          setTimeout(clearHover, 140);
        } else {
          setTimeout(clearHover, 60);
        }
      });

      stage.addEventListener('touchcancel', clearHover);
    }

    const setFilter = (filter) => {
      activeFilter = CATEGORY_META[filter] ? filter : 'all';
      activeIndex = 0;
      hoveredIdx = null;
      list = activeFilter === 'all' ? allItems.slice() : allItems.filter((i) => i.category === activeFilter);
      filterBtns.forEach((btn) => {
        const active = btn.dataset.cascadeFilter === activeFilter;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      buildCards();
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => setFilter(btn.dataset.cascadeFilter));
    });

    if (btnNext) btnNext.addEventListener('click', () => { clearInterval(stepTimer); stepForward(); });
    if (btnPrev) btnPrev.addEventListener('click', () => { clearInterval(stepTimer); stepBackward(); });
    if (btnOpen) btnOpen.addEventListener('click', () => openItem(list[activeIndex]));

    if (viewport) {
      viewport.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) < 12) return;
        e.preventDefault();
        if (wheelLock) return;
        wheelLock = true;
        if (e.deltaY > 0) stepForward();
        else stepBackward();
        setTimeout(() => { wheelLock = false; }, 220);
      }, { passive: false });

      viewport.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
      }, { passive: true });

      viewport.addEventListener('touchend', (e) => {
        if (touchStartY === null) return;
        const dy = e.changedTouches[0].clientY - touchStartY;
        touchStartY = null;
        if (Math.abs(dy) < 28) return;
        if (dy < 0) stepForward();
        else stepBackward();
      }, { passive: true });
    }

    workCascade.addEventListener('keydown', (e) => {
      if (e.target.closest('button, a')) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        stepForward();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        stepBackward();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openItem(list[activeIndex]);
      }
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        computeMetrics();
        layoutCards(-1);
      }, 150);
    });

    if (allItems.length) {
      populateFilterCounts();
      buildCards();
    }
  }

  /* ==========================================================================
     14. Graphic Design & Video / Motion — Project Files
     Pinterest grid, full-size viewer, MacBook dock deck & file likes
     ========================================================================== */
  const projectView = document.getElementById('project-view');
  const projectFs = document.getElementById('project-fs');
  const projectGrid = document.getElementById('project-grid');
  const projectCloseBtn = document.getElementById('project-view-close');
  const projectViewBackdrop = document.getElementById('project-view-backdrop');
  const projectViewTitle = document.getElementById('project-view-title');
  const projectViewCategory = document.getElementById('project-view-category');
  const projectFsClose = document.getElementById('project-fs-close');
  const projectFsBackdrop = document.getElementById('project-fs-backdrop');
  const projectFsImg = document.getElementById('project-fs-img');
  const projectFsVideo = document.getElementById('project-fs-video');
  const projectFsFrame = document.getElementById('project-fs-frame');
  const projectFsStage = document.getElementById('project-fs-stage');
  const projectFsPrev = document.getElementById('project-fs-prev');
  const projectFsNext = document.getElementById('project-fs-next');
  const projectDock = document.getElementById('project-dock');
  const projectDockTrack = document.getElementById('project-dock-track');
  const projectFsLikeBtn = document.getElementById('project-fs-like');
  const detailClient = document.getElementById('project-detail-client');
  const detailRole = document.getElementById('project-detail-role');
  const detailDeliverables = document.getElementById('project-detail-deliverables');
  const detailOverview = document.getElementById('project-detail-overview');
  const detailOutcome = document.getElementById('project-detail-outcome');

  const projectLikeKey = 'faheem-project-likes';
  let projectLikes = {};
  try {
    const savedLikes = JSON.parse(localStorage.getItem(projectLikeKey) || '{}');
    if (savedLikes && typeof savedLikes === 'object' && !Array.isArray(savedLikes)) projectLikes = savedLikes;
  } catch {
    projectLikes = {};
  }

  let activeProjectId = null;
  let projectFiles = [];
  let projectLikeEntries = [];
  let projectLikeCounts = {};
  let dockItems = [];
  let lastProjectFocus = null;
  let fsIndex = 0;

  const cleanFileLabel = (src) => {
    const base = decodeURIComponent(src.split('/').pop()).replace(/\.(png|jpe?g|webp|mp4|webm|mov)$/i, '');
    const label = base.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
    return label || 'Project file';
  };

  const getProjectFiles = (data) => {
    const files = [];
    if (data && Array.isArray(data.carousels) && data.carousels.length) {
      data.carousels.forEach((set) => {
        if (!set || !Array.isArray(set.slides)) return;
        set.slides.forEach((src, sIdx) => {
          const num = String(sIdx + 1).padStart(2, '0');
          files.push({
            src,
            label: `${set.title || 'Carousel'} — Slide ${num}`,
            type: 'image',
            carouselTitle: set.title || 'Carousel'
          });
        });
      });
    }
    if (data && Array.isArray(data.gallery)) {
      data.gallery.forEach((src) => files.push({ src, label: cleanFileLabel(src), type: 'image' }));
    }
    if (data && Array.isArray(data.videos)) {
      data.videos.forEach((v) => files.push({ src: v.src, label: v.label || cleanFileLabel(v.src), type: 'video' }));
    }
    return files;
  };

  /* Reusable Auto-Stepping Stacked Carousel Deck controller (.cstack) */
  const initCarouselStack = (deck, extraResetTarget = null) => {
    if (!deck || deck.dataset.cstackReady === '1') return;
    const layersWrap = deck.querySelector('.cstack__layers');
    const cards = layersWrap ? Array.from(layersWrap.querySelectorAll('.cstack__card')) : [];
    if (!cards.length) return;
    deck.dataset.cstackReady = '1';

    const pad2 = (n) => String(n).padStart(2, '0');
    const counterEl = deck.querySelector('.cstack__counter');
    const progressEl = deck.querySelector('.cstack__progress-fill');
    const toggleBtn = deck.querySelector('.cstack-toggle');
    const nextBtn = deck.querySelector('.cstack-next');
    const stepMs = Math.max(1000, Number(deck.dataset.interval) || 2100);

    let index = 0;
    let playing = false;
    let timer = null;

    const syncPositions = () => {
      const total = cards.length;
      cards.forEach((card, i) => {
        const offset = (i - index + total) % total;
        card.dataset.depth = offset <= 3 ? String(offset) : 'back';
      });
      if (counterEl) {
        counterEl.textContent = `${pad2(index + 1)} / ${pad2(total)}`;
      }
    };

    const resetProgress = () => {
      if (!progressEl) return;
      progressEl.style.transition = 'none';
      progressEl.style.transform = 'scaleX(0)';
      void progressEl.offsetWidth;
      if (playing) {
        progressEl.style.transition = `transform ${stepMs}ms linear`;
        progressEl.style.transform = 'scaleX(1)';
      }
    };

    const syncToggle = () => {
      if (!toggleBtn) return;
      toggleBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      toggleBtn.textContent = playing ? 'Pause' : 'Play';
    };

    const start = () => {
      if (playing) return;
      playing = true;
      deck.classList.add('is-active');
      syncToggle();
      resetProgress();
      timer = window.setInterval(() => {
        index = (index + 1) % cards.length;
        syncPositions();
        resetProgress();
      }, stepMs);
    };

    const stop = (resetToCover = false) => {
      playing = false;
      deck.classList.remove('is-active');
      syncToggle();
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
      if (progressEl) {
        progressEl.style.transition = 'none';
        progressEl.style.transform = 'scaleX(0)';
      }
      if (resetToCover && index !== 0) {
        index = 0;
        syncPositions();
      }
    };

    const hostCard = deck.closest('.project-card, .project-carousel-tile') || deck;
    hostCard.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') start();
    });
    hostCard.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') stop(true);
    });

    const resetContainer = extraResetTarget || deck.closest('#work-carousels');
    if (resetContainer) {
      resetContainer.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'mouse') stop(true);
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (playing) stop(false);
        else start();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        index = (index + 1) % cards.length;
        syncPositions();
        if (playing) {
          window.clearInterval(timer);
          resetProgress();
          timer = window.setInterval(() => {
            index = (index + 1) % cards.length;
            syncPositions();
            resetProgress();
          }, stepMs);
        }
      });
    }

    syncPositions();
    syncToggle();
  };

  const getLiked = () =>
    new Set(Array.isArray(projectLikes[activeProjectId]) ? projectLikes[activeProjectId] : []);

  const saveProjectLikes = (liked) => {
    if (!activeProjectId) return;
    projectLikes[activeProjectId] = Array.from(liked);
    try {
      localStorage.setItem(projectLikeKey, JSON.stringify(projectLikes));
    } catch {
      /* storage unavailable */
    }
  };

  const syncProjectLikes = () => {
    const liked = getLiked();
    projectLikeEntries.forEach(({ btn, index }) => {
      const i = index();
      const on = liked.has(i);
      const file = projectFiles[i];
      const label = file ? file.label : 'project file';
      const count = Math.max(0, Math.floor(Number(projectLikeCounts[i]) || 0));
      btn.classList.toggle('is-liked', on);
      btn.classList.toggle('has-count', count > 0);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute(
        'aria-label',
        `${on ? 'Unlike' : 'Like'} ${label}${count > 0 ? ` (${count})` : ''}`
      );
      let countEl = btn.querySelector('.project-like__count');
      if (count > 0) {
        if (!countEl) {
          countEl = document.createElement('span');
          countEl.className = 'project-like__count';
          countEl.setAttribute('aria-hidden', 'true');
          btn.appendChild(countEl);
        }
        countEl.textContent = String(count);
      } else if (countEl) {
        countEl.remove();
      }
    });
  };

  const toggleProjectLike = (index, btn) => {
    const liked = getLiked();
    const file = projectFiles[index];
    const label = file ? file.label : 'Project file';
    const currentCount = Math.max(0, Math.floor(Number(projectLikeCounts[index]) || 0));
    let delta = 1;

    if (liked.has(index)) {
      liked.delete(index);
      delta = -1;
      projectLikeCounts[index] = Math.max(0, currentCount - 1);
      btn.classList.remove('is-pop');
    } else {
      liked.add(index);
      delta = 1;
      projectLikeCounts[index] = currentCount + 1;
      btn.classList.remove('is-pop');
      void btn.offsetWidth;
      btn.classList.add('is-pop');
    }

    saveProjectLikes(liked);
    syncProjectLikes();

    if (window.FJTelemetry && typeof window.FJTelemetry.recordCreativeLike === 'function') {
      const targetProjectId = activeProjectId;
      window.FJTelemetry.recordCreativeLike({
        projectId: targetProjectId,
        fileIndex: index,
        label,
        delta
      })
        .then((savedCount) => {
          if (typeof savedCount === 'number' && activeProjectId === targetProjectId) {
            projectLikeCounts[index] = savedCount;
            syncProjectLikes();
          }
        })
        .catch(() => {
          /* local like state remains intact if offline */
        });
    }
  };

  const LIKE_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.4s-7.3-4.4-7.3-9.8A4.3 4.3 0 0 1 12 7.7a4.3 4.3 0 0 1 7.3 2.9c0 5.4-7.3 9.8-7.3 9.8z"/></svg>';

  const pauseVideosIn = (root) => {
    if (!root) return;
    root.querySelectorAll('video').forEach((v) => {
      try {
        v.pause();
      } catch {
        /* ignore */
      }
    });
  };

  if (projectView && projectFs && projectGrid) {
    const resetDockScale = () => {
      dockItems.forEach((item, i) => {
        item.style.transform = i === fsIndex ? 'translateY(-8px) scale(1.16)' : 'translateY(0) scale(1)';
      });
    };

    const centerDock = () => {
      if (!projectDock || !projectDockTrack) return;
      const active = dockItems[fsIndex];
      if (!active) return;
      const shift = projectDockTrack.offsetWidth / 2 - (active.offsetLeft + active.offsetWidth / 2);
      projectDockTrack.style.transform = `translateX(${shift}px)`;
    };

    const magnifyDock = () => {};

    const handleDockMagnify = (clientX) => {
      if (!projectDockTrack) return;
      const pointer = clientX - projectDockTrack.getBoundingClientRect().left;
      dockItems.forEach((item, i) => {
        const center = item.offsetLeft + item.offsetWidth / 2;
        const reach = Math.max(0, 1 - Math.abs(pointer - center) / 150);
        const scale = (i === fsIndex ? 1.16 : 1) * (1 + 0.4 * reach * reach);
        const rise = -8 * reach + (i === fsIndex ? -8 : 0);
        item.style.transform = `translateY(${rise}px) scale(${scale})`;
      });
    };
    void magnifyDock;

    function showProjectFs(index, dir = 0) {
      if (!projectFiles.length) return;
      fsIndex = (index + projectFiles.length) % projectFiles.length;
      const file = projectFiles[fsIndex];
      if (projectFsStage) projectFsStage.classList.remove('is-zoomed');

      if (file.type === 'video') {
        if (projectFsImg) {
          projectFsImg.hidden = true;
          projectFsImg.removeAttribute('src');
        }
        if (projectFsVideo) {
          projectFsVideo.hidden = false;
          projectFsVideo.src = encodeURI(file.src);
          const playAttempt = projectFsVideo.play();
          if (playAttempt && typeof playAttempt.catch === 'function') playAttempt.catch(() => {});
        }
      } else {
        if (projectFsVideo) {
          try {
            projectFsVideo.pause();
          } catch {
            /* ignore */
          }
          projectFsVideo.hidden = true;
          projectFsVideo.removeAttribute('src');
          if (typeof projectFsVideo.load === 'function') projectFsVideo.load();
        }
        if (projectFsImg) {
          projectFsImg.hidden = false;
          projectFsImg.src = encodeURI(file.src);
          projectFsImg.alt = `${file.label} — project file`;
        }
      }

      if (projectFsFrame) {
        projectFsFrame.classList.remove('is-next', 'is-prev');
        if (dir) {
          void projectFsFrame.offsetWidth;
          projectFsFrame.classList.add(dir > 0 ? 'is-next' : 'is-prev');
        }
      }
      dockItems.forEach((item, i) => item.classList.toggle('is-active', i === fsIndex));
      centerDock();
      resetDockScale();
      syncProjectLikes();
    }

    function openProjectFs(index, dir = 0) {
      if (!projectFiles.length) return;
      fsIndex = (index + projectFiles.length) % projectFiles.length;
      projectFs.classList.add('is-open');
      projectFs.setAttribute('aria-hidden', 'false');
      showProjectFs(fsIndex, dir || 1);
      if (projectFsClose) projectFsClose.focus();
    }

    function closeProjectFs(silent = false) {
      if (!projectFs.classList.contains('is-open')) return;
      projectFs.classList.remove('is-open');
      projectFs.setAttribute('aria-hidden', 'true');
      if (projectFsVideo) {
        try {
          projectFsVideo.pause();
        } catch {
          /* ignore */
        }
      }
      if (!silent) {
        const tileBtn = projectGrid.querySelectorAll('.project-tile__open')[fsIndex];
        if (tileBtn) tileBtn.focus();
      }
    }

    function buildProjectGrid(data, files) {
      projectGrid.innerHTML = '';
      const hasCarousels = Boolean(data && Array.isArray(data.carousels) && data.carousels.length);
      projectGrid.classList.toggle('project-grid--carousels', hasCarousels);

      if (hasCarousels) {
        let cursor = 0;
        data.carousels.forEach((set, setIdx) => {
          const slides = Array.isArray(set.slides) ? set.slides : [];
          if (!slides.length) return;
          const startIndex = cursor;
          cursor += slides.length;

          const tile = document.createElement('article');
          tile.className = 'project-tile project-carousel-tile';
          tile.style.animationDelay = `${Math.min(setIdx * 65, 320)}ms`;
          tile.tabIndex = 0;
          tile.setAttribute('role', 'button');
          tile.setAttribute('aria-label', `Open ${set.title || 'carousel'} fullscreen (${slides.length} slides)`);

          const deck = document.createElement('div');
          deck.className = 'cstack';
          deck.dataset.interval = '2100';

          const progress = document.createElement('div');
          progress.className = 'cstack__progress';
          progress.setAttribute('aria-hidden', 'true');
          const progressFill = document.createElement('span');
          progressFill.className = 'cstack__progress-fill';
          progress.appendChild(progressFill);
          deck.appendChild(progress);

          const layers = document.createElement('div');
          layers.className = 'project-card__media cstack__layers';
          slides.forEach((src, i) => {
            const card = document.createElement('div');
            card.className = 'cstack__card';
            card.dataset.depth = i <= 3 ? String(i) : 'back';
            const img = document.createElement('img');
            img.src = encodeURI(src);
            img.alt = `${set.title || data.title} — slide ${i + 1}`;
            img.loading = 'lazy';
            card.appendChild(img);
            layers.appendChild(card);
          });
          deck.appendChild(layers);

          const hud = document.createElement('div');
          hud.className = 'cstack__hud';
          const counter = document.createElement('span');
          counter.className = 'mono-label cstack__counter';
          counter.textContent = `01 / ${String(slides.length).padStart(2, '0')}`;
          const actions = document.createElement('div');
          actions.className = 'cstack__actions';
          const toggleBtn = document.createElement('button');
          toggleBtn.type = 'button';
          toggleBtn.className = 'mono-label cstack-toggle';
          toggleBtn.setAttribute('aria-pressed', 'false');
          toggleBtn.setAttribute('aria-label', 'Play or pause carousel preview');
          toggleBtn.textContent = 'Play';
          const nextBtn = document.createElement('button');
          nextBtn.type = 'button';
          nextBtn.className = 'mono-label cstack-next';
          nextBtn.setAttribute('aria-label', 'Next slide');
          nextBtn.innerHTML = 'Next &rarr;';
          actions.appendChild(toggleBtn);
          actions.appendChild(nextBtn);
          hud.appendChild(counter);
          hud.appendChild(actions);
          deck.appendChild(hud);

          const info = document.createElement('div');
          info.className = 'project-carousel-tile__info';
          const top = document.createElement('div');
          top.className = 'project-carousel-tile__top';
          const h3 = document.createElement('h3');
          h3.className = 'project-carousel-tile__title';
          h3.textContent = set.title || `Carousel ${setIdx + 1}`;
          const likeBtn = document.createElement('button');
          likeBtn.type = 'button';
          likeBtn.className = 'project-like project-like--inline';
          likeBtn.setAttribute('aria-pressed', 'false');
          likeBtn.setAttribute('aria-label', `Like ${set.title || 'carousel'}`);
          likeBtn.innerHTML = LIKE_SVG;
          likeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleProjectLike(startIndex, likeBtn);
          });
          projectLikeEntries.push({ btn: likeBtn, index: () => startIndex });
          top.appendChild(h3);
          top.appendChild(likeBtn);
          info.appendChild(top);

          const meta = document.createElement('p');
          meta.className = 'project-carousel-tile__meta';
          meta.textContent = `${slides.length} slides${set.subtitle ? ` · ${set.subtitle}` : ''}`;
          info.appendChild(meta);

          tile.appendChild(deck);
          tile.appendChild(info);

          const openCarouselFs = () => openProjectFs(startIndex, 1);
          tile.addEventListener('click', (e) => {
            if (e.target.closest('.cstack-next, .cstack-toggle, .project-like')) return;
            openCarouselFs();
          });
          tile.addEventListener('keydown', (e) => {
            if (e.target.closest('.cstack-next, .cstack-toggle, .project-like')) return;
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openCarouselFs();
            }
          });

          projectGrid.appendChild(tile);
          initCarouselStack(deck, projectGrid);
        });
        return;
      }

      files.forEach((file, index) => {
        const tile = document.createElement('article');
        tile.className = 'project-tile';
        tile.style.animationDelay = `${Math.min(index * 45, 400)}ms`;

        const openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'project-tile__open';
        openBtn.setAttribute('aria-label', `Open ${file.label} at full size`);

        if (file.type === 'video') {
          const vid = document.createElement('video');
          vid.src = encodeURI(file.src);
          vid.muted = true;
          vid.loop = true;
          vid.playsInline = true;
          vid.preload = 'metadata';
          openBtn.appendChild(vid);

          const badge = document.createElement('span');
          badge.className = 'project-tile__badge';
          badge.innerHTML =
            '<svg width="9" height="10" viewBox="0 0 9 10" fill="currentColor" aria-hidden="true"><path d="M0 0L9 5L0 10Z"/></svg>Video';
          tile.appendChild(badge);

          const stopTileVideo = () => {
            tile.classList.remove('is-touch-hot');
            vid.pause();
            try {
              vid.currentTime = 0;
            } catch {
              /* ignore */
            }
          };

          tile.addEventListener('mouseenter', () => {
            if (prefersReducedMotion) return;
            vid.play().catch(() => {});
          });
          tile.addEventListener('mouseleave', stopTileVideo);
          tile.addEventListener(
            'touchstart',
            () => {
              if (prefersReducedMotion) return;
              tile.classList.add('is-touch-hot');
              vid.play().catch(() => {});
            },
            { passive: true }
          );
          tile.addEventListener('touchend', () => setTimeout(stopTileVideo, 900));
          tile.addEventListener('touchcancel', stopTileVideo);
        } else {
          const img = document.createElement('img');
          img.src = encodeURI(file.src);
          img.alt = `${file.label} — ${data.title}`;
          openBtn.appendChild(img);
        }

        openBtn.addEventListener('click', () => openProjectFs(index, 1));
        tile.appendChild(openBtn);

        const likeBtn = document.createElement('button');
        likeBtn.type = 'button';
        likeBtn.className = 'project-like';
        likeBtn.setAttribute('aria-pressed', 'false');
        likeBtn.setAttribute('aria-label', `Like ${file.label}`);
        likeBtn.innerHTML = LIKE_SVG;
        likeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleProjectLike(index, likeBtn);
        });
        projectLikeEntries.push({ btn: likeBtn, index: () => index });
        tile.appendChild(likeBtn);

        projectGrid.appendChild(tile);
      });
    }

    function buildProjectDock(files) {
      dockItems = [];
      if (!projectDockTrack) return;
      projectDockTrack.innerHTML = '';
      projectDockTrack.style.transform = 'translateX(0)';
      files.forEach((file, index) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'project-dock__item';
        item.setAttribute('aria-label', `Show ${file.label}`);
        if (file.type === 'video') {
          const vid = document.createElement('video');
          vid.src = encodeURI(file.src);
          vid.muted = true;
          vid.playsInline = true;
          vid.preload = 'metadata';
          item.appendChild(vid);
        } else {
          const thumb = document.createElement('img');
          thumb.src = encodeURI(file.src);
          thumb.alt = '';
          item.appendChild(thumb);
        }
        item.addEventListener('click', () => openProjectFs(index, index >= fsIndex ? 1 : -1));
        projectDockTrack.appendChild(item);
        dockItems.push(item);
      });
    }

    function openProjectView(projectId) {
      const data = projectId ? CASE_STUDIES[projectId] : null;
      const files = getProjectFiles(data);
      if (!data || !files.length || !projectView) return false;

      if (projectFs.classList.contains('is-open')) closeProjectFs(true);
      activeProjectId = projectId;
      projectFiles = files;
      projectLikeEntries = [];
      dockItems = [];
      fsIndex = 0;
      lastProjectFocus = document.activeElement;

      if (projectViewTitle) {
        const shortTitle = data.title.split(' — ')[0].trim();
        const words = shortTitle.split(' ');
        const last = words.pop();
        projectViewTitle.innerHTML = words.length
          ? `${words.join(' ')} <em class="serif-italic">${last}</em>`
          : `<em class="serif-italic">${last}</em>`;
      }
      if (projectViewCategory) projectViewCategory.textContent = data.category || '';
      if (detailClient) detailClient.textContent = data.client || '—';
      if (detailRole) detailRole.textContent = data.role || '—';
      if (detailDeliverables) renderDeliverablesWithTools(detailDeliverables, projectId, data);
      if (detailOverview) detailOverview.textContent = data.overview || '';
      if (detailOutcome) detailOutcome.textContent = data.outcome || '';

      buildProjectGrid(data, files);
      buildProjectDock(files);

      if (projectFsLikeBtn) {
        projectLikeEntries.push({ btn: projectFsLikeBtn, index: () => fsIndex });
      }

      projectLikeCounts = {};
      syncProjectLikes();
      if (window.FJTelemetry && typeof window.FJTelemetry.fetchProjectLikeCounts === 'function') {
        const targetProjectId = projectId;
        window.FJTelemetry.fetchProjectLikeCounts(targetProjectId)
          .then((counts) => {
            if (activeProjectId === targetProjectId && counts && typeof counts === 'object') {
              projectLikeCounts = counts;
              syncProjectLikes();
            }
          })
          .catch(() => {});
      }
      projectView.classList.add('is-open');
      projectView.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (projectCloseBtn) projectCloseBtn.focus();
      return true;
    }

    function closeProjectView() {
      if (!projectView.classList.contains('is-open')) return;
      closeProjectFs(true);
      pauseVideosIn(projectView);
      pauseVideosIn(projectFs);
      projectView.classList.remove('is-open');
      projectView.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      restoreFocus(lastProjectFocus);
    }

    /* Expose for the project card and deck handlers (defined earlier) */
    window.openProjectView = openProjectView;

    if (projectCloseBtn) projectCloseBtn.addEventListener('click', closeProjectView);
    if (projectViewBackdrop) projectViewBackdrop.addEventListener('click', closeProjectView);
    if (projectFsClose) projectFsClose.addEventListener('click', () => closeProjectFs());
    if (projectFsBackdrop) projectFsBackdrop.addEventListener('click', () => closeProjectFs());
    if (projectFsPrev) projectFsPrev.addEventListener('click', () => showProjectFs(fsIndex - 1, -1));
    if (projectFsNext) projectFsNext.addEventListener('click', () => showProjectFs(fsIndex + 1, 1));
    if (projectFsLikeBtn) {
      projectFsLikeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleProjectLike(fsIndex, projectFsLikeBtn);
      });
    }
    if (projectFsImg && projectFsStage) {
      projectFsImg.addEventListener('click', () => projectFsStage.classList.toggle('is-zoomed'));
    }
    if (projectDock && projectDockTrack) {
      projectDock.addEventListener('mousemove', (e) => handleDockMagnify(e.clientX));
      projectDock.addEventListener('mouseleave', resetDockScale);
      projectDock.addEventListener(
        'touchstart',
        (e) => {
          if (e.touches && e.touches.length) handleDockMagnify(e.touches[0].clientX);
        },
        { passive: true }
      );
      projectDock.addEventListener(
        'touchmove',
        (e) => {
          if (e.touches && e.touches.length) handleDockMagnify(e.touches[0].clientX);
        },
        { passive: true }
      );
      projectDock.addEventListener('touchend', resetDockScale);
      projectDock.addEventListener('touchcancel', resetDockScale);
    }

    window.addEventListener('resize', () => {
      if (projectFs.classList.contains('is-open')) centerDock();
    });

    document.addEventListener('keydown', (e) => {
      if (!projectView.classList.contains('is-open')) return;
      const fsOpen = projectFs.classList.contains('is-open');
      if (e.key === 'Escape') {
        if (fsOpen) {
          e.stopPropagation();
          closeProjectFs();
        } else {
          closeProjectView();
        }
      } else if (fsOpen && e.key === 'ArrowRight') {
        e.preventDefault();
        showProjectFs(fsIndex + 1, 1);
      } else if (fsOpen && e.key === 'ArrowLeft') {
        e.preventDefault();
        showProjectFs(fsIndex - 1, -1);
      }
    });
  }

  /* ==========================================================================
     15. Home page — Kinetic Tool Loading Intro (#home-intro)
     Rapidly cycles real tools from Skills & Tools inside the staggered wordmark
     before smoothly revealing the home page hero.
     ========================================================================== */
  const homeIntro = document.getElementById('home-intro');

  if (homeIntro) {
    const skipBtn = document.getElementById('home-intro-skip');
    const slotNodes = Array.from(homeIntro.querySelectorAll('.intro-slot[data-slot]'));
    const timers = [];
    let dismissed = false;

    const schedule = (fn, ms) => {
      const id = setTimeout(fn, ms);
      timers.push(id);
      return id;
    };

    const dismissIntro = () => {
      if (dismissed) return;
      dismissed = true;
      timers.forEach((id) => clearTimeout(id));
      timers.length = 0;

      homeIntro.classList.add('is-exit');
      document.documentElement.classList.remove('is-intro-active');
      document.removeEventListener('keydown', onIntroKey);

      setTimeout(() => {
        homeIntro.classList.add('is-done');
        homeIntro.setAttribute('aria-hidden', 'true');
      }, prefersReducedMotion ? 260 : 560);
    };

    const onIntroKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dismissIntro();
      }
    };

    if (skipBtn) {
      skipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dismissIntro();
      });
    }

    homeIntro.addEventListener('click', dismissIntro);
    document.addEventListener('keydown', onIntroKey);

    // Force initial layout so animations fire cleanly from frame 0
    void homeIntro.offsetWidth;
    homeIntro.classList.add('is-playing');

    const cycleSlot = (slot, startMs, stepMs) => {
      const logos = Array.from(slot.querySelectorAll('.intro-slot__logo'));
      if (!logos.length) {
        schedule(() => slot.classList.add('is-settled'), startMs);
        return;
      }

      logos.forEach((logo, i) => {
        schedule(() => {
          logos.forEach((l) => l.classList.remove('is-shown'));
          logo.classList.add('is-shown');
        }, startMs + i * stepMs);
      });

      schedule(() => {
        logos.forEach((l) => l.classList.remove('is-shown'));
        slot.classList.add('is-settled');
      }, startMs + logos.length * stepMs + 55);
    };

    const designSlot = homeIntro.querySelector('[data-slot="slot-design"]');
    const motionSlot = homeIntro.querySelector('[data-slot="slot-motion"]');

    if (designSlot) cycleSlot(designSlot, 120, 125);
    if (motionSlot) cycleSlot(motionSlot, 440, 95);

    // Hold the settled wordmark + tool accents briefly, then lift to reveal hero
    schedule(dismissIntro, 2400);
  }

  /* ==========================================================================
     16. Navbar My Clone Ferrofluid Orb (cursor-reactive WebGL2 icon)
     ========================================================================== */
  let navOrbCanvas = document.getElementById('nav-clone-canvas');
  const navOrbBtn = document.getElementById('nav-clone-btn');

  if (navOrbCanvas && navOrbBtn) {
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, hovered: false };
    let curSpeed = 0.85;
    let curAmp = 0.16;
    let curPulse = 0.0;

    const updateOrbGaze = (clientX, clientY) => {
      const r = navOrbCanvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (clientX - cx) / Math.max(240, window.innerWidth * 0.35);
      const dy = (clientY - cy) / Math.max(200, window.innerHeight * 0.35);
      ptr.tx = Math.max(-1, Math.min(1, dx));
      ptr.ty = Math.max(-1, Math.min(1, -dy));
    };

    window.addEventListener('pointermove', (e) => updateOrbGaze(e.clientX, e.clientY), { passive: true });
    window.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches && e.touches.length) updateOrbGaze(e.touches[0].clientX, e.touches[0].clientY);
      },
      { passive: true }
    );

    navOrbBtn.addEventListener('pointerenter', () => { ptr.hovered = true; });
    navOrbBtn.addEventListener('pointerleave', () => { ptr.hovered = false; });
    navOrbBtn.addEventListener('touchstart', () => { ptr.hovered = true; }, { passive: true });
    navOrbBtn.addEventListener('touchend', () => { setTimeout(() => { ptr.hovered = false; }, 220); });
    navOrbBtn.addEventListener('touchcancel', () => { ptr.hovered = false; });
    navOrbBtn.addEventListener('focus', () => { ptr.hovered = true; });
    navOrbBtn.addEventListener('blur', () => { ptr.hovered = false; });

    const gl = navOrbCanvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: false });
    let webglStarted = false;

    if (gl) {
      const vsSrc = `#version 300 es
        in vec2 a_pos;
        out vec2 v_uv;
        void main() {
          v_uv = a_pos;
          gl_Position = vec4(a_pos, 0.0, 1.0);
        }`;

      const fsSrc = `#version 300 es
        precision highp float;
        in vec2 v_uv;
        out vec4 fragColor;
        uniform float u_time;
        uniform vec2 u_mouse;
        uniform float u_amp;
        uniform float u_pulse;
        uniform float u_light;

        float hash(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        float noise(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
            f.z
          );
        }

        float fbm(vec3 p) {
          float v = 0.0;
          float a = 0.52;
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = p * 2.04 + vec3(1.3, -0.9, 0.7);
            a *= 0.48;
          }
          return v;
        }

        float map(vec3 p) {
          vec3 q = p;
          q.xy -= u_mouse * 0.18;
          float n = fbm(q * 2.25 + vec3(u_time * 0.3, -u_time * 0.24, u_time * 0.2));
          float ridge = sin(q.x * 5.2 + u_time * 1.5) * sin(q.y * 5.2 - u_time * 1.2) * 0.038;
          float disp = (n - 0.48) * u_amp + ridge * (0.45 + u_pulse * 1.0);
          return length(q) - (0.82 + disp);
        }

        vec3 calcNormal(vec3 p) {
          vec2 e = vec2(0.01, -0.01);
          return normalize(
            e.xyy * map(p + e.xyy) +
            e.yyx * map(p + e.yyx) +
            e.yxy * map(p + e.yxy) +
            e.xxx * map(p + e.xxx)
          );
        }

        void main() {
          vec2 uv = v_uv * 1.15;
          vec3 ro = vec3(0.0, 0.0, 2.45);
          vec3 rd = normalize(vec3(uv, -1.75));

          float t = 0.0;
          bool hit = false;
          vec3 p = ro;
          for (int i = 0; i < 36; i++) {
            p = ro + rd * t;
            float d = map(p);
            if (d < 0.006) { hit = true; break; }
            if (t > 4.0) break;
            t += d * 0.88;
          }

          if (!hit) {
            float glowDist = length(uv - u_mouse * 0.12);
            float halo = smoothstep(1.0, 0.38, glowDist) * (0.16 + u_pulse * 0.18);
            vec3 glowCol = mix(vec3(0.85, 0.76, 0.64), vec3(0.54, 0.42, 0.25), u_light);
            fragColor = vec4(glowCol, halo * 0.6);
            return;
          }

          vec3 n = calcNormal(p);
          vec3 v = -rd;
          float fres = pow(1.0 - max(dot(n, v), 0.0), 2.5);

          vec3 l1 = normalize(vec3(0.7 + u_mouse.x * 0.75, 0.8 + u_mouse.y * 0.75, 0.9));
          vec3 l2 = normalize(vec3(-0.8, -0.5, 0.55));
          vec3 h1 = normalize(l1 + v);
          vec3 h2 = normalize(l2 + v);

          float diff1 = max(dot(n, l1), 0.0);
          float spec1 = pow(max(dot(n, h1), 0.0), 40.0);
          float spec2 = pow(max(dot(n, h2), 0.0), 20.0);

          vec3 baseDark = vec3(0.06, 0.06, 0.075);
          vec3 baseLight = vec3(0.11, 0.105, 0.12);
          vec3 accentDark = vec3(0.86, 0.76, 0.62);
          vec3 accentLight = vec3(0.72, 0.56, 0.34);
          vec3 coolRim = vec3(0.62, 0.72, 0.88);

          vec3 base = mix(baseDark, baseLight, u_light);
          vec3 accent = mix(accentDark, accentLight, u_light);

          float irid = 0.5 + 0.5 * sin(n.x * 3.8 + n.y * 3.1 + u_time * 0.9);
          vec3 rimCol = mix(accent, coolRim, irid * 0.28 + u_pulse * 0.18);

          vec3 col = base
            + accent * diff1 * (0.3 + u_pulse * 0.16)
            + rimCol * fres * (1.0 + u_pulse * 0.45)
            + vec3(1.0, 0.96, 0.90) * spec1 * 1.2
            + coolRim * spec2 * 0.34;

          fragColor = vec4(col, 1.0);
        }`;

      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      };

      const vs = compile(gl.VERTEX_SHADER, vsSrc);
      const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      if (vs && fs) {
        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          webglStarted = true;
          gl.useProgram(prog);
          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
          const loc = gl.getAttribLocation(prog, 'a_pos');
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

          const uTime = gl.getUniformLocation(prog, 'u_time');
          const uMouse = gl.getUniformLocation(prog, 'u_mouse');
          const uAmp = gl.getUniformLocation(prog, 'u_amp');
          const uPulse = gl.getUniformLocation(prog, 'u_pulse');
          const uLight = gl.getUniformLocation(prog, 'u_light');

          let t = 0;
          let last = performance.now();

          const frame = (now) => {
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            const targetSpeed = ptr.hovered ? 2.1 : 0.88;
            const targetAmp = ptr.hovered ? 0.28 : 0.16;
            const targetPulse = ptr.hovered ? 0.95 : 0.05;

            curSpeed += (targetSpeed - curSpeed) * 0.1;
            curAmp += (targetAmp - curAmp) * 0.1;
            curPulse += (targetPulse - curPulse) * 0.12;
            ptr.x += (ptr.tx - ptr.x) * 0.1;
            ptr.y += (ptr.ty - ptr.y) * 0.1;
            t += dt * (prefersReducedMotion ? 0.25 : curSpeed);

            const isLight = document.documentElement.getAttribute('data-theme') === 'light' ? 1.0 : 0.0;
            gl.viewport(0, 0, navOrbCanvas.width, navOrbCanvas.height);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.uniform1f(uTime, t);
            gl.uniform2f(uMouse, ptr.x, ptr.y);
            gl.uniform1f(uAmp, curAmp);
            gl.uniform1f(uPulse, curPulse);
            gl.uniform1f(uLight, isLight);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            requestAnimationFrame(frame);
          };
          requestAnimationFrame(frame);
        }
      }

      if (!webglStarted) {
        const replacement = navOrbCanvas.cloneNode(false);
        navOrbCanvas.replaceWith(replacement);
        navOrbCanvas = replacement;
      }
    }

    if (!webglStarted) {
      const ctx = navOrbCanvas.getContext('2d');
      if (ctx) {
        let t = 0;
        const drawFallback = () => {
          const targetSpeed = ptr.hovered ? 2.1 : 0.88;
          const targetAmp = ptr.hovered ? 0.28 : 0.16;
          curSpeed += (targetSpeed - curSpeed) * 0.1;
          curAmp += (targetAmp - curAmp) * 0.1;
          ptr.x += (ptr.tx - ptr.x) * 0.1;
          ptr.y += (ptr.ty - ptr.y) * 0.1;
          t += prefersReducedMotion ? 0.008 : 0.02 * curSpeed;

          const w = navOrbCanvas.width;
          const h = navOrbCanvas.height;
          const cx = w / 2 + ptr.x * 6;
          const cy = h / 2 - ptr.y * 6;
          const baseR = w * 0.34;
          const isLight = document.documentElement.getAttribute('data-theme') === 'light';

          ctx.clearRect(0, 0, w, h);
          ctx.beginPath();
          for (let i = 0; i <= 48; i++) {
            const a = (i / 48) * Math.PI * 2;
            const wob = Math.sin(a * 4 + t * 1.8) * (baseR * 0.09 * curAmp * 4) +
              Math.cos(a * 3 - t * 1.3) * (baseR * 0.07 * curAmp * 4);
            const r = baseR + wob;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();

          const grad = ctx.createRadialGradient(cx - baseR * 0.32, cy - baseR * 0.32, baseR * 0.1, cx, cy, baseR * 1.15);
          grad.addColorStop(0, isLight ? '#d8c2a0' : '#f1e4d0');
          grad.addColorStop(0.35, isLight ? '#554735' : '#4a4034');
          grad.addColorStop(1, isLight ? '#18181d' : '#0b0b0e');
          ctx.fillStyle = grad;
          ctx.fill();
          requestAnimationFrame(drawFallback);
        };
        requestAnimationFrame(drawFallback);
      }
    }

  }

  /* ==========================================================================
     17. Universal Mobile Touch-Hover & Scratch Interactive Controller
     Mirrors desktop :hover states onto .is-touch-hot during touch/scratch
     ========================================================================== */
  const TOUCH_HOVER_SELECTOR = [
    '.project-card',
    '.capability-card',
    '.tool-chip',
    '.project-tile',
    '.project-like',
    '.workbench__tab',
    '.workbench__tool',
    '.workbench__deliv',
    '.workbench__jump',
    '.workbench__link',
    '.craft-tab',
    '.craft-chip',
    '.ux-hotspot',
    '.craft-studio__link',
    '.work-deck__btn',
    '.modal__media-tab',
    '.modal__gallery-thumb',
    '.project-card__live',
    '.clone-launcher',
    '.clone-prompt-chip',
    '.clone-voice-btn',
    '.clone-stage__arrow',
    '.clone-stage__zoom',
    '.clone-dock__btn',
    '.stage-contact-line',
    '.btn',
    '.email-copy-btn',
    '.social-link',
    '.footer__snow-toggle',
    '.footer__top',
    '.theme-toggle',
    '.menu-toggle'
  ].join(', ');

  let activeTouchEl = null;
  let clearTouchTimer = null;
  let touchInitX = 0;
  let touchInitY = 0;
  let activeScrollCard = null;

  const clearTouchHot = () => {
    clearTimeout(clearTouchTimer);
    if (activeTouchEl) {
      activeTouchEl.classList.remove('is-touch-hot');
      activeTouchEl = null;
    }
    activeScrollCard = null;
  };

  const setTouchHot = (el) => {
    clearTimeout(clearTouchTimer);
    if (activeTouchEl && activeTouchEl !== el) {
      activeTouchEl.classList.remove('is-touch-hot');
    }
    activeTouchEl = el || null;
    if (activeTouchEl) {
      activeTouchEl.classList.add('is-touch-hot');
      if (activeTouchEl.classList.contains('project-card')) {
        const wrap = activeTouchEl.querySelector('.project-card__media--scroll');
        if (wrap) {
          activeScrollCard = activeTouchEl;
          const img = wrap.querySelector('img');
          if (img && img.complete) {
            const distance = Math.max(0, img.offsetHeight - wrap.clientHeight);
            img.style.setProperty('--scroll-offset', `-${distance}px`);
            const pxPerSec = Number(wrap.dataset.scrollSpeed) || 170;
            const maxDur = Number(wrap.dataset.scrollMax) || 9.5;
            const duration = Math.max(3.5, Math.min(maxDur, distance / pxPerSec));
            img.style.setProperty('--scroll-duration', `${duration.toFixed(2)}s`);
          }
        }
      }
    }
  };

  document.addEventListener(
    'touchstart',
    (e) => {
      if (!e.touches || !e.touches.length) return;
      const t = e.touches[0];
      touchInitX = t.clientX;
      touchInitY = t.clientY;
      const target = e.target && e.target.closest ? e.target.closest(TOUCH_HOVER_SELECTOR) : null;
      setTouchHot(target);
    },
    { passive: true }
  );

  document.addEventListener(
    'touchmove',
    (e) => {
      if (!e.touches || !e.touches.length) return;
      const t = e.touches[0];
      const dx = t.clientX - touchInitX;
      const dy = t.clientY - touchInitY;
      const under = document.elementFromPoint(t.clientX, t.clientY);
      const hit = under && under.closest ? under.closest(TOUCH_HOVER_SELECTOR) : null;

      // Keep vertical page flings unobstructed unless scrubbing horizontally or dwelling on interactive tiles
      if (Math.abs(dy) > 18 && Math.abs(dy) > Math.abs(dx) * 1.45 && !(hit && hit.classList.contains('tool-chip'))) {
        if (!activeScrollCard || Math.abs(dy) > 48) {
          clearTouchHot();
        }
        return;
      }

      if (hit) {
        setTouchHot(hit);
      } else if (activeTouchEl && !activeScrollCard) {
        activeTouchEl.classList.remove('is-touch-hot');
        activeTouchEl = null;
      }
    },
    { passive: true }
  );

  const scheduleTouchClear = () => {
    clearTimeout(clearTouchTimer);
    if (!activeTouchEl) return;
    // Allow scrollable website/brand-profile previews on mobile time to finish scrolling after scratch/touch
    const holdMs = activeScrollCard ? 3200 : 220;
    clearTouchTimer = setTimeout(clearTouchHot, holdMs);
  };

  document.addEventListener('touchend', scheduleTouchClear, { passive: true });
  document.addEventListener('touchcancel', clearTouchHot, { passive: true });

  /* ==========================================================================
     18. Festive December / Christmas Edition (All Pages, Touch & Cursor Wind)
     ========================================================================== */
  (() => {
    // 1) Add architectural North Star holiday ornament to the brand mark
    document.querySelectorAll('.brand').forEach((brand) => {
      const mark = brand.querySelector('.brand__mark');
      if (!mark || brand.querySelector('.brand__holiday-star')) return;
      const wrap = document.createElement('span');
      wrap.className = 'brand__mark-wrap';
      mark.parentNode.insertBefore(wrap, mark);
      wrap.appendChild(mark);
      const star = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      star.setAttribute('class', 'brand__holiday-star');
      star.setAttribute('viewBox', '0 0 16 16');
      star.setAttribute('fill', 'none');
      star.setAttribute('aria-hidden', 'true');
      star.innerHTML =
        '<path d="M8 0.8L9.65 6.35L15.2 8L9.65 9.65L8 15.2L6.35 9.65L0.8 8L6.35 6.35L8 0.8Z" fill="currentColor"/>';
      wrap.appendChild(star);
    });

    if (prefersReducedMotion) return;

    // 2) Global ambient snowfall canvas reacting to mouse & mobile touch/scratch wind
    let snowEnabled = true;
    try {
      if (localStorage.getItem('fj-snow') === 'off') snowEnabled = false;
    } catch (e) {}

    const snowCanvas = document.createElement('canvas');
    snowCanvas.id = 'festive-snow';
    snowCanvas.className = 'festive-snow';
    snowCanvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(snowCanvas);
    const sctx = snowCanvas.getContext('2d');
    if (!sctx) return;

    let sw = window.innerWidth;
    let sh = window.innerHeight;
    let sdpr = 1;
    let snowRaf = null;
    let windX = 0;
    let lastPx = null;
    let lastPy = null;
    let ptrX = -9999;
    let ptrY = -9999;
    let ptrActive = false;
    let ptrFadeTimer = null;

    const FLAKE_COUNT = sw < 680 ? 38 : 68;
    const flakes = [];

    const makeFlake = (randomY) => {
      const layer = Math.random();
      const kind = layer > 0.86 ? 'crystal' : (layer > 0.62 ? 'gold' : 'dot');
      return {
        x: Math.random() * sw,
        y: randomY ? Math.random() * sh : -12 - Math.random() * 40,
        r: kind === 'crystal' ? (3.2 + Math.random() * 2.8) : (1.1 + layer * 2.2),
        vy: 0.36 + layer * 0.82,
        vx: (Math.random() - 0.5) * 0.28,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: 0.008 + Math.random() * 0.015,
        rot: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.016,
        alpha: kind === 'gold' ? (0.36 + Math.random() * 0.34) : (0.24 + layer * 0.42),
        kind
      };
    };

    const resizeSnow = () => {
      sw = window.innerWidth;
      sh = window.innerHeight;
      sdpr = Math.min(window.devicePixelRatio || 1, 2);
      snowCanvas.width = Math.round(sw * sdpr);
      snowCanvas.height = Math.round(sh * sdpr);
      sctx.setTransform(sdpr, 0, 0, sdpr, 0, 0);
      if (flakes.length === 0) {
        for (let i = 0; i < FLAKE_COUNT; i++) flakes.push(makeFlake(true));
      }
    };

    const drawCrystal = (x, y, r, rot) => {
      sctx.save();
      sctx.translate(x, y);
      sctx.rotate(rot);
      sctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI) / 3;
        const dx = Math.cos(a) * r;
        const dy = Math.sin(a) * r;
        sctx.moveTo(-dx, -dy);
        sctx.lineTo(dx, dy);
      }
      sctx.stroke();
      sctx.restore();
    };

    const tickSnow = () => {
      if (!snowEnabled) {
        snowRaf = null;
        return;
      }
      sctx.clearRect(0, 0, sw, sh);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      windX *= 0.94;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.driftPhase += f.driftSpeed;
        f.rot += f.rotSpeed;

        // Cursor or mobile touch-scratch breeze wake
        if (ptrActive) {
          const dx = f.x - ptrX;
          const dy = f.y - ptrY;
          const d2 = dx * dx + dy * dy;
          if (d2 < 12100 && d2 > 1) {
            const d = Math.sqrt(d2);
            const push = (1 - d / 110) * 0.48;
            f.vx += (dx / d) * push + windX * 0.08;
            f.vy += (dy / d) * push * 0.35;
          }
        }

        f.vx *= 0.97;
        f.vy = Math.max(0.28, Math.min(2.6, f.vy * 0.99 + 0.008));
        f.x += f.vx + Math.sin(f.driftPhase) * 0.32 + windX * 0.14;
        f.y += f.vy;

        if (f.y > sh + 16) {
          flakes[i] = makeFlake(false);
          continue;
        }
        if (f.x < -16) f.x = sw + 14;
        if (f.x > sw + 16) f.x = -14;

        if (f.kind === 'gold') {
          sctx.fillStyle = isLight
            ? `rgba(138, 106, 63, ${f.alpha * 0.85})`
            : `rgba(217, 195, 163, ${f.alpha})`;
          sctx.beginPath();
          sctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          sctx.fill();
        } else if (f.kind === 'crystal') {
          sctx.strokeStyle = isLight
            ? `rgba(120, 102, 78, ${f.alpha * 0.72})`
            : `rgba(244, 244, 240, ${f.alpha * 0.75})`;
          sctx.lineWidth = 0.9;
          drawCrystal(f.x, f.y, f.r, f.rot);
        } else {
          sctx.fillStyle = isLight
            ? `rgba(110, 114, 126, ${f.alpha * 0.55})`
            : `rgba(244, 244, 240, ${f.alpha})`;
          sctx.beginPath();
          sctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          sctx.fill();
        }
      }

      snowRaf = requestAnimationFrame(tickSnow);
    };

    const injectSnowPointer = (x, y) => {
      if (lastPx !== null) {
        windX = Math.max(-9, Math.min(9, (x - lastPx) * 0.25));
      }
      lastPx = x;
      lastPy = y;
      ptrX = x;
      ptrY = y;
      ptrActive = true;
      clearTimeout(ptrFadeTimer);
      ptrFadeTimer = setTimeout(() => {
        ptrActive = false;
        lastPx = null;
        lastPy = null;
      }, 260);
    };

    window.addEventListener('mousemove', (e) => injectSnowPointer(e.clientX, e.clientY), { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches.length) {
        injectSnowPointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });
    window.addEventListener('resize', resizeSnow);

    // 3) Quiet inline Snowfall toggle inside footer bar (zero header bloat)
    let toggleBtn = null;
    const footerInner = document.querySelector('.footer__inner');
    if (footerInner) {
      const topLink = footerInner.querySelector('.footer__top');
      const actions = document.createElement('div');
      actions.className = 'footer__actions';

      toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'mono-label footer__snow-toggle';
      toggleBtn.id = 'snow-toggle';
      toggleBtn.innerHTML =
        '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
        '<path d="M8 1v14M1.94 4.5l12.12 7M14.06 4.5L1.94 11.5M6.3 2.5L8 4.2l1.7-1.7M6.3 13.5L8 11.8l1.7 1.7" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg><span class="footer__snow-label"></span>';

      if (topLink) {
        footerInner.insertBefore(actions, topLink);
        actions.appendChild(toggleBtn);
        actions.appendChild(topLink);
      } else {
        footerInner.appendChild(actions);
        actions.appendChild(toggleBtn);
      }
    }

    const syncSnowState = () => {
      snowCanvas.classList.toggle('is-active', snowEnabled);
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', snowEnabled ? 'true' : 'false');
        const label = toggleBtn.querySelector('.footer__snow-label');
        if (label) label.textContent = snowEnabled ? 'Snowfall On' : 'Snowfall Off';
      }
      if (snowEnabled && !snowRaf) {
        snowRaf = requestAnimationFrame(tickSnow);
      } else if (!snowEnabled) {
        if (snowRaf) {
          cancelAnimationFrame(snowRaf);
          snowRaf = null;
        }
        sctx.clearRect(0, 0, sw, sh);
      }
    };

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        snowEnabled = !snowEnabled;
        try {
          localStorage.setItem('fj-snow', snowEnabled ? 'on' : 'off');
        } catch (e) {}
        syncSnowState();
      });
    }

    resizeSnow();
    syncSnowState();
  })();

  /* ==========================================================================
     19. Discreet Footer Link to Owner Insights Dashboard (/analytics.html)
     ========================================================================== */
  (() => {
    if (document.body.classList.contains('analytics-page')) return;
    const footerInner = document.querySelector('.footer__inner');
    if (!footerInner || footerInner.querySelector('.footer__owner-link')) return;

    const ownerLink = document.createElement('a');
    ownerLink.href = 'analytics.html';
    ownerLink.className = 'mono-label footer__owner-link';
    ownerLink.textContent = 'Insights';
    ownerLink.setAttribute('aria-label', 'Open owner analytics dashboard');

    let actions = footerInner.querySelector('.footer__actions');
    const topLink = footerInner.querySelector('.footer__top');
    if (!actions) {
      actions = document.createElement('div');
      actions.className = 'footer__actions';
      if (topLink) {
        footerInner.insertBefore(actions, topLink);
        actions.appendChild(ownerLink);
        actions.appendChild(topLink);
      } else {
        footerInner.appendChild(actions);
        actions.appendChild(ownerLink);
      }
    } else if (topLink) {
      actions.insertBefore(ownerLink, topLink);
    } else {
      actions.appendChild(ownerLink);
    }
  })();

  /* ==========================================================================
     20. Auto-Stepping Stacked Carousel Decks (.cstack on Archive page)
     Fans out peeking 4:5 cards and auto-steps on hover (desktop) or Play tap.
     ========================================================================== */
  document.querySelectorAll('.cstack').forEach((deck) => {
    initCarouselStack(deck);
  });
});

