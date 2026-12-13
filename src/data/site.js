export const phones = {
  indiaDisplay: '+91 98182 38969',
  indiaTel: '+919818238969',
  usDisplay: '+1 (425) 400-9246',
  usTel: '+14254009246',
  whatsapp: 'https://wa.me/919818238969',
};

export const email = 'project.manager@jfknowledge.com';

export const offices = {
  india: {
    label: 'India',
    lines: ['GF-41, Omaxe Square, Jasola District Centre', 'New Delhi 110025'],
    maps: 'https://maps.google.com/?q=Omaxe+Square+Jasola+District+Centre+New+Delhi',
    hoursNote: 'Monday–Friday, 9:00 AM – 7:00 PM IST',
  },
  us: {
    label: 'United States',
    lines: ['600 1st Ave', 'Seattle, WA 98104'],
    maps: 'https://maps.google.com/?q=600+1st+Ave+Seattle+WA+98104',
    hoursNote: 'Monday–Friday, 9:00 AM – 5:00 PM EST',
  },
};

export const linkedIn = 'https://www.linkedin.com/company/jf-knowledge-centre-pvt-ltd/';

export const solutionsNav = [
  { label: 'Immersive Learning', to: '/immersive-learning' },
  { label: 'Learning Technology', to: '/learning-technology' },
  { label: 'Training Delivery', to: '/training-delivery' },
  { label: 'Training Modules', to: '/training-modules' },
];

export const serviceOrder = [
  'elearning-digital-innovation',
  'cpa-bookkeeping',
  'recruitment-staffing',
  'digital-marketing',
];

const pillarLabels = {
  'elearning-digital-innovation': 'E-learning, Digital Innovation & Content Creation',
  'cpa-bookkeeping': 'Bookkeeping, Accounting & CPA Services',
  'recruitment-staffing': 'Staff Augmentation & Payroll',
  'digital-marketing': 'Digital Marketing, Website Creation & Brand Building',
};

export const serviceNavLabel = (service) => pillarLabels[service.slug] || service.name;
