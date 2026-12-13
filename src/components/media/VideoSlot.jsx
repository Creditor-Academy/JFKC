import { createContext, useContext, useEffect, useId, useRef, useState } from 'react';
import { POSTER_HEIGHT, POSTER_WIDTH, resolveSlot } from '../../data/sampleVideos';
import { canAutoplay, track } from '../../lib/track';

const ActiveVideoContext = createContext({
  activeId: null,
  setActiveId: () => {},
});

export function ActiveVideoProvider({ children }) {
  const [activeId, setActiveId] = useState(null);
  return (
    <ActiveVideoContext.Provider value={{ activeId, setActiveId }}>
      {children}
    </ActiveVideoContext.Provider>
  );
}

function PlayGlyph() {
  return (
    <span className="pointer-events-none absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#F97316] text-white shadow-lg">
      <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}

function PosterImage({ media, priority = false }) {
  return (
    <img
      src={media.poster}
      alt=""
      width={POSTER_WIDTH}
      height={POSTER_HEIGHT}
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      className="h-full w-full object-cover"
    />
  );
}

function useInView(ref, threshold = 0.45) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return inView;
}

function SampleVideo({ media }) {
  const ref = useRef(null);
  const started = useRef(false);
  const userPaused = useRef(false);
  const ignorePause = useRef(false);
  const inView = useInView(ref, 0.35);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!inView) {
      ignorePause.current = true;
      video.pause();
      return;
    }
    if (!userPaused.current) {
      video.play().catch(() => {});
    }
  }, [inView]);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      poster={media.poster}
      width={POSTER_WIDTH}
      height={POSTER_HEIGHT}
      preload="none"
      muted
      loop
      playsInline
      controls
      autoPlay
      aria-label={media.title}
      onPlay={() => {
        userPaused.current = false;
        if (started.current) return;
        started.current = true;
        track('video_start', { slot: media.id, title: media.title });
      }}
      onPause={() => {
        if (ignorePause.current) {
          ignorePause.current = false;
          return;
        }
        userPaused.current = true;
      }}
      onEnded={() => track('video_complete', { slot: media.id, title: media.title })}
    >
      <source src={media.src} type="video/mp4" />
    </video>
  );
}

export function HeroVideo({ slot }) {
  const media = resolveSlot(slot);
  const frameRef = useRef(null);
  const inView = useInView(frameRef, 0.5);
  const [allowed, setAllowed] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    setAllowed(canAutoplay());
  }, []);

  const showVideo = clicked || (allowed && inView);

  return (
    <div
      ref={frameRef}
      className="relative aspect-video overflow-hidden rounded-[1.4rem] bg-[#0A0A12] shadow-2xl ring-1 ring-white/15"
    >
      {showVideo ? (
        <SampleVideo media={media} />
      ) : (
        <button
          type="button"
          className="absolute inset-0"
          onClick={() => setClicked(true)}
          aria-label={`Play ${media.title}`}
        >
          <PosterImage media={media} priority />
          <PlayGlyph />
        </button>
      )}
    </div>
  );
}

export function ClickVideo({ slot, priority = false, rounded = 'rounded-2xl' }) {
  const media = resolveSlot(slot);
  const reactId = useId();
  const playerId = `${slot}:${reactId}`;
  const { activeId, setActiveId } = useContext(ActiveVideoContext);
  const playing = activeId === playerId;

  return (
    <div className={`relative aspect-video overflow-hidden bg-[#0A0A12] ${rounded}`}>
      {playing ? (
        <SampleVideo media={media} />
      ) : (
        <button
          type="button"
          className="absolute inset-0"
          onClick={() => setActiveId(playerId)}
          aria-label={`Play ${media.title}`}
        >
          <PosterImage media={media} priority={priority} />
          <PlayGlyph />
        </button>
      )}
    </div>
  );
}

export function PosterStill({ slot, className = '' }) {
  const media = resolveSlot(slot);
  return (
    <img
      src={media.poster}
      alt=""
      width={POSTER_WIDTH}
      height={POSTER_HEIGHT}
      decoding="async"
      loading="lazy"
      className={`aspect-video w-full object-cover ${className}`}
    />
  );
}
