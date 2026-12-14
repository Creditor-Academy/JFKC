import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ActionDock } from './components/site/ActionDock';
import { AssistantProvider } from './components/site/AssistantContext';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const IndustryDetail = lazy(() => import('./pages/IndustryDetail'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Products = lazy(() => import('./pages/Products'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const TrainingModules = lazy(() => import('./pages/TrainingModules'));
const TrainingDelivery = lazy(() => import('./pages/TrainingDelivery'));
const ImmersiveLearning = lazy(() => import('./pages/ImmersiveLearning'));
const LearningTechnology = lazy(() => import('./pages/LearningTechnology'));
const Career = lazy(() => import('./pages/Career'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Ai = lazy(() => import('./pages/Ai'));
const PillarPage = lazy(() => import('./pages/PillarPage'));
const ElearningPillar = lazy(() => import('./pages/ElearningPillar'));
const BookkeepingPillar = lazy(() => import('./pages/BookkeepingPillar'));
const StaffingPillar = lazy(() => import('./pages/StaffingPillar'));
const MarketingPillar = lazy(() => import('./pages/MarketingPillar'));

export function AppShell() {
  return (
    <AssistantProvider>
      <Navbar />
      <Suspense
        fallback={
          <div className="min-h-[50vh]" role="status" aria-live="polite">
            <span className="sr-only">Loading page</span>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/elearning-digital-innovation" element={<ElearningPillar />} />
          <Route path="/bookkeeping-accounting-cpa" element={<BookkeepingPillar />} />
          <Route path="/staff-augmentation-payroll" element={<StaffingPillar />} />
          <Route path="/digital-marketing-web-brand" element={<MarketingPillar />} />
          <Route path="/about" element={<About />} />
          <Route path="/ai" element={<Ai />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/career" element={<Career />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:slug" element={<IndustryDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/training-modules" element={<TrainingModules />} />
          <Route path="/training-delivery" element={<TrainingDelivery />} />
          <Route path="/immersive-learning" element={<ImmersiveLearning />} />
          <Route path="/learning-technology" element={<LearningTechnology />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
      <ActionDock />
    </AssistantProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
