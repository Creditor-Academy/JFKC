/**
 * Single source for sample videos.
 * Files live in public/videos/samples/. Card thumbnails use the poster only.
 * A page may autoplay one hero. Any other clip loads after a click, and only
 * one of those plays at a time. The portfolio grid is posters until play.
 */

export const POSTER_WIDTH = 1280;
export const POSTER_HEIGHT = 720;

export const videoFiles = {
  showreel: {
    src: '/videos/samples/showreel.mp4',
    poster: '/videos/samples/showreel-poster.jpg',
    title: 'JFKC Clear Conversations showreel',
    description: 'A 79-second e-learning course demo.',
    duration: 'PT1M19S',
    posterBytes: 69_000,
  },
  storyline: {
    src: '/videos/samples/storyline-scenario.mp4',
    poster: '/videos/samples/storyline-scenario-poster.jpg',
    title: 'Storyline branching scenario',
    description: 'A learner makes choices in a workplace conversation.',
    duration: 'PT58S',
    posterBytes: 38_000,
  },
  game: {
    src: '/videos/samples/learning-game.mp4',
    poster: '/videos/samples/learning-game-poster.jpg',
    title: 'Gamified learning module',
    description: 'A gamified learning module with a quiz and points.',
    duration: 'PT58S',
    posterBytes: 36_000,
  },
  avatar: {
    src: '/videos/samples/avatar-presenter.mp4',
    poster: '/videos/samples/avatar-presenter-poster.jpg',
    title: 'AI avatar presenter lesson',
    description: 'An AI avatar presenter lesson.',
    duration: 'PT57S',
    posterBytes: 45_000,
  },
  whiteboard: {
    src: '/videos/samples/whiteboard-explainer.mp4',
    poster: '/videos/samples/whiteboard-explainer-poster.jpg',
    title: 'Whiteboard explainer',
    description: 'A whiteboard explainer animation.',
    duration: 'PT58S',
    posterBytes: 12_000,
  },
  interactions: {
    src: '/videos/samples/custom-interactions.mp4',
    poster: '/videos/samples/custom-interactions-poster.jpg',
    title: 'Custom e-learning interactions',
    description: 'Custom e-learning interactions.',
    duration: 'PT1M',
    posterBytes: 15_000,
  },
};

const slots = {};

function add(id, file, page, role) {
  if (!videoFiles[file]) throw new Error(`Unknown video file "${file}" for ${id}`);
  if (slots[id]) throw new Error(`Duplicate video slot ${id}`);
  slots[id] = { file, page, role };
}

const serviceFile = {
  'content-design': 'storyline',
  'elearning-digital-innovation': 'game',
  'recruitment-staffing': 'whiteboard',
  'it-assets-amc': 'interactions',
  'cpa-bookkeeping': 'whiteboard',
  'data-translation-localization': 'avatar',
  'digital-marketing': 'whiteboard',
};

const servicePageName = {
  'content-design': 'Content & Design',
  'elearning-digital-innovation': 'E-Learning & Digital Innovation',
  'recruitment-staffing': 'Recruitment & Staffing',
  'it-assets-amc': 'IT Assets & AMC',
  'cpa-bookkeeping': 'Bookkeeping & Accounting',
  'data-translation-localization': 'Translation & Localization',
  'digital-marketing': 'Digital Marketing',
};

