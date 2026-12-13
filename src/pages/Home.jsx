import { Link } from 'react-router-dom';
import { services } from '../data/services';
import { industries } from '../data/industries';
import { homeFaqs } from '../data/serviceExtras';
import { serviceNavLabel, serviceOrder, solutionsNav } from '../data/site';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { faqSchemaFromItems, organizationSchema } from '../data/schema';
import { MockScreen } from '../components/visuals/MockScreen';
import { AiBadge } from '../components/visuals/AiMesh';
import { GoalPlanner } from '../components/ai/GoalPlanner';
import { Button, ClosingBand, CtaRow, FaqList, FreeAiAudit, LeadForm, SectionIntro } from '../components/site/Blocks';
import { PageHero } from '../components/site/PageHero';

const ordered = serviceOrder
  .map((slug) => services.find((item) => item.slug === slug))
  .filter(Boolean);

const trust = [
  ['home.trust.athena', 'Own LMS: Athena', 'AI-powered LMS built by JFKC for courses, progress and training at scale.'],
  ['home.trust.industries', '13 industries', 'Learning programmes for the sectors listed in the portfolio.'],
  ['home.trust.scorm', 'SCORM / xAPI-ready', 'Courses packaged to run in the LMS you already use.'],
  ['home.trust.offices', 'Offices in New Delhi & Seattle', 'Jasola, New Delhi · 600 1st Ave, Seattle.'],
];

const pillars = [
  ['home.pillar.learning', 'Built for learning', 'High-quality eLearning modules and Athena, our learning management system.'],
  ['home.pillar.edge', 'Learner-first edge', 'Design choices made for the person who has to finish the course.'],
  ['home.pillar.impact', 'Impact that lasts', 'Modules aimed at what people do on the job, not only at completion.'],
  ['home.pillar.goals', 'Goal-aligned learning', 'We start from the goal, the audience and the outcome.'],
  ['home.pillar.partnership', 'Trusted partnership', 'One partner for the content, the platform and the follow-through.'],
  ['home.pillar.people', 'The people behind it', 'Instructional designers, developers and subject specialists on the same brief.'],
];

const process = [
  ['home.process.needs', 'Needs analysis', 'Goals, audience and outcomes.'],
  ['home.process.curriculum', 'Curriculum design', 'Structured learning paths.'],
  ['home.process.sme', 'SME validation', 'Accuracy checked by experts.'],
  ['home.process.design', 'Instructional design', 'Storyboards, media, interactivity.'],
  ['home.process.delivery', 'Delivery', 'ILT, VILT, eLearning or blended, LMS-ready.'],
];

const guides = [
  ['home.vision', 'Vision', 'To make practical knowledge easier to reach, through learning that people can use.'],
  ['home.mission', 'Mission', 'To be a reliable partner for eLearning and the services that sit around it.'],
  ['home.values', 'Values', 'Promises kept. Work checked. Relationships built on trust, discipline and integrity.'],
];

const posts = [
  {
    slug: 'custom-e-learning-solutions-align-training-with-business-goals',
    title: 'Custom E-Learning Solutions: How to Build Training Around Your Business Goals',
    category: 'E-Learning',
    date: 'November 10, 2026',
    slot: 'blog.card.custom-e-learning-solutions-align-training-with-business-goals',
  },
  {
    slug: 'custom-e-learning-vs-off-the-shelf-training',
    title: 'Custom E-Learning vs. Off-the-Shelf Training: Which Is Right for Your Business?',
    category: 'E-Learning',
    date: 'November 6, 2026',
    slot: 'blog.card.custom-e-learning-vs-off-the-shelf-training',
  },
  {
    slug: 'cpa-services-for-small-businesses',
    title: 'CPA Services for Small Businesses: A Practical Guide to Better Financial Management',
    category: 'Bookkeeping',
    date: 'October 26, 2026',
    slot: 'blog.card.cpa-services-for-small-businesses',
  },
];

const formOptions = [...ordered.map((item) => serviceNavLabel(item)), 'Free AI Audit for your organisation'];
const sampleTypes = [
  ['Clear Conversations', 'An e-learning course demo, described here rather than played.'],
  ['Branching scenario', 'A learner makes choices in a workplace conversation.'],
  ['Learning game', 'A gamified module with a quiz and points.'],
  ['Avatar presenter', 'An AI avatar presenter lesson.'],
  ['Whiteboard explainer', 'A whiteboard explainer animation.'],
  ['Custom interactions', 'Custom e-learning interactions.'],
];

