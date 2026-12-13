import OfferingPage from '../components/site/OfferingPage';
import { offeringFaqs, technologyTopics } from '../data/topics';

const LearningTechnology = () => (
  <OfferingPage
    seoKey="learning-technology"
    eyebrow="Learning Technology"
    title={<>LMS and Learning <span className="text-[#F97316]">Technology Solutions</span></>}
    lead="LMS and LXP work, learning portals, interactive video and migrations, including Athena, our own learning platform."
    topics={technologyTopics}
    auditTitle="Free AI Learning Technology Audit"
    auditText="A no-obligation look at the platform, the content stuck on it, and what is worth changing first."
    faqs={offeringFaqs('learning technology')}
  />
);

export default LearningTechnology;
