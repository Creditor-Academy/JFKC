import { Link } from 'react-router-dom';
import { blogs } from '../data/blogs';
import SEO from '../components/SEO';
import { DarkCta, DarkHero } from '../components/site/DarkPage';

export default function Blog() {
  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO
        title="Journal | Learning, Finance, Staffing and Marketing | JFKC"
        description="Notes from JF Knowledge Centre on eLearning, bookkeeping and CPA services, staffing and digital marketing. Read the latest posts."
        path="/blog"
        breadcrumbLabel="Blog"
      />
      <DarkHero
        eyebrow="JOURNAL"
        title="Notes from the four pillars"
        lead="Writing on learning, bookkeeping, staffing, and marketing."
        image="/photos/work-learn-1280.webp"
        imageAlt="A person working on a laptop"
      />
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-8 sm:px-6 md:grid-cols-2">
        {blogs.map((post) => (
          <Link key={post.slug} to={`/blog/${post.slug}`} className="overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
            <img src={post.image} alt="" className="aspect-[16/10] w-full object-cover" />
            <div className="p-5">
              <p className="text-xs font-semibold tracking-wide text-[#F97316] uppercase">{post.category}</p>
              <h2 className="mt-2 text-xl font-semibold">{post.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{post.excerpt}</p>
              <p className="mt-4 text-xs font-medium text-white/50">{post.date} · {post.readTime}</p>
            </div>
          </Link>
        ))}
      </section>
      <DarkCta title="Talk through a brief" text="Tell us what you are trying to teach, close, hire, or launch." />
    </main>
  );
}