add('home.hero', 'showreel', 'Home', 'hero');
add('home.sample', 'showreel', 'Home', 'sample');
add('home.trust.athena', 'game', 'Home', 'poster');
add('home.trust.industries', 'storyline', 'Home', 'poster');
add('home.trust.scorm', 'interactions', 'Home', 'poster');
add('home.trust.offices', 'whiteboard', 'Home', 'poster');
add('home.service.content-design', 'storyline', 'Home', 'poster');
add('home.service.elearning-digital-innovation', 'game', 'Home', 'poster');
add('home.service.recruitment-staffing', 'whiteboard', 'Home', 'poster');
add('home.service.it-assets-amc', 'interactions', 'Home', 'poster');
add('home.service.cpa-bookkeeping', 'whiteboard', 'Home', 'poster');
add('home.service.data-translation-localization', 'avatar', 'Home', 'poster');
add('home.service.digital-marketing', 'whiteboard', 'Home', 'poster');
add('home.solution.immersive-learning', 'avatar', 'Home', 'poster');
add('home.solution.learning-technology', 'game', 'Home', 'poster');
add('home.solution.training-delivery', 'avatar', 'Home', 'poster');
add('home.solution.training-modules', 'storyline', 'Home', 'poster');
['learning', 'edge', 'impact', 'goals', 'partnership', 'people'].forEach((key, index) => {
  const cycle = ['game', 'avatar', 'interactions', 'storyline', 'whiteboard', 'avatar'];
  add(`home.pillar.${key}`, cycle[index], 'Home', 'poster');
});
['needs', 'curriculum', 'sme', 'design', 'delivery'].forEach((key, index) => {
  const cycle = ['storyline', 'game', 'avatar', 'interactions', 'whiteboard'];
  add(`home.process.${key}`, cycle[index], 'Home', 'poster');
});
add('home.athena', 'interactions', 'Home', 'poster');
add('home.vision', 'storyline', 'Home', 'poster');
add('home.mission', 'interactions', 'Home', 'poster');
add('home.values', 'avatar', 'Home', 'poster');
add('home.audit', 'whiteboard', 'Home', 'poster');
add('home.consult', 'avatar', 'Home', 'poster');
add('home.faq', 'game', 'Home', 'poster');
add('home.guide', 'storyline', 'Home', 'poster');

add('services.hero', 'avatar', 'Services hub', 'hero');
add('services.sample', 'showreel', 'Services hub', 'sample');
add('services.audit', 'whiteboard', 'Services hub', 'poster');
Object.entries(serviceFile).forEach(([slug, file]) => {
  add(`services.card.${slug}`, file, 'Services hub', 'poster');
});

Object.entries(serviceFile).forEach(([slug, file]) => {
  const page = servicePageName[slug];
  add(`service.${slug}.hero`, file, page, 'hero');
  add(`service.${slug}.overview`, file, page, 'poster');
  add(`service.${slug}.sample`, file, page, 'sample');
  add(`service.${slug}.deliver`, file, page, 'poster');
  add(`service.${slug}.why`, file, page, 'poster');
  add(`service.${slug}.audit`, file, page, 'poster');
  add(`service.${slug}.consult`, 'avatar', page, 'poster');
  ['storyline', 'game', 'avatar', 'interactions', 'whiteboard', 'showreel'].forEach((cycleFile, index) => {
    add(`service.${slug}.capability.${index}`, cycleFile, page, 'poster');
  });
  ['storyline', 'game', 'avatar', 'interactions', 'whiteboard'].forEach((cycleFile, index) => {
    add(`service.${slug}.process.${index}`, cycleFile, page, 'poster');
  });
});

add('immersive-learning.hero', 'avatar', 'Immersive Learning', 'hero');
add('immersive-learning.sample', 'avatar', 'Immersive Learning', 'sample');
add('learning-technology.hero', 'game', 'Learning Technology', 'hero');
add('learning-technology.sample', 'game', 'Learning Technology', 'sample');
add('training-delivery.hero', 'avatar', 'Training Delivery', 'hero');
add('training-delivery.sample', 'avatar', 'Training Delivery', 'sample');
add('training-modules.hero', 'storyline', 'Training Modules', 'hero');
add('training-modules.sample', 'storyline', 'Training Modules', 'sample');

['immersive-learning', 'learning-technology', 'training-delivery', 'training-modules'].forEach((pageKey) => {
  const page = {
    'immersive-learning': 'Immersive Learning',
    'learning-technology': 'Learning Technology',
    'training-delivery': 'Training Delivery',
    'training-modules': 'Training Modules',
  }[pageKey];
  ['storyline', 'game', 'avatar', 'whiteboard', 'interactions', 'showreel', 'storyline', 'game'].forEach(
    (file, index) => {
      add(`${pageKey}.topic.${index}`, file, page, 'poster');
    },
  );
});

