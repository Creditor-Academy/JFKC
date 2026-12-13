import { useState } from 'react';
import { phones } from '../data/site';
import { track } from '../lib/track';

const FloatingContact = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2">
      {open ? (
        <div className="mb-1 w-56 rounded-2xl bg-white p-2 text-sm shadow-xl ring-1 ring-slate-200">
          <a
            href={`tel:${phones.indiaTel}`}
            className="block rounded-xl px-3 py-2 font-semibold text-[#0A0A12] hover:bg-orange-50"
            onClick={() => track('phone_click', { tel: phones.indiaTel, section: 'floating' })}
          >
            India {phones.indiaDisplay}
          </a>
          <a
            href={`tel:${phones.usTel}`}
            className="block rounded-xl px-3 py-2 font-semibold text-[#0A0A12] hover:bg-orange-50"
            onClick={() => track('phone_click', { tel: phones.usTel, section: 'floating' })}
          >
            US {phones.usDisplay}
          </a>
        </div>
      ) : null}
      <a
        href={phones.whatsapp}
        className="inline-flex min-h-11 items-center rounded-full bg-[#25D366] px-4 text-sm font-semibold text-[#0A0A12] shadow-lg"
        onClick={() => track('whatsapp_click', { section: 'floating' })}
      >
        WhatsApp
      </a>
      <button
        type="button"
        className="inline-flex min-h-11 items-center rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white shadow-lg"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        Call India / US
      </button>
    </div>
  );
};

export default FloatingContact;
