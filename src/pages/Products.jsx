import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { resolveSlot } from '../data/sampleVideos';
import { videoObjectSchema } from '../data/schema';
import { ClickVideo, PosterStill } from '../components/media/VideoSlot';
import { Button, ClosingBand, CtaRow, SectionIntro } from '../components/site/Blocks';
import { PageHero } from '../components/site/PageHero';

const products = [
  { name: 'Athena LMS', text: 'AI-powered learning management and experience platform for courses, progress and training at scale.', href: 'https://lmsathena.com/', cta: 'Visit Athena LMS' },
  { name: 'AI ebook Athena', text: 'Transform PDFs into interactive digital booklets learners can explore on any device.', href: 'https://ebook.lmsathena.com/', cta: 'Open E-book Athena' },
  { name: 'WebStudio', text: 'Website builder for creating polished, on-brand sites without a long development cycle.', href: 'https://webstudio.lmsathena.com/', cta: 'Open WebStudio' },
  { name: 'Virtual Studio', text: 'Create videos with lifelike AI avatars from text, in the language you need.', href: 'https://virtualstudio.lmsathena.com/', cta: 'Open Virtual Studio' },
  { name: 'AI Chatbot', text: 'Human-like AI video agents for support. This product is marked coming soon.', href: null, cta: 'Coming soon' },
  { name: 'AI Course Creator', text: 'Design interaction-rich courses with AI-assisted authoring.', href: 'https://lmsathena.com/signup', cta: 'Start creating' },
];

const Products = () => (
  <main className="bg-[#f6f7f9]">
    <SEO {...seo.products} jsonLd={videoObjectSchema(resolveSlot('products.hero'))} />
    <PageHero
      eyebrow="Athena"
      title={<>Athena LMS and AI <span className="text-[#F97316]">Learning Products</span></>}
      lead="An LMS with AI course creation, a virtual studio, ebooks and a website builder. Open the live product when you are ready. The clips on this page are JFKC samples, not a recording of your account."
      slot="products.hero"
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
      primary={{ label: 'Visit Athena LMS', href: 'https://lmsathena.com/', params: { label: 'Visit Athena LMS', section: 'products-hero' } }}
      secondary={{ label: 'Talk to our Team', href: '#consult', event: 'talk_to_team_click', params: { section: 'products' } }}
    />
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionIntro eyebrow="The suite" title="Products you can open" />
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <article key={product.name} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
            <PosterStill slot={`products.card.${index}`} />
            <div className="flex flex-1 flex-col p-4">
              <h2 className="text-lg font-semibold text-[#0A0A12]">{product.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">{product.text}</p>
              {product.href ? (
                <Button href={product.href} className="mt-4" trackEvent="cta_click" trackParams={{ label: product.cta, section: 'products' }}>
                  {product.cta}
                </Button>
              ) : (
                <p className="mt-4 text-sm font-semibold text-[#475569]">Coming soon</p>
              )}
            </div>
          </article>
        ))}
      </div>
      <CtaRow text="Want a walkthrough of Athena for your team?" label="Book a free consultation" href="/contact#consult" section="products" />
    </section>
    <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
      <SectionIntro eyebrow="Sample" title="Custom interactions" text={resolveSlot('products.sample').description} />
      <div className="mt-6 overflow-hidden rounded-[1.5rem] bg-[#0A0A12]">
        <ClickVideo slot="products.sample" rounded="rounded-none" />
      </div>
    </section>
    <ClosingBand title="See Athena with your own use case" text="Tell us how you deliver training and we will show the part of the suite that fits." section="products" />
  </main>
);

export default Products;
