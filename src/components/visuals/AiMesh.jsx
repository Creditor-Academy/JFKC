import { useId } from 'react';

const NODES = [
  [12, 20], [28, 48], [46, 18], [62, 55], [78, 28], [90, 62], [18, 78], [40, 82], [70, 80],
];

export function AiMesh({ className = '' }) {
  const raw = useId().replace(/:/g, '');
  const glow = `mesh-${raw}`;
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <radialGradient id={glow} cx="70%" cy="20%" r="55%">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${glow})`} />
      {NODES.slice(0, -1).map(([x, y], index) => {
        const [x2, y2] = NODES[index + 1];
        return <line key={`${x}-${y}`} x1={x} y1={y} x2={x2} y2={y2} stroke="#FDBA74" strokeOpacity="0.45" strokeWidth="0.35" />;
      })}
      {NODES.map(([x, y]) => (
        <circle key={`n-${x}-${y}`} cx={x} cy={y} r="1.1" fill="#F97316" />
      ))}
    </svg>
  );
}

export function AiBadge({ className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#C2410C] uppercase ${className}`}>
      AI-powered
    </span>
  );
}
