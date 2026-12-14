import { PHONE_IN, PHONE_US } from '../../data/site';
import { goToConsult, track } from '../../lib/track';
import Button from './Button';

const ClosingBand = ({ title, primary = 'Talk to our Specialist', primaryTo }) => {
  const call = (tel) => () => track('phone_click', { tel, section: 'closing' });
  return (
    <section className="bg-gradient-to-r from-[#F97316] to-[#EA580C] py-12 text-white sm:py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-xl">
          <h2 className="text-[1.7rem] leading-tight font-semibold tracking-[-0.02em] sm:text-[2rem] sm:leading-[2.4rem]">
            {title}
          </h2>
          <p className="mt-3 text-[15px] leading-7 text-white/90">
            Partner with JF Knowledge Centre: tell us what you need and we&apos;ll help you choose the right path.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:min-w-72">
          {primaryTo ? (
            <Button href={primaryTo} variant="white" trackLabel={primary} trackSection="closing">
              {primary} →
            </Button>
          ) : (
            <Button
              href="#consult"
              variant="white"
              trackLabel={primary}
              trackSection="closing"
              trackEvent={primary.includes('Team') ? 'talk_to_team_click' : 'talk_to_specialist_click'}
              onClick={(event) => {
                if (!goToConsult(event)) return;
              }}
            >
              {primary} →
            </Button>
          )}
          <a
            href={`tel:${PHONE_IN.tel}`}
            onClick={call(PHONE_IN.tel)}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#0A0A12] px-5 text-sm font-semibold"
          >
            Call India {PHONE_IN.display}
          </a>
          <a
            href={`tel:${PHONE_US.tel}`}
            onClick={call(PHONE_US.tel)}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#0A0A12] px-5 text-sm font-semibold"
          >
            Call US {PHONE_US.display}
          </a>
        </div>
      </div>
    </section>
  );
};

export default ClosingBand;
