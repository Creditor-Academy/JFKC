import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { PILLARS } from '../data/pillars';
import { PillarOrbit } from '../components/home/PillarOrbit';

const Services = () => (
  <main className="bg-[#05050c] text-white">
    <SEO {...seo.services} />
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-xs font-semibold tracking-[0.22em] text-[#FB923C]">FOUR PILLARS</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-medium tracking-tight sm:text-5xl">E-learning, bookkeeping, staffing and marketing services</h1>
      <PillarOrbit />
      <ul className="mx-auto mt-8 max-w-xl space-y-2 text-sm">
        {PILLARS.map((pillar) => (
          <li key={pillar.slug}>
            <Link to={pillar.to} className="text-[#FDBA74]">{pillar.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  </main>
);

export default Services;
