import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { resolveSlot } from '../data/sampleVideos';
import { videoObjectSchema } from '../data/schema';
import { ClickVideo } from '../components/media/VideoSlot';
import { ClosingBand, SectionIntro } from '../components/site/Blocks';
import { PageHero } from '../components/site/PageHero';

const highlights = [
  ['Shape learning', 'Work on courses, classrooms and digital programmes that people are expected to use.'],
  ['Empower enterprises', 'Support teams in the industries we already publish on this site.'],
  ['Make real impact', 'See a module through design, build and delivery.'],
  ['Join a creative team', 'Instructional design, development and multimedia sit on the same briefs.'],
];

const Career = () => (
  <main className="bg-[#f6f7f9]">
    <SEO {...seo.career} jsonLd={videoObjectSchema(resolveSlot('career.hero'))} />
    <PageHero
      eyebrow="Careers"
      title={<>Careers at <span className="text-[#F97316]">JF Knowledge Centre</span></>}
      lead="We hire for instructional design, eLearning development, multimedia and learning technology. Open roles are confirmed with the team. This page does not list vacancies that have not been published."
      slot="career.hero"
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Careers' }]}
      primary={{ label: 'Talk to us about roles', href: '/contact#consult', event: 'cta_click', params: { label: 'Careers enquiry', section: 'career' } }}
    />
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionIntro eyebrow="The work" title="What you would be part of" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map(([title, text]) => (
          <article key={title} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
            <h2 className="text-lg font-semibold text-[#0A0A12]">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">{text}</p>
          </article>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-[#475569]">
        There is no public vacancy list on this page yet. [to confirm: open roles] Send a note through the contact form and say the kind of work you do.
      </p>
    </section>
    <section className="mx-auto max-w-3xl px-4 pb-14 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[1.5rem] bg-[#0A0A12]">
        <ClickVideo slot="career.sample" rounded="rounded-none" />
      </div>
    </section>
    <ClosingBand title="Introduce yourself" text="Use the contact form. Tell us the role you want and where you are based." section="career" />
  </main>
);

export default Career;
