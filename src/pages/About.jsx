import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { resolveSlot } from '../data/sampleVideos';
import { videoObjectSchema } from '../data/schema';
import { ClickVideo, PosterStill } from '../components/media/VideoSlot';
import { ClosingBand, SectionIntro } from '../components/site/Blocks';
import { PageHero } from '../components/site/PageHero';
import { offices } from '../data/site';

const guides = [
  ['home.vision', 'Vision', 'Our vision is to elevate learning in a changing e-learning environment and make practical knowledge easier to reach.'],
  ['home.mission', 'Mission', 'Our mission is to be a reliable provider of eLearning, and of the services that sit around a learning programme.'],
  ['home.values', 'Values', 'Keeping promises is the basis of the relationship: trust, discipline and integrity.'],
];

const About = () => (
  <main className="bg-[#f6f7f9]">
    <SEO {...seo.about} jsonLd={videoObjectSchema(resolveSlot('about.hero'))} />
    <PageHero
      eyebrow="About us"
      title={<>About <span className="text-[#F97316]">JF Knowledge Centre</span></>}
      lead="JF Knowledge Centre designs custom eLearning, instructional design, immersive learning and learning technology for enterprise teams, with offices in New Delhi and Seattle."
      slot="about.hero"
      crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      primary={{ label: 'Talk to our Team', href: '/contact#consult', event: 'talk_to_team_click', params: { section: 'about' } }}
      secondary={{ label: 'See the work', href: '/portfolio', params: { label: 'See the work', section: 'about' } }}
    />
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionIntro eyebrow="Who we are" title="A learning company with a wider bench" />
      <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-[#475569]">
        <p>
          We design and build learning that people can finish and use: instructor-led, virtual and digital. Athena, our LMS, is part of that work. So are recruitment, IT asset support, bookkeeping, localization and digital marketing when a client wants one partner rather than five.
        </p>
        <p>
          Client logos, testimonials and case-study figures are not published here until they are approved. [to confirm: approved client logos and quotes]
        </p>
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {guides.map(([slot, title, text]) => (
          <article key={title} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
            <PosterStill slot={slot} />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-[#0A0A12]">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
    <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-14 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div>
        <SectionIntro eyebrow="Offices" title="New Delhi and Seattle" />
        <p className="mt-4 text-sm leading-relaxed text-[#475569]">{offices.india.lines.join(', ')}. {offices.india.hoursNote}.</p>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">{offices.us.lines.join(', ')}. {offices.us.hoursNote}.</p>
        <p className="mt-4 text-sm">
          <Link to="/contact" className="font-semibold text-[#F97316]">Contact the team</Link>
        </p>
      </div>
      <div className="overflow-hidden rounded-[1.5rem] bg-[#0A0A12]">
        <ClickVideo slot="about.sample" rounded="rounded-none" />
      </div>
    </section>
    <ClosingBand title="Work with the team" text="Tell us the learning problem, or the operational one, and we will say which service fits." section="about" />
  </main>
);

export default About;
