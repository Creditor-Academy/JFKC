import { useEffect, useRef } from 'react';

// Clip sources and the Pexels license are listed in docs/VIDEO-CREDITS.md.

function shouldStayStill() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  return reduce || saveData;
}

export function StaffClip({ name, label, className = '', fit = '', dir = 'staffing' }) {
  const boxRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    const video = box?.querySelector('video');
    if (!box || !video || shouldStayStill()) return undefined;

    const arm = () => {
      if (video.querySelector('source')) return;
      const webm = document.createElement('source');
      webm.src = `/videos/${dir}/${name}.webm`;
      webm.type = 'video/webm';
      const mp4 = document.createElement('source');
      mp4.src = `/videos/${dir}/${name}.mp4`;
      mp4.type = 'video/mp4';
      video.append(webm, mp4);
      video.load();
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        arm();
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }, { threshold: 0.45 });
    observer.observe(box);
    return () => observer.disconnect();
  }, [name, dir]);

  return (
    <div ref={boxRef} className={`relative overflow-hidden bg-[#111] ${className}`}>
      <video
        className={`absolute inset-0 h-full w-full object-cover ${fit}`}
        muted
        playsInline
        loop
        autoPlay
        preload="none"
        poster={`/videos/${dir}/${name}.jpg`}
        aria-label={label}
      />
    </div>
  );
}
