import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { DarkCta, DarkHero } from '../components/site/DarkPage';
import { seo } from '../data/seo';
import { industries } from '../data/industries';
import { portfolioItems } from '../data/portfolio';

function CoursePicture({ item, className, alt = ''}) {
  return (
    <picture className="block w-full">
      {item.thumbnailAvif ? <source srcSet={item.thumbnailAvif} type="image/avif" /> : null}
      <img src={item.thumbnail} alt={alt} width={item.thumbnailWidth || 1000} height={item.thumbnailHeight || 562} className={className} loading="lazy" decoding="async" />
    </picture>
  );
}

function Walkthrough({ item }) {
  const [playing, setPlaying] = useState(false);
  if (!item.video) return null;
  if (playing) {
    return (
      <video
        className="aspect-video w-full rounded-xl bg-black object-cover"
        src={item.video}
        poster={item.thumbnail}
        controls
        autoPlay
        playsInline
        preload="none"
      />
    );
  }
  return (
    <button
      type="button"
      className="group relative block w-full overflow-hidden rounded-xl"
      aria-label={`Play ${item.videoLabel || 'walkthrough'} for ${item.title}`}
      onClick={() => setPlaying(true)}
    >
      <CoursePicture item={item} className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
      <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F97316] text-white shadow-lg transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-current"><path d="M8 5v14l11-7z" /></svg>
      </span>
    </button>
  );
}

export default function Portfolio() {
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
        <h2 className="text-3xl font-semibold">Sample courses</h2>
        <p className="mt-3 max-w-2xl text-white/60">All names and organisations in these samples are fictional.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item) => (
            <article key={item.title} className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141418] transition-colors hover:border-[#F97316]/40">
              <CoursePicture item={item} alt={`Thumbnail for the ${item.title} sample course`} className="aspect-video w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <ul className="flex flex-wrap gap-2">
                  {item.badges.map((badge) => (
                    <li key={badge} className="rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-3 py-1 text-xs font-semibold text-[#FDBA74]">{badge}</li>
                  ))}
                </ul>
                <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{item.description}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.features.map((feature) => (
                    <li key={feature} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80">{feature}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-4">
                  {item.href ? (
                    <a
                      className="inline-flex min-h-11 items-center text-sm font-semibold text-[#F97316] transition-colors hover:text-[#FDBA74]"
                      href={item.href}
                    >
                      Try live demo →
                    </a>
                  ) : null}
                  <div className={item.href ? 'mt-4' : undefined}>
                    <h4 className="text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">{item.videoLabel || 'Walkthrough video'}</h4>
                    <div className="mt-2">
                      <Walkthrough item={item} />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="portfolio-industries-heading" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <h2 id="portfolio-industries-heading" className="text-3xl font-semibold">Industries we build courses for</h2>
        <p className="mt-3 max-w-2xl text-white/60">Explore sector-specific e-learning topics, formats, and training workflows across 13 industries.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((item) => (
            <Link
              key={item.slug}
              to={`/portfolio/${item.slug}`}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#141418] p-5 transition-colors hover:border-[#F97316]/60"
            >
              <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-[#FDBA74]">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{item.short}</p>
              <span className="mt-auto inline-flex items-center pt-4 text-sm font-semibold text-[#F97316] group-hover:text-[#FDBA74]">
                Explore {item.name} e-learning →
              </span>
            </Link>
          ))}
        </div>
      </section>
      <DarkCta title="Talk through a course" text="Tell us the audience and what they need to be able to do." />
    </main>
  );
}
