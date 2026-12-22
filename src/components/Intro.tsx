import { useEffect, useState } from 'react';

const NAME = 'Jahanzaib';

// Landing intro: the name types in letter by letter, then the curtain lifts to reveal the hero.
export const Intro = () => {
  const [phase, setPhase] = useState<'in' | 'out' | 'done'>(() =>
    typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'in'
  );

  useEffect(() => {
    const root = document.documentElement;
    if (phase === 'done') {
      root.classList.add('intro-done');
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    const letters = NAME.length + 1;
    const t1 = setTimeout(() => setPhase('out'), 400 + letters * 90 + 650);
    return () => clearTimeout(t1);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'out') return;
    document.documentElement.classList.add('intro-done');
    const t = setTimeout(() => setPhase('done'), 900);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[200] grid place-items-center"
      style={{
        background: 'var(--bg)',
        cursor: 'none',
        transform: phase === 'out' ? 'translateY(-100%)' : 'none',
        transition: 'transform .9s cubic-bezier(0.76, 0, 0.24, 1)',
      }}
    >
      <div className="flex items-end font-bold tracking-[-.06em] leading-none text-[clamp(4.5rem,18vw,16rem)] overflow-hidden pb-[.08em]">
        {NAME.split('').map((ch, i) => (
          <span key={i} className="intro-letter" style={{ animationDelay: `${400 + i * 90}ms` }}>
            {ch}
          </span>
        ))}
        <span className="intro-letter" style={{ animationDelay: `${400 + NAME.length * 90}ms`, color: 'var(--accent)' }}>
          .
        </span>
      </div>
    </div>
  );
};
