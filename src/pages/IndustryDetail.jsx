import { Link, Navigate, useParams } from 'react-router-dom';
import { getIndustryBySlug, industries } from '../data/industries';
import { resolveSlot } from '../data/sampleVideos';
import SEO from '../components/SEO';
import { getIndustrySeo } from '../data/seo';
import { videoObjectSchema } from '../data/schema';
import { ClickVideo } from '../components/media/VideoSlot';
import { ClosingBand, CtaRow, SectionIntro } from '../components/site/Blocks';
import { PageHero } from '../components/site/PageHero';

const IndustryDetail = () => {
  const { slug } = useParams();
  const industry = getIndustryBySlug(slug);
  if (!industry) return <Navigate to="/portfolio" replace />;
  const metadata = getIndustrySeo(slug);
  const others = industries.filter((item) => item.slug !== slug).slice(0, 3);
  const sample = resolveSlot(`industry.${slug}.sample`);

  return (
    <main className="bg-[#f6f7f9]">
      <SEO {...metadata} breadcrumbLabel={industry.name} jsonLd={videoObjectSchema(resolveSlot(`industry.${slug}.hero`))} />
      <PageHero
        eyebrow={industry.name}
        title={industry.h1}
        lead={industry.short}
        slot={`industry.${slug}.hero`}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Portfolio', to: '/portfolio' }, { label: industry.name }]}
        primary={{ label: 'Request a sample', href: '/contact#consult', event: 'sample_request', params: { section: slug } }}
        secondary={{ label: 'All industries', href: '/portfolio', params: { label: 'All industries', section: slug } }}
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionIntro eyebrow="The work" title={`Learning for ${industry.name}`} />
          <p className="mt-4 text-base leading-relaxed text-[#475569]">{industry.text}</p>
          <p className="mt-4 text-sm text-[#475569]">
            The video on this page is a JFKC sample, {sample.title}. It is not a client case study for this industry. Client logos and results stay off the site until they are approved. [to confirm: approved client logos and quotes]
          </p>
          <CtaRow text="Want this discussed for your team?" label="Request a sample" href="/contact#consult" section={slug} />
        </div>
        <div className="overflow-hidden rounded-[1.5rem] bg-[#0A0A12]">
          <ClickVideo slot={`industry.${slug}.sample`} rounded="rounded-none" />
          <p className="px-4 py-3 text-sm text-white/80">{sample.title}. {sample.description}</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <SectionIntro eyebrow="More industries" title="Other sectors" />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {others.map((item) => (
            <Link key={item.slug} to={`/portfolio/${item.slug}`} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
              <h2 className="font-semibold text-[#0A0A12]">{item.name}</h2>
              <p className="mt-2 text-sm text-[#475569]">{item.short}</p>
            </Link>
          ))}
        </div>
      </section>
      <ClosingBand title={`Talk about ${industry.name}`} text="Tell us the roles you need to train and we will suggest a starting format." section={slug} />
    </main>
  );
};

export default IndustryDetail;
