const where = 'Two offices. India: GF-41, Omaxe Square, Jasola District Centre, New Delhi 110025. India office hours [to confirm]. United States: 600 1st Ave, Seattle, WA 98104, 9:00 AM to 5:00 PM EST, Monday to Friday.';
const cost = 'It depends on scope. After a free consultation we send a clear proposal before any work starts. [to confirm: pricing approach]';
const start = 'Usually soon after the scope is agreed. [to confirm: typical start time]';

const sharedTail = [
  { q: 'How much does it cost?', a: cost },
  { q: 'How quickly can we start?', a: start },
  { q: 'Where are you based?', a: where },
];

export const serviceExtras = {
  'content-design': {
    heroFile: 'storyline',
    overviewTitle: 'What is instructional and content design?',
    auditTitle: 'Free AI Training Audit for your organisation',
    auditPoints: [
      'How current ILT, VILT and eLearning content is built and maintained',
      'Where learners drop off or materials are hard to reuse',
      'What to redesign first, with human instructional design',
      'A short report with practical recommendations',
    ],
    capabilities: [
      ['Instructor-led training and immersive ILT', 'Facilitator guides and participant materials for classroom sessions.'],
      ['Virtual instructor-led training', 'Programmes designed for live virtual interaction.'],
      ['eLearning course design and development', 'Interactive, mobile-friendly, LMS-ready courses.'],
      ['Content design and storyboarding', 'Clear storyboards and visuals before build starts.'],
      ['Blended learning programmes', 'Classroom and digital learning combined.'],
      ['Micro-learning and performance support', 'Short formats learners use on the job.'],
    ],
    process: [
      ['Needs analysis', 'Goals, audience and outcomes.'],
      ['Curriculum design', 'Structured learning paths.'],
      ['SME validation', 'Accuracy checked by experts.'],
      ['Instructional design', 'Storyboards, media, interactivity.'],
      ['Delivery', 'ILT, VILT, eLearning or blended.'],
    ],
    faqs: [
      { q: 'What does content and design include?', a: 'Instructional design for ILT, VILT, eLearning and blended programmes, from needs analysis through storyboarding and delivery.' },
      { q: 'Will the courses run in our LMS?', a: 'Yes. Content is packaged to be mobile-friendly and LMS-ready, including SCORM or xAPI.' },
      { q: 'We already have content. Can you work with it?', a: 'Yes. We can redesign existing material and migrate legacy courses to current formats.' },
      ...sharedTail,
    ],
  },
  'elearning-digital-innovation': {
    overviewTitle: 'What is custom eLearning?',
    auditTitle: 'Free AI eLearning Audit for your organisation',
    auditPoints: [
      'How digital courses are built and completed today',
      'Where long modules lose learners',
      'Which formats fit the goal: micro-learning, games, scenarios or video',
      'A short report with a practical build sequence',
    ],
    capabilities: [
      ['Level 1 to 5 eLearning', 'From straightforward courses to advanced interactive programmes.'],
      ['Micro-learning', 'Short modules for a specific task or skill.'],
      ['Simulations and scenarios', 'Practice in a safe, realistic setting.'],
      ['Gamification', 'Points, challenges and feedback that support practice.'],
      ['Video-based learning', 'Explainers, demos and instructional video.'],
      ['Mobile learning', 'Courses people can finish on a phone.'],
    ],
    process: [
      ['Needs analysis', 'The business goal and the learner.'],
      ['Treatment', 'Format, length and interaction level.'],
      ['Prototype', 'One section you can react to early.'],
      ['Build', 'Media, interactions and assessments.'],
      ['LMS package', 'SCORM or xAPI, tested on your platform.'],
    ],
    faqs: [
      { q: 'What eLearning formats do you build?', a: 'Custom courses from Level 1 to Level 5, micro-learning, simulations, gamification, video and mobile learning.' },
      { q: 'Can you match our brand and examples?', a: 'Yes. Courses are written around your processes, tools and language, then reviewed with your subject experts.' },
      { q: 'Do you replace our LMS?', a: 'No. Courses are built to run in the LMS you already use. Athena is available if you want a platform as well.' },
      ...sharedTail,
    ],
  },
  'recruitment-staffing': {
    overviewTitle: 'What recruitment support looks like',
    auditTitle: 'Free AI Recruitment Audit for your organisation',
    auditPoints: [
      'How roles are opened, screened and closed today',
      'Where time-to-hire or quality slips',
      'Where a shortlist, contract team or staff augmentation fits',
      'A short report with a hiring recommendation',
    ],
    capabilities: [
      ['Permanent recruitment', 'Direct hire for roles you want to keep.'],
      ['Contract staffing', 'Skilled people for a defined period.'],
      ['Staff augmentation', 'Extra capacity for a project or a peak.'],
      ['Specialist hiring', 'IT, digital, sales, operations and leadership.'],
    ],
    process: [
      ['Role brief', 'Outcomes, skills and how the team works.'],
      ['Sourcing', 'A search matched to the role.'],
      ['Screening', 'Pre-vetted candidates, not a raw pile of CVs.'],
      ['Shortlist', 'People you can interview with context.'],
      ['Handover', 'Support through offer and joining.'],
    ],
    faqs: [
      { q: 'Do you hire permanent staff and contractors?', a: 'Yes. Permanent recruitment, contract staffing and staff augmentation are all available.' },
      { q: 'Which roles can you support?', a: 'Hiring across IT, digital, sales, leadership and operations, scoped to the brief.' },
      { q: 'How do you reduce a bad hire?', a: 'Candidates are screened against the role and the way your team works before they reach you.' },
      ...sharedTail,
    ],
  },
  'it-assets-amc': {
    overviewTitle: 'What IT asset and AMC support includes',
    auditTitle: 'Free AI IT Asset Audit for your organisation',
    auditPoints: [
      'How devices, licences and AMC records are tracked today',
      'Gaps in inventory, renewal and support visibility',
      'Where AI could flag risks or routine maintenance',
      'A short report with practical recommendations',
    ],
    capabilities: [
      ['Hardware AMC', 'Laptops, desktops, servers, printers and networking.'],
      ['Device provisioning', 'Setup so people can start work.'],
      ['Software support', 'Installs, updates and licence tracking.'],
      ['Website maintenance', 'Technical upkeep for the sites you run.'],
      ['Preventive maintenance', 'Checks that reduce surprise downtime.'],
      ['Helpdesk', 'A responsive path when something breaks.'],
    ],
    process: [
      ['Asset review', 'What you have, and what is at risk.'],
      ['AMC scope', 'A written service level and cost.'],
      ['Provisioning', 'Devices and software brought onto the contract.'],
      ['Prevention', 'Scheduled maintenance.'],
      ['Helpdesk', 'A place to log issues and get them closed.'],
    ],
    faqs: [
      { q: 'What does hardware AMC cover?', a: 'Laptops, desktops, servers, printers and networking equipment, with preventive maintenance and a helpdesk.' },
      { q: 'Do you maintain websites too?', a: 'Yes. Website maintenance and technical support are part of the IT asset services.' },
      { q: 'Which cities do you support on site?', a: '[to confirm: on-site coverage area and response times]' },
      ...sharedTail,
    ],
  },
  'cpa-bookkeeping': {
    overviewTitle: 'What our bookkeeping service includes',
    overviewExtra:
      'We combine AI efficiency with Chartered Accountant oversight (the JFKC hybrid model), so the books move quickly and a professional still reviews them.',
    auditTitle: 'Free AI Bookkeeping Audit for your organisation',
    auditPoints: [
      'How transactions, payables and receivables are handled today',
      'Where the monthly close is slow or reports arrive late',
      'Where AI can prepare the work and a Chartered Accountant reviews it',
      'A short report with a practical monthly workflow',
    ],
    capabilities: [
      ['Monthly bookkeeping', 'A complete set of books each month.'],
      ['Payables and receivables', 'Bills in, invoices out, and follow-up.'],
      ['Bank reconciliations', 'Accounts matched to the statements.'],
      ['Financial reporting', 'Reports you can use to decide.'],
      ['Year-end support', 'Schedules and compliance assistance.'],
      ['Chartered Accountant review', 'A professional check before the numbers are treated as final.'],
    ],
    process: [
      ['Consultation', 'Your entities, tools and the reports you need.'],
      ['Setup', 'Chart of accounts, access and a monthly calendar.'],
      ['Capture', 'Transactions categorised through the month.'],
      ['Review', 'A Chartered Accountant checks the close.'],
      ['Reporting', 'Management reports, and year-end support when it is due.'],
    ],
    formTitle: 'Get a clear picture of the books.',
    faqs: [
      { q: 'What does the bookkeeping service include?', a: 'Monthly bookkeeping, accounts payable and receivable, bank reconciliations, financial reporting and year-end support.' },
      { q: 'How does the hybrid model work?', a: 'AI is used to speed up capture and categorisation. A Chartered Accountant reviews the work before you rely on the reports.' },
      { q: 'Who is this for?', a: 'Small and medium businesses, startups preparing to grow, and companies that want outsourced accounting without hiring a full-time team.' },
      ...sharedTail,
    ],
  },
  'data-translation-localization': {
    overviewTitle: 'What translation and localization covers',
    auditTitle: 'Free AI Localization Audit for your organisation',
    auditPoints: [
      'Which courses, voice-overs and on-screen text need another language',
      'Where a straight translation would miss the local context',
      'Where data annotation is needed for an AI project',
      'A short report with languages, effort and a sequence',
    ],
    capabilities: [
      ['Course localization', 'Learning content adapted for the market, not only translated.'],
      ['Voice-over and on-screen text', 'Narrated lessons and interface copy in the target language.'],
      ['Data annotation', 'Text, image, audio and video labelled for AI projects.'],
      ['Quality review', 'A second pass for accuracy and consistency.'],
    ],
    process: [
      ['Source review', 'What must change, and what must stay exact.'],
      ['Translation', 'A first draft by people who know the subject.'],
      ['Localization', 'Examples, units and tone adjusted for the audience.'],
      ['Quality check', 'Consistency across screens, audio and data.'],
      ['Delivery', 'Files ready for the LMS, product or model.'],
    ],
    faqs: [
      { q: 'Is this only translation?', a: 'No. Localization adapts examples and tone for the market. Data annotation is available when the project is training an AI system.' },
      { q: 'Can you localize narrated lessons?', a: 'Yes. Voice-over and on-screen text can be adapted together so the lesson still makes sense.' },
      { q: 'Which languages do you cover?', a: 'The language pair is confirmed in the proposal. [to confirm: language list]' },
      ...sharedTail,
    ],
  },
  'digital-marketing': {
    overviewTitle: 'What digital marketing includes',
    auditTitle: 'Free AI Marketing Audit for your organisation',
    auditPoints: [
      'How search, social and content currently bring enquiries',
      'Where the site or the message loses people',
      'Which channel is worth doing first',
      'A short report with recommendations, not a pile of tactics',
    ],
    capabilities: [
      ['Search', 'SEO so the right pages can be found.'],
      ['Social', 'A consistent presence, not a random posting calendar.'],
      ['Content', 'Pages and articles that answer a real question.'],
      ['Campaigns', 'Paid and organic work tied to an enquiry.'],
      ['Conversion', 'Clear next steps on the pages that already get traffic.'],
    ],
    process: [
      ['Discovery', 'Offer, audience and what a good lead is.'],
      ['Plan', 'Channels and a first 90 days.'],
      ['Build', 'Pages, content and tracking.'],
      ['Launch', 'The work goes live and is watched.'],
      ['Report', 'What moved, and what to change next.'],
    ],
    faqs: [
      { q: 'What channels do you cover?', a: 'SEO, social, content and performance campaigns, scoped to the goal rather than every channel at once.' },
      { q: 'Do you guarantee rankings or revenue?', a: 'No. We agree the work, measure it, and adjust. Rankings and revenue depend on the offer, the site and the market.' },
      { q: 'Can this sit alongside the learning work?', a: 'Yes. Marketing can promote a course, a product such as Athena, or the wider JFKC services.' },
      ...sharedTail,
    ],
  },
};

export const homeFaqs = [
  { q: 'What does JF Knowledge Centre do?', a: 'We build custom eLearning, instructional design, immersive learning and LMS solutions for corporate teams in India and worldwide, plus recruitment, IT AMC, bookkeeping, translation and digital marketing services.' },
  { q: 'Are your courses compatible with our LMS?', a: 'Yes. Content is mobile-friendly and LMS-ready, packaged as SCORM or xAPI.' },
  { q: 'Do you have your own LMS?', a: 'Yes. Athena is our AI-powered LMS for delivering courses, tracking progress and managing training at scale.' },
  { q: 'Which industries do you work with?', a: 'Thirteen: BFSI, retail, logistics, corporate, healthcare, aviation, manufacturing, energy, IT, education, hospitality, telecom and government.' },
  { q: 'How much does a custom course cost?', a: cost },
  { q: 'We already have content. Can you work with it?', a: 'Yes. We can redesign existing material and migrate legacy courses to modern tools.' },
  { q: 'Where are you based?', a: where },
];
