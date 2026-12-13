import { useId } from 'react';

const Scene = ({ variant = 'course', className = '', label }) => {
  const uid = useId().replace(/:/g, '');
  return (
  <div className={`relative overflow-hidden bg-[#0F172A] ${className}`} aria-hidden={label ? undefined : true}>
    {label ? <span className="sr-only">{label}</span> : null}
    <svg viewBox="0 0 640 360" className="h-full w-full" role="presentation">
      <defs>
        <pattern id={`dots-${uid}`} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.2" r="1.2" fill="#F97316" opacity="0.35" />
        </pattern>
        <linearGradient id={`glow-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F97316" stopOpacity="0.35" />
          <stop offset="1" stopColor="#0F172A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill={`url(#dots-${uid})`} />
      <circle cx="540" cy="70" r="90" fill={`url(#glow-${uid})`} />
      <rect x="78" y="58" width="360" height="230" rx="22" fill="#111827" stroke="#FDBA74" strokeWidth="3" />
      <rect x="78" y="58" width="360" height="36" rx="22" fill="#1F2937" />
      <circle cx="100" cy="76" r="6" fill="#F97316" />
      <circle cx="120" cy="76" r="6" fill="#FDBA74" />
      <rect x="108" y="124" width="150" height="12" rx="6" fill="#E2E8F0" />
      <rect x="108" y="148" width="210" height="8" rx="4" fill="#475569" />
      <rect x="108" y="166" width="180" height="8" rx="4" fill="#475569" />
      {variant === 'chart' || variant === 'audit' ? (
        <>
          <rect x="300" y="200" width="22" height="50" rx="4" fill="#FDBA74" />
          <rect x="330" y="170" width="22" height="80" rx="4" fill="#F97316" />
          <rect x="360" y="140" width="22" height="110" rx="4" fill="#EA580C" />
        </>
      ) : null}
      {variant === 'audit' ? (
        <>
          <circle cx="150" cy="230" r="28" fill="none" stroke="#F97316" strokeWidth="8" />
          <path d="M150 214 A16 16 0 0 1 164 230" fill="none" stroke="#FDBA74" strokeWidth="8" />
        </>
      ) : null}
      <circle cx="470" cy="210" r="54" fill="#F97316" />
      <circle cx="470" cy="196" r="16" fill="#FFF7ED" />
      <rect x="446" y="218" width="48" height="28" rx="12" fill="#FFF7ED" />
      <rect x="500" y="250" width="92" height="64" rx="14" fill="#F97316" />
      <rect x="514" y="266" width="18" height="32" rx="3" fill="#FFF7ED" />
      <rect x="538" y="250" width="18" height="48" rx="3" fill="#FDBA74" />
      <rect x="562" y="236" width="18" height="62" rx="3" fill="#FFFFFF" />
    </svg>
  </div>
  );
};

export default Scene;
