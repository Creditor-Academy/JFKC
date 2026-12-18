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
  if (path === '/about') return import('./pages/About.jsx')
  if (path === '/contact') return import('./pages/Contact.jsx')
  if (path === '/career') return import('./pages/Career.jsx')
  if (path === '/privacy') return import('./pages/Privacy.jsx')
  if (path === '/terms') return import('./pages/Terms.jsx')
  if (path === '/services') return import('./pages/Services.jsx')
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
  if (path === '/products' || path === '/training-modules' || path === '/training-delivery' || path === '/immersive-learning' || path === '/learning-technology' || path.startsWith('/product_detail/')) {
    return import('./pages/ElearningPillar.jsx')
  }
  if (path === '/elearning-portfolio' || path === '/portfolio') return import('./pages/Portfolio.jsx')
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

const start = () => {
  if (root && root.childElementCount > 0) hydrateRoot(root, app)
  else createRoot(root).render(app)
}

preloadRoute().then(start, start)
