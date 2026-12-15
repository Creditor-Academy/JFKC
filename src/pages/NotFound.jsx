import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SEO from '../components/SEO';
import { DarkHero } from '../components/site/DarkPage';

const suggestions = [
  ['Home', '/'],
  ['E-learning', '/elearning-digital-innovation'],
  ['Bookkeeping', '/bookkeeping-accounting-cpa'],
  ['Staffing', '/staff-augmentation-payroll'],
  ['Marketing', '/digital-marketing-web-brand'],
  ['Contact', '/contact'],
];

export default function NotFound() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window !== 'undefined') window.__statusCode = 404;
  }, []);

  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO
        title="Page not found | JF Knowledge Centre"
        description="That page is not on this site. Go back to the four pillars or contact JF Knowledge Centre."
        path={pathname}
        noindex
      />
      <DarkHero
        eyebrow="404"
        title="That page is not here"
        lead="The address does not match a page on this site."
        image="/photos/band-team-1280.webp"
        imageAlt="A team in an office"
      >
        <Link to="/" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Back to home</Link>
      </DarkHero>
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <ul className="flex flex-wrap gap-2">
          {suggestions.map(([label, to]) => (
            <li key={to}>
              <Link to={to} className="inline-flex rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/80">{label}</Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
