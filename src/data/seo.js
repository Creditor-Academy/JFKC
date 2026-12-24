export const seo = {
  home: {
    title: 'JF Knowledge Centre (JFKC): eLearning, Bookkeeping, Staffing',
    description:
      'JF Knowledge Centre (JFKC): eLearning, bookkeeping and CPA, staffing and payroll, digital marketing. AI drafts, specialists review. Free consultation.',
    keywords:
      'JF Knowledge Centre, e-learning solutions, LMS development, digital learning, instructional design, corporate training',
    path: '/',
  },
  about: {
    title: 'About JF Knowledge Centre (JFKC) | AI Adoption',
    description:
      'About JF Knowledge Centre (JFKC), an AI adoption and technology company with four pillars: eLearning, bookkeeping, staffing and payroll, digital marketing.',
    keywords:
      'about JF Knowledge Centre, JF Knowledge Centre, e-learning company, learning solutions, digital education, corporate learning',
    path: '/about',
  },
  contact: {
    title: 'Contact JF Knowledge Centre (JFKC) | Free Consultation',
    description:
      'Contact JF Knowledge Centre: send a short brief and we reply within 1 business day. India and US office hours are listed. Book a free consultation.',
    keywords:
      'contact JF Knowledge Centre, e-learning consultation, business enquiries, corporate training services, learning solutions contact',
    path: '/contact',
  },
  career: {
    title: 'Careers at JF Knowledge Centre | eLearning & Design Jobs',
    description:
      'Careers at JF Knowledge Centre in instructional design, eLearning and multimedia. No open roles right now, but you can send a CV and we will write back.',
    keywords:
      'JF Knowledge Centre careers, jobs at JF Knowledge Centre, e-learning jobs, instructional design careers, digital learning jobs',
    path: '/career',
  },
  privacy: {
    title: 'Privacy Policy | JF Knowledge Centre',
    description:
      'How JF Knowledge Centre (JFKC) collects, uses and protects personal information on this website. Read the privacy policy.',
    keywords:
      'JF Knowledge Centre privacy policy, data privacy, personal information, website privacy, privacy practices',
    path: '/privacy',
  },
  terms: {
    title: 'Terms and Conditions | JF Knowledge Centre',
    description:
      'Terms and conditions for using the JF Knowledge Centre (JFKC) website, services and content. Read them before you use the site.',
    keywords:
      'JF Knowledge Centre terms, terms and conditions, website terms, intellectual property, website usage policy',
    path: '/terms',
  },
  services: {
    title: 'Services: eLearning, Bookkeeping, Staffing | JFKC',
    description:
      'JF Knowledge Centre services: eLearning and content, bookkeeping and CPA, staff augmentation and payroll, and digital marketing. Book a free consultation.',
    keywords:
      'JF Knowledge Centre services, business services, e-learning services, CPA bookkeeping, recruitment, IT asset management, digital marketing',
    path: '/services',
  },
  portfolio: {
    title: 'eLearning Portfolio: Sample Courses | JF Knowledge Centre',
    description:
      'Try five eLearning sample courses from JF Knowledge Centre: banking, retail, equipment, airport operations and a software simulation. Free consultation.',
    keywords:
      'JF Knowledge Centre portfolio, e-learning portfolio, digital learning projects, instructional design samples, corporate training portfolio',
    path: '/elearning-portfolio',
  },
  blog: {
    title: 'Journal | Learning, Finance, Staffing and Marketing | JFKC',
    description:
      'Notes from JF Knowledge Centre on eLearning, bookkeeping and CPA services, staffing and digital marketing. Read the latest posts.',
    keywords:
      'JF Knowledge Centre blog, learning design articles, digital learning insights, corporate training blog, e-learning journal',
    path: '/blog',
  },
  ai: {
    title: 'AI at JFKC | Powered by Grok Bot',
    description:
      'How JF Knowledge Centre works with Grok Bot: AI teammates draft and report, and a person reviews every deliverable.',
    keywords: 'JFKC AI, Grok Bot, AI adoption, AI teammates',
    path: '/ai',
  },
};

