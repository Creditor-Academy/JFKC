import { Link } from 'react-router-dom';
import logo from '../assets/logo.webp';
import { ADDRESS_IN, ADDRESS_US, EMAIL, PHONE_IN, PHONE_US, serviceLinks, solutionLinks } from '../data/site';
import { track } from '../lib/track';
import ConfirmNote from './ui/ConfirmNote';

const company = [
  ...solutionLinks.filter((item) => item.to !== '/products'),
  { to: '/about', label: 'About' },
  { to: '/career', label: 'Careers' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/blog', label: 'Blog' },
];

const Footer = () => (
  <footer className="bg-[#0A0A12] text-white">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
      <div>
        <div className="inline-flex rounded-lg bg-white px-2.5 py-2">
          <img src={logo} alt="JF Knowledge Centre" className="h-9 w-auto" width="150" height="36" />
        </div>
        <p className="mt-4 text-sm font-semibold">Your reliable knowledge partner.</p>
        <p className="mt-2 max-w-xs text-sm leading-6 text-white/70">
          We empower enterprises in their digital transformation journey through the transformative power of knowledge.
        </p>
      </div>
      <div>
        <p className="text-sm font-bold tracking-wide text-[#FDBA74] uppercase">Services</p>
        <ul className="mt-3 space-y-2 text-sm">
          {serviceLinks.map((item) => (
            <li key={item.slug}>
              <Link to={`/services/${item.slug}`} className="text-white/80 hover:text-white">
                {item.footer}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="text-sm font-bold tracking-wide text-[#FDBA74] uppercase">Solutions & company</p>
        <ul className="mt-3 space-y-2 text-sm">
          {company.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="text-white/80 hover:text-white">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="text-sm font-bold tracking-wide text-[#FDBA74] uppercase">Offices</p>
        <p className="mt-3 text-sm leading-6 text-white/80">
          <span className="font-semibold text-white">India:</span> {ADDRESS_IN.lines}
        </p>
        <p className="mt-2 text-sm leading-6 text-white/80">
          <span className="font-semibold text-white">USA:</span> {ADDRESS_US.lines}
        </p>
        <p className="mt-3 text-sm">
          <a href={`tel:${PHONE_IN.tel}`} className="hover:text-[#FDBA74]" onClick={() => track('phone_click', { tel: PHONE_IN.tel, section: 'footer' })}>
            India & WhatsApp {PHONE_IN.display}
          </a>
        </p>
        <p className="mt-1 text-sm">
          <a href={`tel:${PHONE_US.tel}`} className="hover:text-[#FDBA74]" onClick={() => track('phone_click', { tel: PHONE_US.tel, section: 'footer' })}>
            US {PHONE_US.display}
          </a>
        </p>
        <p className="mt-1 text-sm">
          <a href={`mailto:${EMAIL}`} className="hover:text-[#FDBA74]" onClick={() => track('email_click', { section: 'footer' })}>
            {EMAIL}
          </a>
        </p>
        <p className="mt-3 text-xs text-white/60">
          Social profiles <ConfirmNote>[to confirm: social profile URLs]</ConfirmNote>
        </p>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} JF Knowledge Centre Pvt. Ltd. All rights reserved.</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/privacy" className="hover:text-white">Privacy</Link>
          <Link to="/terms" className="hover:text-white">Terms</Link>
          <a href="/sitemap.xml" className="hover:text-white">Sitemap</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
