import { Link, Navigate, useParams } from 'react-router-dom';
import { getIndustryBySlug } from '../data/industries';
import SEO from '../components/SEO';
import { getIndustrySeo } from '../data/seo';
import { DarkCta, DarkHero } from '../components/site/DarkPage';

export default function IndustryDetail() {
  const { slug } = useParams();
  const industry = getIndustryBySlug(slug);
  if (!industry) return <Navigate to="/elearning-portfolio" replace />;
  const metadata = getIndustrySeo(slug);

  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO {...metadata} breadcrumbLabel={industry.name} />
      <DarkHero
        eyebrow={industry.name.toUpperCase()}
        title={industry.h1}
        lead={industry.short}
        image="/photos/work-learn-1280.webp"
        imageAlt="A person working on a laptop"
      >
        <Link to="/elearning-portfolio" className="mt-6 inline-flex text-sm font-semibold text-[#F97316]">Back to portfolio</Link>
      </DarkHero>
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h2 className="text-3xl font-semibold">Learning for {industry.name}</h2>
        <p className="mt-4 text-base leading-relaxed text-white/70">{industry.text}</p>
      </section>
      <DarkCta title="Talk about this sector" text="Tell us the audience and what they need to be able to do." />
    </main>
  );
}
