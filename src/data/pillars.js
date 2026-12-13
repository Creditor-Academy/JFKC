export const PILLARS = [
  {
    slug: 'elearning-digital-innovation',
    index: '01',
    short: 'E-learning',
    name: 'E-learning, Digital Innovation & Content Creation',
    line: 'Courses and content. AI drafts. A person reviews.',
    photo: 'photo-board',
    photoAlt: 'A person reviewing a workflow drawn on a whiteboard',
    to: '/elearning-digital-innovation',
    weUse: [
      'AI-assisted first drafts of outlines, storyboards, and course structure.',
      'A person rewrites the draft against the brief before it is treated as final.',
      'The drafting step stays inside JFKC. The published promise is the review.',
    ],
    youAdopt: [
      'You get a learning product your team can run.',
      'Courses can be packaged for an LMS you already use (SCORM or xAPI).',
      'The same review step is how your people work with AI on content.',
    ],
    practice: {
      roles: [
        'Instructional designer — reviews the outline and the storyboard.',
        'Content design — builds the course from the brief.',
        'Subject review — a person checks the draft against the source.',
      ],
      regions: ['[to confirm: regions this pillar serves]'],
      tools: [
        'Articulate Storyline, Adobe Captivate, Camtasia, and Lectora — named in the published authoring topics.',
        'SCORM and xAPI packaging for an LMS.',
      ],
    },
  },
  {
    slug: 'cpa-bookkeeping',
    index: '02',
    short: 'Bookkeeping',
    name: 'Bookkeeping, Accounting & CPA Services',
    line: 'Books and reports. AI prepares the capture. A Chartered Accountant reviews.',
    photo: 'books-meeting',
    photoAlt: 'Professionals reviewing papers and laptops around a table',
    to: '/bookkeeping-accounting-cpa',
    demo: '/bookkeeping-accounting-cpa#bookkeeping-demo',
    weUse: [
      'AI-assisted capture and categorisation of transactions.',
      'A Chartered Accountant reviews the work before reports are relied on.',
      'The sample demo uses invented invoices. Your files are not uploaded.',
    ],
    youAdopt: [
      'Your close uses the same pattern: software prepares, a person signs off.',
      'The sample demo shows capture, matching, and a report. It is not your data.',
      'Pricing is a custom quote. No result is guaranteed.',
    ],
    practice: {
      roles: [
        'Chartered Accountant — reviews the close before reports are relied on.',
        'Bookkeeping — monthly books, payables, receivables, and bank reconciliations.',
      ],
      regions: [
        'Published bookkeeping articles discuss businesses operating in the United States, the United Kingdom, Europe, and the GCC.',
        '[to confirm: the regions this practice currently serves]',
      ],
      tools: ['[to confirm: accounting platforms and ledgers]'],
    },
  },
  {
    slug: 'recruitment-staffing',
    index: '03',
    short: 'Staff & payroll',
    name: 'Staff Augmentation & Payroll',
    line: 'A team, and the cost of that team. AI sorts the brief. A person decides.',
    photo: 'photo-interview',
    photoAlt: 'Two people in a conversation at a table',
    to: '/staff-augmentation-payroll',
    weUse: [
      'AI-assisted sorting of a role into skills. A person still decides who proceeds.',
      'Staff augmentation for permanent, contract, or a temporary team extension.',
      'Payroll is scoped in the same brief when the cost of the team is part of the work.',
    ],
    youAdopt: [
      'You keep a human decision on every hire. AI only prepares the shortlist.',
      'Payroll sits in the same brief when you need the cost of the team in one place.',
      'Countries and employment types are agreed in the consultation.',
    ],
    practice: {
      roles: [
        'Recruiter — reviews the shortlist. A person decides who proceeds.',
        'Hiring covers IT, digital, sales, leadership, and operations, scoped to the brief.',
        '[to confirm: payroll role titles]',
      ],
      regions: ['[to confirm: regions for staff augmentation and payroll]'],
      tools: ['[to confirm: applicant tracking and payroll systems]'],
    },
  },
  {
    slug: 'digital-marketing',
    index: '04',
    short: 'Web & brand',
    name: 'Digital Marketing, Website Creation & Brand Building',
    line: 'A site, a campaign, a brand line. A person checks the claim.',
    photo: 'photo-handshake',
    photoAlt: 'A team working together around a table',
    to: '/digital-marketing-web-brand',
    weUse: [
      'Campaigns are scoped to one goal: search, social, content, or a site.',
      'WebStudio is JFKC’s published website product. Brand copy is reviewed by a person.',
      'A marketer checks a claim before it is published. Rankings are not promised.',
    ],
    youAdopt: [
      'You get a site and a marketing plan your team can keep running.',
      'AI can draft. A marketer checks the claim before it is published.',
      'Results depend on the offer, the site, and the market.',
    ],
    practice: {
      roles: [
        'A marketer checks a claim before it is published.',
        '[to confirm: role titles on the website and brand team]',
      ],
      regions: ['[to confirm: regions for websites and marketing]'],
      tools: [
        'WebStudio — JFKC’s published website product.',
        '[to confirm: SEO, social, and advertising platforms]',
      ],
    },
  },
];

export const pillarBySlug = Object.fromEntries(PILLARS.map((pillar) => [pillar.slug, pillar]));
