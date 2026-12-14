import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import logo from '../assets/logo.webp';
import { PHONE_IN, PHONE_US, serviceLinks, solutionLinks } from '../data/site';
import { goToConsult, track } from '../lib/track';

const nav = [
  { to: '/about', label: 'About' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/products', label: 'Products' },
  { to: '/blog', label: 'Blog' },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(null);
  const [path, setPath] = useState(pathname);

  if (path !== pathname) {
    setPath(pathname);
    setOpen(false);
    setMenu(null);
  }

  const book = (event) => {
    track('cta_click', { label: 'Book free consultation', section: 'header' });
    goToConsult(event);
  };

  const active = (to) => pathname === to || (to !== '/' && pathname.startsWith(`${to}/`));

  const linkCls = (on) =>
    `inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold ${on ? 'bg-white/10 text-[#FDBA74]' : 'text-white/90 hover:bg-white/10 hover:text-white'}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#0A0A12]/95 text-white shadow-sm backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-white focus:px-3 focus:py-2 focus:text-[#0A0A12]">
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center rounded-lg bg-white px-2 py-1.5">
          <img src={logo} alt="JF Knowledge Centre" className="h-8 w-auto" width="140" height="32" />
        </Link>

        <nav className="ml-2 hidden items-center gap-1 lg:flex" aria-label="Primary">
          <Link to="/about" className={linkCls(active('/about'))} aria-current={active('/about') ? 'page' : undefined}>
            About
          </Link>
          <div className="relative" onMouseEnter={() => setMenu('services')} onMouseLeave={() => setMenu(null)}>
            <button
              type="button"
              className={linkCls(pathname.startsWith('/services'))}
              aria-expanded={menu === 'services'}
              onClick={() => setMenu(menu === 'services' ? null : 'services')}
            >
              Services <ChevronDown className="inline h-3.5 w-3.5" aria-hidden="true" />
            </button>
            {menu === 'services' ? (
              <div className="absolute top-full left-0 z-50 w-80 pt-2">
                <div className="rounded-2xl bg-white p-2 text-[#0A0A12] shadow-xl">
                  <Link to="/services" className="block rounded-xl px-3 py-2 text-sm font-semibold text-[#EA580C] hover:bg-[#FFF7ED]">
                    All services
                  </Link>
                  {serviceLinks.map((item) => (
                    <Link key={item.slug} to={`/services/${item.slug}`} className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-[#FFF7ED]">
                      {item.menu}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          <div className="relative" onMouseEnter={() => setMenu('solutions')} onMouseLeave={() => setMenu(null)}>
            <button
              type="button"
              className={linkCls(solutionLinks.some((item) => item.to !== '/products' && active(item.to)))}
              aria-expanded={menu === 'solutions'}
              onClick={() => setMenu(menu === 'solutions' ? null : 'solutions')}
            >
              Solutions <ChevronDown className="inline h-3.5 w-3.5" aria-hidden="true" />
            </button>
            {menu === 'solutions' ? (
              <div className="absolute top-full left-0 z-50 w-64 pt-2">
                <div className="rounded-2xl bg-white p-2 text-[#0A0A12] shadow-xl">
                  {solutionLinks.map((item) => (
                    <Link key={item.to} to={item.to} className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-[#FFF7ED]">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          {nav.slice(1).map((item) => (
            <Link key={item.to} to={item.to} className={linkCls(active(item.to))} aria-current={active(item.to) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden items-center gap-3 border-l border-white/15 pl-3 xl:flex">
            <a
              href={`tel:${PHONE_IN.tel}`}
              className="group whitespace-nowrap text-left leading-tight"
              onClick={() => track('phone_click', { tel: PHONE_IN.tel, section: 'header' })}
            >
              <span className="block text-[10px] font-medium tracking-wide text-white/60 uppercase">
                India &amp; WhatsApp
              </span>
              <span className="block text-xs font-semibold text-white/95 transition-colors group-hover:text-[#FDBA74]">
                {PHONE_IN.display}
              </span>
            </a>
            <span className="h-6 w-px bg-white/15" aria-hidden="true" />
            <a
              href={`tel:${PHONE_US.tel}`}
              className="group whitespace-nowrap text-left leading-tight"
              onClick={() => track('phone_click', { tel: PHONE_US.tel, section: 'header' })}
            >
              <span className="block text-[10px] font-medium tracking-wide text-white/60 uppercase">
                US
              </span>
              <span className="block text-xs font-semibold text-white/95 transition-colors group-hover:text-[#FDBA74]">
                {PHONE_US.display}
              </span>
            </a>
          </div>

          <Link
            to="/contact#consult"
            onClick={book}
            className="hidden min-h-11 shrink-0 items-center whitespace-nowrap rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white hover:bg-[#EA580C] sm:inline-flex"
          >
            Book free consultation
          </Link>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
        </div>
      </div>

      {open ? (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-[#0A0A12] px-4 py-4 lg:hidden">
          <Link to="/about" className="block rounded-xl px-3 py-3 font-semibold">About</Link>
          <p className="mt-2 px-3 text-xs font-bold tracking-wider text-[#FDBA74] uppercase">Services</p>
          <Link to="/services" className="block rounded-xl px-3 py-2">All services</Link>
          {serviceLinks.map((item) => (
            <Link key={item.slug} to={`/services/${item.slug}`} className="block rounded-xl px-3 py-2 text-white/90">
              {item.menu}
            </Link>
          ))}
          <p className="mt-3 px-3 text-xs font-bold tracking-wider text-[#FDBA74] uppercase">Solutions</p>
          {solutionLinks.map((item) => (
            <Link key={item.to} to={item.to} className="block rounded-xl px-3 py-2 text-white/90">
              {item.label}
            </Link>
          ))}
          {nav.slice(1).filter((item) => item.to !== '/products').map((item) => (
            <Link key={item.to} to={item.to} className="block rounded-xl px-3 py-3 font-semibold">
              {item.label}
            </Link>
          ))}
          <div className="mt-3 grid gap-2 px-3 text-sm">
            <a href={`tel:${PHONE_IN.tel}`} onClick={() => track('phone_click', { tel: PHONE_IN.tel, section: 'header' })}>
              India & WhatsApp {PHONE_IN.display}
            </a>
            <a href={`tel:${PHONE_US.tel}`} onClick={() => track('phone_click', { tel: PHONE_US.tel, section: 'header' })}>
              US {PHONE_US.display}
            </a>
          </div>
          <Link to="/contact#consult" onClick={book} className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#F97316] font-semibold sm:hidden">
            Book free consultation
          </Link>
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;
