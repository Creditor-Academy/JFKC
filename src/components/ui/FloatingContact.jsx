import { PHONE_IN, PHONE_US } from '../../data/site';
import { track } from '../../lib/track';

const FloatingContact = () => (
  <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-2">
    <a
      href={`https://wa.me/${PHONE_IN.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#16A34A] px-4 text-sm font-semibold text-white shadow-lg hover:bg-[#15803D]"
      onClick={() => track('whatsapp_click', { tel: PHONE_IN.tel, section: 'floating' })}
    >
      WhatsApp
    </a>
    <a
      href={`tel:${PHONE_IN.tel}`}
      className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#F97316] px-4 text-sm font-semibold text-white shadow-lg hover:bg-[#EA580C]"
      onClick={() => track('phone_click', { tel: PHONE_IN.tel, section: 'floating' })}
    >
      Call India
    </a>
    <a
      href={`tel:${PHONE_US.tel}`}
      className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#0A0A12] px-4 text-sm font-semibold text-white shadow-lg ring-1 ring-white/10 hover:bg-[#1F2937]"
      onClick={() => track('phone_click', { tel: PHONE_US.tel, section: 'floating' })}
    >
      Call US
    </a>
  </div>
);

export default FloatingContact;
