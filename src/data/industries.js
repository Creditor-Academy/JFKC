export const industries = [
  {
    slug: 'bfsi-fintech',
    name: 'BFSI & Fintech',
    h1: 'BFSI & Fintech eLearning and Training Solutions',
    short:
      'Secure, compliant learning for banking and finance teams.',
    text: 'JFKC is a transformative force developing courses on compliance, product & risk, digital banking, blockchain, interactive simulations & case studies for financial expertise.',
  },
  {
    slug: 'retail-fmcg-ecommerce',
    name: 'Retail, FMCG & E-Commerce',
    h1: 'Retail, FMCG & eCommerce eLearning and Training Solutions',
    short: 'Fast, engaging training for store, brand, and online teams.',
    text: 'The JFKC e-learning modules and its LMS platform support Retail, FMCG & E-Commerce for product training, customer service, sales, operations, merchandising, and digital storefronts—enhancing skills across teams and covering launches and promotions.',
  },
  {
    slug: 'logistics-supply-chain',
    name: 'Logistics & Supply Chain',
    h1: 'Logistics & Supply Chain eLearning and Training Solutions',
    short: 'Operations training for warehouse, delivery, and fleet teams.',
    text: 'JFKC builds training for logistics and supply chain teams covering warehouse operations, inventory, last-mile delivery, safety compliance, and fleet coordination—helping partners move goods smarter and safer.',
  },
  {
    slug: 'corporate-enterprises',
    name: 'Corporate & Enterprises',
    h1: 'Corporate & Enterprise eLearning and Training Solutions',
    short: 'Scalable learning for leadership, compliance, and upskilling.',
    text: 'For corporate and enterprise partners, JFKC delivers scalable learning on leadership, compliance, onboarding, soft skills, and role-based upskilling—aligned to organizational goals and measurable outcomes.',
  },
  {
    slug: 'healthcare-pharma',
    name: 'Healthcare & Pharma',
    h1: 'Healthcare & Pharma eLearning and Training Solutions',
    short: 'Precision modules for clinical and pharma workflows.',
    text: 'In Healthcare & Pharma, we support CME, training, and sales for continuous learning. Our modules cover procedures, patient care, compliance, and medical updates—tailored for pharmacology, disease management, and sales reps.',
  },
  {
    slug: 'aviation-airlines',
    name: 'Aviation & Airlines',
    h1: 'Aviation & Airline eLearning and Training Solutions',
    short: 'Safety-first learning for air and ground operations.',
    text: 'We develop Safety, Technical, and Customer Service training modules covering aircraft systems, emergency procedures, compliance, and customer interaction—tailored for pilots, crew, and technicians, with immersive VR simulations.',
  },
  {
    slug: 'automobiles-manufacturing',
    name: 'Automobiles & Manufacturing',
    h1: 'Automotive & Manufacturing eLearning and Training Solutions',
    short: 'Hands-on digital learning for plant and product teams.',
    text: 'We focus on Employee Skills, Just-in-Time Training, and Simulations with modules on assembly line operations, maintenance, quality, and safety—minimizing downtime and boosting efficiency through interactive and 3D simulations.',
  },
  {
    slug: 'oil-gas',
    name: 'Oil & Gas / Energy',
    h1: 'Oil, Gas & Energy eLearning and Training Solutions',
    short: 'Field-ready training for energy and operations crews.',
    text: 'We prioritize Safety, Compliance, Technical, and Emergency Response training with modules on drilling, rig safety, hazardous materials, and environmental regulations—customized for upstream, midstream, and downstream operations, featuring interactive emergency simulations.',
  },
  {
    slug: 'it-business-intelligence',
    name: 'IT & Business Intelligence',
    h1: 'IT & Business Intelligence eLearning and Training Solutions',
    short: 'Upskilling paths for tech and data-driven teams.',
    text: 'JF Knowledge Centre focus on Continuous Learning with modules in programming, cybersecurity, cloud computing, data analytics, and Business Intelligence—keeping learners updated through trends and micro-learning for seamless progress.',
  },
  {
    slug: 'universities-edtech',
    name: 'Universities & Edtech',
    h1: 'University & EdTech eLearning and Training Solutions',
    short: 'Adaptive modules for campuses and learning platforms.',
    text: 'In the evolving landscape of higher Education and EdTech, JF Knowledge Centre (JFKC) is redefining learning through AI-powered personalization and seamless LMS integration.',
  },
  {
    slug: 'hospitality-tourism',
    name: 'Hospitality & Tourism',
    h1: 'Hospitality & Tourism eLearning and Training Solutions',
    short: 'Guest-ready training for hotels, travel, and frontline teams.',
    text: 'JFKC builds learning for hospitality and tourism covering guest experience, service standards, reservations, safety, and destination knowledge—so hotels, travel brands, and frontline teams deliver a consistent stay and journey.',
  },
  {
    slug: 'telecommunications',
    name: 'Telecommunications',
    h1: 'Telecom eLearning and Training Solutions',
    short: 'Product and service training for network and customer teams.',
    text: 'For telecommunications partners, JFKC designs modules on products, network basics, customer support, sales, and compliance—helping retail, contact-centre, and field teams explain services clearly and resolve issues faster.',
  },
  {
    slug: 'government-public-sector',
    name: 'Government & Public Sector',
    h1: 'Government & Public Sector eLearning and Training Solutions',
    short: 'Clear, compliant learning for public services and agencies.',
    text: 'JFKC supports government and public-sector teams with training on policy, citizen service, compliance, and role-based skills—structured for large rollouts, clear language, and consistent delivery across departments.',
  },
];

export const getIndustryBySlug = (slug) =>
  industries.find((item) => item.slug === slug);
