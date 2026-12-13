import { Link } from 'react-router-dom';
import { PILLARS } from '../../data/pillars';
import { StockPhoto } from '../visuals/StockPhoto';

const PHOTOS = {
  'elearning-digital-innovation': 'tile-learn',
  'cpa-bookkeeping': 'tile-books',
  'recruitment-staffing': 'tile-staff',
  'digital-marketing': 'tile-brand',
};

const DEPTH = [80, 28, -12, -48];
const SCALE = [1.08, 1.02, 0.96, 0.9];

function PillarBox({ pillar, compact = false }) {
  return (
    <span className={`solid-box ${compact ? 'solid-box-mini' : ''}`}>
      <span className="solid-side" aria-hidden="true" />
      <span className="solid-top" aria-hidden="true" />
      <span className="solid-front">
        <span className={`solid-photo ${pillar.slug === 'cpa-bookkeeping' ? 'pillar-books' : ''}`}>
          <StockPhoto
            name={PHOTOS[pillar.slug]}
            alt=""
            priority
            className="!absolute !inset-0 !aspect-auto h-full w-full rounded-none"
            sizes={compact ? '45vw' : '220px'}
          />
        </span>
        <span className="solid-edge" aria-hidden="true" />
        <span className="solid-foot" aria-hidden="true" />
      </span>
    </span>
  );
}

function Lintel({ compact = false }) {
  return (
    <div className={`solid-lintel ${compact ? 'solid-lintel-mini' : ''}`}>
      <div className="solid-lintel-top" aria-hidden="true" />
      <div className="solid-lintel-face">JFKC</div>
    </div>
  );
}

export function PillarRing() {
  return (
    <section id="pillar-hall" className="bg-[#0B0B0C] text-white">
      <div className="mx-auto grid min-w-0 max-w-[1440px] items-center gap-8 px-4 py-12 sm:px-6 lg:min-h-screen lg:grid-cols-[34%_66%] lg:px-12">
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

        <div className="solid-scene hidden min-w-0 md:block">
          <div className="solid-stage">
            <div className="solid-world">
              <Lintel />
              <div className="solid-row">
                {PILLARS.map((pillar, index) => (
                  <Link
                    key={pillar.slug}
                    to={pillar.to}
                    className="solid-link"
                    style={{ '--z': `${DEPTH[index]}px`, '--s': SCALE[index] }}
                    aria-label={pillar.name}
                  >
                    <PillarBox pillar={pillar} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="solid-floor" aria-hidden="true">
            <div className="solid-reflect">
              {PILLARS.map((pillar) => (
                <div key={`${pillar.slug}-r`} className="solid-reflect-col">
                  <StockPhoto name={PHOTOS[pillar.slug]} alt="" priority className="!absolute !inset-0 !aspect-auto h-full w-full rounded-none" sizes="180px" />
                </div>
              ))}
            </div>
          </div>
          <div className="solid-names">
            {PILLARS.map((pillar) => (
              <Link key={`${pillar.slug}-name`} to={pillar.to} className="solid-name">{pillar.name}</Link>
            ))}
          </div>
        </div>

        <div className="min-w-0 md:hidden">
          <Lintel compact />
          <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-5">
            {PILLARS.map((pillar) => (
              <div key={pillar.slug} className="min-w-0">
                <div className="mini-stage">
                  <div className="mini-world">
                    <Link to={pillar.to} className="solid-link solid-link-mini" aria-label={pillar.name}>
                      <PillarBox pillar={pillar} compact />
                    </Link>
                  </div>
                </div>
                <Link to={pillar.to} className="solid-name mt-2 block">{pillar.name}</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
