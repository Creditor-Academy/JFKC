import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { StockPhoto } from '../components/visuals/StockPhoto';
import { bookkeepingCountries, bookkeepingCountryList } from '../data/bookkeepingCountries';
import { faqSchemaFromItems } from '../data/schema';

export default function BookkeepingCountry({ country }) {
  const page = bookkeepingCountries[country];
  const others = bookkeepingCountryList.filter((item) => item.key !== country);
  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.h1,
    serviceType: 'Outsourced bookkeeping and accounting',
    areaServed: page.areaServed,
    url: 'https://jfknowledge.com' + page.path,
    provider: { '@type': 'Organization', name: 'JF Knowledge Centre', url: 'https://jfknowledge.com/' },
  };
  const jsonLd = [serviceLd, faqSchemaFromItems(page.faq)];

  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO
        title={page.title}
        description={page.description}
        path={page.path}
        breadcrumbLabel={page.label}
        jsonLd={jsonLd}
        preloadImage={{
          href: `/photos/${page.photo}-960.avif`,
          type: 'image/avif',
          srcSet: `/photos/${page.photo}-640.avif 640w, /photos/${page.photo}-960.avif 960w, /photos/${page.photo}-1280.avif 1280w`,
          sizes: '(min-width: 1024px) 50vw, 100vw',
        }}
      />

      <section className="bg-[#0B0B0C]">
        <div className="mx-auto grid min-h-[70vh] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-[#F97316]">{page.eyebrow}</p>
            <h1 className="mt-4 max-w-xl text-3xl font-medium tracking-tight sm:text-4xl">{page.h1}</h1>
            <p className="mt-4 max-w-md text-lg text-white/80">{page.intro}</p>
            <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
            <Link to="/bookkeeping-accounting-cpa" className="mt-4 block text-sm font-semibold text-[#F97316]">See all bookkeeping, accounting and CPA services</Link>
          </div>
          <StockPhoto name={page.photo} priority alt={page.photoAlt} className="aspect-[4/3] w-full rounded-2xl border border-[#F97316]" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-semibold">{page.coverTitle}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {page.cover.map(([title, body]) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-[#111] p-5">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h2 className="text-3xl font-semibold">{page.detailTitle}</h2>
        {page.detail.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-4 leading-relaxed text-white/70">{paragraph}</p>
        ))}
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-[#F97316]">HOW WE WORK</p>
          <h2 className="mt-3 text-3xl font-semibold">{page.stepsTitle}</h2>
          <ol className="mt-6 space-y-4">
            {page.steps.map(([title, text], index) => (
              <li key={title} className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="text-sm font-semibold text-[#F97316]">{index + 1}</span>
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-white/60">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="text-3xl font-semibold">{page.suitsTitle}</h2>
          <ul className="mt-6 space-y-3 text-white/70">
            {page.suits.map((item) => (
              <li key={item} className="rounded-2xl border border-white/10 bg-[#111] p-4 text-sm leading-relaxed">{item}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-white/60">{page.hoursNote}</p>
          {page.path === '/bookkeeping-services-uae' && (
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Need staff training as well? See our <Link to="/uae-gcc" className="font-semibold text-[#F97316]">e-learning and business support across the UAE and GCC</Link>.
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h2 className="text-3xl font-semibold">Frequently Asked Questions</h2>
        <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {page.faq.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="cursor-pointer text-base font-semibold">{item.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h2 className="text-xl font-semibold">Keep reading</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {page.related.map(([to, text]) => (
            <li key={to}><Link to={to} className="font-semibold text-[#F97316]">{text}</Link></li>
          ))}
          {others.map((item) => (
            <li key={item.path}><Link to={item.path} className="font-semibold text-[#F97316]">{item.h1}</Link></li>
          ))}
        </ul>
      </section>

      <section className="px-4 py-16 text-center sm:px-6">
        <h2 className="text-3xl font-semibold">Talk through the books</h2>
        <p className="mx-auto mt-3 max-w-lg text-white/65">Tell us how the books are kept today and which software you use. AI can draft. An accountant reviews before anything is treated as final.</p>
        <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
      </section>
    </main>
  );
}
