import OfferingPage from '../components/site/OfferingPage';
import { immersiveTopics, offeringFaqs } from '../data/topics';

const ImmersiveLearning = () => (
  <OfferingPage
    seoKey="immersive-learning"
    eyebrow="Immersive Learning"
    title={<>Immersive Learning <span className="text-[#F97316]">Solutions</span></>}
    lead="Gamification, scenarios, branching stories, video and VR or AR practice, built so people can apply a skill, not only recognise it."
    topics={immersiveTopics}
    auditTitle="Free AI Immersive Learning Audit"
    auditText="A no-obligation look at where practice, scenarios or games would do more than another page of content."
    faqs={offeringFaqs('immersive learning')}
  />
);

export default ImmersiveLearning;
