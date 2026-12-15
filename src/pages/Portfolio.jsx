import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { DarkCta, DarkHero } from '../components/site/DarkPage';
import { seo } from '../data/seo';
import { portfolioItems, portfolioTypes } from '../data/portfolio';

const SHOWCASE = [
  {
    type: 'Branching scenarios',
    image: '/photos/staff-talk-1280.webp',
    alt: 'Two colleagues talking',
    text: 'A choice, then what follows from it. Learners practice a decision before they have to make it at work.',
  },
  {
    type: 'Gamification',
    image: '/photos/work-learn-1280.webp',
    alt: 'A person working on a laptop',
    text: 'Play is there to help someone practice. The course still has to teach the skill.',
  },
  {
    type: 'Micro-learning',
    image: '/photos/staff-desk-1280.webp',
    alt: 'A person working at a desk',
    text: 'A short lesson a person can finish between tasks. One idea, then they move on.',
  },
  {
    type: 'Content creation',
    image: '/photos/staff-screen-1280.webp',
    alt: 'Two people working at a computer',
    text: 'Courses and on-screen lessons designed for a specific audience. A person reviews the work.',
  },
];

function SampleMedia({ item }) {
  const [playing, setPlaying] = useState(false);
  if (item.video && playing) {
    return (
      <video
        className="aspect-[16/10] w-full object-cover"
        src={item.video}
        poster={item.thumbnail}
        controls
        autoPlay
        playsInline
        preload="none"
      />
    );
  }
  if (item.video) {
    return (
      <button type="button" className="relative block w-full" aria-label={`Play ${item.title}`} onClick={() => setPlaying(true)}>
        <img src={item.thumbnail} alt="" className="aspect-[16/10] w-full object-cover" />
        <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F97316] text-white" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-current"><path d="M8 5v14l11-7z" /></svg>
        </span>
      </button>
    );
  }
  return <img src={item.thumbnail} alt="" className="aspect-[16/10] w-full object-cover" />;
}

export default function Portfolio() {
  const [type, setType] = useState('All');
  const chips = ['All', ...portfolioTypes];
  const visible = type === 'All' ? portfolioItems : portfolioItems.filter((item) => item.type === type);
  const showcase = type === 'All' ? SHOWCASE : SHOWCASE.filter((item) => item.type === type);
  const hasSamples = portfolioItems.length > 0;

  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO {...seo.portfolio} breadcrumbLabel="E-learning portfolio" />
      <DarkHero
        eyebrow="PORTFOLIO"
        title="E-learning portfolio"
        lead="Custom courses we design and build."
        image="/photos/staff-screen-1280.webp"
        imageAlt="Two people working at a computer"
      >
        <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
      </DarkHero>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-semibold">Course types</h2>
        <p className="mt-3 max-w-2xl text-white/60">Branching scenarios, gamification, micro-learning, and content creation. Samples show up here when a course is ready.</p>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by course type">
          {chips.map((chip) => (
            <button
              key={chip}
              type="button"
              aria-pressed={type === chip}
              className={type === chip ? 'rounded-full bg-[#F97316] px-3 py-1.5 text-sm font-semibold text-white' : 'rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/80'}
              onClick={() => setType(chip)}
            >
              {chip}
            </button>
          ))}
        </div>
        {hasSamples ? (
          visible.length === 0 ? (
            <p className="mt-10 text-sm text-white/70">No samples in this type yet.</p>
          ) : (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((item) => {
                const body = (
                  <div className="p-5">
                    <p className="text-xs font-semibold tracking-wide text-[#F97316] uppercase">{item.type}</p>
                    <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{item.description}</p>
                  </div>
                );
                const card = (
                  <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
                    <SampleMedia item={item} />
                    {body}
                  </article>
                );
                return item.href ? <a key={item.title} href={item.href}>{card}</a> : <div key={item.title}>{card}</div>;
              })}
            </div>
          )
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {showcase.map((item) => (
              <article key={item.type} className="overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
                <img src={item.image} alt={item.alt} className="aspect-[16/10] w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-lg font-semibold">{item.type}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      <DarkCta title="Talk through a course" text="Tell us the audience and what they need to be able to do." />
    </main>
  );
}
