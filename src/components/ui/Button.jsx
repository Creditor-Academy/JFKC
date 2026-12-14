import { Link } from 'react-router-dom';
import { goToConsult, track } from '../../lib/track';

const variants = {
  primary:
    'bg-[#F97316] text-white hover:bg-[#EA580C] focus-visible:outline-[#F97316]',
  secondary:
    'bg-[#0F172A] text-white hover:bg-[#1F2937] focus-visible:outline-[#0F172A]',
  white: 'bg-white text-[#0A0A12] hover:bg-[#FFF7ED] focus-visible:outline-white',
  ghost:
    'border border-white/25 bg-transparent text-white hover:bg-white/10 focus-visible:outline-white',
  dark: 'bg-[#0A0A12] text-white hover:bg-[#1F2937] focus-visible:outline-[#0A0A12]',
};

const Button = ({
  href = '#consult',
  variant = 'primary',
  children,
  onClick,
  type,
  className = '',
  trackLabel,
  trackSection,
  trackEvent,
}) => {
  const cls = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]} ${className}`;

  const handle = (event) => {
    if (trackEvent) track(trackEvent, { label: trackLabel, section: trackSection });
    else if (trackLabel) track('cta_click', { label: trackLabel, section: trackSection });
    onClick?.(event);
    if (!type && href === '#consult') goToConsult(event);
  };

  if (type) {
    return (
      <button type={type} className={cls} onClick={handle}>
        {children}
      </button>
    );
  }

  if (href.startsWith('/')) {
    return (
      <Link to={href} className={cls} onClick={handle}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={cls} onClick={handle}>
      {children}
    </a>
  );
};

export default Button;
