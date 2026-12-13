import { Link } from 'react-router-dom';
import { blogs } from '../data/blogs';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { resolveSlot } from '../data/sampleVideos';
import { videoObjectSchema } from '../data/schema';
import { PosterStill } from '../components/media/VideoSlot';
import { PageHero } from '../components/site/PageHero';

const Blog = () => (
  <main className="bg-[#f6f7f9]">
    <SEO {...seo.blog} jsonLd={videoObjectSchema(resolveSlot('blog.hero'))} />
    <PageHero
      eyebrow="Journal"
      title={<>The JFKC <span className="text-[#F97316]">Journal</span></>}
      lead="Notes on learning design, delivery and bookkeeping, written for teams who need training people finish and use."
      slot="blog.hero"
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
      primary={{ label: 'Talk to our Team', href: '/contact#consult', event: 'talk_to_team_click', params: { section: 'blog' } }}
    />
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8">
      {blogs.map((post) => (
        <Link key={post.slug} to={`/blog/${post.slug}`} className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
          <PosterStill slot={`blog.card.${post.slug}`} />
          <div className="p-5">
            <p className="text-xs font-semibold tracking-wide text-[#F97316] uppercase">{post.category}</p>
            <h2 className="mt-2 text-xl font-semibold text-[#0A0A12]">{post.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">{post.excerpt}</p>
            <p className="mt-4 text-xs font-medium text-[#475569]">{post.date} · {post.readTime}</p>
          </div>
        </Link>
      ))}
    </section>
  </main>
);

export default Blog;
