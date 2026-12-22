import { useEffect, useState } from 'react';
import { ArrowUpRight, Plus, Copy, Check } from 'lucide-react';
import { skillRows, process, faqs } from '../data';
import { LINKS } from '../links';

export const Skills = () => (
  <section id="skills" className="sec !pb-16">
    <div className="wrap">
      <div className="label reveal">
        <b>03</b> Skills &amp; tools
      </div>
      <h2 className="h-sec mt-5 reveal">
        The kit I <span className="serif">design &amp; build</span> with.
      </h2>
    </div>
    <div className="mt-14 flex flex-col fade-x overflow-hidden" style={{ borderBlock: '1px solid var(--line)' }}>
      {skillRows.map((row, r) => (
        <div key={r} className="py-6" style={r ? { borderTop: '1px solid var(--line)' } : undefined}>
          <div className={`logo-track !gap-10 ${r % 2 ? 'rev' : ''}`}>
            {[...row, ...row].map((s, i) => (
              <span key={i} className="inline-flex items-center gap-3.5 whitespace-nowrap text-[clamp(1.3rem,2.3vw,1.9rem)] font-semibold tracking-[-.03em]">
                <img src={s.logo} alt="" className={`w-8 h-8 object-contain ${s.mono ? 'logo-mono' : ''}`} loading="lazy" />
                {s.name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

const aboutStats = [
  { v: '5+', l: 'years building products' },
  { v: '10+', l: 'apps & web products designed' },
  { v: '15+', l: 'client projects shipped' },
  { v: 'UK · UAE', l: 'and international clients' },
];

export const About = () => (
  <section id="about" className="sec">
    <div className="wrap grid lg:grid-cols-[1fr_1fr] gap-14">
      <div>
        <div className="label reveal">
          <b>04</b> About
        </div>
        <h2 className="h-sec mt-5 reveal">
          Design and code, <span className="serif">in one pair of hands.</span>
        </h2>
      </div>
      <div className="reveal">
        <p className="text-[19px] leading-relaxed">
          I'm a UI/UX Designer and Full-Stack Developer from Pakistan, working remotely with teams in the UK, UAE and beyond.
        </p>
        <p className="mt-5 text-[16px] leading-relaxed muted">
          I design in Figma and as working prototypes, then build with React, Next.js, Node.js and NestJS. Because I ship the
          code too, my designs are realistic to build, consistent across screens and easy to hand off. From SaaS dashboards
          and government portals to native iOS apps and landing pages, I care about clear hierarchy, calm layouts and flows
          that convert.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-3">
          {aboutStats.map(s => (
            <div key={s.l} className="card p-5">
              <div className="text-3xl font-bold tracking-tight">{s.v}</div>
              <div className="text-[13px] muted mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const Process = () => (
  <section id="process" className="sec">
    <div className="wrap">
      <div className="label reveal">
        <b>05</b> Process
      </div>
      <h2 className="h-sec mt-5 reveal">
        From idea to <span className="serif">launch.</span>
      </h2>
      <div className="mt-20 relative">
        <div className="absolute left-0 right-0 top-[7px] h-px hidden md:block" style={{ background: 'linear-gradient(90deg, var(--accent-2), var(--accent))' }} />
        <div className="grid md:grid-cols-4 gap-10">
          {process.map((p, i) => (
            <div key={p.step} className="reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="relative block w-[15px] h-[15px] rounded-full" style={{ background: 'var(--bg)', border: '2px solid var(--accent)' }} />
              <div className="mono text-[11px] mt-7" style={{ color: 'var(--accent)' }}>
                STEP {p.step}
              </div>
              <h3 className="text-2xl font-semibold tracking-tight mt-3">{p.title}</h3>
              <p className="text-[14px] leading-relaxed muted mt-3">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const Faq = () => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="sec">
      <div className="wrap grid lg:grid-cols-[.8fr_1.2fr] gap-14">
        <div>
          <div className="label reveal">
            <b>06</b> Questions
          </div>
          <h2 className="h-sec mt-5 reveal">
            Answered <span className="serif">plainly.</span>
          </h2>
        </div>
        <div style={{ borderTop: '1px solid var(--line)' }}>
          {faqs.map((f, i) => (
            <div key={f.q} style={{ borderBottom: '1px solid var(--line)' }}>
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center gap-5 py-6 text-left">
                <span className="mono text-[11px] muted">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 text-[18px] font-medium tracking-tight">{f.q}</span>
                <span className="w-8 h-8 rounded-full grid place-items-center flex-none transition-transform duration-500" style={{ border: '1px solid var(--line-2)', transform: open === i ? 'rotate(45deg)' : 'none' }}>
                  <Plus size={14} />
                </span>
              </button>
              <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: open === i ? '1fr' : '0fr' }}>
                <div className="overflow-hidden">
                  <p className="pl-10 pr-12 pb-6 text-[15px] leading-relaxed muted">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EMAIL = LINKS.email;

export const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState('');
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Karachi' }));
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: ignore */
    }
  };

  return (
    <section id="contact" className="relative pt-36 pb-10 overflow-hidden isolate">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{ maskImage: 'linear-gradient(to bottom, transparent 0%, #000 45%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 45%)' }}
      >
        <div className="aurora" style={{ opacity: 0.5 }}>
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="wrap">
        <div className="label reveal">
          <b>07</b> Contact
        </div>
        <h2 className="reveal mt-6 font-bold tracking-[-.06em] leading-[.9] text-[clamp(3.4rem,10vw,8.5rem)]">
          Let's <span className="serif grad-text">build it.</span>
        </h2>

        <div className="mt-12 flex flex-wrap items-center gap-3 reveal">
          <a href={`mailto:${EMAIL}`} className="group inline-flex items-center gap-4 h-[72px] pl-7 pr-2.5 rounded-full card" style={{ background: 'var(--card)' }}>
            <span className="text-[clamp(1.1rem,2.6vw,2rem)] font-semibold tracking-tight">{EMAIL}</span>
            <span className="w-12 h-12 rounded-full grid place-items-center transition-transform duration-500 group-hover:-rotate-45" style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}>
              <ArrowUpRight size={20} />
            </span>
          </a>
          <button onClick={copy} className="h-10 px-4 rounded-full text-[13px] font-medium inline-flex items-center gap-2" style={{ border: '1px solid var(--line-2)' }}>
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy email'}
          </button>
        </div>

        <div className="mt-20 pt-8 grid sm:grid-cols-3 gap-10" style={{ borderTop: '1px solid var(--line)' }}>
          <div>
            <div className="label mb-4">Open to</div>
            <ul className="space-y-1.5 text-[15px]">
              <li>Full-time remote roles</li>
              <li>UI/UX design projects</li>
              <li>Web &amp; app development</li>
            </ul>
          </div>
          <div>
            <div className="label mb-4">Elsewhere</div>
            <ul className="space-y-1.5 text-[15px]">
              <li>
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:opacity-70">
                  LinkedIn <ArrowUpRight size={14} />
                </a>
              </li>
              <li>
                <a href={LINKS.resume} download="Jahanzaib_Mughal_Resume.pdf" className="inline-flex items-center gap-1 hover:opacity-70">
                  Resume (PDF) <ArrowUpRight size={14} />
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="label mb-4">Local time</div>
            <p className="text-[15px]">{time} local</p>
            <p className="text-[15px] muted">Lahore, Pakistan · GST −1 / CET +4</p>
          </div>
        </div>


        <div className="mt-20 text-center font-bold tracking-[-.07em] leading-[.85] text-[clamp(4.5rem,17vw,15rem)] select-none" aria-hidden="true">
          Jahanzaib<span style={{ color: 'var(--accent)' }}>.</span>
        </div>

        <div className="mt-8 pt-6 flex flex-wrap gap-3 justify-between text-[12px] muted" style={{ borderTop: '1px solid var(--line)' }}>
          <span>© {new Date().getFullYear()} Jahanzaib Mughal. Designed &amp; built with care.</span>
          <a href="#top" className="hover:opacity-70">
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
};
