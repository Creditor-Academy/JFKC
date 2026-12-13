import { useState } from 'react';
import ConfirmNote from './ConfirmNote';

const FaqList = ({ title, items }) => {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <p className="text-xs font-bold tracking-[0.18em] text-[#F97316] uppercase">
          <span className="sr-only">Frequently Asked Questions. </span>
          FAQ
        </p>
        <h2 className="mt-2 text-[1.7rem] leading-tight font-semibold tracking-[-0.02em] text-[#0A0A12] sm:text-[2.125rem] sm:leading-[2.625rem]">
          {title}
        </h2>
        <div className="mt-6 overflow-hidden rounded-2xl bg-[#0F172A] px-5 py-4 text-white">
          <p className="text-[11px] font-bold tracking-[0.16em] text-[#FDBA74] uppercase">Straight answers</p>
          <p className="mt-1 text-lg font-semibold">Questions people ask before they enquire</p>
        </div>
        <div className="mt-4 space-y-3">
          {items.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.q} className="rounded-2xl border border-[#E2E8F0] bg-[#FFF7ED]/40">
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-[15px] font-semibold text-[#0A0A12]"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? -1 : index)}
                  >
                    {item.q}
                    <span aria-hidden="true" className="text-xl leading-none text-[#F97316]">
                      {expanded ? '–' : '+'}
                    </span>
                  </button>
                </h3>
                {expanded ? (
                  <p className="px-4 pb-4 text-[15px] leading-7 text-[#1F2937]">
                    {item.a} {item.confirm ? <ConfirmNote>{item.confirm}</ConfirmNote> : null}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqList;
