import { Link } from 'react-router-dom';
import { industries } from '../data/industries';
import { PILLARS } from '../data/pillars';
import { email, linkedIn, offices, phones } from '../data/site';
import { track } from '../lib/track';

const Footer = () => {
  return (
    <footer className="border-t border-[#F97316] bg-[#0B0B0C] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="inline-flex rounded-xl bg-white px-3 py-2">
            <img src="/logo-400.webp" alt="JF Knowledge Centre" className="h-10 w-auto" width={180} height={40} />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
            A technology-driven AI adoption company. Four pillars. A person checks the work.
          </p>
          <a
            href={linkedIn}
            className="mt-4 inline-flex min-h-6 items-center py-1 text-sm font-semibold text-white hover:text-[#FDBA74]"
          >
            LinkedIn
          </a>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white">Services</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {PILLARS.map((pillar) => (
              <li key={pillar.slug}>
                <Link className="inline-flex min-h-6 items-center py-1 hover:text-[#FDBA74]" to={pillar.to}>
                  {pillar.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white">Company</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li><Link className="inline-flex min-h-6 items-center py-1 hover:text-[#FDBA74]" to="/elearning-portfolio">Portfolio</Link></li>
            <li><Link className="inline-flex min-h-6 items-center py-1 hover:text-[#FDBA74]" to="/about">About</Link></li>
            <li><Link className="inline-flex min-h-6 items-center py-1 hover:text-[#FDBA74]" to="/blog">Journal</Link></li>
            <li><Link className="inline-flex min-h-6 items-center py-1 hover:text-[#FDBA74]" to="/contact">Contact</Link></li>
            <li><Link className="inline-flex min-h-6 items-center py-1 hover:text-[#FDBA74]" to="/uae-gcc">UAE &amp; GCC</Link></li>
            <li><Link className="inline-flex min-h-6 items-center py-1 hover:text-[#FDBA74]" to="/career">Careers</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white">Contact</h2>
          <div className="mt-4 space-y-4 text-sm text-white/80">
            <p>
              India: {offices.india.lines.join(', ')}. {offices.india.hoursNote}.
            </p>
            <p>
              United States: {offices.us.lines.join(', ')}. {offices.us.hoursNote}.
            </p>
            <p>
              <a href={`tel:${phones.indiaTel}`} className="block py-1.5 hover:text-[#FDBA74]" onClick={() => track('phone_click', { tel: phones.indiaTel, section: 'footer' })}>
                India & WhatsApp {phones.indiaDisplay}
              </a>
              <a href={`tel:${phones.usTel}`} className="block py-1.5 hover:text-[#FDBA74]" onClick={() => track('phone_click', { tel: phones.usTel, section: 'footer' })}>
                US {phones.usDisplay}
              </a>
              <a href={`mailto:${email}`} className="block py-1.5 hover:text-[#FDBA74]" onClick={() => track('email_click', { section: 'footer' })}>
                {email}
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <h2 className="text-sm font-semibold tracking-wide text-white">Industries</h2>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/80">
          {industries.map((item) => (
            <li key={item.slug}>
              <Link className="inline-flex min-h-6 items-center py-1 hover:text-[#FDBA74]" to={`/portfolio/${item.slug}`}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 JF Knowledge Centre. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="inline-flex min-h-6 items-center py-1 hover:text-white">Privacy</Link>
            <Link to="/terms" className="inline-flex min-h-6 items-center py-1 hover:text-white">Terms</Link>
            <a href="/sitemap.xml" className="inline-flex min-h-6 items-center py-1 hover:text-white">Sitemap</a>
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
