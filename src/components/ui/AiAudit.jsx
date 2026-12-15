import { prefillConsult, track } from '../../lib/track';
import Button from './Button';
import auditPreviewImg from '../../assets/pillar/impact_that_lasts.webp';

const AiAudit = ({
  title,
  lead,
  checks,
  auditName,
  source,
  specialistLabel = 'Talk to our Specialist',
}) => {
  const request = (event) => {
    track('ai_audit_request', { section: source, offer: auditName });
    prefillConsult({ offer: auditName });
    event.currentTarget.blur();
  };

  return (
    <section className="bg-[#0A0A12] py-14 text-white sm:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-[#FDBA74] uppercase">Free offer · No obligation</p>
          <h2 className="mt-2 text-[1.7rem] leading-tight font-semibold tracking-[-0.02em] sm:text-[2.125rem] sm:leading-[2.625rem]">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl text-[1.03125rem] leading-7 text-white/80">{lead}</p>
          <ul className="mt-5 space-y-2 text-[15px] text-white/90">
            {checks.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-[#F97316]" aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/75">
            You receive a short report with AI opportunities and recommendations. Turnaround: 2–3 business days. No obligation to proceed.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="#consult" onClick={request} trackLabel="Get my free AI audit" trackSection={source}>
              Get my free AI audit →
            </Button>
            <Button href="#consult" variant="secondary" trackLabel={specialistLabel} trackSection={source} trackEvent="talk_to_specialist_click">
              {specialistLabel}
            </Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl ring-1 ring-white/10">
          <img
            src={auditPreviewImg}
            alt="Free AI audit preview"
            className="h-56 w-full object-cover sm:h-64"
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
};

export default AiAudit;
