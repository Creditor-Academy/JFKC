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

const LAYOUT = [
  { x: 0, rot: 0, z: 48 },
  { x: 240, rot: -20, z: 0 },
  { x: 430, rot: -32, z: -36 },
  { x: -280, rot: 22, z: -6 },
];

function pose(index, active, hot) {
  const order = (index - active + 4) % 4;
  const spot = LAYOUT[order];
  const lift = hot && order === 0 ? 40 : 0;
  return `translateX(${spot.x}px) translateZ(${spot.z + lift}px) rotateY(${spot.rot}deg)`;
}

function Column({ pillar, photo, index, active, hot, onEnter, onLeave, reflect }) {
  const order = (index - active + 4) % 4;
  return (
    <div
      className={`pillar-slot ${order === 0 && hot ? 'pillar-slot-hot' : ''}`}
      style={{ transform: pose(index, active, hot), zIndex: 4 - order }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {reflect ? (
        <StockPhoto name={photo} alt="" className="!absolute !inset-0 !aspect-auto h-full w-full rounded-none" sizes="240px" />
      ) : (
        <Link to={pillar.to} className="absolute inset-0 block text-white" aria-label={pillar.name}>
          <StockPhoto name={photo} alt="" className="!absolute !inset-0 !aspect-auto h-full w-full rounded-none" sizes="240px" />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent px-3 pt-16 pb-3 text-center text-sm leading-snug font-semibold">
            {pillar.name}
          </span>
          <span className={`absolute inset-x-3 bottom-24 rounded-xl bg-black/80 p-3 text-left transition ${order === 0 && hot ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
            <span className="block text-xs leading-snug">{pillar.homeLine}</span>
            <span className="mt-2 inline-flex text-sm font-semibold text-[#F97316]">Explore</span>
          </span>
        </Link>
      )}
    </div>
  );
}

export function PillarRing() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hot, setHot] = useState(false);
  const drag = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || paused) return undefined;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % 4), 4200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const step = (direction) => setActive((value) => (value + direction + 4) % 4);

  const onPointerDown = (event) => {
    drag.current = { x: event.clientX, moved: false };
  };
  const onPointerUp = (event) => {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    if (dx > 40) step(-1);
    else if (dx < -40) step(1);
    drag.current = null;
  };

  const stage = (reflect) => (
    <div className={reflect ? 'pillar-reflect' : 'relative h-[520px]'} aria-hidden={reflect || undefined}>
      {PILLARS.map((pillar, index) => (
        <Column
          key={`${pillar.slug}-${reflect ? 'r' : 'f'}`}
          pillar={pillar}
          photo={PHOTOS[pillar.slug]}
          index={index}
          active={active}
          hot={hot && !reflect}
          reflect={reflect}
          onEnter={reflect ? undefined : () => { setActive(index); setPaused(true); setHot(true); }}
          onLeave={reflect ? undefined : () => { setPaused(false); setHot(false); }}
        />
      ))}
    </div>
  );

  return (
    <section id="pillar-hall" className="bg-[#0B0B0C] px-4 py-12 text-white sm:px-6">
      <h2 className="text-center text-3xl font-semibold">Built on four pillars.</h2>
      <div className="mx-auto mt-8 hidden max-w-6xl md:block">
        <div className="border-b-2 border-[#F97316] bg-black py-3 text-center">
          <p className="text-2xl font-semibold tracking-wide">JFKC</p>
        </div>
        <div
          className="pillar-viewport relative"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          {stage(false)}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 overflow-hidden" aria-hidden="true">
            {stage(true)}
          </div>
        </div>
        <div className="h-3 bg-black" />
        <div className="mt-4 flex justify-center gap-3">
          <button type="button" className="min-h-11 rounded-full border border-[#F97316] px-4 text-sm font-semibold" onClick={() => step(-1)} aria-label="Previous pillar">Previous</button>
          <button type="button" className="min-h-11 rounded-full border border-[#F97316] px-4 text-sm font-semibold" onClick={() => step(1)} aria-label="Next pillar">Next</button>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-6xl md:hidden">
        <div className="border-b-2 border-[#F97316] bg-black py-3 text-center">
          <p className="text-2xl font-semibold">JFKC</p>
        </div>
        <div className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4">
          {PILLARS.map((pillar) => (
            <Link key={pillar.slug} to={pillar.to} className="w-64 shrink-0 snap-center">
              <span className="relative block h-[28rem] overflow-hidden border border-[#F97316]">
                <StockPhoto name={PHOTOS[pillar.slug]} alt="" className="!absolute !inset-0 !aspect-auto h-full w-full rounded-none" sizes="256px" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black to-transparent px-3 pt-16 pb-3 text-sm leading-snug font-semibold">
                  {pillar.name}
                </span>
              </span>
            </Link>
          ))}
        </div>
        <div className="h-3 bg-black" />
      </div>
    </section>
  );
}
