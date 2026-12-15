import contentDesignImg from '../assets/service/service-content-design.avif';
import elearningImg from '../assets/service/service-elearning.avif';
import recruitmentImg from '../assets/service/service-recruitment.avif';
import itAmcImg from '../assets/service/service-it-amc.avif';
import cpaBookkeepingImg from '../assets/service/service-cpa-bookkeeping.avif';
import localizationImg from '../assets/service/service-localization.avif';
import digitalMarketingImg from '../assets/service/service-digital-marketing.avif';

export const PHONE_IN = {
  display: '+91 98182 38969',
  tel: '+919818238969',
  whatsapp: '919818238969',
};

export const PHONE_US = {
  display: '+1 (425) 400-9246',
  tel: '+14254009246',
};

export const EMAIL = 'project.manager@jfknowledge.com';

export const ADDRESS_IN = {
  label: 'New Delhi, India',
  lines: 'GF-41, Omaxe Square, Jasola District Centre, New Delhi-110025',
  hours: '9:00 AM to 6:00 PM IST, Monday to Saturday',
  mapQuery: 'Omaxe Square, Jasola District Centre, New Delhi',
};

export const ADDRESS_US = {
  label: 'Seattle, USA',
  lines: '600 1st Ave, Seattle, WA 98104',
  hours: '9:00 AM to 5:00 PM EST, Monday to Saturday',
  mapQuery: '600 1st Ave, Seattle, WA 98104',
};

export const serviceLinks = [
  {
    slug: 'content-design',
    name: 'Content & Design Services',
    menu: 'Content & Design',
    footer: 'Content',
    image: contentDesignImg,
    blurb: 'Instructional design for ILT, VILT, eLearning and blended programmes.',
  },
  {
    slug: 'elearning-digital-innovation',
    name: 'E-Learning & Digital Innovation',
    menu: 'E-Learning & Digital Innovation',
    footer: 'E-Learning',
    image: elearningImg,
    blurb: 'Level 1–5 eLearning, micro-learning, simulations, gamification and video.',
  },
  {
    slug: 'recruitment-staffing',
    name: 'Recruitment, Staffing & Staff Augmentation',
    menu: 'Recruitment & Staffing',
    footer: 'Recruitment',
    image: recruitmentImg,
    blurb: 'Permanent, contract and augmented teams with pre-screened talent.',
  },
  {
    slug: 'it-assets-amc',
    name: 'IT Assets & AMC Management',
    menu: 'IT Assets & AMC',
    footer: 'IT Assets',
    image: itAmcImg,
    blurb: 'Hardware AMC, software, devices and website maintenance.',
  },
  {
    slug: 'cpa-bookkeeping',
    name: 'CPA – Bookkeeping & Accounting',
    menu: 'Bookkeeping & Accounting',
    footer: 'CPA – Bookkeeping',
    image: cpaBookkeepingImg,
    blurb: 'Monthly books, reconciliations, payables, receivables and reports.',
  },
  {
    slug: 'data-translation-localization',
    name: 'Data Annotation, Translation & Localization',
    menu: 'Translation & Localization',
    footer: 'Data Annotation',
    image: localizationImg,
    blurb: 'AI-ready data and culturally adapted content for every market.',
  },
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing Services',
    menu: 'Digital Marketing',
    footer: 'Digital Marketing Services',
    image: digitalMarketingImg,
    blurb: 'SEO, social, content and performance campaigns that convert.',
  },
];

export const solutionLinks = [
  { to: '/immersive-learning', label: 'Immersive Learning' },
  { to: '/learning-technology', label: 'Learning Technology' },
  { to: '/training-delivery', label: 'Training Delivery' },
  { to: '/training-modules', label: 'Training Modules' },
  { to: '/products', label: 'Products' },
];

export const salesSteps = [
  { title: 'Tell us what you need', text: 'Use the short form, call or email.' },
  { title: 'Free consultation', text: 'We understand your goals and constraints.' },
  { title: 'Clear proposal', text: 'Scope, timeline and engagement model.' },
  { title: 'Delivery & support', text: 'One accountable JFKC team with 24-hour support response.' },
];

export const learningSteps = [
  { title: 'Needs analysis', text: 'Goals, audience and outcomes.' },
  { title: 'Curriculum design', text: 'Structured learning paths.' },
  { title: 'SME validation', text: 'Accuracy checked by experts.' },
  { title: 'Instructional design', text: 'Storyboards, media, interactivity.' },
  { title: 'Delivery', text: 'ILT, VILT, eLearning or blended. LMS-ready.' },
];

export const proofPoints = [
  { title: 'Own LMS: Athena', text: 'AI-powered LMS built by JFKC' },
  { title: '13 industries', text: 'Sample modules for every sector' },
  { title: 'SCORM / xAPI-ready', text: 'Works in your existing LMS' },
  { title: 'Offices in New Delhi & Seattle', text: 'Jasola, New Delhi · 600 1st Ave, Seattle' },
];

export const costAnswer =
  'Every engagement is scoped to your needs. After a free consultation we send a clear proposal before any work starts.';

export const startAnswer = 'Usually soon after the scope is agreed.';

export const consultChecks = [
  'Free, no-obligation consultation',
  'Proposal with scope and timeline',
  'A JFKC specialist, not a call centre',
  'Or request the Free AI audit for this service',
];

export const socialLinks = [
  { id: 'linkedin', name: 'LinkedIn', href: 'https://www.linkedin.com/company/jf-knowledge-centre-pvt-ltd/' },
  { id: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=1551333204721505' },
  { id: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/jfknowledgecentre_official/' },
  { id: 'youtube', name: 'YouTube', href: 'https://www.youtube.com/channel/UCzX4tCB1dqp_5vJPkQNUvwQ' },
  { id: 'pinterest', name: 'Pinterest', href: 'https://www.pinterest.com/jfknowledgecentre_official/' },
  { id: 'threads', name: 'Threads', href: 'https://www.threads.net/@jfknowledgecentre_official' },
  { id: 'reddit', name: 'Reddit', href: 'https://www.reddit.com/user/JFKnowledgeCentre/' },
  { id: 'medium', name: 'Medium', href: 'https://medium.com/@jfknowledgecentre' },
];
