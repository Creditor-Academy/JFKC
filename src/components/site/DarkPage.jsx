import { Link } from 'react-router-dom';

export function DarkHero({ eyebrow, title, lead, image, imageAlt, children }) {
  return (
    <section className="bg-[#0B0B0C]">
      <div className="mx-auto grid min-h-[70vh] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-[#F97316]">{eyebrow}</p>
          <h1 className="mt-4 max-w-xl text-4xl font-medium tracking-tight sm:text-5xl">{title}</h1>
          {lead ? <p className="mt-4 max-w-md text-lg text-white/80">{lead}</p> : null}
          {children}
        </div>
        <img src={image} alt={imageAlt} width={1280} height={854} fetchPriority="high" className="aspect-[4/3] w-full rounded-2xl border border-[#F97316] object-cover" />
      </div>
    </section>
  );
}

export function TextLinkList({ title, links }) {
  if (!links.length) return null;
  return (
    <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map((link) => (
          <li key={link.to}>
            <Link className="font-semibold text-[#F97316] hover:text-[#FDBA74]" to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function DarkCta({ title, text }) {
  return (
    <section className="px-4 py-16 text-center sm:px-6">
      <h2 className="text-3xl font-semibold">{title}</h2>
      {text ? <p className="mx-auto mt-3 max-w-lg text-white/65">{text}</p> : null}
      <Link to="/contact#consult" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-5 text-sm font-semibold text-white">Book a free consultation</Link>
    </section>
  );
}
