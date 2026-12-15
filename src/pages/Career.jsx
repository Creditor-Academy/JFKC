import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Button from '../components/ui/Button';
import ClosingBand from '../components/ui/ClosingBand';
import careerHeroImg from '../assets/service/service-recruitment.avif';
import { EMAIL, PHONE_IN, PHONE_US } from '../data/site';
import { seo } from '../data/seo';

const reasons = [
  { title: 'Shape learning', text: 'Build experiences that change how people grow at work and in education.' },
  { title: 'Empower enterprises', text: 'Help organisations move forward on their digital transformation journey.' },
  { title: 'Make real impact', text: 'Bring your skills and enthusiasm to solutions that empower learners.' },
  { title: 'Join a creative team', text: 'Work with designers, developers and learning experts at JFKC.' },
];

const Career = () => (
  <main className="bg-white">
    <SEO {...seo.career} />
    <section className="bg-[#0A0A12] pt-24 pb-16 text-white sm:pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-white/70">
            <Link to="/" className="hover:text-white">Home</Link> · Careers
          </nav>
          <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[#FDBA74] uppercase">Careers</p>
          <h1 className="mt-3 text-[2rem] leading-[1.15] font-medium sm:text-[2.7rem] lg:text-[3.125rem] lg:leading-[3.5625rem]">
            Careers at JF Knowledge Centre
          </h1>
          <p className="mt-4 max-w-xl text-[1.03125rem] leading-7 text-white/80">
            Passionate about shaping the future of learning? Explore career opportunities at JFKC.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="#roles" trackLabel="See open roles" trackSection="career">See open roles →</Button>
            <Button href={`mailto:${EMAIL}`} variant="ghost" trackLabel="Send your CV" trackSection="career">Send your CV</Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl ring-1 ring-white/10">
          <img
            src={careerHeroImg}
            alt="JFKC team collaborating"
            className="h-64 w-full object-cover"
            width={640}
            height={360}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>

    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">Why join JFKC</p>
        <h2 className="mt-2 text-[1.7rem] font-semibold sm:text-[2.125rem]">What you’ll be part of</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {reasons.map((item) => (
            <article key={item.title} className="rounded-2xl border border-[#E2E8F0] p-5">
              <h3 className="text-[17px] font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#475569]">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section id="roles" className="bg-[#FFF7ED] py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-[1.7rem] font-semibold sm:text-[2.125rem]">Open roles</h2>
        <p className="mt-4 rounded-2xl border border-[#FDBA74]/60 bg-white p-5 text-sm leading-6 text-[#0A0A12]">
          No openings at the moment. Check back soon for future opportunities, or send us your CV if you’d like to be considered for upcoming roles.
        </p>
        <p className="mt-4 text-sm text-[#475569]">
          You can write to <a className="font-semibold text-[#EA580C]" href={`mailto:${EMAIL}`}>{EMAIL}</a>, call {PHONE_IN.display} or {PHONE_US.display}.
        </p>
      </div>
    </section>
    <ClosingBand title="Don’t see your role? Get in touch." primary="Get in touch" primaryTo="/contact" />
  </main>
);

export default Career;
