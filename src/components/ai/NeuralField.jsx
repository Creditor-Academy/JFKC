import { useEffect, useRef } from 'react';

const LINK = 0.2;

export default function NeuralField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const context = canvas.getContext('2d');
    if (!context) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let running = true;
    const dots = [];

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 700 ? 22 : 36;
      if (dots.length !== count) {
        dots.length = 0;
        for (let index = 0; index < count; index += 1) {
          dots.push({
            x: Math.random(),
            y: Math.random(),
            vx: (Math.random() - 0.5) * 0.00035,
            vy: (Math.random() - 0.5) * 0.00035,
          });
        }
      }
    };

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < dots.length; i += 1) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j += 1) {
          const b = dots[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK) {
            context.strokeStyle = `rgba(249, 115, 22, ${0.28 * (1 - dist / LINK)})`;
            context.beginPath();
            context.moveTo(a.x * width, a.y * height);
            context.lineTo(b.x * width, b.y * height);
            context.stroke();
          }
        }
      }
      dots.forEach((dot, index) => {
        context.fillStyle = index % 5 === 0 ? 'rgba(251, 146, 60, 0.9)' : 'rgba(255, 255, 255, 0.75)';
        context.beginPath();
        context.arc(dot.x * width, dot.y * height, index % 5 === 0 ? 2.2 : 1.4, 0, Math.PI * 2);
        context.fill();
      });
    };

    const tick = () => {
      if (!running) return;
      if (!reduce) {
        dots.forEach((dot) => {
          dot.x += dot.vx;
          dot.y += dot.vy;
          if (dot.x < 0 || dot.x > 1) dot.vx *= -1;
          if (dot.y < 0 || dot.y > 1) dot.vy *= -1;
        });
      }
      draw();
      if (!reduce) frame = window.requestAnimationFrame(tick);
    };

    resize();
    tick();
    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    const observer = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting && document.visibilityState === 'visible';
      if (running && !reduce) tick();
    });
    observer.observe(canvas);
    const onHide = () => {
      running = document.visibilityState === 'visible';
      if (running && !reduce) tick();
    };
    document.addEventListener('visibilitychange', onHide);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onHide);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}
