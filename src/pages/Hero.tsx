import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
import { marquee } from '../data';
import { LINKS } from '../links';

// Minimal hero: one headline, one line, one action (ClipShift-style prompt bar).
export const Hero = () => (
  <>
    <section id="top" className="hero-video relative min-h-[100svh] flex items-center justify-center pt-28 pb-20 overflow-hidden isolate">
      <video
        className="absolute inset-0 -z-20 w-full h-full object-cover"
        src="/video/hero.mp4"
        poster="/video/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: 'linear-gradient(180deg, rgba(7,7,10,.55) 0%, rgba(7,7,10,.45) 45%, var(--bg) 100%)' }}
      />

      <div className="wrap w-full text-center">
        <h1 className="font-bold tracking-[-.045em] leading-[1.02] text-[clamp(2.8rem,6.6vw,5.6rem)]">
          Pixel-perfect design.
          <br />
          Code that <span className="serif">ships.</span>
        </h1>

        <a
          href="#contact"
          className="group mt-11 mx-auto flex items-center gap-3 w-full max-w-[620px] h-16 pl-6 pr-2 rounded-full text-left transition-colors"
          style={{ background: 'rgba(17,17,23,.55)', border: '1px solid rgba(255,255,255,.14)', backdropFilter: 'blur(14px)' }}
        >
          <span className="flex-1 text-[16px] muted truncate">Need a designer who can code? Tell me about the role…</span>
          <span
            className="w-12 h-12 rounded-full grid place-items-center flex-none transition-transform duration-500 group-hover:translate-x-0.5"
            style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            <ArrowRight size={18} />
          </span>
        </a>

        <div className="mt-7 flex items-center justify-center gap-6 text-[14px] muted">
          <a href="#work" className="hover:opacity-70" style={{ color: '#f5f2ec' }}>
            View work
          </a>
          <span aria-hidden="true">·</span>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
          <a href={LINKS.resume} download="Jahanzaib_Mughal_Resume.pdf" className="hover:opacity-70">
            Resume
          </a>
        </div>
      </div>
    </section>

    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[...marquee, ...marquee].map((m, i) => (
          <Fragment key={i}>
            <span>{m}</span>
            <i>✦</i>
          </Fragment>
        ))}
      </div>
    </div>
  </>
);
