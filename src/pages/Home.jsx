import { Link } from 'react-router-dom';
import { MonitorPlay, Layers, PackageCheck, MapPin } from 'lucide-react';
import SEO from '../components/SEO';
import AiAudit from '../components/ui/AiAudit';
import Button from '../components/ui/Button';
import ClosingBand from '../components/ui/ClosingBand';
import ConfirmNote from '../components/ui/ConfirmNote';
import CtaBand from '../components/ui/CtaBand';
import FaqList from '../components/ui/FaqList';
import { ConsultSection } from '../components/ui/LeadForm';
import Scene from '../components/ui/Scene';
import VideoSlot from '../components/ui/VideoSlot';
import { blogs } from '../data/blogs';
import { industries } from '../data/industries';
import { seo } from '../data/seo';
import { faqSchema, organizationSchema, professionalServiceSchema, websiteSchema } from '../data/schema';
import { ADDRESS_IN, ADDRESS_US, learningSteps, proofPoints, serviceLinks, solutionLinks } from '../data/site';
import athena from '../assets/athen_lms.webp';
import heroImg from '../assets/bg3.webp';
import immersiveImg from '../assets/solutions/immersive learning/IL1.avif';
import learningTechImg from '../assets/solutions/learning technology/LT1.avif';
import trainingDeliveryImg from '../assets/solutions/training delivery/td.webp';
import trainingModulesImg from '../assets/solutions/training modules/tm1.avif';
import pillarBuiltImg from '../assets/pillar/built_for_learning.webp';
import pillarLearnerImg from '../assets/pillar/learner_first_edge.webp';
import pillarImpactImg from '../assets/pillar/impact_that_lasts.webp';
import pillarGoalImg from '../assets/pillar/goal_aligned_learning.webp';
import pillarPartnerImg from '../assets/pillar/trusted_partnership.webp';
import pillarPeopleImg from '../assets/pillar/the_people_behind_it.webp';
import { prefillConsult } from '../lib/track';

const pillars = [
  { title: 'Built for learning', text: 'High-quality eLearning modules and best-in-class Learning Management Systems.', image: pillarBuiltImg },
  { title: 'Learner-first edge', text: 'Innovative, learner-first approaches that drive our partners’ success.', image: pillarLearnerImg },
  { title: 'Impact that lasts', text: 'Tailored modules built for real impact on digital platforms.', image: pillarImpactImg },
  { title: 'Goal-aligned learning', text: 'We study your goals, audiences and outcomes so every module matches your vision.', image: pillarGoalImg },
  { title: 'Trusted partnership', text: 'Collaboration is our cornerstone, as your long-term ally for eLearning success.', image: pillarPartnerImg },
  { title: 'The people behind it', text: 'Content developers, instructional designers and multimedia experts building learning that sticks.', image: pillarPeopleImg },
];

const trustMeta = [
  { Icon: MonitorPlay, tag: 'AI-Powered' },
  { Icon: Layers, tag: '13 Sectors' },
  { Icon: PackageCheck, tag: 'LMS Ready' },
  { Icon: MapPin, tag: 'Global' },
];

const guides = [
  { title: 'Vision', text: 'To transform the learning landscape in this dynamic era, making knowledge and education universally accessible to all.', dark: false },
  { title: 'Mission', text: 'To become the go-to provider of accessible, impactful eLearning solutions tailored to evolving needs.', dark: true },
  { title: 'Values', text: 'Keeping promises: lasting relationships built on trust, discipline and integrity.', dark: false },
];

const homeFaqs = [
  { q: 'What does JF Knowledge Centre do?', a: 'We build custom eLearning, instructional design, immersive learning and LMS solutions for corporate teams in India and worldwide, plus recruitment, IT AMC, bookkeeping, translation and digital marketing services.' },
  { q: 'Are your courses compatible with our LMS?', a: 'Yes. Our content is mobile-friendly and LMS-ready, packaged as SCORM or xAPI.' },
  { q: 'Do you have your own LMS?', a: 'Yes. Athena is our AI-powered LMS for delivering courses, tracking progress and managing training at scale.' },
  { q: 'Which industries do you work with?', a: 'Thirteen, including BFSI, retail, logistics, healthcare, aviation, manufacturing, energy, IT, education, hospitality, telecom and government.' },
  { q: 'How much does a custom course cost?', a: 'It depends on length, interactivity level (1–5) and media. We send a clear proposal after a free consultation.', confirm: '[to confirm: pricing approach]' },
  { q: 'We already have content. Can you work with it?', a: 'Yes. We can redesign existing material and migrate legacy courses to modern tools.' },
  { q: 'Where are you based?', a: `Two offices. India: ${ADDRESS_IN.lines} (hours: ${ADDRESS_IN.hours}). USA: ${ADDRESS_US.lines} (hours: ${ADDRESS_US.hours}).` },
];

