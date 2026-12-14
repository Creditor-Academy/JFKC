import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { DarkHero } from '../components/site/DarkPage';

export default function Privacy() {
  return (
    <main className="bg-[#0B0B0C] text-white">
      <SEO {...seo.privacy} />
      <DarkHero
        eyebrow="PRIVACY"
        title="Privacy policy"
        lead="How JF Knowledge Centre handles personal information."
        image="/photos/acct-statement-1280.webp"
        imageAlt="Documents on a desk"
      />
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="space-y-5 text-base leading-relaxed text-white/70">
          <p>At JF Knowledge Centre, we understand the importance of data security. Our Privacy Policy is designed to reassure our clients that we adhere to the highest standards of data protection.</p>
          <p>Learn how we handle and safeguard sensitive information, ensuring a secure and trustworthy learning environment for your organization or institution.</p>
        </div>
        <p className="mt-10 text-sm text-white/60">
          Questions about our privacy practices? <Link to="/contact" className="font-semibold text-[#F97316]">Contact us</Link>.
        </p>
      </section>
    </main>
  );
}
