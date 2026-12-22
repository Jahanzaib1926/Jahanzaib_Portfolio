import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Moon, Sun, ArrowUpRight, Download } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { LINKS } from '../links';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
];

export const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const [active, setActive] = useState('');
  const [progress, setProgress] = useState(0);
  const [overHero, setOverHero] = useState(true);
  const [hover, setHover] = useState<string | null>(null);
  const [bubble, setBubble] = useState<{ x: number; w: number; on: boolean }>({ x: 0, w: 0, on: false });
  const [squish, setSquish] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);
  const target = hover ?? active;

  // Slide the glass bubble under the hovered / active link, with a short "squish" like iOS.
  useLayoutEffect(() => {
    const pill = pillRef.current;
    const el = target ? pill?.querySelector<HTMLElement>(`a[href="${target}"]`) : null;
    if (!pill || !el) {
      setBubble(b => ({ ...b, on: false }));
      return;
    }
    setBubble(b => {
      if (b.on && b.x !== el.offsetLeft) {
        setSquish(true);
        setTimeout(() => setSquish(false), 260);
      }
      return { x: el.offsetLeft, w: el.offsetWidth, on: true };
    });
  }, [target]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive('#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    navLinks.forEach(l => {
      const el = document.querySelector(l.href);
      if (el) obs.observe(el);
    });
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setProgress(h > 0 ? scrollY / h : 0);
      setOverHero(scrollY < innerHeight - 80);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      obs.disconnect();
      removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <div className="progress" style={{ width: '100%', transform: `scaleX(${progress})` }} />
      <nav className="fixed top-0 left-0 right-0 z-50 pt-4">
        <div className="wrap flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 font-semibold text-[17px] tracking-tight">
            <span className="w-9 h-9 rounded-full grid place-items-center serif text-[20px]" style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}>
              J
            </span>
            <span className="transition-colors duration-300" style={overHero ? { color: '#f5f2ec' } : undefined}>
              Jahanzaib<span style={{ color: 'var(--accent)' }}>.</span>
            </span>
          </a>

          <div ref={pillRef} onMouseLeave={() => setHover(null)} className="nav-pill glass-nav relative hidden md:flex items-center gap-1 rounded-full p-1">
            <span
              aria-hidden="true"
              className="glass-bubble"
              style={{
                width: bubble.w,
                transform: `translateX(${bubble.x - 4}px) scale(${squish ? '1.12, .86' : '1, 1'})`,
                opacity: bubble.on ? 1 : 0,
              }}
            />
            {navLinks.map(l => (
              <a
                key={l.href}
                href={l.href}
                onMouseEnter={() => setHover(l.href)}
                className="relative z-[1] px-4 h-9 inline-flex items-center rounded-full text-[13px] font-medium transition-colors duration-300"
                style={{ color: target === l.href ? 'var(--text)' : 'var(--muted)' }}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} aria-label="Toggle theme" className="nav-pill w-11 h-11 rounded-full grid place-items-center">
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a href={LINKS.resume} download="Jahanzaib_Mughal_Resume.pdf" aria-label="Download resume" className="nav-pill w-11 h-11 rounded-full grid place-items-center">
              <Download size={17} />
            </a>
            <a href="#contact" className="btn btn-accent !h-11 !text-sm whitespace-nowrap max-sm:!pl-1.5">
              <span className="hidden sm:inline">Let's talk</span>
              <span className="ic !w-8 !h-8">
                <ArrowUpRight size={15} />
              </span>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
};
