import OfferingPage from '../components/site/OfferingPage';
import { moduleTopics, offeringFaqs } from '../data/topics';

const TrainingModules = () => (
  <OfferingPage
    seoKey="training-modules"
    eyebrow="Training Modules"
    title={<>Corporate <span className="text-[#F97316]">Training Modules</span></>}
    lead="Ready themes and custom modules for onboarding, leadership, compliance, product, soft skills and authoring tools."
    topics={moduleTopics}
    auditTitle="Free AI Training Module Audit"
    auditText="A no-obligation look at which modules you need, which you can adapt, and which should be built for your context."
    faqs={offeringFaqs('training modules')}
  />
);

export default TrainingModules;
