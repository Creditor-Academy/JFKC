import { Link } from 'react-router-dom';
import logo from '../assets/logo.webp';
import { services } from '../data/services';
import { email, linkedIn, offices, phones, serviceNavLabel, serviceOrder, solutionsNav } from '../data/site';
import { track } from '../lib/track';

const orderedServices = serviceOrder
  .map((slug) => services.find((item) => item.slug === slug))
  .filter(Boolean);

const Footer = () => {
  return (
    <footer className="bg-[#0A0A12] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="inline-flex rounded-xl bg-white px-3 py-2">
            <img src={logo} alt="JF Knowledge Centre" className="h-10 w-auto" width={180} height={40} />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
            Your reliable knowledge partner. We help enterprises build learning, and support the teams behind it with talent, technology, finance and marketing.
          </p>
          <a
            href={linkedIn}
            className="mt-4 inline-flex text-sm font-semibold text-white hover:text-[#FDBA74]"
          >
            LinkedIn
          </a>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white">Services</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {orderedServices.map((service) => (
              <li key={service.slug}>
                <Link className="hover:text-[#FDBA74]" to={`/services/${service.slug}`}>
                  {serviceNavLabel(service)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white">Solutions & company</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {solutionsNav.map((item) => (
              <li key={item.to}>
                <Link className="hover:text-[#FDBA74]" to={item.to}>{item.label}</Link>
              </li>
            ))}
            <li><Link className="hover:text-[#FDBA74]" to="/products">Products</Link></li>
            <li><Link className="hover:text-[#FDBA74]" to="/about">About</Link></li>
            <li><Link className="hover:text-[#FDBA74]" to="/career">Careers</Link></li>
            <li><Link className="hover:text-[#FDBA74]" to="/portfolio">Portfolio</Link></li>
            <li><Link className="hover:text-[#FDBA74]" to="/blog">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white">Offices</h2>
          <div className="mt-4 space-y-4 text-sm text-white/80">
            <p>
              <span className="font-semibold text-white">India.</span>{' '}
              <a href={offices.india.maps} className="hover:text-[#FDBA74]">{offices.india.lines.join(', ')}</a>
              <span className="mt-1 block text-xs text-white/60">{offices.india.hoursNote}</span>
            </p>
            <p>
              <span className="font-semibold text-white">USA.</span>{' '}
              <a href={offices.us.maps} className="hover:text-[#FDBA74]">{offices.us.lines.join(', ')}</a>
              <span className="mt-1 block text-xs text-white/60">{offices.us.hoursNote}</span>
            </p>
            <p>
              <a href={`tel:${phones.indiaTel}`} className="block hover:text-[#FDBA74]" onClick={() => track('phone_click', { tel: phones.indiaTel, section: 'footer' })}>
                India & WhatsApp {phones.indiaDisplay}
              </a>
              <a href={`tel:${phones.usTel}`} className="block hover:text-[#FDBA74]" onClick={() => track('phone_click', { tel: phones.usTel, section: 'footer' })}>
                US {phones.usDisplay}
              </a>
              <a href={`mailto:${email}`} className="block hover:text-[#FDBA74]" onClick={() => track('email_click', { section: 'footer' })}>
                {email}
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 JF Knowledge Centre. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
            <a href="/sitemap.xml" className="hover:text-white">Sitemap</a>
            <a
              href={phones.whatsapp}
              className="rounded-full bg-[#25D366] px-3 py-1.5 font-semibold text-[#0A0A12]"
              onClick={() => track('whatsapp_click', { section: 'footer' })}
            >
              WhatsApp {phones.indiaDisplay}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
