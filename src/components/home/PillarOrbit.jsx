import { Link } from 'react-router-dom';
import { PILLARS } from '../../data/pillars';

const SPOTS = [
  { left: '50%', top: '10%' },
  { left: '86%', top: '50%' },
  { left: '50%', top: '90%' },
  { left: '14%', top: '50%' },
];

const LINE_ENDS = [
  [50, 10],
  [86, 50],
  [50, 90],
  [14, 50],
];

export function PillarOrbit() {
  return (
    <div className="relative mx-auto mt-6 w-full max-w-3xl">
      <div className="relative mx-auto hidden h-[34rem] w-full max-w-[40rem] md:block">
        <div className="orbit-spin absolute inset-0">
          <svg className="h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
            {LINE_ENDS.map(([x, y]) => (
              <line key={`${x}-${y}`} x1="50" y1="50" x2={x} y2={y} stroke="rgba(249,115,22,0.55)" strokeWidth="0.35" />
            ))}
            <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.12)" strokeDasharray="1.2 1.6" />
          </svg>
          {PILLARS.map((pillar, index) => (
            <Link
              key={pillar.slug}
              to={pillar.to}
              aria-label={pillar.name}
              className="orbit-node glass absolute z-10 w-44 rounded-2xl px-3 py-3 text-center"
              style={SPOTS[index]}
            >
              <span className="text-[10px] font-semibold tracking-[0.16em] text-[#FB923C]">{pillar.index}</span>
              <span className="mt-1 block text-sm font-semibold text-white">{pillar.short}</span>
            </Link>
          ))}
        </div>
        <div className="glass pointer-events-none absolute top-1/2 left-1/2 z-20 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-center">
          <span>
            <span className="block text-[10px] tracking-[0.18em] text-[#FB923C]">CORE</span>
            <span className="text-lg font-semibold">JFKC</span>
          </span>
        </div>
      </div>

      <ol className="relative space-y-3 md:hidden">
        <li className="glass mx-auto w-28 rounded-full px-3 py-4 text-center">
          <span className="block text-[10px] tracking-[0.16em] text-[#FB923C]">CORE</span>
          <span className="font-semibold">JFKC</span>
        </li>
        {PILLARS.map((pillar) => (
          <li key={pillar.slug}>
            <Link to={pillar.to} className="glass block rounded-2xl px-4 py-3 pr-16">
              <span className="text-[10px] font-semibold tracking-[0.16em] text-[#FB923C]">{pillar.index}</span>
              <span className="mt-1 block font-semibold">{pillar.name}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
