import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Button from '../components/ui/Button';
import ClosingBand from '../components/ui/ClosingBand';
import CtaBand from '../components/ui/CtaBand';
import VideoSlot from '../components/ui/VideoSlot';
import aboutHeroImg from '../assets/who_we_are.webp';
import aboutTeamImg from '../assets/pillar/the_people_behind_it.webp';
import { seo } from '../data/seo';
import { organizationSchema } from '../data/schema';

const stats = [
  { value: '105+', label: 'Team members' },
  { value: '15+', label: 'Winning awards' },
  { value: '10K+', label: 'Completed projects' },
  { value: '850K+', label: "Client's reviews" },
];

const guides = [
  { title: 'Vision', text: 'To actively elevate the learning process in an ever-evolving eLearning environment, making it universally accessible to the world.' },
  { title: 'Mission', text: 'To become the go-to provider of accessible, impactful eLearning solutions tailored to evolving needs.', dark: true },
  { title: 'Values', text: 'Keeping promises: trust, discipline and integrity in every relationship.' },
];

const About = () => (
  <main className="bg-white">
    <SEO {...seo.about} jsonLd={organizationSchema} />
    <section className="bg-[#0A0A12] pt-24 pb-16 text-white sm:pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-white/70">
            <Link to="/" className="hover:text-white">Home</Link> · About
          </nav>
          <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[#FDBA74] uppercase">About us</p>
          <h1 className="mt-3 text-[2rem] leading-[1.15] font-medium sm:text-[2.7rem] lg:text-[3.125rem] lg:leading-[3.5625rem]">
            About JF Knowledge Centre
          </h1>
          <p className="mt-4 max-w-xl text-[1.03125rem] leading-7 text-white/80">Where creativity meets learning in the digital realm.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact#consult" trackLabel="Work with us" trackSection="about">Work with us →</Button>
            <Button href="/portfolio" variant="ghost" trackLabel="See our portfolio" trackSection="about">See our portfolio</Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl ring-1 ring-white/10">
          <img
            src={aboutHeroImg}
            alt="JFKC team collaborating on an eLearning project"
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
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">Who we are</p>
          <h2 className="mt-2 text-[1.7rem] font-semibold text-[#0A0A12] sm:text-[2.125rem] sm:leading-[2.625rem]">Creativity meets learning in the digital realm</h2>
          <p className="mt-4 text-[1.03125rem] leading-7">
            JF Knowledge Centre (JFKC) crafts engaging learning experiences and high-quality content that empower learners worldwide. Our team of content developers, instructional designers and multimedia experts builds immersive materials for corporate partners, institutions and entrepreneurs.
          </p>
          <p className="mt-4 text-[1.03125rem] leading-7">
            We use the latest technology and proven teaching methods to design interactive modules, captivating videos, gamified quizzes and more, so learners stay engaged and motivated to succeed.
          </p>
        </div>
        <div className="overflow-hidden rounded-3xl border border-[#E2E8F0]">
          <img
            src={aboutTeamImg}
            alt="Instructional designers, multimedia experts and developers at JFKC"
            className="h-64 w-full object-cover"
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <CtaBand text="Meet the team behind your next course." action="Book a free consultation" section="about" />
      </div>
    </section>

    <section className="bg-[#0A0A12] py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.18em] text-[#FDBA74] uppercase">At a glance</p>
        <h2 className="mt-2 text-[1.7rem] font-semibold sm:text-[2.125rem]">JFKC in numbers</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <article key={item.label} className="rounded-2xl bg-white/5 p-5">
              <p className="text-3xl font-semibold text-[#FDBA74]">{item.value}</p>
              <p className="mt-1 text-sm">{item.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <VideoSlot title="Meet the JFKC team (60 s)" note="Founder message plus short clips of the instructional design, multimedia and LMS teams at work in the Seattle office." section="about" />

    <section className="pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-[1.7rem] font-semibold text-[#0A0A12] sm:text-[2.125rem]">Our vision, mission & values</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {guides.map((item) => (
            <article key={item.title} className={`rounded-2xl p-5 ${item.dark ? 'bg-[#0A0A12] text-white' : 'border border-[#E2E8F0]'}`}>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className={`mt-2 text-sm leading-6 ${item.dark ? 'text-white/80' : 'text-[#475569]'}`}>{item.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm">
          <Link to="/career" className="font-semibold text-[#EA580C]">See careers</Link>
        </p>
      </div>
    </section>
    <ClosingBand title="Seeking agile learning solutions for your business?" primary="Talk to our Team" primaryTo="/contact#consult" />
  </main>
);

export default About;
