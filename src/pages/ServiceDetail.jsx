import { Navigate, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import ServicePage from '../components/ServicePage';
import { getServicePage } from '../data/servicePages';
import { getServiceSeo } from '../data/seo';
import { faqSchema, serviceSchema } from '../data/schema';

const ServiceDetail = () => {
  const { slug } = useParams();
  const page = getServicePage(slug);
  if (!page) return <Navigate to="/services" replace />;

  const seo = getServiceSeo(slug);
  const schemaService = serviceSchema({
    name: page.name,
    headline: page.h1,
    intro: page.overview,
    text: page.hero,
    slug: page.slug,
  });

  return (
    <>
      <SEO {...seo} breadcrumbLabel={page.name} jsonLd={[schemaService, faqSchema(page.faqs)]} />
      <ServicePage page={page} />
    </>
  );
};

export default ServiceDetail;