export const getIndustrySeo = (slug) => {
  const map = {
    'bfsi-fintech': {
      title: 'BFSI & Fintech eLearning and Training | JFKC',
      description:
        'eLearning for banking, finance and fintech teams: compliance, product and risk, digital banking and case-study simulations. Book a free consultation.',
      keywords:
        'BFSI e-learning, fintech training, banking compliance training, financial services learning, risk management training, digital banking education',
      path: '/portfolio/bfsi-fintech',
    },
    'retail-fmcg-ecommerce': {
      title: 'Retail, FMCG & eCommerce eLearning | JFKC',
      description:
        'eLearning for retail, FMCG and eCommerce teams: product training, customer service, sales, merchandising and digital storefronts. Book a free consultation.',
      keywords:
        'retail training, FMCG training, e-commerce training, product knowledge training, retail employee learning, sales training',
      path: '/portfolio/retail-fmcg-ecommerce',
    },
    'logistics-supply-chain': {
      title: 'Logistics & Supply Chain Training | JFKC',
      description:
        'Training for logistics and supply chain teams: warehouse operations, inventory, last-mile delivery, safety and fleet coordination. Free consultation.',
      keywords:
        'logistics training, supply chain training, warehouse operations learning, inventory management, distribution training, safety training',
      path: '/portfolio/logistics-supply-chain',
    },
    'corporate-enterprises': {
      title: 'Corporate eLearning for Compliance & Upskilling | JFKC',
      description:
        'Role-based eLearning for corporate teams: leadership, compliance, onboarding and soft skills, aligned to your goals by JF Knowledge Centre.',
      keywords:
        'corporate training, enterprise learning, leadership training, compliance education, onboarding programs, role-based upskilling',
      path: '/portfolio/corporate-enterprises',
    },
    'healthcare-pharma': {
      title: 'Healthcare & Pharma eLearning and Training | JFKC',
      description:
        'eLearning for healthcare and pharma teams: procedures, patient care, compliance and medical updates. Book a free consultation.',
      keywords:
        'healthcare training, pharma learning, patient care training, clinical education, compliance training, medical sales enablement',
      path: '/portfolio/healthcare-pharma',
    },
    'aviation-airlines': {
      title: 'eLearning for Aviation & Airline Companies | JFKC',
      description:
        'Safety, technical and customer service eLearning for airline and aviation teams: aircraft systems, emergency procedures. Book a free consultation.',
      keywords:
        'aviation training, airline learning, aircraft safety training, customer service training, crew education, airline operations',
      path: '/portfolio/aviation-airlines',
    },
    'automobiles-manufacturing': {
      title: 'Automotive & Manufacturing eLearning | JFKC',
      description:
        'eLearning for automotive and manufacturing teams: assembly line operations, maintenance, quality and safety, with 3D simulations. Book a free consultation.',
      keywords:
        'automotive training, manufacturing learning, assembly training, quality assurance, maintenance training, factory safety',
      path: '/portfolio/automobiles-manufacturing',
    },
    'oil-gas': {
      title: 'eLearning for Oil, Gas & Energy Teams | JFKC',
      description:
        'Safety, compliance and technical eLearning for oil, gas and energy teams: rig safety, hazardous materials and emergency response. Book a free consultation.',
      keywords:
        'oil and gas training, energy learning, rig safety training, hazardous materials training, emergency response education',
      path: '/portfolio/oil-gas',
    },
    'it-business-intelligence': {
      title: 'IT & Business Intelligence eLearning | JFKC',
      description:
        'eLearning for IT and business intelligence teams: programming, cybersecurity, cloud computing and data analytics. Book a free consultation.',
      keywords:
        'IT training, business intelligence learning, data analytics training, cybersecurity education, cloud learning, continuous learning',
      path: '/portfolio/it-business-intelligence',
    },
    'universities-edtech': {
      title: 'University & EdTech eLearning and Training | JFKC',
      description:
        'eLearning for universities and EdTech: AI-powered personalization and LMS integration. Book a free consultation.',
      keywords:
        'university training, EdTech learning, LMS integration, AI personalization, higher education learning, digital learning platform',
      path: '/portfolio/universities-edtech',
    },
    'hospitality-tourism': {
      title: 'Hospitality & Tourism eLearning and Training | JFKC',
      description:
        'eLearning for hospitality and tourism teams: guest experience, service standards, reservations, safety and destination knowledge. Book a free consultation.',
      keywords:
        'hospitality training, tourism learning, guest experience training, hotel service standards, travel staff education',
      path: '/portfolio/hospitality-tourism',
    },
    'telecommunications': {
      title: 'Telecommunications Training & eLearning | JFKC',
      description:
        'Training for telecommunications teams: products, network basics, customer support, sales and compliance. Book a free consultation.',
      keywords:
        'telecommunications training, network learning, customer support training, telecom product education, field team skills',
      path: '/portfolio/telecommunications',
    },
    'government-public-sector': {
      title: 'Government & Public Sector eLearning | JFKC',
      description:
        'eLearning for government and public sector teams: policy, citizen service, compliance and role-based skills. Book a free consultation.',
      keywords:
        'government training, public sector learning, citizen service training, compliance education, public policy learning',
      path: '/portfolio/government-public-sector',
    },
  };

  return map[slug] || seo.portfolio;
};
