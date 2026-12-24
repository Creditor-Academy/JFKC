import { Link } from 'react-router-dom';
import { aboutPageSchema } from '../data/schema';
import SEO from '../components/SEO';
import { DarkCta, DarkHero } from '../components/site/DarkPage';

const pillars = [
  ['E-learning', 'Courses, localization, and learning technology. Instructional designers set the goals and sign off the work.', '/elearning-digital-innovation', '/photos/work-learn-1280.webp', 'A person working on a laptop'],
  ['Bookkeeping & CPA', 'Books, filings, and reviews. Specialists check the numbers before anything is treated as final.', '/bookkeeping-accounting-cpa', '/photos/work-books-1280.webp', 'An accountant working at a desk'],
  ['Staffing & Payroll', 'From the job post to the payslip. Recruiters and payroll specialists make the calls.', '/staff-augmentation-payroll', '/photos/work-staff-1280.webp', 'Colleagues in a meeting'],
  ['Digital Marketing & Web', 'A brand, a site, and campaigns. Strategists, designers, and writers set the direction.', '/digital-marketing-web-brand', '/photos/work-brand-1280.webp', 'A team reviewing work together'],
];

const guides = [
  ['Vision', 'Make practical knowledge easier to reach, with AI speeding the production and a person checking the result.'],
  ['Mission', 'Be a reliable partner for learning and for the work that sits beside it: books, hiring, payroll, and marketing.'],
  ['Values', 'Keep promises. Trust, discipline, and integrity are the basis of the relationship.'],
];

export default function About() {
  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO
        title="About JF Knowledge Centre (JFKC) | AI Adoption"
        description="About JF Knowledge Centre (JFKC), an AI adoption and technology company with four pillars: eLearning, bookkeeping, staffing and payroll, digital marketing."
        path="/about"
        jsonLd={aboutPageSchema("About JF Knowledge Centre (JFKC), an AI adoption and technology company with four pillars: eLearning, bookkeeping, staffing and payroll, digital marketing.")}
        breadcrumbLabel="About"
      />
      <DarkHero
        eyebrow="ABOUT"
        title="About JF Knowledge Centre"
        lead="An AI adoption and technology company. Specialists set the direction, AI speeds the work, and a person reviews it."
        image="/photos/hero-team-1280.webp"
        imageAlt="A team working together in an office"
      >
        <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
      </DarkHero>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-semibold">Four pillars</h2>
        <p className="mt-3 max-w-2xl text-white/60">Learning, books, hiring and payroll, and marketing. One partner, with a specialist on each kind of work.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {pillars.map(([title, body, to, image, alt]) => (
            <article key={title} className="overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              <img src={image} alt={alt} width={1280} height={854} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
              <div className="p-5">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{body}</p>
                <Link to={to} className="mt-4 inline-flex text-sm font-semibold text-[#F97316]">See this pillar</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <h2 className="text-3xl font-semibold">How we hold the work</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {guides.map(([title, text]) => (
            <li key={title} className="rounded-2xl border border-white/10 bg-[#111] p-5">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
            </li>
          ))}
        </ul>
      </section>
      <DarkCta title="Work with the team" text="Tell us the learning problem, or the operational one, and we will say which pillar fits." />
    </main>
  );
}
