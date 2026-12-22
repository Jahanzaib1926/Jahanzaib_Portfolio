import { useEffect, useRef, useState } from 'react';

// Small accent dot + trailing ring.
export const CustomCursor = () => {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled] = useState(() => typeof window !== 'undefined' && matchMedia('(pointer: fine)').matches);

  useEffect(() => {
    if (!enabled) return;
    let x = innerWidth / 2;
    let y = innerHeight / 2;
    let rx = x;
    let ry = y;
    let hover = false;
    let raf = 0;
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      hover = !!(e.target as HTMLElement).closest('a,button');
    };
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%) scale(${hover ? 1.7 : 1})`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener('mousemove', move);
    raf = requestAnimationFrame(loop);
    return () => {
      removeEventListener('mousemove', move);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={dot} className="cc fixed top-0 left-0 z-[9999] pointer-events-none w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
      <div ref={ring} className="cc fixed top-0 left-0 z-[9998] pointer-events-none w-9 h-9 rounded-full" style={{ border: '1px solid var(--line-2)' }} />
    </>
  );
};
