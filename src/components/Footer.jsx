import { Link } from 'react-router-dom';
import logo from '../assets/logo.webp';
import { ADDRESS_IN, ADDRESS_US, EMAIL, PHONE_IN, PHONE_US, serviceLinks, socialLinks, solutionLinks } from '../data/site';

const socialPaths = {
  linkedin: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z',
  facebook: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z',
  instagram: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3m-5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5m0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5M17.5 6.75a1 1 0 1 1-1 1 1 1 0 0 1 1-1z',
  youtube: 'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81M9.55 15.57V8.43L15.82 12z',
  pinterest: 'M12 2a10 10 0 0 0-3.65 19.31c-.05-.83-.1-2.1.02-3 .11-.81.7-5.16.7-5.16s-.18-.36-.18-.89c0-.83.48-1.45 1.08-1.45.51 0 .76.38.76.84 0 .51-.33 1.28-.5 1.99-.14.59.3 1.07.88 1.07 1.06 0 1.87-1.12 1.87-2.73 0-1.43-1.03-2.43-2.5-2.43-1.7 0-2.7 1.28-2.7 2.6 0 .51.2 1.06.44 1.36.05.06.06.11.04.17l-.16.68c-.03.11-.09.13-.2.08-.75-.35-1.22-1.45-1.22-2.33 0-1.9 1.38-3.64 3.98-3.64 2.09 0 3.71 1.49 3.71 3.48 0 2.08-1.31 3.75-3.13 3.75-.61 0-1.19-.32-1.38-.69l-.38 1.43c-.14.53-.51 1.19-.76 1.6A10 10 0 1 0 12 2',
  threads: 'M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.563c-1.108-3.963-3.797-5.984-8.308-6.017-2.912.022-5.095.933-6.487 2.712-1.309 1.672-1.984 4.084-2.008 7.17.024 3.085.7 5.497 2.008 7.17 1.392 1.778 3.575 2.69 6.487 2.711 2.57-.019 4.53-.624 5.995-1.85 1.559-1.306 2.349-3.095 2.349-5.318 0-1.39-.447-2.612-1.329-3.631a5.4 5.4 0 0 0-1.841-1.375c-.12 1.986-.784 3.553-1.976 4.658-1.081 1.003-2.502 1.531-4.106 1.531-1.269 0-2.345-.366-3.11-1.059-.782-.709-1.196-1.693-1.196-2.847 0-1.132.435-2.104 1.257-2.811.832-.716 2.01-1.123 3.409-1.178 1.028-.04 1.984.043 2.858.243-.148-.93-.47-1.635-.966-2.1-.618-.581-1.525-.876-2.695-.876h-.031c-.974 0-2.063.363-2.675 1.22l-1.714-1.213C9.171 6.72 10.67 6.08 12.404 6.08h.044c1.737 0 3.124.513 4.122 1.525.92.932 1.462 2.212 1.612 3.806.798.378 1.503.87 2.102 1.469 1.281 1.281 1.958 2.948 1.958 4.822 0 2.86-1.045 5.21-3.105 6.984C17.27 23.222 14.872 23.98 12.186 24m.373-10.352c-.12 0-.24.003-.36.008-.927.037-2.463.306-2.463 1.911 0 1.229.961 1.922 2.264 1.922 1.986 0 3.314-1.217 3.556-3.443a7.2 7.2 0 0 0-2.997-.398',
  reddit: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m5.81 11.4c.05.23.08.47.08.71 0 2.66-3.1 4.82-6.92 4.82s-6.92-2.16-6.92-4.82c0-.24.03-.48.08-.7a1.52 1.52 0 0 1-.63-1.24c0-.84.68-1.52 1.52-1.52.41 0 .78.16 1.05.42 1.07-.75 2.52-1.23 4.13-1.29l.78-3.67c.04-.19.22-.31.41-.27l2.58.55a1.07 1.07 0 1 1-.23.69l-2.3-.49-.69 3.24c1.56.07 2.97.54 4.01 1.27.27-.25.63-.4 1.02-.4.84 0 1.52.68 1.52 1.52 0 .5-.24.94-.61 1.22M9.2 13.05a1.08 1.08 0 1 0 0 2.16 1.08 1.08 0 0 0 0-2.16m5.6 0a1.08 1.08 0 1 0 0 2.16 1.08 1.08 0 0 0 0-2.16m-4.8 3.63c.72.57 1.69.72 2 .72s1.28-.15 2-.72a.35.35 0 0 1 .44.54c-.9.72-2.06.88-2.44.88s-1.54-.16-2.44-.88a.35.35 0 0 1 .44-.54',
  medium: 'M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12m7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12',
};
import { track } from '../lib/track';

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
        <div className="mt-6">
          <p className="text-xs font-bold tracking-wide text-[#FDBA74] uppercase">Follow us</p>
          <div className="mt-3 grid w-fit grid-cols-4 gap-2.5">
            {socialLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                title={item.name}
                aria-label={`JF Knowledge Centre on ${item.name}`}
                onClick={() => track('social_click', { platform: item.id, section: 'footer' })}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-[#FDBA74]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={socialPaths[item.id]} />
                </svg>
              </a>
            ))}
          </div>
        </div>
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
