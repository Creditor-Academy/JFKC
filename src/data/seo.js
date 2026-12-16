export const seo = {
  home: {
    title: 'E-learning, Bookkeeping, Staffing and Marketing | JFKC',
    description:
      'JF Knowledge Centre: E-learning, Bookkeeping and CPA, Staffing and Payroll, and Digital Marketing, web and brand. AI drafts. Specialists review.',
    keywords:
      'JF Knowledge Centre, e-learning solutions, LMS development, digital learning, instructional design, corporate training',
    path: '/',
  },
  about: {
    title: 'About JF Knowledge Centre | AI Adoption',
    description:
      'JF Knowledge Centre is an AI adoption and technology company. The work sits in four pillars, and a person reviews it.',
    keywords:
      'about JF Knowledge Centre, JF Knowledge Centre, e-learning company, learning solutions, digital education, corporate learning',
    path: '/about',
  },
  contact: {
    title: 'Contact JF Knowledge Centre | Talk with the Team',
    description:
      'Share a short brief with JF Knowledge Centre. We reply within 1 business day. India and United States offices and hours are on this page.',
    keywords:
      'contact JF Knowledge Centre, e-learning consultation, business enquiries, corporate training services, learning solutions contact',
    path: '/contact',
  },
  career: {
    title: 'Careers at JF Knowledge Centre | eLearning & Design Jobs',
    description:
      'Careers at JF Knowledge Centre in instructional design, eLearning and multimedia. No open roles right now. Send a CV and we will be in touch.',
    keywords:
      'JF Knowledge Centre careers, jobs at JF Knowledge Centre, e-learning jobs, instructional design careers, digital learning jobs',
    path: '/career',
  },
  privacy: {
    title: 'Privacy Policy | JF Knowledge Centre',
    description:
      'Read the JF Knowledge Centre privacy policy to understand how we collect, use and protect your personal information.',
    keywords:
      'JF Knowledge Centre privacy policy, data privacy, personal information, website privacy, privacy practices',
    path: '/privacy',
  },
  terms: {
    title: 'Terms and Conditions | JF Knowledge Centre',
    description:
      'Review the terms and conditions that govern use of the JF Knowledge Centre website, services and content.',
    keywords:
      'JF Knowledge Centre terms, terms and conditions, website terms, intellectual property, website usage policy',
    path: '/terms',
  },
  services: {
    title: 'Four AI adoption pillars | JFKC',
    description:
      'Four pillars at JF Knowledge Centre: e-learning and content, accounting, staff augmentation and payroll, and digital marketing with websites and brand.',
    keywords:
      'JF Knowledge Centre services, business services, e-learning services, CPA bookkeeping, recruitment, IT asset management, digital marketing',
    path: '/services',
  },
  portfolio: {
    title: 'E-learning Portfolio | JF Knowledge Centre',
    description:
      'Five e-learning samples are live, covering banking, retail, equipment, airport operations, and a software simulation. Names in the samples are fictional.',
    keywords:
      'JF Knowledge Centre portfolio, e-learning portfolio, digital learning projects, instructional design samples, corporate training portfolio',
    path: '/elearning-portfolio',
  },
  blog: {
    title: 'Journal | Learning, Finance, Staffing and Marketing | JFKC',
    description:
      'Notes from JF Knowledge Centre on learning design, bookkeeping, staffing, and digital marketing.',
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
      title: 'BFSI & Fintech Training & eLearning | JFKC',
      description:
        'Custom eLearning and training for BFSI & Fintech teams: role-based courses, compliance and skills programmes by JF Knowledge Centre.',
      keywords:
        'BFSI e-learning, fintech training, banking compliance training, financial services learning, risk management training, digital banking education',
      path: '/portfolio/bfsi-fintech',
    },
    'retail-fmcg-ecommerce': {
      title: 'Retail, FMCG & eCommerce Training & eLearning | JFKC',
      description:
        'Custom eLearning and training for Retail, FMCG & eCommerce teams: role-based courses, compliance and skills programmes by JF Knowledge Centre.',
      keywords:
        'retail training, FMCG training, e-commerce training, product knowledge training, retail employee learning, sales training',
      path: '/portfolio/retail-fmcg-ecommerce',
    },
    'logistics-supply-chain': {
      title: 'Logistics & Supply Chain Training & eLearning | JFKC',
      description:
        'Custom eLearning and training for Logistics & Supply Chain teams: role-based courses, compliance and skills programmes by JF Knowledge Centre.',
      keywords:
        'logistics training, supply chain training, warehouse operations learning, inventory management, distribution training, safety training',
      path: '/portfolio/logistics-supply-chain',
    },
    'corporate-enterprises': {
      title: 'Corporate & Enterprise Training & eLearning | JFKC',
      description:
        'Custom eLearning and training for Corporate & Enterprise teams: role-based courses, compliance and skills programmes by JF Knowledge Centre.',
      keywords:
        'corporate training, enterprise learning, leadership training, compliance education, onboarding programs, role-based upskilling',
      path: '/portfolio/corporate-enterprises',
    },
    'healthcare-pharma': {
      title: 'Healthcare & Pharma Training & eLearning | JFKC',
      description:
        'Custom eLearning and training for Healthcare & Pharma teams: role-based courses, compliance and skills programmes by JF Knowledge Centre.',
      keywords:
        'healthcare training, pharma learning, patient care training, clinical education, compliance training, medical sales enablement',
      path: '/portfolio/healthcare-pharma',
    },
    'aviation-airlines': {
      title: 'Aviation & Airline Training & eLearning | JFKC',
      description:
        'Custom eLearning and training for Aviation & Airline teams: role-based courses, compliance and skills programmes by JF Knowledge Centre.',
      keywords:
        'aviation training, airline learning, aircraft safety training, customer service training, crew education, airline operations',
      path: '/portfolio/aviation-airlines',
    },
    'automobiles-manufacturing': {
      title: 'Automotive and Manufacturing Training | JFKC',
      description:
        'Custom eLearning and training for Automotive & Manufacturing teams: role-based courses, compliance and skills programmes by JF Knowledge Centre.',
      keywords:
        'automotive training, manufacturing learning, assembly training, quality assurance, maintenance training, factory safety',
      path: '/portfolio/automobiles-manufacturing',
    },
    'oil-gas': {
      title: 'Oil, Gas & Energy Training & eLearning | JFKC',
      description:
        'Custom eLearning and training for Oil, Gas & Energy teams: role-based courses, compliance and skills programmes by JF Knowledge Centre.',
      keywords:
        'oil and gas training, energy learning, rig safety training, hazardous materials training, emergency response education',
      path: '/portfolio/oil-gas',
    },
    'it-business-intelligence': {
      title: 'IT & Business Intelligence eLearning | JFKC',
      description:
        'Custom eLearning and training for IT & Business Intelligence teams: role-based courses, compliance and skills programmes by JF Knowledge Centre.',
      keywords:
        'IT training, business intelligence learning, data analytics training, cybersecurity education, cloud learning, continuous learning',
      path: '/portfolio/it-business-intelligence',
    },
    'universities-edtech': {
      title: 'University & EdTech Training & eLearning | JFKC',
      description:
        'Custom eLearning and training for University & EdTech teams: role-based courses, compliance and skills programmes by JF Knowledge Centre.',
      keywords:
        'university training, EdTech learning, LMS integration, AI personalization, higher education learning, digital learning platform',
      path: '/portfolio/universities-edtech',
    },
    'hospitality-tourism': {
      title: 'Hospitality & Tourism Training & eLearning | JFKC',
      description:
        'Custom eLearning and training for Hospitality & Tourism teams: role-based courses, compliance and skills programmes by JF Knowledge Centre.',
      keywords:
        'hospitality training, tourism learning, guest experience training, hotel service standards, travel staff education',
      path: '/portfolio/hospitality-tourism',
    },
    'telecommunications': {
      title: 'Telecom Training & eLearning | JFKC',
      description:
        'Custom eLearning and training for Telecom teams: role-based courses, compliance and skills programmes by JF Knowledge Centre.',
      keywords:
        'telecommunications training, network learning, customer support training, telecom product education, field team skills',
      path: '/portfolio/telecommunications',
    },
    'government-public-sector': {
      title: 'Government & Public Sector eLearning | JFKC',
      description:
        'Custom eLearning and training for Government & Public Sector teams: role-based courses, compliance and skills programmes by JF Knowledge Centre.',
      keywords:
        'government training, public sector learning, citizen service training, compliance education, public policy learning',
      path: '/portfolio/government-public-sector',
    },
  };

  return map[slug] || seo.portfolio;
};