add('products.hero', 'interactions', 'Products', 'hero');
add('products.sample', 'interactions', 'Products', 'sample');
['interactions', 'avatar', 'game', 'storyline', 'whiteboard', 'showreel'].forEach((file, index) => {
  add(`products.card.${index}`, file, 'Products', 'poster');
});

add('portfolio.hero', 'showreel', 'Portfolio', 'hero');
['showreel', 'storyline', 'game', 'avatar', 'whiteboard', 'interactions'].forEach((file) => {
  add(`portfolio.work.${file}`, file, 'Portfolio', 'grid');
});

add('about.hero', 'showreel', 'About', 'hero');
add('about.sample', 'storyline', 'About', 'sample');
add('blog.hero', 'storyline', 'Blog', 'hero');
add('career.hero', 'storyline', 'Careers', 'hero');
add('career.sample', 'avatar', 'Careers', 'sample');
add('contact.hero', 'avatar', 'Contact', 'hero');
add('contact.sample', 'whiteboard', 'Contact', 'sample');

const blogFiles = {
  'custom-e-learning-solutions-align-training-with-business-goals': 'storyline',
  'custom-e-learning-vs-off-the-shelf-training': 'game',
  'cpa-services-for-small-businesses': 'whiteboard',
  'delayed-financial-reporting-ca-ai': 'whiteboard',
  'jfkc-hybrid-model-ai-chartered-accountant-oversight': 'whiteboard',
  'ca-ai-bookkeeping-international-business': 'avatar',
};

Object.entries(blogFiles).forEach(([slug, file]) => {
  add(`blog.card.${slug}`, file, 'Blog', 'poster');
  add(`blog.detail.${slug}`, file, 'Blog article', 'sample');
});

export const industrySlugs = [
  'bfsi-fintech',
  'retail-fmcg-ecommerce',
  'logistics-supply-chain',
  'corporate-enterprises',
  'healthcare-pharma',
  'aviation-airlines',
  'automobiles-manufacturing',
  'oil-gas',
  'it-business-intelligence',
  'universities-edtech',
  'hospitality-tourism',
  'telecommunications',
  'government-public-sector',
];

function dynamicSlot(id) {
  if (id.startsWith('home.industry.')) {
    return { file: 'interactions', page: 'Home', role: 'poster' };
  }
  if (id.startsWith('portfolio.industry.')) {
    return { file: 'interactions', page: 'Portfolio', role: 'poster' };
  }
  const industryHero = /^industry\.([a-z0-9-]+)\.hero$/.exec(id);
  if (industryHero) return { file: 'interactions', page: 'Industry', role: 'hero' };
  const industrySample = /^industry\.([a-z0-9-]+)\.sample$/.exec(id);
  if (industrySample) return { file: 'interactions', page: 'Industry', role: 'sample' };
  return null;
}

export function resolveSlot(id) {
  const spec = slots[id] || dynamicSlot(id);
  if (!spec) throw new Error(`Unknown video slot: ${id}`);
  const file = videoFiles[spec.file];
  return {
    id,
    page: spec.page,
    role: spec.role,
    fileKey: spec.file,
    ...file,
    width: POSTER_WIDTH,
    height: POSTER_HEIGHT,
  };
}

export function listVideoSlots() {
  const defined = Object.keys(slots).map((id) => resolveSlot(id));
  const industry = industrySlugs.flatMap((slug) => [
    resolveSlot(`home.industry.${slug}`),
    resolveSlot(`portfolio.industry.${slug}`),
    resolveSlot(`industry.${slug}.hero`),
    resolveSlot(`industry.${slug}.sample`),
  ]);
  return [...defined, ...industry];
}
