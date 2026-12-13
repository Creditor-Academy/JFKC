import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PILLARS } from '../../data/pillars';
import { StockPhoto } from '../visuals/StockPhoto';

const TILT = [19, 6, -6, -19];

const PHOTOS = {
  'elearning-digital-innovation': 'tile-learn',
  'cpa-bookkeeping': 'tile-books',
  'recruitment-staffing': 'tile-staff',
  'digital-marketing': 'tile-brand',
};

export function PillarRing() {
  const [yaw, setYaw] = useState(0);
  const [hot, setHot] = useState(1);
  const paused = useRef(false);
  const yawRef = useRef(0);
  const dir = useRef(1);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    let frame = 0;
    const tick = () => {
      if (!paused.current) {
        yawRef.current += dir.current * 0.025;
        if (yawRef.current > 4) dir.current = -1;
        if (yawRef.current < -4) dir.current = 1;
        setYaw(yawRef.current);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="pillar-hall" className="pillar-hall">
      <div className="mx-auto grid min-h-screen max-w-[1440px] items-center gap-8 px-6 py-10 lg:grid-cols-[35%_65%] lg:px-10">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-[#F97316]">JFKC</p>
          <h2 className="mt-4 max-w-md text-5xl leading-[0.95] font-bold text-white sm:text-[72px]">
            Built on<br />four pillars.
          </h2>
          <div className="mt-5 h-1 w-16 bg-[#F97316]" />
          <p className="mt-5 max-w-sm text-base leading-relaxed text-white/55">
            E-learning, bookkeeping, staffing and marketing. AI prepares the work. A specialist reviews it.
          </p>
        </div>

        <div className="pillar-fit hidden lg:block">
          <div className="flex h-14 items-center justify-center bg-black">
            <p className="text-4xl font-bold tracking-[0.14em] text-white">JFKC</p>
          </div>
          <div className="concept-stage" onMouseEnter={() => { paused.current = true; }} onMouseLeave={() => { paused.current = false; setHot(1); }}>
            <div className="concept-row" style={{ transform: `rotateY(${yaw}deg)` }}>
              {PILLARS.map((pillar, index) => (
                <div key={pillar.slug} className="pillar-col" style={{ transform: `rotateY(${TILT[index]}deg) scale(${hot === index ? 1.045 : 1})` }} onMouseEnter={() => setHot(index)}>
                  <Link to={pillar.to} className={`pillar-face ${pillar.slug === 'cpa-bookkeeping' ? 'pillar-books' : ''} ${hot === index ? 'pillar-face-hot' : ''}`} aria-label={pillar.name}>
                    <StockPhoto name={PHOTOS[pillar.slug]} alt="" priority className="!absolute !inset-0 !aspect-auto h-full w-full rounded-none" sizes="240px" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent px-3 pt-16 pb-3 text-left text-[18px] leading-snug font-semibold text-white">
                      {pillar.name}
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div className="pillar-base" aria-hidden="true" />
          <div className="concept-reflect" aria-hidden="true">
            <div className="concept-row" style={{ transform: `rotateY(${yaw}deg)` }}>
              {PILLARS.map((pillar, index) => (
                <div key={`${pillar.slug}-r`} className="pillar-col" style={{ transform: `rotateY(${TILT[index]}deg) scale(${hot === index ? 1.045 : 1})` }}>
                  <div className={`pillar-face ${pillar.slug === 'cpa-bookkeeping' ? 'pillar-books' : ''} ${hot === index ? 'pillar-face-hot' : ''}`}>
                    <StockPhoto name={PHOTOS[pillar.slug]} alt="" priority className="!absolute !inset-0 !aspect-auto h-full w-full rounded-none" sizes="240px" />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent px-3 pt-16 pb-3 text-left text-[18px] leading-snug font-semibold text-white">
                      {pillar.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:hidden">
          <div className="flex h-14 items-center justify-center bg-black">
            <p className="text-3xl font-bold tracking-[0.14em]">JFKC</p>
          </div>
          <div className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
            {PILLARS.map((pillar) => (
              <Link key={pillar.slug} to={pillar.to} className="pillar-face w-[210px] shrink-0 snap-center">
                <StockPhoto name={PHOTOS[pillar.slug]} alt="" priority className="!absolute !inset-0 !aspect-auto h-full w-full rounded-none" sizes="240px" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent px-3 pt-14 pb-3 text-left text-base leading-snug font-semibold">
                  {pillar.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
