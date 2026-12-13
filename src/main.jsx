import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')

const preloadRoute = () => {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  if (path === '/') return import('./pages/Home.jsx')
  if (path === '/about') return import('./pages/About.jsx')
  if (path === '/contact') return import('./pages/Contact.jsx')
  if (path === '/career') return import('./pages/Career.jsx')
  if (path === '/privacy') return import('./pages/Privacy.jsx')
  if (path === '/terms') return import('./pages/Terms.jsx')
  if (path === '/services') return import('./pages/Services.jsx')
  if (path.startsWith('/services/')) return import('./pages/ServiceDetail.jsx')
  if (path === '/products') return import('./pages/Products.jsx')
  if (path === '/portfolio') return import('./pages/Portfolio.jsx')
  if (path.startsWith('/portfolio/')) return import('./pages/IndustryDetail.jsx')
  if (path === '/blog') return import('./pages/Blog.jsx')
  if (path.startsWith('/blog/')) return import('./pages/BlogDetail.jsx')
  if (path === '/training-modules') return import('./pages/TrainingModules.jsx')
  if (path === '/training-delivery') return import('./pages/TrainingDelivery.jsx')
  if (path === '/immersive-learning') return import('./pages/ImmersiveLearning.jsx')
  if (path === '/learning-technology') return import('./pages/LearningTechnology.jsx')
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
