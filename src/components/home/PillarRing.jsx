import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PILLARS } from '../../data/pillars';
import { StockPhoto } from '../visuals/StockPhoto';

const PHOTOS = {
  'elearning-digital-innovation': 'tile-learn',
  'cpa-bookkeeping': 'tile-books',
  'recruitment-staffing': 'tile-staff',
  'digital-marketing': 'tile-brand',
};

function ColumnFace({ pillar, hot }) {
  return (
    <Link
      to={pillar.to}
      className={`pillar-face ${hot ? 'pillar-face-hot' : ''}`}
      aria-label={pillar.name}
    >
      <StockPhoto name={PHOTOS[pillar.slug]} alt="" priority className="!absolute !inset-0 !aspect-auto h-full w-full rounded-none" sizes="260px" />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent px-3 pt-20 pb-4 text-center text-sm leading-snug font-semibold text-white">
        {pillar.name}
      </span>
      <span className={`absolute inset-x-3 bottom-24 rounded-xl bg-black/85 p-3 text-left text-white transition ${hot ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        <span className="block text-xs leading-snug">{pillar.homeLine}</span>
        <span className="mt-2 inline-flex text-sm font-semibold text-[#F97316]">Explore</span>
      </span>
    </Link>
  );
}

export function PillarRing() {
  const [yaw, setYaw] = useState(0);
  const [hot, setHot] = useState(null);
  const paused = useRef(false);
  const yawRef = useRef(0);
  const dir = useRef(1);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    let frame = 0;
    const tick = () => {
      if (!paused.current) {
        yawRef.current += dir.current * 0.04;
        if (yawRef.current > 6) dir.current = -1;
        if (yawRef.current < -6) dir.current = 1;
        setYaw(yawRef.current);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const nudge = (amount) => {
    yawRef.current = Math.max(-6, Math.min(6, yawRef.current + amount));
    setYaw(yawRef.current);
  };

  return (
    <section id="pillar-hall" className="bg-[#0B0B0C] px-4 py-14 text-white sm:px-6">
      <h2 className="text-center text-3xl font-semibold">Built on four pillars.</h2>

      <div className="mx-auto mt-8 hidden w-[1100px] max-w-full md:block">
        <div className="flex h-20 items-center justify-center border-b-4 border-[#F97316] bg-black">
          <p className="text-4xl font-bold tracking-[0.12em]">JFKC</p>
        </div>
        <div
          className="pillar-stage"
          onMouseEnter={() => { paused.current = true; }}
          onMouseLeave={() => { paused.current = false; setHot(null); }}
        >
          <div className="pillar-row" style={{ transform: `rotateY(${yaw}deg)` }}>
            {PILLARS.map((pillar, index) => (
              <div
                key={pillar.slug}
                className="pillar-col"
                style={{ transform: `rotateY(${(index - 1.5) * -6}deg)` }}
                onMouseEnter={() => setHot(index)}
              >
                <ColumnFace pillar={pillar} hot={hot === index} />
              </div>
            ))}
          </div>
        </div>
        <div className="pillar-base" aria-hidden="true" />
        <div className="pillar-gloss" aria-hidden="true" />
        <div className="mt-6 flex justify-center gap-3">
          <button type="button" className="min-h-11 rounded-full border border-[#F97316] px-4 text-sm font-semibold" onClick={() => nudge(6)} aria-label="Previous pillar">Previous</button>
          <button type="button" className="min-h-11 rounded-full border border-[#F97316] px-4 text-sm font-semibold" onClick={() => nudge(-6)} aria-label="Next pillar">Next</button>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-6xl md:hidden">
        <div className="flex h-16 items-center justify-center border-b-4 border-[#F97316] bg-black">
          <p className="text-3xl font-bold tracking-[0.12em]">JFKC</p>
        </div>
        <div className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3">
          {PILLARS.map((pillar) => (
            <Link key={pillar.slug} to={pillar.to} className="w-[220px] shrink-0 snap-center border border-[#F97316]">
              <span className="relative block h-[520px]">
                <StockPhoto name={PHOTOS[pillar.slug]} alt="" priority className="!absolute !inset-0 !aspect-auto h-full w-full rounded-none" sizes="240px" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent px-3 pt-16 pb-3 text-sm leading-snug font-semibold">
                  {pillar.name}
                </span>
              </span>
            </Link>
          ))}
        </div>
        <div className="h-4 bg-[#141414]" />
      </div>
    </section>
  );
}
