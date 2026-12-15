/**
 * E-learning samples shown on /elearning-portfolio.
 *
 * Add an item when a course is ready. Copy comes from the course, not from a category label.
 * {
 *   title: 'Course name',
 *   badges: ['Banking', 'Level 1'],
 *   description: 'The course description, unchanged.',
 *   features: ['Avatar guide', 'Hotspots'],
 *   thumbnail: '/elearning-portfolio/example/thumbnail.png',
 *   video: '/elearning-portfolio/example/walkthrough.mp4',
 *   href: '/elearning-portfolio/example/index.html',
 * }
 * Do not put text, badges, or buttons on the thumbnail. The play control is the only mark on the video poster.
 */
export const portfolioItems = [
  {
    title: 'Customer Service Excellence in Retail Banking',
    badges: ['Banking', 'Level 1'],
    description: 'A 10-slide, avatar-guided course on trusted service at every touchpoint, with click-to-reveal hotspots, flip cards and a scenario knowledge check.',
    features: ['Avatar guide', 'Hotspots', 'Flip cards', 'Chat builder', 'Knowledge check'],
    thumbnail: '/elearning-portfolio/banking/level-1/thumbnail.png',
    video: '/elearning-portfolio/banking/level-1/walkthrough.mp4',
    href: '/elearning-portfolio/banking/level-1/index.html',
  },
  {
    title: 'Visual Merchandising & Loss Prevention Essentials',
    badges: ['Retail', 'Level 2'],
    description: 'A 10-slide interactive course on displays that sell and stock that stays safe, with a store-floor explore, drag-and-drop and a scored quiz.',
    features: ['Store-floor hotspots', 'Tabs', 'Labelled graphic', 'Drag and drop', 'Scored quiz'],
    thumbnail: '/elearning-portfolio/retail/level-2/thumbnail.png',
    video: '/elearning-portfolio/retail/level-2/walkthrough.mp4',
    href: '/elearning-portfolio/retail/level-2/index.html',
  },
  {
    title: 'Forklift Operation & Safety: Immersive Equipment Training',
    badges: ['Equipment Training', 'Level 3', 'AR/VR'],
    description: 'A 10-slide immersive course with a 3D forklift to explore, an AR pre-use inspection, a VR warehouse hazard hunt, a drive-and-lift simulation and a branching scenario.',
    features: ['3D model', 'AR inspection', 'VR hazard hunt', 'Simulation', 'Branching scenario'],
    thumbnail: '/elearning-portfolio/equipment/level-3/thumbnail.png',
    video: '/elearning-portfolio/equipment/level-3/walkthrough.mp4',
    href: '/elearning-portfolio/equipment/level-3/index.html',
  },
];