const journal = [
  'custom-e-learning-solutions-align-training-with-business-goals',
  'custom-e-learning-vs-off-the-shelf-training',
  'cpa-services-for-small-businesses',
].map((slug) => blogs.find((post) => post.slug === slug)).filter(Boolean);

const solutionCopy = {
  '/immersive-learning': 'Gamification, scenarios, VR, AR and custom experiences.',
  '/learning-technology': 'LXP, LMS, portals, interactive video, speed learning, migration and authoring expertise.',
  '/training-delivery': 'From interactive videos and micro-learning to blended, personalised, ILT and VILT.',
  '/training-modules': 'Ready-to-deploy modules spanning onboarding, leadership, compliance, soft skills, DEI and authoring tools.',
};

const solutionImages = {
  '/immersive-learning': immersiveImg,
  '/learning-technology': learningTechImg,
  '/training-delivery': trainingDeliveryImg,
  '/training-modules': trainingModulesImg,
};

const Home = () => (
  <main className="bg-white">
    <SEO
      {...seo.home}
      jsonLd={[organizationSchema, websiteSchema, professionalServiceSchema, faqSchema(homeFaqs)].filter(Boolean)}
    />

    <section className="relative flex min-h-[85svh] flex-col justify-end overflow-hidden bg-[#0A0A12] pt-28 pb-14 text-white sm:pt-32 sm:pb-16">
      <img
        src={heroImg}
        alt="Developer writing code on a laptop with cloud, analytics, and collaboration icons"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[35%_center] md:object-right md:object-top"
        width={1920}
        height={1080}
        fetchPriority="high"
        decoding="async"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0A12]/90 via-[#0A0A12]/65 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A12]/70 via-transparent to-transparent"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-black/35 md:hidden" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.18em] text-[#FDBA74] uppercase">Custom eLearning · Training · Athena LMS</p>
          <h1 className="mt-4 max-w-xl text-[2rem] leading-[1.12] font-medium tracking-[-0.03em] sm:text-[2.7rem] lg:text-[3.125rem] lg:leading-[3.5625rem]">
            Custom eLearning Development Company in India
          </h1>
          <p className="mt-5 max-w-xl text-[1.03125rem] leading-7 text-white/85">
            Training your people finish and use. We design, build and deliver eLearning, instructor-led and immersive training, power it with Athena, our own AI-powered LMS, and support your business with talent, IT, finance and marketing services.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="#consult" trackLabel="Book a free consultation" trackSection="home-hero">Book a free consultation →</Button>
            <Button href="#showreel" variant="ghost" trackLabel="Watch our showreel" trackSection="home-hero">Watch our showreel</Button>
          </div>
        </div>
      </div>
      <ul className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl flex-wrap gap-2 px-4 text-xs sm:px-6 lg:px-8">
        {['ILT & VILT', 'eLearning Level 1–5', 'SCORM / xAPI-ready', 'Mobile-first', '13 industries', 'Athena LMS', 'New Delhi & Seattle, serving India & worldwide'].map((item) => (
          <li key={item} className="rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-white/90 backdrop-blur-sm">{item}</li>
        ))}
      </ul>
    </section>

    <section className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">Why teams trust us</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {proofPoints.map((item, index) => {
            const { Icon, tag } = trustMeta[index % trustMeta.length];
            return (
              <article key={item.title} className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
                <div className="relative flex h-20 items-center justify-between overflow-hidden bg-[#0A0A12] px-5">
                  <div
                    className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#F97316]/25 blur-xl"
                    aria-hidden="true"
                  />
                  <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F97316]/15 text-[#FDBA74] ring-1 ring-[#F97316]/35">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="relative text-[11px] font-bold tracking-[0.16em] text-white/60 uppercase">
                    {tag}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-[17px] font-semibold text-[#0A0A12]">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#475569]">{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
        {/* <p className="mt-4 rounded-2xl border border-dashed border-[#FDBA74] bg-[#FFF7ED] px-4 py-3 text-sm text-[#9A3412]">
          Client logos, testimonials and case-study results stay empty until approved. <ConfirmNote>[to confirm: real, approved client logos and quotes only]</ConfirmNote>
        </p> */}
      </div>
    </section>

    <section className="bg-[#FAFAF9] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">What we do</p>
        <h2 className="mt-2 max-w-3xl text-[1.7rem] font-semibold text-[#0A0A12] sm:text-[2.125rem] sm:leading-[2.625rem]">
          eLearning and business services, <span className="text-[#F97316]">under one roof</span>
        </h2>
        <p className="mt-4 max-w-3xl text-[1.03125rem] leading-7">
          From instructional design and custom eLearning to recruitment, IT AMC, bookkeeping, localization and digital marketing, JF Knowledge Centre is one accountable partner.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {serviceLinks.map((item, index) => (
            <Link key={item.slug} to={`/services/${item.slug}`} className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-shadow hover:shadow-md">
              <div className="h-36 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  width={400}
                  height={240}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-bold text-[#F97316]">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-1 text-[17px] font-semibold text-[#0A0A12]">{item.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#475569]">{item.blurb}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-[#EA580C]">Explore →</span>
              </div>
            </Link>
          ))}
          <Link to="/services" className="flex flex-col justify-between rounded-2xl bg-[#F97316] p-5 text-white">
            <div>
              <h3 className="text-xl font-semibold">All services</h3>
              <p className="mt-2 text-sm leading-6 text-white/90">One partner for learning, talent, IT, finance, language and growth.</p>
            </div>
            <span className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-[#0A0A12]">View services →</span>
          </Link>
        </div>
        <div className="mt-8">
          <CtaBand text="Tell us your goal and we'll point you to the right service." action="Book a free consultation" section="home-services" />
        </div>
      </div>
    </section>

    <section className="bg-[#FFF7ED] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">Learning solutions</p>
        <h2 className="mt-2 text-[1.7rem] font-semibold text-[#0A0A12] sm:text-[2.125rem]">Learning for every format and every team</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {solutionLinks.filter((item) => item.to !== '/products').map((item) => (
            <Link key={item.to} to={item.to} className="group overflow-hidden rounded-2xl border border-[#FFEDD5] bg-white transition-shadow hover:shadow-md">
              <div className="h-36 overflow-hidden bg-slate-100">
                <img
                  src={solutionImages[item.to]}
                  alt={item.label}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  width={400}
                  height={240}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-4">
                <h3 className="text-[17px] font-semibold text-[#0A0A12]">{item.label}</h3>
                <p className="mt-2 text-sm leading-6 text-[#475569]">{solutionCopy[item.to]}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-[#EA580C]">Explore →</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <CtaBand text="Need a format that fits your learners?" action="Get a recommendation" section="home-solutions" />
        </div>
      </div>
    </section>

    <div id="showreel">
      <VideoSlot
        title="JFKC showreel (60–90 s)"
        note="Montage of real JFKC modules: an ILT session, an eLearning screen, a gamified quiz, a simulation, a VILT class and Athena LMS, ending on the JFKC logo and “Let’s build learning that works”."
        section="home-showreel"
      />
    </div>
    <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
      <CtaBand text="Want a sample module for your industry?" action="Request a sample" section="home-showreel" />
    </div>

    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">Why JFKC</p>
        <h2 className="mt-2 text-[1.7rem] font-semibold text-[#0A0A12] sm:text-[2.125rem]">Three pillars behind every project</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
              <div className="h-44 overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                  width={480}
                  height={270}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-4">
                <h3 className="text-[17px] font-semibold text-[#0A0A12]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#475569]">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <CtaBand text="Work with a learner-first team." action="Book a free consultation" section="home-pillars" />
        </div>
      </div>
    </section>

    <section className="bg-[#FFF7ED] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">How we work</p>
        <h2 className="mt-2 text-[1.7rem] font-semibold text-[#0A0A12] sm:text-[2.125rem]">From needs analysis to delivery</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {learningSteps.map((step, index) => (
            <li key={step.title} className="rounded-2xl bg-white p-4">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F97316] text-sm font-bold text-white">{index + 1}</span>
              <h3 className="mt-3 text-[17px] font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm leading-6 text-[#475569]">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <CtaBand text="Step 1 is a free consultation." action="Book a free consultation" section="home-process" />
        </div>
      </div>
    </section>

    <section className="bg-[#0A0A12] py-16 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-[#FDBA74] uppercase">Our platform</p>
          <h2 className="mt-2 text-[1.7rem] font-semibold sm:text-[2.125rem]">Power your training with Athena LMS</h2>
          <p className="mt-4 text-[1.03125rem] leading-7 text-white/80">
            Athena is our AI-powered learning management system. It helps teams deliver courses, track progress and manage training at scale, alongside AI ebook Athena, WebStudio, Virtual Studio and AI Course Creator.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="https://lmsathena.com" trackLabel="Visit Athena LMS" trackSection="home-athena">Visit Athena LMS →</Button>
            <Button href="/products" variant="ghost" trackLabel="All products" trackSection="home-athena">All products</Button>
          </div>
        </div>
        <img src={athena} alt="Athena LMS dashboard" className="w-full rounded-3xl border border-white/10" width="640" height="360" />
      </div>
    </section>

    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">Portfolio & samples</p>
        <h2 className="mt-2 text-[1.7rem] font-semibold text-[#0A0A12] sm:text-[2.125rem]">
          We shape learning across <span className="text-[#F97316]">13 industries</span>
        </h2>
        <p className="mt-3 text-[1.03125rem] leading-7">Explore an industry sample, then open the full page for details and video.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((item) => (
            <Link key={item.slug} to={`/portfolio/${item.slug}`} className="rounded-2xl border border-[#E2E8F0] p-4">
              <h3 className="text-[17px] font-semibold text-[#0A0A12]">{item.name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#475569]">{item.short}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-[#EA580C]">Watch sample →</span>
            </Link>
          ))}
          <Link to="/portfolio" className="flex flex-col justify-between rounded-2xl bg-[#F97316] p-5 text-white">
            <div>
              <h3 className="text-xl font-semibold">13 industries, one approach</h3>
              <p className="mt-2 text-sm leading-6">Browse each sector and watch a sample module.</p>
            </div>
            <span className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-[#0A0A12]">View portfolio →</span>
          </Link>
        </div>
        <div className="mt-8">
          <CtaBand text="See a sample built for your sector." action="Request a sample" section="home-industries" />
        </div>
      </div>
    </section>

    <section className="bg-[#FAFAF9] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">Vision, mission & values</p>
        <h2 className="mt-2 text-[1.7rem] font-semibold sm:text-[2.125rem]">What guides us</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {guides.map((item, index) => (
            <article key={item.title} className={`rounded-2xl p-5 ${item.dark ? 'bg-[#0A0A12] text-white' : 'border border-[#E2E8F0] bg-white'}`}>
              <p className="text-xs font-bold text-[#F97316]">0{index + 1}</p>
              <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
              <p className={`mt-2 text-sm leading-6 ${item.dark ? 'text-white/80' : 'text-[#475569]'}`}>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">From the JFKC Journal</p>
        <h2 className="mt-2 text-[1.7rem] font-semibold sm:text-[2.125rem]">Latest insights</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {journal.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="overflow-hidden rounded-2xl border border-[#E2E8F0]">
              <img src={post.image} alt={post.imageAlt || post.title} className="h-40 w-full object-cover" />
              <div className="p-4">
                <h3 className="text-[17px] font-semibold leading-6 text-[#0A0A12]">{post.title}</h3>
                <p className="mt-2 text-xs font-semibold tracking-wide text-[#EA580C] uppercase">{post.category} · {post.date}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-[#EA580C]">Read article →</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-4 rounded-3xl bg-[#0A0A12] p-5 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold">Free download: Custom vs off-the-shelf eLearning guide</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">
              A short checklist, based on our most-read article, to help you decide which approach fits your budget and goals.
            </p>
          </div>
          <Button
            href="#consult"
            trackLabel="Get it free"
            trackSection="home-magnet"
            onClick={() => prefillConsult({ message: 'Please send the Custom vs off-the-shelf eLearning guide.' })}
          >
            Get it free →
          </Button>
        </div>
      </div>
    </section>

    <AiAudit
      title="Free AI Audit for your organisation"
      lead="A short, no-obligation review of how your organisation trains, hires, markets and operates, and where AI could help."
      checks={['How training is designed and delivered today', 'Hiring, marketing and day-to-day operations that could use support', 'Where AI could help, with human oversight', 'A short report with opportunities and recommendations']}
      auditName="Free AI Audit for your organisation"
      source="home"
      specialistLabel="Talk to our Team"
    />
    <ConsultSection
      title="Get a free consultation"
      checks={['Free, no-obligation consultation', 'Recommendation across all 7 services', 'Reply from a JFKC specialist', 'Or request a Free AI Audit for your organisation']}
      serviceName="eLearning / any service"
      auditName="Free AI Audit for your organisation"
      source="home"
      submitLabel="Talk to our Team"
    />
    <FaqList title="Questions buyers ask us" items={homeFaqs} />
    <ClosingBand title="Let’s build learning that works" primary="Contact us" primaryTo="/contact" />
  </main>
);

export default Home;
