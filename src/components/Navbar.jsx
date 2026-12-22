import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.webp';
import { PILLARS } from '../data/pillars';
import { track } from '../lib/track';

const IMMERSIVE = new Set([
  '/',
  '/services',
  '/elearning-digital-innovation',
  '/bookkeeping-accounting-cpa',
  '/bookkeeping-services-uae',
  '/bookkeeping-services-us',
  '/bookkeeping-services-uk',
  '/staff-augmentation-payroll',
  '/digital-marketing-web-brand',
  '/contact',
  '/elearning-portfolio',
  '/portfolio',
]);

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const path = location.pathname;
  const dark = IMMERSIVE.has(path);
  const linkClass = (active) =>
    `rounded-full px-3 py-2 text-sm font-semibold ${
      active
        ? 'bg-[#F97316] text-white'
        : dark
          ? 'text-white/80 hover:bg-white/10'
          : 'text-[#1F2937] hover:bg-slate-100'
    }`;

  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <header className={dark ? 'sticky top-0 z-50 border-b border-white/10 bg-[#05050c]/80 text-white backdrop-blur' : 'sticky top-0 z-50 border-b border-[#F97316] bg-white'}>
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0" aria-label="JF Knowledge Centre home">
          <img src={logo} alt="JF Knowledge Centre" className={`h-9 w-auto sm:h-10 ${dark ? 'rounded-md bg-white px-2 py-1' : ''}`} width={180} height={40} />
        </Link>

        <nav className="ml-4 hidden items-center gap-1 xl:flex" aria-label="Primary">
          {PILLARS.map((pillar) => (
            <Link key={pillar.slug} to={pillar.to} className={linkClass(path === pillar.to)}>{pillar.short}</Link>
          ))}
          <Link to="/elearning-portfolio" className={linkClass(path === '/elearning-portfolio' || path.startsWith('/portfolio'))}>Portfolio</Link>
          <Link to="/contact" className={linkClass(path === '/contact')}>Contact</Link>
        </nav>

        <Link
          to="/contact#consult"
          className="ml-auto hidden min-h-11 items-center rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white hover:bg-[#EA580C] xl:inline-flex"
          onClick={() => track('cta_click', { label: 'Book free consultation', section: 'header' })}
        >
          Book free consultation
        </Link>

        <button
          type="button"
          className={`ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full xl:hidden ${dark ? 'text-white' : 'text-[#0A0A12]'}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open ? (
        <div className={`border-t px-4 py-4 xl:hidden ${dark ? 'border-white/10 bg-[#05050c]' : 'border-slate-200 bg-white'}`}>
          <div className="flex flex-col gap-1">
            {PILLARS.map((pillar) => (
              <Link key={pillar.slug} to={pillar.to} className="rounded-xl px-3 py-3 font-semibold">{pillar.name}</Link>
            ))}
            <Link to="/elearning-portfolio" className="rounded-xl px-3 py-3 font-semibold">Portfolio</Link>
            <Link to="/about" className="rounded-xl px-3 py-3 font-semibold">About</Link>
            <Link to="/contact" className="rounded-xl px-3 py-3 font-semibold">Contact</Link>
          </div>
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;
