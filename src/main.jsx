import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')

const preloadRoute = () => {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  if (path === '/') return import('./pages/Home.jsx')
  if (path === '/elearning-digital-innovation') return import('./pages/ElearningPillar.jsx')
  if (path === '/bookkeeping-accounting-cpa') return import('./pages/BookkeepingPillar.jsx')
  if (path === '/bookkeeping-services-uae' || path === '/bookkeeping-services-us' || path === '/bookkeeping-services-uk') {
    return import('./pages/BookkeepingCountry.jsx')
  }
  if (path === '/staff-augmentation-payroll') return import('./pages/StaffingPillar.jsx')
  if (path === '/digital-marketing-web-brand') return import('./pages/MarketingPillar.jsx')
  if (path === '/uae-gcc') return import('./pages/UaeGcc.jsx')
  if (path === '/about') return import('./pages/About.jsx')
  if (path === '/contact' || path === '/contact-us') return import('./pages/Contact.jsx')
  if (path === '/career' || path === '/careers' || path.startsWith('/careers/')) return import('./pages/Career.jsx')
  if (path === '/privacy') return import('./pages/Privacy.jsx')
  if (path === '/terms' || path === '/term_conditions' || path.startsWith('/term_conditions/')) return import('./pages/Terms.jsx')
  if (path === '/services' || path.startsWith('/service_detail/')) return import('./pages/Services.jsx')
  if (path.startsWith('/services/')) {
    const slug = path.slice('/services/'.length)
    if (slug === 'it-assets-amc') return import('./pages/Home.jsx')
    if (slug === 'cpa-bookkeeping') return import('./pages/BookkeepingPillar.jsx')
    if (slug === 'recruitment-staffing') return import('./pages/StaffingPillar.jsx')
    if (slug === 'digital-marketing') return import('./pages/MarketingPillar.jsx')
    if (slug === 'content-design' || slug === 'data-translation-localization' || slug === 'elearning-digital-innovation') {
      return import('./pages/ElearningPillar.jsx')
    }
    return import('./pages/NotFound.jsx')
  }
  if (path === '/products' || path === '/training-modules' || path === '/training-delivery' || path === '/immersive-learning' || path === '/learning-technology' || path.startsWith('/product_detail/') || path.startsWith('/training_module_detail/') || path.startsWith('/training_delivery_detail/') || path.startsWith('/immersive_learning_detail/') || path.startsWith('/Learning_technologies/detail/')) {
    return import('./pages/ElearningPillar.jsx')
  }
  if (path === '/about-us' || path.startsWith('/about-us-menu/')) return import('./pages/About.jsx')
  if (path === '/elearning-portfolio' || path === '/portfolio' || path.startsWith('/samplevideos_detail/')) return import('./pages/Portfolio.jsx')
  if (path.startsWith('/portfolio/')) return import('./pages/IndustryDetail.jsx')
  if (path === '/blog') return import('./pages/Blog.jsx')
  if (path.startsWith('/blog/')) return import('./pages/BlogDetail.jsx')
  return import('./pages/NotFound.jsx')
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Prerendered HTML is hydrated only when it was rendered for the URL being viewed.
// If the server sends another page's HTML (for example the home page as a fallback for a
// route that has no prerendered file, or 404.html), hydrating it throws React error #418,
// so the app renders on the client instead.
const normalizePath = (value) => {
  let path = value || '/'
  try { path = decodeURI(path) } catch { /* keep the raw path */ }
  return path.replace(/\/+$/, '') || '/'
}

const canHydrate = () => {
  if (!root || root.childElementCount === 0) return false
  const route = root.getAttribute('data-prerender-route')
  if (!route || route === '*') return false
  return normalizePath(route) === normalizePath(window.location.pathname)
}

// React adds the page's own title, canonical, and meta tags to <head>, but it does not remove
// the ones that came with another page's HTML. Left in place, the page would have two canonicals
// and the first would point at the wrong URL. Verification, viewport, and font tags stay.
const OTHER_PAGE_HEAD = [
  'title',
  'link[rel="canonical"]',
  'meta[name="description"]',
  'meta[name="robots"]',
  'meta[name^="twitter:"]',
  'meta[property^="og:"]',
  'script[type="application/ld+json"]',
].join(',')

const start = () => {
  if (canHydrate()) {
    hydrateRoot(root, app)
    return
  }
  document.head.querySelectorAll(OTHER_PAGE_HEAD).forEach((node) => node.remove())
  createRoot(root).render(app)
}

preloadRoute().then(start, start)
