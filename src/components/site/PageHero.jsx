import { Link } from 'react-router-dom';
import { MockScreen } from '../visuals/MockScreen';
import { AiMesh } from '../visuals/AiMesh';
import { Button } from './Blocks';

export function PageHero({
  eyebrow,
  title,
  lead,
  visual,
  crumbs = [],
  primary,
  secondary,
  chips = [],
}) {
  return (
    <section className="relative overflow-hidden bg-[#0A0A12] text-white">
      <AiMesh className="opacity-80" />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
        <div>
          {crumbs.length ? (
            <p className="mb-4 text-sm text-white/60">
              {crumbs.map((crumb, index) => (
                <span key={crumb.label}>
                  {index > 0 ? <span className="mx-2">/</span> : null}
                  {crumb.to ? (
                    <Link to={crumb.to} className="hover:text-white">{crumb.label}</Link>
                  ) : (
                    <span className="text-white/80">{crumb.label}</span>
                  )}
                </span>
              ))}
            </p>
          ) : null}
          {eyebrow ? (
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FB923C] uppercase">{eyebrow}</p>
          ) : null}
          <h1 className="mt-3 text-4xl leading-[1.12] font-medium tracking-tight sm:text-5xl lg:text-[3.15rem]">
            {title}
          </h1>
          {lead ? <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{lead}</p> : null}
          <div className="mt-6 flex flex-wrap gap-3">
            {primary ? (
              <Button href={primary.href || '#consult'} variant="primary" trackEvent={primary.event || 'cta_click'} trackParams={primary.params}>
                {primary.label}
              </Button>
            ) : null}
            {secondary ? (
              <Button href={secondary.href || '#consult'} variant="ghost" trackEvent={secondary.event || 'cta_click'} trackParams={secondary.params}>
                {secondary.label}
              </Button>
            ) : null}
          </div>
        </div>
        <div className="relative">
          {visual || (
            <div className="overflow-hidden rounded-[1.4rem] shadow-2xl ring-1 ring-white/10">
              <MockScreen kind="course" title={typeof eyebrow === 'string' ? eyebrow : ''} />
            </div>
          )}
        </div>
      </div>
      {chips.length ? (
        <div className="border-t border-white/10">
          <ul className="mx-auto flex max-w-7xl flex-wrap gap-x-5 gap-y-2 px-4 py-3 text-xs font-medium text-white/80 sm:px-6 lg:px-8">
            {chips.map((chip) => (
              <li key={chip}>✓ {chip}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

export const reassuranceChips = [
  'Free consultation',
  'We reply within 1 business day.',
  'One accountable partner',
  '+91 98182 38969',
  '+1 (425) 400-9246',
];
