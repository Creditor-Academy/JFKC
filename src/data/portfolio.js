/**
 * E-learning samples shown on /elearning-portfolio.
 *
 * Add an item when a course is ready. Copy comes from the course, not from a category label.
 * {
 *   title: 'Course name',
 *   badges: ['Banking', 'Level 1'],
 *   description: 'The course description, unchanged.',
 *   features: ['Avatar guide', 'Hotspots'],
 *   thumbnail: '/elearning-portfolio/example/thumbnail.webp',
 *   thumbnailAvif: '/elearning-portfolio/example/thumbnail.avif',
 *   video: '/elearning-portfolio/example/walkthrough.mp4',
 *   href: '/elearning-portfolio/example/index.html', // omit when there is no live package
 * }
 * Do not put text, badges, or buttons on the thumbnail. The play control is the only mark on the video poster.
 */
export const portfolioItems = [
  {
    title: 'Customer Service Excellence in Retail Banking',
    badges: ['Banking', 'Level 1'],
    description: 'A 10-slide, avatar-guided course on trusted service at every touchpoint, with click-to-reveal hotspots, flip cards and a scenario knowledge check.',
    features: ['Avatar guide', 'Hotspots', 'Flip cards', 'Chat builder', 'Knowledge check'],
    thumbnail: '/elearning-portfolio/banking/level-1/thumbnail.webp',
    thumbnailAvif: '/elearning-portfolio/banking/level-1/thumbnail.avif',
    video: '/elearning-portfolio/banking/level-1/walkthrough.mp4',
    href: '/elearning-portfolio/banking/level-1/index.html',
  },
  {
    title: 'Visual Merchandising & Loss Prevention Essentials',
    badges: ['Retail', 'Level 2'],
    description: 'A 10-slide interactive course on displays that sell and stock that stays safe, with a store-floor explore, drag-and-drop and a scored quiz.',
    features: ['Store-floor hotspots', 'Tabs', 'Labelled graphic', 'Drag and drop', 'Scored quiz'],
    thumbnail: '/elearning-portfolio/retail/level-2/thumbnail.webp',
    thumbnailAvif: '/elearning-portfolio/retail/level-2/thumbnail.avif',
    video: '/elearning-portfolio/retail/level-2/walkthrough.mp4',
    href: '/elearning-portfolio/retail/level-2/index.html',
  },
  {
    title: 'Forklift Operation & Safety: Immersive Equipment Training',
    badges: ['Equipment Training', 'Level 3', 'AR/VR'],
    description: 'A 10-slide immersive course with a 3D forklift to explore, an AR pre-use inspection, a VR warehouse hazard hunt, a drive-and-lift simulation and a branching scenario.',
    features: ['3D model', 'AR inspection', 'VR hazard hunt', 'Simulation', 'Branching scenario'],
    thumbnail: '/elearning-portfolio/equipment/level-3/thumbnail.webp',
    thumbnailAvif: '/elearning-portfolio/equipment/level-3/thumbnail.avif',
    video: '/elearning-portfolio/equipment/level-3/walkthrough.mp4',
    href: '/elearning-portfolio/equipment/level-3/index.html',
  },
  {
    title: 'Airport Operations: From Check-in to Take-off',
    badges: ['Aviation / Airport Operations', '3D animation + interactive'],
    description: 'A 10-slide clickable course that follows a passenger from check-in to take-off, with a 3D apron turnaround to explore, baggage drag-and-drop, a gate scenario, a scored quiz and a cinematic 3D animated film.',
    features: ['3D animated film', '3D apron hotspots', 'Drag and drop', 'Click-to-reveal', 'Gate scenario', 'Scored quiz'],
    thumbnail: '/elearning-portfolio/airport/module-1/thumbnail.webp',
    thumbnailAvif: '/elearning-portfolio/airport/module-1/thumbnail.avif',
    video: '/elearning-portfolio/airport/module-1/assets/video/airport_3d_animation.mp4',
    videoLabel: '3D animation video',
    href: '/elearning-portfolio/airport/module-1/index.html',
  },
  {
    title: 'Pipelyra Sales Platform Essentials: Simulation & Walkthrough',
    badges: ['Software / Platform Simulation', 'Watch · Try · Test simulation'],
    description:
      'A 10-slide software simulation of a fictional customer relationship management (CRM) platform: a guided dashboard tour, Watch It and Try It lessons, a drag-and-drop pipeline board, a live report and a scored Test It with a certificate.',
    features: ['Software simulation', 'Watch It', 'Try It interactive', 'Drag and drop pipeline', 'Scored Test It'],
    thumbnail: '/elearning-portfolio/platform-sim/module-1/thumbnail.webp',
    thumbnailAvif: '/elearning-portfolio/platform-sim/module-1/thumbnail.avif',
    video: '/elearning-portfolio/platform-sim/module-1/walkthrough.mp4',
    href: '/elearning-portfolio/platform-sim/module-1/index.html',
  },
  {
    title: 'Well Control & H2S Emergency Response',
    badges: ['Level 4', 'Oil & Gas · Offshore Drilling', 'Real-time simulation'],
    description:
      'Work a real-time shift on a 3D drilling platform. Audit a permit, catch a kick on live gauges, hold the choke through the kill and make timed decisions in a hydrogen sulphide (H2S) release.',
    features: [
      '3D platform walkaround',
      'Permit audit',
      'Live gauges',
      'Remote choke panel',
      'Timed H2S decisions',
      'Scored assessment',
    ],
    thumbnail: '/elearning-portfolio/oil-gas/thumbnail.png',
    thumbnailWidth: 1280,
    thumbnailHeight: 720,
    video: '/elearning-portfolio/oil-gas/walkthrough.mp4',
  },
];
