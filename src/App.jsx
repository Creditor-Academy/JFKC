import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigationType, useParams } from 'react-router-dom';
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
const Blog = lazy(() => import('./pages/Blog'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const Career = lazy(() => import('./pages/Career'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));
const UaeGcc = lazy(() => import('./pages/UaeGcc'));
const PillarPage = lazy(() => import('./pages/PillarPage'));
const ElearningPillar = lazy(() => import('./pages/ElearningPillar'));
const BookkeepingPillar = lazy(() => import('./pages/BookkeepingPillar'));
const StaffingPillar = lazy(() => import('./pages/StaffingPillar'));
const MarketingPillar = lazy(() => import('./pages/MarketingPillar'));
const BookkeepingCountry = lazy(() => import('./pages/BookkeepingCountry'));

const E = '/elearning-digital-innovation';
const BOOKS = '/bookkeeping-accounting-cpa';
const STAFF = '/staff-augmentation-payroll';
const BRAND = '/digital-marketing-web-brand';

// The server config 301s these too. They stay here so an old link still opens
// the right page when the server sends the app shell instead.
const PAGE_REDIRECTS = {
  '/products': E,
  '/training-modules': E,
  '/training-delivery': E,
  '/immersive-learning': E,
  '/learning-technology': E,
  '/product_detail/*': E,
  '/training_module_detail/*': E,
  '/training_delivery_detail/*': E,
  '/immersive_learning_detail/*': E,
  '/Learning_technologies/detail/*': E,
  '/service_detail/*': '/services',
  '/samplevideos_detail/*': '/elearning-portfolio',
  '/about-us': '/about',
  '/contact-us': '/contact',
  '/about-us-menu/*': '/about',
  '/term_conditions/*': '/terms',
  '/careers/*': '/career',
};

const SERVICE_REDIRECTS = {
  'content-design': E,
  'data-translation-localization': E,
  'elearning-digital-innovation': E,
  'it-assets-amc': '/',
  'cpa-bookkeeping': BOOKS,
  'recruitment-staffing': STAFF,
  'digital-marketing': BRAND,
  // Older /services/<slug> pages from the September 2026 site.
  'e-learning': E,
  'mobile-optimization': E,
  'learning-strategy': E,
  'learning-consultancy': E,
  'leadership-courses': E,
  'sales-enablers': E,
  'service-execution': E,
  'blended-product-training': E,
  'gamification-ar-vr-ilt': E,
  'micro-learning-nuggets': E,
  'data-annotation-services': E,
  'localization-services': E,
  'vilt': E,
  'content-creation-instructional-design': E,
  'staffing-and-augmentation': STAFF,
  'staffing-and-recruitment': STAFF,
  'cpa-services': BOOKS,
  'digital-marketing-services': BRAND,
  'it-assets': '/',
};

function RedirectTo({ to }) {
  const { search, hash } = useLocation();
  return <Navigate to={`${to}${search}${hash}`} replace />;
}

function ServiceRedirect() {
  const { slug } = useParams();
  const to = SERVICE_REDIRECTS[slug];
  if (!to) return <NotFound />;
  return <RedirectTo to={to} />;
}

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'auto';
    }
  }, []);

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      let attempts = 0;
      let timer = 0;
      const scrollToTarget = () => {
        const target = document.getElementById(id);
        if (!target) return false;
        target.scrollIntoView({ behavior: 'smooth' });
        return true;
      };
      if (scrollToTarget()) return undefined;
      const tick = () => {
        attempts += 1;
        if (scrollToTarget() || attempts >= 12) return;
        timer = window.setTimeout(tick, 100);
      };
      timer = window.setTimeout(tick, 100);
      return () => window.clearTimeout(timer);
    }

    if (navigationType === 'POP') return undefined;

    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    const raf = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash, navigationType]);

  return null;
};

export function AppShell() {
  return (
    <AssistantProvider>
      <ScrollToTop />
      <Navbar />
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#0B0B0C]" role="status" aria-live="polite">
            <span className="sr-only">Loading page</span>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/elearning-digital-innovation" element={<ElearningPillar />} />
          <Route path="/bookkeeping-accounting-cpa" element={<BookkeepingPillar />} />
          <Route path="/bookkeeping-services-uae" element={<BookkeepingCountry country="uae" />} />
          <Route path="/bookkeeping-services-us" element={<BookkeepingCountry country="us" />} />
          <Route path="/bookkeeping-services-uk" element={<BookkeepingCountry country="uk" />} />
          <Route path="/staff-augmentation-payroll" element={<StaffingPillar />} />
          <Route path="/digital-marketing-web-brand" element={<MarketingPillar />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/career" element={<Career />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/uae-gcc" element={<UaeGcc />} />
          <Route path="/elearning-portfolio" element={<Portfolio />} />
          <Route path="/portfolio" element={<RedirectTo to="/elearning-portfolio" />} />
          <Route path="/portfolio/:slug" element={<IndustryDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceRedirect />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          {Object.entries(PAGE_REDIRECTS).map(([from, to]) => (
            <Route key={from} path={from} element={<RedirectTo to={to} />} />
          ))}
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