const Home = () => {
  return (
    <main className="bg-[#f6f7f9]">
      <SEO
        {...seo.home}
        jsonLd={[organizationSchema, faqSchemaFromItems(homeFaqs)]}
      />
      <PageHero
        eyebrow="Custom eLearning · Training · Athena LMS"
        title={<>Custom eLearning Development Company <span className="text-[#F97316]">in India</span></>}
        lead="JFKC uses AI across learning and the services around it, and people still check the work. Type a goal and see which published services fit. Pricing is a custom quote."
        visual={<GoalPlanner />}
        slot="home.hero"
        primary={{ label: 'Book a free consultation', href: '#consult', params: { label: 'Book a free consultation', section: 'home-hero' } }}
        secondary={{ label: 'See sample types', href: '#samples', params: { label: 'See sample types', section: 'home-hero' } }}
        chips={['ILT & VILT', 'eLearning Level 1–5', 'SCORM / xAPI-ready', 'Mobile-first', '13 industries', 'Athena LMS', 'New Delhi & Seattle, serving India & worldwide']}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionIntro eyebrow="Why teams trust us" title="Facts we can stand behind" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(([slot, title, text]) => (
            <article key={slot} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              <MockScreen kind="dashboard" title={title} />
              <div className="p-4">
                <h3 className="font-semibold text-[#0A0A12]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="What we do"
          title={<>eLearning and business services, <span className="text-[#F97316]">under one roof</span></>}
          text="From instructional design and custom eLearning to recruitment, IT AMC, bookkeeping, localization and digital marketing. JF Knowledge Centre is one accountable partner."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ordered.map((service, index) => (
            <article key={service.slug} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              <MockScreen kind={index % 2 ? 'people' : 'course'} title={serviceNavLabel(service)} />
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs font-bold text-[#F97316]">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-1 font-semibold text-[#0A0A12]">{serviceNavLabel(service)}</h3>
                <AiBadge className="mt-2" />
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">{service.text}</p>
                <Link to={`/services/${service.slug}`} className="mt-3 text-sm font-semibold text-[#F97316]">Explore</Link>
              </div>
            </article>
          ))}
          <article className="flex flex-col justify-between rounded-2xl bg-[#F97316] p-6 text-white">
            <div>
              <h3 className="text-2xl font-semibold">All services</h3>
              <p className="mt-2 text-sm text-white/90">One partner for learning, talent, IT, finance, language and growth.</p>
            </div>
            <Button to="/services" variant="light" className="mt-6" trackEvent="cta_click" trackParams={{ label: 'View services', section: 'home-services' }}>
              View services
            </Button>
          </article>
        </div>
        <CtaRow text="Tell us your goal and we'll point you to the right service." section="home-services" />
      </section>

      <section className="bg-[#FFF7ED]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionIntro eyebrow="Learning solutions" title="Learning for every format and every team" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {solutionsNav.map((item) => (
              <article key={item.to} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
                <MockScreen kind="portal" title={item.label} />
                <div className="p-4">
                  <h3 className="font-semibold text-[#0A0A12]">{item.label}</h3>
                  <Link to={item.to} className="mt-3 inline-block text-sm font-semibold text-[#F97316]">Explore</Link>
                </div>
              </article>
            ))}
          </div>
          <CtaRow text="Need a format that fits your learners?" label="Get a recommendation" section="home-solutions" />
        </div>
      </section>

      <section id="samples" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionIntro eyebrow="Sample types" title="What the samples are" text="These describe JFKC sample work. They are not client case studies, and this page does not play them." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sampleTypes.map(([title, text], index) => (
            <article key={title} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
              <MockScreen kind={index % 2 ? 'chat' : 'course'} title={title} />
              <div className="p-4">
                <h3 className="font-semibold text-[#0A0A12]">{title}</h3>
                <p className="mt-2 text-sm text-[#475569]">{text}</p>
              </div>
            </article>
          ))}
        </div>
        <CtaRow text="Want a sample discussed for your industry?" label="Request a sample" href="/contact#consult" section="home-samples" />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <SectionIntro eyebrow="Why JFKC" title="Three pillars behind every project" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map(([slot, title, text]) => (
            <article key={slot} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
              <MockScreen kind="dashboard" title={title} />
              <div className="p-4">
                <h3 className="font-semibold text-[#0A0A12]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{text}</p>
              </div>
            </article>
          ))}
        </div>
        <CtaRow text="Work with a learner-first team." section="home-pillars" />
      </section>

      <section className="bg-[#FFF7ED]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionIntro eyebrow="How we work" title="From needs analysis to delivery" />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {process.map(([slot, title, text], index) => (
              <li key={slot} className="overflow-hidden rounded-2xl bg-white ring-1 ring-orange-100">
                <MockScreen kind="dashboard" title={title} />
                <div className="p-4">
                  <p className="text-xs font-bold text-[#F97316]">{index + 1}</p>
                  <h3 className="mt-1 font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-[#475569]">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <CtaRow text="Step 1 is a free consultation." section="home-process" />
        </div>
      </section>

      <section className="bg-[#0A0A12] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FB923C] uppercase">Our platform</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Power your training with Athena LMS</h2>
            <p className="mt-4 text-white/75">
              Athena is our AI-powered learning management system. It helps teams deliver courses, track progress and manage training at scale, alongside AI ebook Athena, WebStudio, Virtual Studio and AI Course Creator.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="https://lmsathena.com/" trackEvent="cta_click" trackParams={{ label: 'Visit Athena LMS', section: 'home-athena' }}>
                Visit Athena LMS
              </Button>
              <Button to="/products" variant="ghost" trackEvent="cta_click" trackParams={{ label: 'All products', section: 'home-athena' }}>
                All products
              </Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-[1.5rem]">
            <MockScreen kind="dashboard" title="Athena LMS" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Portfolio & samples"
          title={<>We shape learning across <span className="text-[#F97316]">13 industries</span></>}
          text="Open an industry page for the work in that sector. The pictures are designed screens, not client films."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => (
            <Link key={industry.slug} to={`/portfolio/${industry.slug}`} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
              <MockScreen kind="people" title={industry.name} />
              <div className="p-4">
                <h3 className="font-semibold text-[#0A0A12]">{industry.name}</h3>
                <p className="mt-2 text-sm text-[#475569]">{industry.short}</p>
                <p className="mt-3 text-sm font-semibold text-[#F97316]">See the sector</p>
              </div>
            </Link>
          ))}
          <Link to="/portfolio" className="flex flex-col justify-between rounded-2xl bg-[#F97316] p-6 text-white">
            <div>
              <h3 className="text-2xl font-semibold">13 industries, one approach</h3>
              <p className="mt-2 text-sm text-white/90">Browse each sector and watch a sample module.</p>
            </div>
            <span className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-[#0A0A12]">View portfolio</span>
          </Link>
        </div>
        <CtaRow text="See a sample built for your sector." label="Request a sample" section="home-industries" />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <SectionIntro eyebrow="Vision, mission & values" title="What guides us" />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {guides.map(([slot, title, text], index) => (
            <article key={slot} className={`overflow-hidden rounded-2xl ring-1 ring-slate-200 ${index === 1 ? 'bg-[#0A0A12] text-white' : 'bg-white'}`}>
              <MockScreen kind="dashboard" title={title} />
              <div className="p-4">
                <p className="text-xs font-bold text-[#F97316]">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-1 text-xl font-semibold">{title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${index === 1 ? 'text-white/75' : 'text-[#475569]'}`}>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <SectionIntro eyebrow="From the JFKC journal" title="Latest insights" />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
              <MockScreen kind="course" title={post.category} />
              <div className="p-4">
                <p className="text-xs font-semibold tracking-wide text-[#F97316] uppercase">{post.category}</p>
                <h3 className="mt-2 font-semibold text-[#0A0A12]">{post.title}</h3>
                <p className="mt-3 text-sm text-[#475569]">{post.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FreeAiAudit
        title="Free AI Audit for your organisation"
        text="A no-obligation review of how your organisation trains, hires, markets and operates, and where we could help. You receive a short report with opportunities and recommendations."
        points={[
          'A look at how that part of the organisation works today',
          'Where AI tools could help, with human oversight',
          'What to prioritise first',
          'A short report with practical recommendations',
        ]}
        posterSlot="home.audit"
        section="home"
      />
      <LeadForm
        title="Get a free consultation"
        points={[
          'Free, no-obligation consultation',
          'Recommendation across all 7 services',
          'Reply from a JFKC specialist',
          'Or request a free AI audit for your organisation',
        ]}
        serviceOptions={formOptions}
        defaultService="eLearning / any service"
        section="home"
      />
      <FaqList heading="Frequently Asked Questions" intro="Questions people ask before they enquire." items={homeFaqs} />
      <ClosingBand
        title="Let's build learning that works"
        text="Partner with JF Knowledge Centre. Tell us what you need and we'll help you choose the right path."
        section="home-close"
      />
    </main>
  );
};

export default Home;
