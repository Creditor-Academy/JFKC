import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import logo from '../assets/logo.webp';
import { services } from '../data/services';
import { phones, serviceNavLabel, serviceOrder, solutionsNav } from '../data/site';
import { track } from '../lib/track';

const orderedServices = serviceOrder
  .map((slug) => services.find((item) => item.slug === slug))
  .filter(Boolean);

const linkClass = (active) =>
  `rounded-full px-3 py-2 text-sm font-semibold ${
    active ? 'bg-orange-50 text-[#F97316]' : 'text-[#1F2937] hover:bg-slate-100'
  }`;

function PhoneBlock({ section, compact = false }) {
  return (
    <div className={`leading-tight ${compact ? 'text-sm' : 'text-right text-xs'}`}>
      <a
        href={`tel:${phones.indiaTel}`}
        className="block font-semibold text-[#0A0A12] hover:text-[#EA580C]"
        onClick={() => track('phone_click', { tel: phones.indiaTel, section })}
      >
        <span className="block text-[10px] font-medium tracking-wide text-[#475569] uppercase">India & WhatsApp</span>
        {phones.indiaDisplay}
      </a>
      <a
        href={`tel:${phones.usTel}`}
        className="mt-1 block font-semibold text-[#0A0A12] hover:text-[#EA580C]"
        onClick={() => track('phone_click', { tel: phones.usTel, section })}
      >
        <span className="block text-[10px] font-medium tracking-wide text-[#475569] uppercase">US</span>
        {phones.usDisplay}
      </a>
    </div>
  );
}

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setSolutionsOpen(false);
  }, [location.pathname]);

  const path = location.pathname;
  const servicesActive = path.startsWith('/services');
  const solutionsActive = solutionsNav.some((item) => path === item.to);

  return (
    <header className="sticky top-0 z-50 border-b border-[#F97316] bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0" aria-label="JF Knowledge Centre home">
          <img src={logo} alt="JF Knowledge Centre" className="h-9 w-auto sm:h-10" width={180} height={40} />
        </Link>

        <nav className="ml-4 hidden items-center gap-1 xl:flex" aria-label="Primary">
          <Link to="/about" className={linkClass(path === '/about')}>About</Link>
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className={linkClass(servicesActive)}
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((value) => !value)}
            >
              Services <ChevronDown className="inline h-4 w-4" aria-hidden="true" />
            </button>
            {servicesOpen ? (
              <div className="absolute top-full left-0 z-50 w-80 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-slate-200">
                <Link to="/services" className="block rounded-xl px-3 py-2 text-sm font-semibold text-[#F97316] hover:bg-orange-50">
                  All services
                </Link>
                {orderedServices.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="block rounded-xl px-3 py-2 text-sm font-medium text-[#1F2937] hover:bg-slate-50"
                  >
                    {serviceNavLabel(service)}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          <div
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              type="button"
              className={linkClass(solutionsActive)}
              aria-expanded={solutionsOpen}
              onClick={() => setSolutionsOpen((value) => !value)}
            >
              Solutions <ChevronDown className="inline h-4 w-4" aria-hidden="true" />
            </button>
            {solutionsOpen ? (
              <div className="absolute top-full left-0 z-50 w-64 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-slate-200">
                {solutionsNav.map((item) => (
                  <Link key={item.to} to={item.to} className="block rounded-xl px-3 py-2 text-sm font-medium text-[#1F2937] hover:bg-slate-50">
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          <Link to="/portfolio" className={linkClass(path.startsWith('/portfolio'))}>Portfolio</Link>
          <Link to="/products" className={linkClass(path === '/products')}>Products</Link>
          <Link to="/blog" className={linkClass(path.startsWith('/blog'))}>Blog</Link>
        </nav>

        <div className="ml-auto hidden items-center gap-4 lg:flex">
          <PhoneBlock section="header" />
          <Link
            to="/contact#consult"
            className="inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white hover:bg-[#EA580C]"
            onClick={() => track('cta_click', { label: 'Book free consultation', section: 'header' })}
          >
            Book free consultation
          </Link>
        </div>

        <button
          type="button"
          className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full text-[#0A0A12] xl:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white px-4 py-4 xl:hidden">
          <div className="flex flex-col gap-1">
            <Link to="/about" className="rounded-xl px-3 py-3 font-semibold">About</Link>
            <Link to="/services" className="rounded-xl px-3 py-3 font-semibold">Services</Link>
            {orderedServices.map((service) => (
              <Link key={service.slug} to={`/services/${service.slug}`} className="rounded-xl px-3 py-2 pl-6 text-sm text-[#475569]">
                {serviceNavLabel(service)}
              </Link>
            ))}
            {solutionsNav.map((item) => (
              <Link key={item.to} to={item.to} className="rounded-xl px-3 py-3 font-semibold">{item.label}</Link>
            ))}
            <Link to="/portfolio" className="rounded-xl px-3 py-3 font-semibold">Portfolio</Link>
            <Link to="/products" className="rounded-xl px-3 py-3 font-semibold">Products</Link>
            <Link to="/blog" className="rounded-xl px-3 py-3 font-semibold">Blog</Link>
            <Link to="/contact" className="rounded-xl px-3 py-3 font-semibold">Contact</Link>
          </div>
          <div className="mt-4 flex items-start justify-between gap-4">
            <PhoneBlock section="header-mobile" compact />
            <Link
              to="/contact#consult"
              className="inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white"
              onClick={() => track('cta_click', { label: 'Book free consultation', section: 'header-mobile' })}
            >
              Book free consultation
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;
