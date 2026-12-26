/**
 * Page copy for /portfolio/:slug, keyed by the industry slug in industries.js.
 *
 * Rules: facts come from what jfknowledge.com already says. No client names, competitor names,
 * figures, testimonials, "best" or "first" claims, and no promised outcomes.
 * `sample` is the title of a course in portfolio.js. Leave it out when no sample fits.
 */
export const industryContent = {
  'healthcare-pharma': {
    photo: 'acct-talk',
    photoAlt: 'Two colleagues talking through notes at an office table',
    heading: 'What we build for Healthcare & Pharma teams',
    intro: [
      'Healthcare and pharmaceutical teams have to keep learning: procedures change, medical knowledge is updated and field teams need to explain products clearly. JF Knowledge Centre designs custom eLearning for continuing medical education (CME), clinical and compliance training, and sales enablement.',
      'Every programme starts from your own source material: your protocols, product information and policies, reviewed by your subject-matter experts. We shape that material into modules people can complete between shifts or visits.',
    ],
    topicsTitle: 'Typical training topics',
    topics: [
      'Clinical and procedural training, from step-by-step walkthroughs to refreshers',
      'Patient-care communication and everyday practice',
      'Compliance and policy training for clinical and non-clinical staff',
      'Medical updates and continuing medical education (CME)',
      'Pharmacology and disease-management learning',
      'Product knowledge and sales-representative enablement',
    ],
    formatsTitle: 'Formats we use',
    formats: [
      'Interactive eLearning modules with knowledge checks',
      'Micro-learning for short, focused updates',
      'Scenario-based and simulation learning for decisions and procedures',
      'Explainer, demo and training video',
      'Virtual instructor-led training (VILT) material',
    ],
    note: 'Our modules support training. Clinical, regulatory and legal content is supplied and approved by your own experts and does not replace professional or regulatory guidance.',
    faqs: [
      {
        q: 'Can you build eLearning from our existing clinical or product material?',
        a: 'Yes. Most projects start with the documents, slides, protocols or recordings you already have. We organise the content, design the learning activities and build the modules, and your subject-matter experts review each stage.',
      },
      {
        q: 'Do you create CME-style training for healthcare professionals?',
        a: 'We build the learning content and assessments for continuing education programmes. Accreditation and credit decisions stay with the relevant accrediting body and your organisation.',
      },
      {
        q: 'Can the training be used inside our own learning management system?',
        a: 'Our content is designed to be mobile-first and LMS-ready. If you do not have a platform yet, JF Knowledge Centre can also discuss delivery options with you.',
      },
      {
        q: 'Do you also train pharma sales teams?',
        a: 'Yes. Sales-enablement modules cover product knowledge, disease areas and conversation practice using scenarios, built from approved product information that you provide.',
      },
    ],
  },
  'bfsi-fintech': {
    photo: 'acct-statement',
    photoAlt: 'Hands reviewing a bank statement beside a laptop and a calculator',
    sample: 'Customer Service Excellence in Retail Banking',
    heading: 'What we build for BFSI & Fintech teams',
    intro: [
      'Banking, insurance and fintech teams train on topics that change often: regulations, products, risk and digital channels. JF Knowledge Centre creates custom eLearning for compliance, product and risk training, digital banking, and case-study and simulation-based learning.',
      'We work from your policies, product documents and procedures, and your compliance or business teams approve the content before it goes live.',
    ],
    topicsTitle: 'Typical training topics',
    topics: [
      'Compliance and regulatory awareness for staff and new joiners',
      'Product training for banking, insurance and fintech offerings',
      'Risk and control awareness',
      'Digital banking and customer-journey learning',
      'Blockchain and emerging-technology fundamentals',
      'Financial-expertise case studies and interactive simulations',
    ],
    formatsTitle: 'Formats we use',
    formats: [
      'Interactive eLearning modules with assessments',
      'Scenario-based learning and branching case studies',
      'Micro-learning refreshers for policy and product changes',
      'Gamified quizzes for knowledge reinforcement',
      'Explainer and instructional video',
    ],
    note: 'Regulatory and policy content is provided and approved by your own compliance team. Our training does not replace legal or regulatory advice.',
    faqs: [
      {
        q: 'Can you build compliance training for our organisation?',
        a: 'Yes. We turn your policies and procedures into role-based modules with scenarios and assessments. Your compliance team supplies and signs off the content.',
      },
      {
        q: 'Can you update modules when a policy or product changes?',
        a: 'Yes. Micro-learning modules are quick to revise, so a single policy or product change does not require rebuilding a full course. Agree the update process when we scope the project.',
      },
      {
        q: 'Do you build simulations and case studies for finance roles?',
        a: 'Yes. We design case studies and interactive simulations that let learners practise decisions in a safe setting, based on scenarios your team provides.',
      },
      {
        q: 'How do we start?',
        a: 'Contact us with a short description of the audience and topics. We will discuss scope, review your source material and propose a plan.',
      },
    ],
  },
  'corporate-enterprises': {
    photo: 'books-team',
    photoAlt: 'A group of colleagues standing together in an office with folders',
    heading: 'What we build for Corporate & Enterprise teams',
    intro: [
      'Larger organisations need training that reaches many people consistently: onboarding, compliance, leadership and role-based upskilling. JF Knowledge Centre builds custom eLearning that scales across teams and locations.',
      'We start with your learning goals and existing content, then design modules around the roles and tasks your people actually perform.',
    ],
    topicsTitle: 'Typical training topics',
    topics: [
      'New-hire onboarding and induction',
      'Compliance and policy training',
      'Leadership and people-management skills',
      'Soft skills such as communication, teamwork and time management',
      'Role-based upskilling for specific functions',
      'Process and systems training for internal tools',
    ],
    formatsTitle: 'Formats we use',
    formats: [
      'Custom eLearning from foundational to advanced levels',
      'Virtual instructor-led training (VILT) material',
      'Micro-learning nuggets for on-the-job reference',
      'Simulations and scenario-based learning',
      'Training and how-to video',
    ],
    note: '',
    faqs: [
      {
        q: 'Can you localise training for teams in different countries?',
        a: 'Yes. JF Knowledge Centre also offers translation and localisation, so courses can be adapted for different languages and regions. Tell us the audiences and languages when you contact us.',
      },
      {
        q: 'Should we buy off-the-shelf courses or build custom ones?',
        a: 'It depends on how specific the topic is to your organisation. Our guide on custom versus off-the-shelf training explains the trade-offs, and we are happy to talk through your case.',
      },
      {
        q: 'Can you work with our existing LMS?',
        a: 'Our content is designed to be LMS-ready. Share which platform you use and we will confirm the delivery format during scoping.',
      },
      {
        q: 'Can you train managers and leaders as well as frontline staff?',
        a: 'Yes. Leadership and soft-skills modules use scenarios and exercises so learners can practise conversations before they happen at work.',
      },
    ],
  },
  'retail-fmcg-ecommerce': {
    photo: 'staff-meet',
    photoAlt: 'Three colleagues smiling around a meeting table',
    sample: 'Visual Merchandising & Loss Prevention Essentials',
    heading: 'What we build for Retail, FMCG & E-Commerce teams',
    intro: [
      'Store, brand and online teams learn in short gaps between customers, launches and seasonal peaks. JF Knowledge Centre builds training for product knowledge, customer service, sales, operations, merchandising and digital storefronts, in pieces short enough to finish on a shift.',
      'We work from your product sheets, planograms, service standards and launch plans. Your trade, brand or training team checks each module before it reaches the shop floor.',
    ],
    topicsTitle: 'Typical training topics',
    topics: [
      'Product knowledge for new ranges, launches and promotions',
      'Customer service and handling complaints',
      'Selling skills for store and field sales teams',
      'Visual merchandising and store standards',
      'Loss prevention and store operations',
      'Digital storefront and online order handling',
    ],
    formatsTitle: 'Formats we use',
    formats: [
      'Mobile-friendly microlearning for shop-floor staff',
      'Interactive modules with store-floor hotspots and drag-and-drop',
      'Branching scenarios for customer conversations',
      'Short product and explainer video',
      'Scored quizzes for launch readiness',
    ],
    note: '',
    faqs: [
      {
        q: 'Can training be ready for a product launch?',
        a: 'Tell us the launch date at the start. We agree the scope, the review dates and who approves the content, then plan the modules around that date.',
      },
      {
        q: 'Will the courses work on a phone or tablet?',
        a: 'Yes. We design for the devices your teams use, including phones on the shop floor, and test the course in the format your learning platform needs.',
      },
      {
        q: 'Can you train both store staff and head office teams?',
        a: 'Yes. The same subject can be built as short practical modules for store teams and a deeper version for merchandising, operations or sales managers.',
      },
      {
        q: 'Can I see a retail example?',
        a: 'Yes. Our e-learning portfolio includes a sample retail course on visual merchandising and loss prevention that you can open and click through.',
      },
    ],
  },
  'logistics-supply-chain': {
    photo: 'books-review',
    photoAlt: 'Two colleagues talking through notes on a whiteboard',
    sample: 'Forklift Operation & Safety: Immersive Equipment Training',
    heading: 'What we build for Logistics & Supply Chain teams',
    intro: [
      'Warehouse, delivery and fleet teams work across sites and shifts, so classroom sessions are hard to schedule and harder to repeat. JF Knowledge Centre builds training on warehouse operations, inventory, last-mile delivery, safety compliance and fleet coordination that people can take on site.',
      'We start from your standard operating procedures and site rules. Your operations and safety leads review the content, so the course shows how the job is done at your sites.',
    ],
    topicsTitle: 'Typical training topics',
    topics: [
      'Warehouse receiving, picking, packing and dispatch',
      'Inventory control and stock accuracy',
      'Last-mile delivery and customer handover',
      'Equipment checks and safe operation, including forklifts',
      'Workplace safety and hazard awareness',
      'Fleet coordination and route handovers',
    ],
    formatsTitle: 'Formats we use',
    formats: [
      'Interactive modules built around real tasks',
      '3D, AR and VR practice where it adds value',
      'Hazard-spotting activities and branching scenarios',
      'Microlearning refreshers for shift briefings',
      'Translated versions for multilingual teams',
    ],
    note: 'Our modules support your safety programme. They do not replace practical assessment, certification or the rules that apply at your sites.',
    faqs: [
      {
        q: 'Can e-learning replace hands-on equipment training?',
        a: 'No. It prepares people before they reach the equipment and refreshes them afterwards. Practical assessment and sign-off stay with your qualified trainers.',
      },
      {
        q: 'Can you turn our SOPs into training?',
        a: 'Yes. We break each procedure into steps, decisions and checks, add practice activities and send the storyboard to your team for approval before the build starts.',
      },
      {
        q: 'Can one course run at sites in different countries?',
        a: 'Yes. We offer translation and localisation, so the same course can be adapted for language, units and local procedures.',
      },
      {
        q: 'Do you have an example of equipment training?',
        a: 'Yes. The portfolio includes a sample forklift course with a 3D model, an inspection activity and a warehouse hazard hunt.',
      },
    ],
  },
  'aviation-airlines': {
    photo: 'staff-group',
    photoAlt: 'A group of professionals seated along a conference table',
    sample: 'Airport Operations: From Check-in to Take-off',
    heading: 'What we build for Aviation & Airline teams',
    intro: [
      'Air and ground teams train on procedures that leave little room for guesswork. JF Knowledge Centre develops safety, technical and customer service modules covering aircraft systems, emergency procedures, compliance and customer interaction, for crew, technicians and airport staff.',
      'Your manuals and approved procedures are the source. We design the learning around them, and your training department reviews and approves every module.',
    ],
    topicsTitle: 'Typical training topics',
    topics: [
      'Safety awareness and emergency procedures',
      'Aircraft systems and technical familiarisation',
      'Airport operations from check-in to departure',
      'Baggage and ramp awareness',
      'Passenger service and difficult conversations',
      'Compliance and recurrent refreshers',
    ],
    formatsTitle: 'Formats we use',
    formats: [
      'Interactive modules with step-by-step procedures',
      '3D animation of equipment and ground operations',
      'VR simulation where it adds value',
      'Gate and cabin scenarios with decisions to make',
      'Scored knowledge checks for recurrent training',
    ],
    note: 'Our modules support your training programme. Regulatory approval, licensing and practical checks stay with your organisation and the relevant authority.',
    faqs: [
      {
        q: 'Do you train pilots and cabin crew directly?',
        a: 'We design and build the learning content. Delivery, licensing and practical assessment stay with your approved training organisation.',
      },
      {
        q: 'Can you build 3D or VR modules?',
        a: 'Yes. We use 3D animation and VR simulation when learners need to see or practise something that is hard to show on a flat screen. For simpler topics a standard interactive module is usually enough.',
      },
      {
        q: 'How do you keep content in line with our manuals?',
        a: 'Each screen is written from the source documents you supply. Your subject-matter experts check the storyboard first and the finished module again before release.',
      },
      {
        q: 'Is there an aviation sample?',
        a: 'Yes. The portfolio includes a sample airport operations course that follows a passenger from check-in to take-off.',
      },
    ],
  },
  'automobiles-manufacturing': {
    photo: 'photo-board',
    photoAlt: 'A person reviewing a workflow drawn on a whiteboard',
    sample: 'Forklift Operation & Safety: Immersive Equipment Training',
    heading: 'What we build for Automotive & Manufacturing teams',
    intro: [
      'Plant teams need to learn without stopping the line. JF Knowledge Centre builds just-in-time training and simulations on assembly line operations, maintenance, quality and safety, so people can prepare before a shift and look up a step when they need it.',
      'We work from your work instructions, drawings and quality standards. Engineers and supervisors on your side confirm that each step matches what happens on the floor.',
    ],
    topicsTitle: 'Typical training topics',
    topics: [
      'Assembly line operations and work instructions',
      'Preventive maintenance and fault finding',
      'Quality checks and defect recognition',
      'Machine and workplace safety',
      'Onboarding for new operators',
      'Product training for dealers and service teams',
    ],
    formatsTitle: 'Formats we use',
    formats: [
      'Interactive procedure walkthroughs',
      '3D models and simulations of equipment',
      'Just-in-time microlearning for the shop floor',
      'Short demonstration video',
      'Knowledge checks for supervisors to track',
    ],
    note: 'Our modules support plant training. Machine sign-off and practical assessment stay with your qualified staff.',
    faqs: [
      {
        q: 'What is just-in-time training?',
        a: 'Short modules or guides that an operator opens at the moment of need, for example before a changeover or a maintenance task, rather than weeks earlier in a classroom.',
      },
      {
        q: 'Do we need 3D simulation for every topic?',
        a: 'No. 3D helps when people must recognise parts or practise a sequence. Policies, quality rules and onboarding usually work well as standard interactive modules or video.',
      },
      {
        q: 'Can you work from drawings and work instructions?',
        a: 'Yes. Drawings, photographs, recordings and written instructions are all useful starting points. We confirm unclear steps with your engineers before building.',
      },
      {
        q: 'Can you train dealer and service networks too?',
        a: 'Yes. Product and service training can be packaged for people outside the plant, including versions in other languages.',
      },
    ],
  },
  'oil-gas': {
    photo: 'staff-round',
    photoAlt: 'Three colleagues talking around a conference table',
    heading: 'What we build for Oil, Gas & Energy teams',
    intro: [
      'Energy crews rotate, work in remote locations and need the same safety message every time. JF Knowledge Centre builds safety, compliance, technical and emergency response training on drilling, rig safety, hazardous materials and environmental regulations.',
      'Modules can be shaped for upstream, midstream or downstream work. Your HSE and technical leads provide the procedures and approve the content.',
    ],
    topicsTitle: 'Typical training topics',
    topics: [
      'Rig and site safety awareness',
      'Hazardous materials handling',
      'Emergency response and evacuation',
      'Drilling and operations fundamentals',
      'Environmental rules and reporting',
      'Contractor and visitor induction',
    ],
    formatsTitle: 'Formats we use',
    formats: [
      'Interactive modules for induction and refreshers',
      'Emergency simulations with decisions under pressure',
      '3D views of equipment and site layouts',
      'Microlearning for toolbox talks',
      'Translated versions for mixed-language crews',
    ],
    note: 'Our modules support your HSE programme. They do not replace mandatory certification, permits or practical drills.',
    faqs: [
      {
        q: 'Can training run where the connection is weak?',
        a: 'Tell us about your sites early. We can keep media light and agree a delivery format with your learning platform team that suits the connection you have.',
      },
      {
        q: 'Can you build emergency response simulations?',
        a: 'Yes. We build interactive scenarios in which learners choose what to do next and see the consequence, based on the emergency plan you provide.',
      },
      {
        q: 'Can contractors take the same induction?',
        a: 'Yes. A contractor version can carry the site rules and the knowledge check, with shorter background sections.',
      },
      {
        q: 'Who is responsible for the technical accuracy?',
        a: 'Your technical and HSE experts supply and approve the source content. Our instructional designers are responsible for making it clear and teachable.',
      },
    ],
  },
  'it-business-intelligence': {
    photo: 'staff-screen',
    photoAlt: 'Two colleagues reviewing work together on a computer',
    sample: 'Pipelyra Sales Platform Essentials: Simulation & Walkthrough',
    heading: 'What we build for IT & Business Intelligence teams',
    intro: [
      'Tools and practices move quickly in technology teams, so training has to be short, current and easy to update. JF Knowledge Centre builds learning on programming, cybersecurity, cloud computing, data analytics and business intelligence, with microlearning to keep skills fresh.',
      'We also build software simulations, so people can practise in a safe copy of a system before they work in the live one.',
    ],
    topicsTitle: 'Typical training topics',
    topics: [
      'Cybersecurity awareness for all staff',
      'Programming fundamentals and good practice',
      'Cloud computing concepts',
      'Data analytics and reading dashboards',
      'Business intelligence tools and reporting',
      'Rollout training for internal software',
    ],
    formatsTitle: 'Formats we use',
    formats: [
      'Software simulations: watch, try and test',
      'Microlearning updates',
      'Scenario-based security exercises',
      'Screen-recorded how-to video',
      'Learning paths by role and level',
    ],
    note: '',
    faqs: [
      {
        q: 'What is a software simulation?',
        a: 'A course that recreates the screens of an application. Learners first watch a task, then try it with guidance and finally complete it on their own for a score.',
      },
      {
        q: 'Can you train people on our own internal system?',
        a: 'Yes. Give us access to a test environment or screen recordings with sample data. We build the simulation from those, so no live records are shown.',
      },
      {
        q: 'How do you keep technical courses up to date?',
        a: 'We build in short modules, so a change to one feature or policy means updating one module rather than the full course.',
      },
      {
        q: 'Can I see an example?',
        a: 'Yes. The portfolio has a sample simulation of a fictional customer relationship management platform, with watch, try and test stages.',
      },
    ],
  },
  'universities-edtech': {
    photo: 'tile-learn',
    photoAlt: 'A young woman with headphones learning at a laptop',
    heading: 'What we build for Universities & EdTech teams',
    intro: [
      'Universities and learning companies need course material that works on a platform as well as it does in a lecture. JF Knowledge Centre supports academic and product teams with instructional design, content development, personalised learning powered by AI and integration with a learning management system.',
      'Faculty and subject experts own the academic content. Our instructional designers turn it into structured, interactive online learning and prepare it for your platform.',
    ],
    topicsTitle: 'Typical training topics',
    topics: [
      'Conversion of lectures and course notes to online modules',
      'Instructional design for full courses and programmes',
      'Assessments, question banks and rubrics',
      'Multimedia lessons and explainer video',
      'Adaptive and personalised learning paths',
      'Localised versions for other regions',
    ],
    formatsTitle: 'Formats we use',
    formats: [
      'Self-paced interactive modules',
      'Blended course design with live sessions',
      'Video lessons with activities',
      'Accessible layouts, captions and transcripts',
      'Packages for your LMS in SCORM or xAPI',
    ],
    note: '',
    faqs: [
      {
        q: 'Can you work with our faculty?',
        a: 'Yes. We agree a simple review routine: faculty supply the content, approve the storyboard and check the finished lesson. Designers handle the structure, media and build.',
      },
      {
        q: 'Can you convert an existing classroom course?',
        a: 'Yes. We review the syllabus, slides and assessments, decide what suits self-paced study and what should stay live, then build the online parts.',
      },
      {
        q: 'Which learning platforms do you support?',
        a: 'Courses can be packaged in standard formats such as SCORM or xAPI, which most platforms accept. Tell us which one you use and we will confirm the format before the build.',
      },
      {
        q: 'How is AI used in course development?',
        a: 'AI helps draft outlines, scripts, questions and translations. An instructional designer reviews every layer, and your faculty approve the academic content.',
      },
    ],
  },
  'hospitality-tourism': {
    photo: 'tile-staff',
    photoAlt: 'Two people shaking hands across an office desk',
    heading: 'What we build for Hospitality & Tourism teams',
    intro: [
      'Guests notice when service changes from one shift or property to the next. JF Knowledge Centre builds learning on guest experience, service standards, reservations, safety and destination knowledge for hotels, travel brands and frontline teams.',
      'We use your brand standards and service scripts as the base, and write scenarios around situations your teams meet at the desk, on the floor and on the phone.',
    ],
    topicsTitle: 'Typical training topics',
    topics: [
      'Guest experience and service standards',
      'Front desk, reservations and check-in',
      'Handling complaints and special requests',
      'Food, fire and workplace safety awareness',
      'Destination and product knowledge',
      'Induction for seasonal staff',
    ],
    formatsTitle: 'Formats we use',
    formats: [
      'Branching scenarios for guest conversations',
      'Short mobile modules for busy shifts',
      'Role-play guides for team leaders',
      'Service demonstration video',
      'Translated versions for diverse teams',
    ],
    note: '',
    faqs: [
      {
        q: 'Can you help with seasonal hiring?',
        a: 'Yes. A short induction covering service standards, safety and systems lets new staff prepare before their first shift, so supervisors can focus on coaching.',
      },
      {
        q: 'Can training cover more than one property or brand?',
        a: 'Yes. We can build a shared core and add short sections for each property, with its own standards, layout and contacts.',
      },
      {
        q: 'How do you make service training practical?',
        a: 'Learners respond to guest situations and see how each choice plays out. Team leaders can use the same situations for live practice.',
      },
      {
        q: 'Is translation available?',
        a: 'Yes. Courses can be translated and localised so that every team learns the same standard in a language they are comfortable with.',
      },
    ],
  },
  'telecommunications': {
    photo: 'staff-talk',
    photoAlt: 'Two colleagues in conversation at an office table',
    heading: 'What we build for Telecommunications teams',
    intro: [
      'Plans, devices and network services change often, and customers expect a clear answer the first time. JF Knowledge Centre designs modules on products, network basics, customer support, sales and compliance for retail, contact-centre and field teams.',
      'We take product documents and support scripts and turn them into plain explanations, practice calls and quick reference pieces.',
    ],
    topicsTitle: 'Typical training topics',
    topics: [
      'Product, plan and device knowledge',
      'Network basics for non-technical staff',
      'Customer support and call handling',
      'Troubleshooting steps for common faults',
      'Sales conversations and needs analysis',
      'Compliance and customer data awareness',
    ],
    formatsTitle: 'Formats we use',
    formats: [
      'Microlearning for plan and product changes',
      'Simulated customer calls and chats',
      'Software simulations of support systems',
      'Quick reference guides',
      'Quizzes before a product goes live',
    ],
    note: '',
    faqs: [
      {
        q: 'Can you update training when plans change?',
        a: 'Yes. We keep product facts in short, separate modules, so a new plan or price means updating one piece instead of the full course.',
      },
      {
        q: 'Can you train contact-centre and retail teams together?',
        a: 'They can share the product module. We then add practice for each setting: calls and chats for the contact centre, face-to-face conversations for stores.',
      },
      {
        q: 'Can field technicians use the training on site?',
        a: 'Yes. Short modules and reference guides can be designed for phones, with steps that are easy to follow while working.',
      },
      {
        q: 'Do you write the call scenarios?',
        a: 'Yes. We draft scenarios from your most common customer questions, and your support leads check that the answers match current policy.',
      },
    ],
  },
  'government-public-sector': {
    photo: 'work-brand',
    photoAlt: 'A team in a meeting room with a large screen',
    heading: 'What we build for Government & Public Sector teams',
    intro: [
      'Public teams are large, spread out and answerable to citizens, so training has to be clear and the same everywhere. JF Knowledge Centre supports agencies and departments with learning on policy, citizen service, compliance and role-based skills.',
      'Content is written in plain language and structured for large rollouts. Your department supplies and approves the policy content.',
    ],
    topicsTitle: 'Typical training topics',
    topics: [
      'Policy and procedure updates',
      'Citizen service and communication',
      'Compliance, ethics and data handling awareness',
      'Induction for new staff',
      'Role-based and digital skills',
      'Leadership for supervisors',
    ],
    formatsTitle: 'Formats we use',
    formats: [
      'Self-paced modules in plain language',
      'Accessible design with captions and transcripts',
      'Virtual instructor-led session material',
      'Train-the-trainer guides',
      'Versions in more than one language',
    ],
    note: 'Policy and legal content is supplied and approved by your department. Our training does not replace official guidance.',
    faqs: [
      {
        q: 'Can you support a rollout across many departments?',
        a: 'Yes. We design a common core with role-specific sections, and agree with your team how it will be released, tracked and updated.',
      },
      {
        q: 'Do you design for accessibility?',
        a: 'Yes. Tell us the accessibility standard your department follows. We plan for keyboard use, captions, transcripts, contrast and readable text from the storyboard stage.',
      },
      {
        q: 'Can you produce training in several languages?',
        a: 'Yes. We offer translation and localisation, and your reviewers check the terms your department uses.',
      },
      {
        q: 'Can existing manuals be turned into e-learning?',
        a: 'Yes. We review the manual, separate what people must remember from what they can look up, and build modules around the tasks they perform.',
      },
    ],
  },
};

export const getIndustryContent = (slug) => industryContent[slug];
