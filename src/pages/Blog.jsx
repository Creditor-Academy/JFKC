import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { blogs } from '../data/blogs';
import { seo } from '../data/seo';
import SEO from '../components/SEO';
import { DarkCta, DarkHero } from '../components/site/DarkPage';

export default function Blog() {
  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO {...seo.blog} breadcrumbLabel="Blog" />
      <DarkHero
        eyebrow="JOURNAL"
        title="Notes from the four pillars"
        lead="Writing on learning, bookkeeping, staffing, and marketing."
        image="/photos/work-learn-1280.webp"
        imageAlt="A person working on a laptop"
      />
      <section aria-label="Blog articles" className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2">
        {blogs.map((post) => (
          <article
            key={post.slug}
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#111] transition-colors hover:border-[#F97316]/60"
          >
            <Link to={`/blog/${post.slug}`} className="group flex h-full flex-col">
              <img
                src={post.image}
                alt={post.imageAlt || post.title}
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold tracking-wide text-[#F97316] uppercase">{post.category}</p>
                <h2 className="mt-2 text-xl font-semibold text-white transition-colors group-hover:text-[#FDBA74]">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{post.excerpt}</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                  <p className="text-xs font-medium text-white/50">
                    {post.date} · {post.readTime}
                  </p>
                  <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white transition-colors group-hover:bg-[#EA580C]">
                    Read More
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </section>
      <DarkCta title="Talk through a brief" text="Tell us what you are trying to teach, close, hire, or launch." />
    </main>
  );
}
