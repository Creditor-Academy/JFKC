import OfferingPage from '../components/site/OfferingPage';
import { deliveryTopics, offeringFaqs } from '../data/topics';

const TrainingDelivery = () => (
  <OfferingPage
    seoKey="training-delivery"
    eyebrow="Training Delivery"
    title={<>Training Delivery: VILT, ILT and <span className="text-[#F97316]">Blended Learning</span></>}
    lead="Delivery for virtual classrooms, in-person sessions, online courses, mobile and blended programmes."
    topics={deliveryTopics}
    auditTitle="Free AI Training Delivery Audit"
    auditText="A no-obligation look at how programmes are delivered today, and which mix of live and digital fits the audience."
    faqs={offeringFaqs('training delivery')}
  />
);

export default TrainingDelivery;
