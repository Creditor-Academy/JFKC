import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { DarkHero } from '../components/site/DarkPage';

const restrictions = [
  'Publishing any Website material in any media;',
  'Selling, sublicensing and/or otherwise commercializing any Website material;',
  'Publicly performing and/or showing any Website material;',
  'Using this Website in any way that is, or may be, damaging to this Website;',
];

export default function Terms() {
  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO {...seo.terms} />
      <DarkHero
        eyebrow="TERMS"
        title="Terms and conditions"
        lead="The rules for using this website."
        image="/photos/staff-talk-1280.webp"
        imageAlt="Two colleagues talking"
      />
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="space-y-5 text-base leading-relaxed text-white/70">
          <p>Before embarking on a learning journey with JF Knowledge Centre, familiarize yourself with our Terms &amp; Conditions.</p>
          <p>These guidelines ensure a seamless partnership, covering everything from access to our learning platform to the usage of customized content.</p>
          <p>We believe in transparent and fair interactions, and our terms are crafted to provide a clear understanding of the responsibilities and benefits associated with collaborating with us.</p>
        </div>
        <div className="mt-12 space-y-10">
          <article>
            <h2 className="text-xl font-semibold">Intellectual Property Rights</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">Other than content you own, which you may have opted to include on this Website, under these Terms, JF Knowledge Centre Pvt. Ltd. and/or its licensors own all rights to the intellectual property and material contained in this Website, and all such rights are reserved. You are granted a limited license only, subject to the restrictions provided in these Terms, for purposes of viewing the material contained on this Website.</p>
          </article>
          <article>
            <h2 className="text-xl font-semibold">Restrictions</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">You are expressly and emphatically restricted from all of the following:</p>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-white/70">
              {restrictions.map((item) => <li key={item}>{item}</li>)}
            </ol>
          </article>
          <article>
            <h2 className="text-xl font-semibold">Variation of Terms</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">JF Knowledge Centre Pvt. Ltd is permitted to revise these Terms at any time as it sees fit, and by using this Website you are expected to review such Terms on a regular basis to ensure you understand all terms and conditions governing use of this Website.</p>
          </article>
          <article>
            <h2 className="text-xl font-semibold">Governing Law &amp; Jurisdiction</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">These Terms will be governed by and construed in accordance with the laws of the State of Delhi, and you submit to the non-exclusive jurisdiction of the state and federal courts located in Delhi for the resolution of any disputes.</p>
          </article>
        </div>
        <p className="mt-12 text-sm text-white/60">
          Need clarity on these terms? <Link to="/contact" className="font-semibold text-[#F97316]">Contact us</Link>.
        </p>
      </section>
    </main>
  );
}
