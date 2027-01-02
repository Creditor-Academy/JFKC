import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { TextLinkList } from '../components/site/DarkPage';
import { faqSchemaFromItems, pillarServiceSchema, SITE_ORIGIN } from '../data/schema';
import { StockPhoto } from '../components/visuals/StockPhoto';

const SERVICES = [
  {
    title: 'Instructor-led training (ILT)',
    body: 'Complete in-person programs: content development, trainer arrangement, conducting the trainings and building the supporting materials.',
    people: 'Instructional designers and subject experts shape the learning goals, and trainers run the room.',
    photo: 'books-review',
    alt: 'Two colleagues talking through notes on a whiteboard',
  },
  {
    title: 'Virtual instructor-led training (VILT)',
    body: 'Live online sessions with skilled facilitation, plus avatar-based teaching for lessons that need to scale or repeat.',
    people: 'Live facilitators lead discussion and coaching. Designers decide where an avatar helps and where a person must present.',
    photo: 'tile-learn',
    alt: 'A young woman with headphones learning at a laptop',
    video: {
      title: 'VILT showcase',
      line: 'A live virtual classroom with a facilitator, a presenter and learners on the call.',
      src: '/videos/elearning/vilt.mp4',
      uploadDate: '2026-12-14',
      poster: '/videos/elearning/vilt.jpg',
    },
  },
  {
    title: 'Gamification modules',
    body: 'Points, levels, challenges and leaderboards that make required training something learners choose to finish.',
    people: 'Designers tune the mechanics to the behavior the client wants to change and check every question.',
    photo: 'books-meeting',
    alt: 'Professionals reviewing papers and laptops around a meeting table',
    video: {
      title: 'Security Squad: Spot the Threat',
      line: 'A sample game where learners spot security threats, score points and move through levels.',
      src: '/videos/elearning/gamification.mp4',
      uploadDate: '2026-12-14',
      poster: '/videos/elearning/gamification.jpg',
    },
  },
  {
    title: 'Microlearning nuggets',
    body: 'Short, single-objective lessons for just-in-time learning, onboarding, product updates and refreshers.',
    people: 'Editors confirm each nugget is accurate and on-brand before it goes live.',
    photo: 'work-learn',
    alt: 'A designer working at a large monitor',
    video: {
      title: 'The STAR Framework',
      line: 'A short avatar nugget that teaches one skill: answering a question with the STAR framework.',
      src: '/videos/elearning/microlearning.mp4',
      uploadDate: '2026-12-14',
      poster: '/videos/elearning/microlearning.jpg',
    },
  },
  {
    title: 'Branching-scenario learning',
    body: 'Decision-based stories where each choice changes what happens next, so learners practice judgment on realistic situations.',
    people: 'Subject experts make sure every choice and consequence reflects real workplace practice.',
    photo: 'work-staff',
    alt: 'A recruiter interviewing a candidate across a table',
    video: {
      title: 'Site safety',
      line: 'Learners make on-the-floor safety decisions and see the consequences of each choice.',
      src: '/videos/elearning/site-safety.mp4',
      uploadDate: '2026-12-14',
      poster: '/videos/elearning/site-safety.jpg',
    },
  },
  {
    title: 'AR/VR segments',
    body: 'Immersive modules for training that is hard, risky or costly to do in real life, used where immersion adds clear value.',
    people: 'Designers decide where immersion adds value and test the experience with real users.',
    photo: 'books-team',
    alt: 'A diverse group of colleagues standing together in an office',
    video: {
      title: '3D equipment model',
      line: 'A trainee inspects a 3D equipment model in a headset before touching the real thing.',
      src: '/videos/elearning/arvr.mp4',
      uploadDate: '2026-12-14',
      poster: '/videos/elearning/arvr.jpg',
      loop: true,
    },
  },
  {
    title: 'Whiteboard and explainer videos',
    body: 'Short videos that explain a process or concept. Strong for onboarding, product explanations and complex ideas.',
    people: 'Designers and illustrators polish visuals and pacing. The client signs off the script.',
    photo: 'hero-team',
    alt: 'A diverse team working together around laptops',
    video: {
      title: 'Data privacy',
      line: 'A hand-drawn style explainer that turns policy into simple visual stories.',
      src: '/videos/elearning/whiteboard-data-privacy.mp4',
      uploadDate: '2026-12-14',
      poster: '/videos/elearning/whiteboard-data-privacy.jpg',
    },
  },
  {
    title: 'Full custom e-learning creation',
    body: 'End-to-end builds: needs analysis, storyboards, interactive development, review, assessments and LMS-ready packaging. Courses are built in Storyline, Captivate, Camtasia and Lectora, and packaged as SCORM or xAPI.',
    people: 'A human instructional designer owns the storyboard, quality and sign-off at every layer.',
    photo: 'band-team',
    alt: 'A diverse team collaborating around a wooden table',
    video: {
      title: 'Leading with Data',
      line: 'Hotspots, drag-and-drop, a live slider-driven chart, a branching conversation with a trust score, a timeline builder and a personalized results screen.',
      src: '/videos/elearning/leading-with-data.mp4',
      uploadDate: '2026-12-14',
      poster: '/videos/elearning/leading-with-data.jpg',
    },
  },
  {
    title: 'AI content studio and localization',
    body: 'Turn documents, SOPs and recordings into learning content, and carry one course into new languages and audiences.',
    people: 'Native-language reviewers check accuracy, tone and cultural fit.',
    photo: 'books-meeting',
    alt: 'A group of colleagues working through documents together',
    video: {
      title: 'Localized avatar lesson',
      line: 'The same avatar lesson, localized for a new audience.',
      src: '/videos/elearning/localization.mp4',
      uploadDate: '2026-12-14',
      poster: '/videos/elearning/localization.jpg',
      loop: true,
    },
  },
];

const videoLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: SERVICES.filter((item) => item.video).map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'VideoObject',
      name: item.video.title,
      description: item.video.line,
      contentUrl: `${SITE_ORIGIN}${item.video.src}`,
      thumbnailUrl: `${SITE_ORIGIN}${item.video.poster}`,
      ...(item.video.uploadDate ? { uploadDate: item.video.uploadDate } : {}),
    },
  })),
};

function CardMedia({ item }) {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  if (!item.video) {
    return (
      <StockPhoto
        name={item.photo}
        alt={item.alt}
        className={`aspect-[16/10] w-full shrink-0 rounded-none ${item.position || ''}`}
        sizes="(min-width: 1024px) 30vw, 100vw"
      />
    );
  }
  const start = () => {
    const el = videoRef.current;
    if (!el || started) return;
    el.controls = true;
    el.src = item.video.src;
    setStarted(true);
    el.play();
  };
  return (
    <div className="relative aspect-[16/10] w-full shrink-0 bg-[#0B0B0C]">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster={item.video.poster}
        preload="none"
        loading="lazy"
        playsInline
        loop={Boolean(item.video.loop)}
        controls={started}
        aria-label={item.video.title}
      />
      {started ? null : (
        <button
          type="button"
          className="absolute inset-0 flex items-center justify-center"
          aria-label={`Play ${item.video.title}`}
          onClick={start}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F97316]" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

const STEPS = [
  { title: 'Discovery', text: 'We start from the brief and the learning need, not a blank page.' },
  { title: 'Structure', text: 'Instructional designers set the objectives, the structure and the storyboard shape.' },
  { title: 'AI-assisted production', text: 'AI drafts storyboards, scripts, assessments, avatars and translations.' },
  { title: 'Specialist review', text: 'Designers judge what works and sign off every course.' },
  { title: 'Refinement', text: 'Each layer has an owner, so updates do not send the work back to the start.' },
];

const ROLES = [
  ['Instructional designers', 'Turn business goals into learning objectives, structure and storyboards. A team of 15–20 works with AI.'],
  ['Content developers', 'Write lesson scripts, scenarios and job aids, and refine the first drafts.'],
  ['E-learning developers', 'Build interactive courses in Storyline, Captivate, Camtasia and Lectora, packaged as SCORM or xAPI.'],
  ['Multimedia and graphic designers', 'Create visuals, animation, whiteboard videos and immersive assets.'],
  ['Trainers and facilitators', 'Deliver instructor-led and virtual sessions and coach learners.'],
  ['Learning project managers', 'Run timelines, reviews and client sign-off.'],
];

const FAQ = [
  {
    q: 'Who signs off a course?',
    a: 'JFKC’s instructional designers define what learners need, judge what works and sign off every course. AI drafts. A person owns the quality.',
  },
  {
    q: 'What formats do you build?',
    a: 'Instructor-led and virtual training, gamification, microlearning, branching scenarios, AR/VR where it adds value, explainer video, full custom courses, and localization.',
  },
  {
    q: 'How does AI fit in?',
    a: 'AI drafts storyboards, scripts, assessments, avatars and translations. The designers set the goals and review every layer before it is treated as final.',
  },
  {
    q: 'Where do you work?',
    a: 'JFKC serves clients across the US, UK, Europe, the GCC and India.',
  },
];

const JOURNAL_LINKS = [
  {
    to: '/blog/custom-e-learning-solutions-align-training-with-business-goals',
    label: 'Custom E-Learning Solutions: How to Build Training Around Your Business Goals',
  },
  {
    to: '/blog/custom-e-learning-vs-off-the-shelf-training',
    label: 'Custom E-Learning vs. Off-the-Shelf Training: Which Is Right for Your Business?',
  },
  {
    to: '/blog/customize-off-the-shelf-elearning',
    label: 'How to Customize Off-the-Shelf eLearning Courses for Your Team',
  },
  {
    to: '/blog/elearning-localization-guide',
    label: 'eLearning Localization: Translating Training for Global Teams',
  },
  {
    to: '/blog/how-to-choose-an-elearning-development-company',
    label: 'How to Choose an eLearning Development Company: 12 Questions to Ask',
  },
  {
    to: '/blog/convert-classroom-training-to-elearning',
    label: 'How to Convert Classroom Training to eLearning: A Step-by-Step Guide',
  },
  {
    to: '/blog/why-training-is-forgotten',
    label: 'Why Training Is Forgotten (and What Helps It Stick)',
  },
];

export default function ElearningPillar() {
  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO
        title="Custom eLearning Development & Content Creation | JFKC"
        description="Custom eLearning development: gamification, microlearning, VILT and localization in SCORM or xAPI. Instructional designers sign off every course."
        path="/elearning-digital-innovation"
        breadcrumbLabel="E-learning"
        jsonLd={[
          pillarServiceSchema({
            name: 'E-learning, Digital Innovation & Content Creation',
            description: 'Learning built by people and accelerated by AI. Our instructional designers set the goals and own the quality.',
            path: '/elearning-digital-innovation',
          }),
          faqSchemaFromItems(FAQ),
          videoLd,
        ]}
      />

      <section className="bg-[#0B0B0C]">
        <div className="mx-auto grid min-h-[80vh] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-[#F97316]">E-LEARNING</p>
            <h1 className="mt-4 max-w-xl text-4xl font-medium tracking-tight sm:text-5xl">E-learning, Digital Innovation & Content Creation</h1>
            <p className="mt-4 max-w-md text-lg text-white/80">Learning built by people and accelerated by AI. Our instructional designers set the goals and own the quality.</p>
            <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
            <Link to="/#pillar-hall" className="mt-4 block text-sm font-semibold text-[#F97316]">Back to the four pillars</Link>
          </div>
          <StockPhoto name="tile-learn" priority alt="A young woman with headphones learning at a laptop" className="aspect-[4/3] w-full rounded-2xl border border-[#F97316]" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-semibold">What we build</h2>
        <p className="mt-3 max-w-2xl text-white/60">AI handles drafting, variants and production volume. Specialists set the goals and sign off the work.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((item) => (
            <article key={item.title} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              <CardMedia item={item} />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                {item.video ? <p className="mt-2 text-sm font-semibold text-[#F97316]">{item.video.loop ? 'Watch a sample' : 'Watch a 1-minute sample'}</p> : null}
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.body}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/50">{item.people}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-[#F97316]">HOW WE WORK</p>
          <h2 className="mt-3 text-3xl font-semibold">AI speed. Specialist review.</h2>
          <ol className="mt-6 space-y-4">
            {STEPS.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="text-sm font-semibold text-[#F97316]">{index + 1}</span>
                <span>
                  <span className="block font-semibold">{step.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-white/60">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <StockPhoto name="books-review" alt="Two colleagues talking through notes on a whiteboard" className="aspect-[4/3] w-full rounded-2xl border border-[#F97316]" sizes="(min-width: 1024px) 50vw, 100vw" />
      </section>

      <section className="bg-[#0B0B0C] px-4 py-14 text-center sm:px-6">
        <h2 className="text-lg font-semibold">The team on this work</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/70">15–20 instructional designers, working with AI, supported by content developers, multimedia designers and trainers.</p>
        <ul className="mx-auto mt-8 grid max-w-5xl gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map(([role, text]) => (
            <li key={role} className="rounded-2xl border border-white/10 bg-[#111] p-4">
              <p className="font-semibold">{role}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-white/70">Clients across the US, UK, Europe, the GCC and India.</p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h2 className="text-3xl font-semibold">Questions</h2>
        <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {FAQ.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="cursor-pointer text-base font-semibold">{item.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <TextLinkList title="Journal" links={JOURNAL_LINKS} />

      <section className="px-4 py-16 text-center sm:px-6">
        <h2 className="text-3xl font-semibold">Talk through a course</h2>
        <p className="mx-auto mt-3 max-w-lg text-white/65">Tell us the audience and the goal. AI can draft. A specialist reviews before anything is treated as final.</p>
        <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
      </section>
    </main>
  );
}
