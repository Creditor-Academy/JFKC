import { email } from '../data/site';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { DarkCta, DarkHero } from '../components/site/DarkPage';

const highlights = [
  ['E-learning', 'Courses, classrooms, and digital programs that people are expected to use.', '/photos/work-learn-1280.webp', 'A person working on a laptop'],
  ['Bookkeeping', 'Books, filings, and the reviews that sit beside them.', '/photos/work-books-1280.webp', 'An accountant at a desk'],
  ['Staffing and payroll', 'Hiring briefs, onboarding, and pay runs.', '/photos/work-staff-1280.webp', 'Colleagues in a meeting'],
  ['Marketing and web', 'Sites, campaigns, and brand work.', '/photos/work-brand-1280.webp', 'A team reviewing work'],
];

export default function Career() {
  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO {...seo.career} />
      <DarkHero
        eyebrow="CAREERS"
        title="Careers at JF Knowledge Centre"
        lead="No open roles right now. Send a CV and we will be in touch."
        image="/photos/staff-group-1280.webp"
        imageAlt="A group working around a table"
      >
        <a href={`mailto:${email}`} className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Send your CV</a>
      </DarkHero>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-semibold">What you would be part of</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {highlights.map(([title, text, image, alt]) => (
            <article key={title} className="overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
              <img src={image} alt={alt} width={1280} height={854} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
              <div className="p-5">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-white/70">
          Email <a className="font-semibold text-[#F97316]" href={`mailto:${email}`}>{email}</a>.
        </p>
      </section>
      <DarkCta title="Send us your CV" text="No open roles right now. We will write back when there is a fit." />
    </main>
  );
}
