import { services } from '../data/services';
import { serviceNavLabel, serviceOrder } from '../data/site';
import SEO from '../components/SEO';
import { seo } from '../data/seo';
import { LeadForm } from '../components/site/Blocks';
import { PageHero } from '../components/site/PageHero';

const ordered = serviceOrder.map((slug) => services.find((item) => item.slug === slug)).filter(Boolean);
const formOptions = [...ordered.map((item) => serviceNavLabel(item)), 'Free AI Audit for your organisation', 'Careers'];

const Contact = () => (
  <main className="bg-[#f6f7f9]">
    <SEO {...seo.contact} />
    <PageHero
      eyebrow="Contact"
      title={<>Contact <span className="text-[#F97316]">JF Knowledge Centre</span></>}
      lead="Share a short brief. We reply within 1 business day. This is not a call centre."
      slot="contact.hero"
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      primary={{ label: 'Go to the form', href: '#consult', params: { label: 'Go to the form', section: 'contact' } }}
    />
    <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
      <p className="max-w-2xl text-sm text-[#475569]">Phone numbers and the India and United States offices are in the footer.</p>
    </section>
    <LeadForm
      title="Send a brief"
        points={['Name, phone, email and company', 'Tell us the service', 'We reply within 1 business day.']}
      serviceOptions={formOptions}
      defaultService="eLearning / any service"
      section="contact"
    />
  </main>
);

export default Contact;
