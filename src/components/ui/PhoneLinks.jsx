import { PHONE_IN, PHONE_US } from '../../data/site';
import { track } from '../../lib/track';

export const PhoneLinks = ({ className = '', light = false }) => {
  const tone = light ? 'text-white/85 hover:text-white' : 'text-[#475569] hover:text-[#EA580C]';
  return (
    <span className={`text-sm ${className}`}>
      <span className={light ? 'text-white/70' : 'text-[#475569]'}>or call </span>
      <a
        href={`tel:${PHONE_IN.tel}`}
        className={`font-semibold ${tone}`}
        onClick={() => track('phone_click', { tel: PHONE_IN.tel, section: 'cta' })}
      >
        {PHONE_IN.display}
      </a>
      <span className={light ? 'text-white/50' : 'text-[#94A3B8]'}> · </span>
      <a
        href={`tel:${PHONE_US.tel}`}
        className={`font-semibold ${tone}`}
        onClick={() => track('phone_click', { tel: PHONE_US.tel, section: 'cta' })}
      >
        {PHONE_US.display}
      </a>
    </span>
  );
};

export default PhoneLinks;
