import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { DarkCta, DarkHero } from '../components/site/DarkPage';
import { seo } from '../data/seo';
import { portfolioItems, portfolioTypes } from '../data/portfolio';

export default function Portfolio() {
  const [type, setType] = useState('All');
  const chips = ['All', ...portfolioTypes];
  const visible = type === 'All' ? portfolioItems : portfolioItems.filter((item) => item.type === type);

  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO {...seo.portfolio} breadcrumbLabel="Portfolio" />
      <DarkHero
        eyebrow="PORTFOLIO"
        title="E-learning portfolio"
        lead="Custom courses we design and build."
        image="/photos/work-learn-1280.webp"
        imageAlt="A person working on a laptop"
      >
        <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
      </DarkHero>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by course type">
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
        {visible.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#111] px-6 py-12 text-center">
            <p className="text-lg font-semibold">New course work is on its way.</p>
            <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => {
              const media = <img src={item.thumbnail} alt="" className="aspect-[16/10] w-full object-cover" />;
              const body = (
                <div className="p-5">
                  <p className="text-xs font-semibold tracking-wide text-[#F97316] uppercase">{item.type}</p>
                  <h2 className="mt-2 text-lg font-semibold">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{item.description}</p>
                </div>
              );
              const card = (
                <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
                  {item.video ? (
                    <video className="aspect-[16/10] w-full object-cover" src={item.video} poster={item.thumbnail} controls playsInline preload="none" />
                  ) : media}
                  {body}
                </article>
              );
              return item.href ? <a key={item.title} href={item.href}>{card}</a> : <div key={item.title}>{card}</div>;
            })}
          </div>
        )}
      </section>
      <DarkCta title="Talk through a course" text="Tell us the audience and what they need to be able to do." />
    </main>
  );
}
