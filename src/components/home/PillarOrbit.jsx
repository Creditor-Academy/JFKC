import { BookOpen, Megaphone, Receipt, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PILLARS } from '../../data/pillars';

const ICONS = {
  'elearning-digital-innovation': BookOpen,
  'cpa-bookkeeping': Receipt,
  'recruitment-staffing': Users,
  'digital-marketing': Megaphone,
};

const SPOTS = [
  { left: '50%', top: '16%' },
  { left: '78%', top: '50%' },
  { left: '50%', top: '84%' },
  { left: '22%', top: '50%' },
];

const LINE_ENDS = [
  [50, 16],
  [78, 50],
  [50, 84],
  [22, 50],
];

function ModuleFace({ pillar }) {
  const Icon = ICONS[pillar.slug];
  return (
    <>
      <Icon className="mx-auto h-4 w-4 text-[#FDBA74]" aria-hidden="true" />
      <span className="mt-1 block text-[11px] leading-tight font-semibold text-white">
        {pillar.node.map((part) => (
          <span key={part} className="block">{part}</span>
        ))}
      </span>
      <span className="orbit-preview">{pillar.preview}</span>
    </>
  );
}

export function PillarOrbit() {
  return (
    <div className="relative mx-auto mt-2 w-full">
      <div className="orbit-stage relative mx-auto hidden h-[30rem] w-full max-w-[44rem] md:block">
        <div className="orbit-tilt absolute inset-0">
          <div className="orbit-spin absolute inset-0">
            <svg className="h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
              <ellipse cx="50" cy="50" rx="34" ry="34" fill="none" stroke="rgba(249,115,22,0.28)" strokeWidth="0.35" />
              {LINE_ENDS.map(([x, y]) => (
                <line key={`${x}-${y}`} className="flow-line" x1="50" y1="50" x2={x} y2={y} stroke="rgba(253,186,116,0.85)" strokeWidth="0.45" />
              ))}
            </svg>
            {PILLARS.map((pillar, index) => (
              <Link
                key={pillar.slug}
                to={pillar.to}
                aria-label={`${pillar.name}. ${pillar.preview}`}
                className="orbit-node glass absolute z-10 w-56 rounded-2xl px-3 py-2.5 text-center"
                style={SPOTS[index]}
              >
                <ModuleFace pillar={pillar} />
              </Link>
            ))}
          </div>
          <div className="core-pulse glass pointer-events-none absolute top-1/2 left-1/2 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-center">
            <span>
              <span className="block text-[10px] tracking-[0.18em] text-[#FB923C]">CORE</span>
              <span className="text-lg font-semibold">JFKC</span>
            </span>
          </div>
        </div>
      </div>

      <ol className="relative mx-auto max-w-md space-y-3 md:hidden">
        <li className="core-pulse glass relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full text-center">
          <span>
            <span className="block text-[10px] tracking-[0.16em] text-[#FB923C]">CORE</span>
            <span className="font-semibold">JFKC</span>
          </span>
        </li>
        {PILLARS.map((pillar) => {
          const Icon = ICONS[pillar.slug];
          return (
            <li key={pillar.slug} className="mobile-module">
              <Link to={pillar.to} className="glass relative block overflow-hidden rounded-2xl px-4 py-3 pr-16">
                <span className="module-sheen" aria-hidden="true" />
                <span className="relative flex items-start gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#FDBA74]" aria-hidden="true" />
                  <span>
                    <span className="block text-sm leading-snug font-semibold">{pillar.name}</span>
                    <span className="mt-1 block text-xs text-[#FDBA74]">{pillar.preview}</span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
