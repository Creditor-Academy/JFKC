import {
  PenTool,
  Users,
  MonitorCheck,
  Briefcase,
  Languages,
  Megaphone,
  Sparkles,
} from 'lucide-react';

export const services = [
  {
    slug: 'content-design',
    name: 'Content & Design Services',
    short: 'Content & Design',
    pageTitle: 'Instructional Design | ILT, VILT and eLearning | JFKC',
    text: 'We create and deliver high-impact learning and content for technical and non-technical teams, from strategy and design through delivery.',
    headline: 'Instructional Design and Content Design Services',
    lead: 'Most training content is forgettable. Ours isn’t.',
    intro: [
      'At JF Knowledge Centre, we design and develop learning experiences that capture attention, improve retention, and drive real behaviour change. Whether you need Instructor-Led Training, Virtual Instructor-Led Training, e-learning modules, or fully blended programmes, our team turns complex knowledge into clear, engaging, and measurable learning.',
      'We support the full content lifecycle — from needs analysis and curriculum design through SME validation, instructional design, and final delivery — so materials stay engaging, accurate, and built for retention.',
    ],
    Icon: PenTool,
    highlights: [
      'Instructor-Led Training (ILT) and Immersive ILT',
      'Virtual Instructor-Led Training (VILT)',
      'E-Learning course design and development',
      'Content design, storyboarding, and visual design',
      'Blended learning programs',
      'Micro-learning and related formats',
    ],
    blocks: [
      {
        title: 'What we deliver',
        items: [
          'Custom instructional design using proven frameworks',
          'Curriculum design and structured learning paths',
          'High-quality ILT content with facilitator guides and participant materials',
          'Engaging VILT programmes designed for virtual interaction',
          'Interactive e-learning courses',
          'Blended learning that combines classroom and digital',
          'Micro-learning and performance support content',
        ],
      },
      {
        title: 'Our specialist team',
        items: [
          'Instructional designers',
          'Curriculum writers',
          'Subject matter experts (SMEs)',
          'Experienced trainers, technical and non-technical',
        ],
      },
      {
        title: 'Why clients work with us',
        items: [
          'Content built for completion and application, not just delivery',
          'Mobile-friendly and LMS-ready (SCORM / xAPI)',
          'Consistent quality across technical and soft-skills topics',
          'Faster development cycles without compromising standards',
          'Learning experiences aligned to business outcomes',
        ],
      },
    ],
    closing: 'Ready to create content that delivers results?',
    ctas: ['Talk to our content design team', 'Request a sample'],
  },
  {
    slug: 'recruitment-staffing',
    name: 'Recruitment, Staffing & Staff Augmentation',
    short: 'Talent',
    pageTitle: 'Recruitment and Staff Augmentation Services | JFKC',
    text: 'We help organisations build and scale teams through recruitment, staffing, and staff augmentation, with flexible models that keep quality and cultural fit.',
    headline: 'Recruitment and Staff Augmentation Services',
    lead: 'Hiring the wrong person is expensive. Hiring slowly is even more costly.',
    intro: [
      'JF Knowledge Centre helps organisations find, screen, and onboard skilled professionals quickly through recruitment, staffing, and staff augmentation. Whether you need permanent employees, contract resources, or a temporary team extension, we deliver pre-vetted talent that fits the role and your culture.',
    ],
    Icon: Users,
    highlights: [
      'Permanent recruitment and direct hire',
      'Contract and temporary staffing',
      'Staff augmentation for projects and peak load',
      'Hiring across IT, digital, sales, leadership, and operations',
    ],
    blocks: [
      {
        title: 'Our solutions',
        items: [
          'Permanent recruitment and direct hire',
          'Contract and temporary staffing',
          'Staff augmentation for project or peak-load needs',
          'Specialised hiring across IT, digital, sales, leadership, operations, and more',
        ],
      },
      {
        title: 'What you gain',
        items: [
          'Significantly reduced time-to-hire',
          'Access to pre-screened, quality candidates',
          'Flexible engagement models that match your budget and timeline',
          'Lower risk of bad hires',
          'A single partner who understands both talent and business needs',
        ],
      },
    ],
    closing: 'Need skilled people without the long hiring cycle?',
    ctas: ['Request talent now', 'Speak to a recruitment specialist'],
  },
  {
    slug: 'it-assets-amc',
    name: 'IT Assets & AMC Management',
    short: 'IT & AMC',
    pageTitle: 'IT AMC and IT Asset Management Services | JFKC',
    text: 'We manage and support technology infrastructure — AMC, devices, software, and website maintenance — so teams can focus on core work.',
    headline: 'IT AMC and IT Asset Management Services',
    lead: 'When systems fail, productivity stops. When support is slow, frustration grows.',
    intro: [
      'We provide IT asset management and Annual Maintenance Contract (AMC) services so your hardware, software, and websites stay reliable. From laptop provisioning to preventive maintenance and website support, we take care of the technology so your team can focus on work that matters.',
    ],
    Icon: MonitorCheck,
    highlights: [
      'Annual Maintenance Contract (AMC) for hardware',
      'Laptop and device provisioning',
      'Software support and management',
      'Website maintenance and related IT asset services',
    ],
    blocks: [
      {
        title: 'Services included',
        items: [
          'Hardware AMC for laptops, desktops, servers, printers, and networking',
          'Laptop and device provisioning',
          'Software installation, updates, and licence management',
          'Website maintenance and technical support',
          'Preventive maintenance and a responsive helpdesk',
        ],
      },
      {
        title: 'Business benefits',
        items: [
          'Reduced downtime and fewer disruptions',
          'Predictable IT costs with clear service levels',
          'Proactive support that prevents problems',
          'One accountable partner for your IT assets',
          'Technology that is properly managed',
        ],
      },
    ],
    closing: 'Stop reacting to IT problems. Start preventing them.',
    ctas: ['Get an AMC proposal', 'Talk to our IT team'],
  },
  {
    slug: 'cpa-bookkeeping',
    name: 'CPA – Bookkeeping & Accounting',
    short: 'CPA',
    pageTitle: 'CPA Bookkeeping and Accounting Services | JFKC',
    text: 'Professional bookkeeping and accounting support for day-to-day records, processes, and compliance-oriented financial clarity.',
    headline: 'Bookkeeping and Accounting Services',
    lead: 'Financial clarity is not optional — it is essential for growth.',
    intro: [
      'Our bookkeeping and accounting services give business owners accurate records, timely reports, and the confidence to make better decisions. We handle the numbers with precision so you can focus on running and scaling your organisation.',
    ],
    Icon: Briefcase,
    highlights: [
      'Monthly bookkeeping',
      'Accounts payable and receivable',
      'Bank reconciliations',
      'Financial reporting and year-end support',
    ],
    blocks: [
      {
        title: 'What we handle',
        items: [
          'Complete monthly bookkeeping',
          'Accounts payable and receivable management',
          'Bank reconciliations',
          'Financial reporting and analysis',
          'Year-end support and compliance assistance',
        ],
      },
      {
        title: 'Who this is for',
        items: [
          'Small and medium businesses',
          'Startups preparing for growth',
          'Companies that want reliable outsourced accounting without a full-time hire',
        ],
      },
    ],
    closing: 'Accurate books. Timely insights. Less financial stress.',
    ctas: ['Book a free consultation', 'Request service details'],
  },
  {
    slug: 'data-translation-localization',
    name: 'Data Annotation, Translation & Localization',
    short: 'Data & Language',
    pageTitle: 'eLearning Translation and Localization | JFKC',
    text: 'Data annotation, translation, and localization that prepare high-quality, culturally adapted, machine-ready content and datasets.',
    headline: 'eLearning Translation and Localization Services',
    lead: 'AI models are only as good as the data they learn from. Global content only works when it feels local.',
    intro: [
      'We provide data annotation, professional translation, and cultural localization that help organisations build better AI systems and communicate effectively across markets.',
    ],
    Icon: Languages,
    highlights: [
      'Data annotation services',
      'Translation and localization',
      'Websites, courses, and marketing content',
      'Multilingual quality assurance',
    ],
    blocks: [
      {
        title: 'Our expertise',
        items: [
          'Data annotation for AI and machine learning — text, image, audio, and video',
          'Professional translation services',
          'Localization of websites, courses, marketing content, and learning materials',
          'Multilingual quality assurance',
        ],
      },
      {
        title: 'Why quality matters',
        items: [
          'Native-speaker accuracy',
          'Domain-aware annotation and translation',
          'Consistent results at scale',
          'Content that performs in AI systems and in real markets',
        ],
      },
    ],
    closing: 'Need precise data or culturally right content?',
    ctas: ['Request a project quote', 'Discuss your requirements'],
  },
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing Services',
    short: 'Digital Marketing',
    pageTitle: 'Digital Marketing Services | SEO and SMO | JFKC',
    text: 'Digital marketing that helps brands reach, engage, and convert audiences, with strategy and execution aligned to growth.',
    headline: 'Digital Marketing Services',
    lead: 'Getting attention is easy. Turning it into leads and revenue is the real challenge.',
    intro: [
      'Our digital marketing services are built around sustainable growth. We combine search, social, content strategy, and performance campaigns to attract the right audience and convert them into customers.',
    ],
    Icon: Megaphone,
    highlights: [
      'Search engine optimization (SEO)',
      'Social media optimization and management',
      'Content marketing that ranks and converts',
      'Performance marketing and lead generation',
    ],
    blocks: [
      {
        title: 'What we do',
        items: [
          'Search engine optimization (SEO)',
          'Social media optimization and management',
          'Content marketing that ranks and converts',
          'Performance marketing and lead generation',
          'Website and conversion rate optimization',
        ],
      },
      {
        title: 'What you can expect',
        items: [
          'Stronger organic visibility',
          'A consistent flow of qualified traffic',
          'Higher engagement and better quality leads',
          'Marketing activity that is measured and improved continuously',
        ],
      },
    ],
    closing: 'Ready to grow with purpose?',
    ctas: ['Get a free digital audit', 'Talk to our growth team'],
  },
  {
    slug: 'elearning-digital-innovation',
    name: 'E-Learning & Digital Innovation',
    short: 'E-Learning',
    pageTitle: 'Custom eLearning Development | Microlearning, Gamification',
    text: 'Modern digital learning — e-learning from Level 1 to 5, VILT, micro-learning, simulations, gamification, and professional video.',
    headline: 'Custom eLearning Development Services',
    lead: 'Long, boring courses lose learners. Engaging, well-designed digital learning keeps them.',
    intro: [
      'We create e-learning and digital learning that improve completion, retention, and on-the-job application. From foundational courses to advanced programmes, micro-learning, simulations, and high-impact video — we design learning that works.',
    ],
    Icon: Sparkles,
    highlights: [
      'E-learning courses from Level 1 to Level 5',
      'VILT and micro-learning nuggets',
      'Simulations, gamification, ebooks, and podcasts',
      'Interactive PDFs and professional video',
    ],
    blocks: [
      {
        title: 'Digital learning solutions',
        items: [
          'Custom e-learning courses (Level 1 to Level 5)',
          'Virtual instructor-led training (VILT)',
          'Micro-learning nuggets',
          'Simulations and scenario-based learning',
          'Gamification',
          'Interactive PDFs and ebooks',
          'Podcasts',
        ],
      },
      {
        title: 'Video production',
        items: [
          'Explainer videos',
          'Training and demo videos',
          'Instructional and how-to videos',
          'Promotional and marketing videos',
          'Testimonial and case-study videos',
          'Animated and motion-graphics videos',
        ],
      },
      {
        title: 'Why organisations choose us',
        items: [
          'Higher engagement and completion rates',
          'Mobile-first and LMS-ready content',
          'Measurable learning outcomes',
          'Creative formats that improve retention',
          'Scalable solutions for teams of any size',
        ],
      },
    ],
    closing: 'Create learning that people actually finish and apply.',
    ctas: ['View our e-learning work', 'Start a project discussion'],
  },
];

export const getServiceBySlug = (slug) =>
  services.find((item) => item.slug === slug);
