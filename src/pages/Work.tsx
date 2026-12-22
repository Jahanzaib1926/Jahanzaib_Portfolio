import { useEffect, useState } from 'react';
import { ArrowUpRight, X, Download } from 'lucide-react';
import { works, devProjects, type Work as WorkT, type Shot } from '../data';
import { LINKS } from '../links';

type Filter = 'all' | 'design' | 'dev';

const TypeCard = ({ w }: { w: WorkT }) => (
  <div className="absolute inset-0 flex items-center justify-center p-8 lg:p-12">
    <div className="relative z-[1] w-full rounded-2xl overflow-hidden shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]" style={{ aspectRatio: '16/10', background: '#0e0e13', border: '1px solid rgba(255,255,255,.1)' }}>
      <div className="flex items-center gap-1.5 px-4 h-9" style={{ borderBottom: '1px solid rgba(255,255,255,.07)' }}>
        <i className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <i className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <i className="w-2.5 h-2.5 rounded-full bg-white/15" />
      </div>
      <div className="absolute inset-0 top-9 flex flex-col justify-end p-7 lg:p-9 text-[#f5f2ec]">
        <span className="mono text-[11px] tracking-[.16em] uppercase" style={{ color: 'rgba(245,242,236,.55)' }}>{w.type}</span>
        <span className="mt-2 font-bold tracking-[-.05em] leading-none text-[clamp(2.2rem,4vw,3.4rem)]">
          {w.title}
          <span style={{ color: 'var(--accent)' }}>.</span>
        </span>
        <span className="serif text-lg mt-2" style={{ color: 'rgba(245,242,236,.7)' }}>{w.tagline}</span>
        <span className="mono text-[11px] mt-5" style={{ color: 'rgba(245,242,236,.45)' }}>{w.stack.join('  /  ')}</span>
      </div>
    </div>
  </div>
);

const CoverArt = ({ w }: { w: WorkT }) => {
  if (w.cover[0]?.kind === 'type') return <TypeCard w={w} />;
  const one = w.cover.length === 1 && w.cover[0].kind === 'wide';
  if (one) {
    return (
      <div className="absolute inset-0 flex items-center justify-center p-8 lg:p-10">
        <img src={w.cover[0].src} alt={w.title} loading="lazy" className="relative z-[1] w-full max-h-full object-cover rounded-2xl shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]" style={{ aspectRatio: '16/10' }} />
      </div>
    );
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-4 px-6 py-10">
      {w.cover.map((s, i) => (
        <img
          key={s.src}
          src={s.src}
          alt=""
          loading="lazy"
          className={`relative z-[1] h-[84%] w-auto object-contain transition-transform duration-700 ${s.kind === 'phone' ? 'drop-shadow-2xl' : 'rounded-xl shadow-2xl'}`}
          style={{ transform: w.cover.length === 3 ? `translateY(${i === 1 ? -14 : 10}px) rotate(${(i - 1) * 4}deg)` : `translateY(${i % 2 ? -10 : 10}px)` }}
        />
      ))}
    </div>
  );
};

const shotClass = (s: Shot) =>
  s.kind === 'phone' ? 'h-[460px] w-auto drop-shadow-2xl' : s.kind === 'tall' ? 'h-[460px] w-auto rounded-2xl' : 'h-[460px] w-auto max-w-[86vw] rounded-2xl object-cover';

export const Work = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<WorkT | null>(null);
  const list = works.filter(w => filter === 'all' || w.group === filter);
  const count = (f: Filter) => (f === 'all' ? works.length : works.filter(w => w.group === f).length);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'design', label: 'UI/UX' },
    { id: 'dev', label: 'Development' },
  ];

  return (
    <section id="work" className="sec">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <div className="label reveal">
              <b>02</b> Selected work
            </div>
            <h2 className="h-sec mt-5 reveal">
              Things I've <span className="serif">designed &amp; built.</span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 reveal">
            <a href={LINKS.uiuxPdf} download="Jahanzaib_Mughal_UIUX_Portfolio.pdf" className="nav-pill h-11 px-4 rounded-full inline-flex items-center gap-2 text-[13px] font-medium whitespace-nowrap">
              <Download size={15} /> Case study PDF
            </a>
            <div className="nav-pill rounded-full p-1 flex">
              {filters.map(f => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className="h-9 px-4 rounded-full text-[13px] font-medium transition-colors"
                  style={filter === f.id ? { background: 'var(--text)', color: 'var(--bg)' } : { color: 'var(--muted)' }}
                >
                  {f.label}
                  <sup className="ml-1 mono text-[9px] opacity-70">{count(f.id)}</sup>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6">
          {list.map((w, i) => (
            <article key={w.id} className="work-card" style={{ ['--i' as string]: i }}>
              <button
                onClick={() => setOpen(w)}
                className="group card w-full text-left overflow-hidden grid lg:grid-cols-2 min-h-[540px]"
                style={{ boxShadow: 'var(--shadow)' }}
              >
                <div className={`p-8 lg:p-11 flex flex-col ${i % 2 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-xl grid place-items-center serif text-[22px]" style={{ background: 'var(--card-2)', border: '1px solid var(--line-2)', color: 'var(--accent)' }}>
                        {w.initial}
                      </span>
                      <div>
                        <div className="text-[13px] font-medium" style={{ color: 'var(--accent)' }}>
                          {w.type}
                        </div>
                        <div className="mono text-[11px] muted mt-0.5">{w.meta}</div>
                      </div>
                    </div>
                    <span className="serif text-4xl muted">{String(i + 1).padStart(2, '0')}</span>
                  </div>

                  <h3 className="mt-8 text-[clamp(2.4rem,4.4vw,3.6rem)] font-bold tracking-[-.05em] leading-none">{w.title}</h3>
                  <p className="serif text-[22px] mt-3">{w.tagline}</p>
                  <p className="mt-4 text-[15px] leading-relaxed muted line-clamp-3">{w.description}</p>

                  <div className="mt-7 grid grid-cols-3 gap-2.5">
                    {w.stats.map(s => (
                      <div key={s.label} className="stat">
                        <div className="text-xl font-bold tracking-tight" style={{ color: 'var(--accent)' }}>
                          {s.value}
                        </div>
                        <div className="text-[11px] leading-snug muted mt-0.5">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-7 flex items-center justify-between gap-4">
                    <span className="mono text-[11px] muted">{w.stack.join('  /  ')}</span>
                    <span className="inline-flex items-center gap-2 h-10 pl-4 pr-1.5 rounded-full text-[13px] font-semibold flex-none" style={{ background: 'var(--text)', color: 'var(--bg)' }}>
                      View case study
                      <span className="w-7 h-7 rounded-full grid place-items-center transition-transform duration-500 group-hover:-rotate-45" style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}>
                        <ArrowUpRight size={14} />
                      </span>
                    </span>
                  </div>
                </div>

                <div className={`panel-img min-h-[360px] ${i % 2 ? 'lg:order-1' : ''}`} style={{ ['--tint' as string]: w.tint }}>
                  <CoverArt w={w} />
                </div>
              </button>
            </article>
          ))}
        </div>

        {filter !== 'design' && (
          <div className="mt-28">
            <div className="label reveal">More development work</div>
            <div className="mt-8" style={{ borderTop: '1px solid var(--line)' }}>
              {devProjects.map(p => (
                <div key={p.title} className="reveal grid md:grid-cols-[1.1fr_1.6fr_1fr] gap-3 md:gap-8 py-6" style={{ borderBottom: '1px solid var(--line)' }}>
                  <div>
                    <div className="text-xl font-semibold tracking-tight">{p.title}</div>
                    <div className="mono text-[11px] muted mt-1">
                      {p.role}
                      {p.period !== '—' ? ` · ${p.period}` : ''}
                    </div>
                  </div>
                  <p className="text-[15px] leading-relaxed muted">{p.summary}</p>
                  <div className="mono text-[11px] muted md:text-right">{p.stack.join(' / ')}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {open && (
        <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center sm:p-6" style={{ background: 'rgba(0,0,0,.6)', backdropFilter: 'blur(10px)', animation: 'fadeIn .3s' }} onClick={() => setOpen(null)}>
          <div
            className="card w-full max-w-5xl max-h-[92vh] overflow-y-auto no-scrollbar rounded-b-none sm:rounded-[28px]"
            style={{ boxShadow: 'var(--shadow)', animation: 'sheetUp .5s var(--ease)' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex justify-between items-start gap-4 p-7 sm:p-9 pb-5" style={{ background: 'linear-gradient(var(--card) 70%, transparent)' }}>
              <div>
                <div className="text-[13px] font-medium" style={{ color: 'var(--accent)' }}>
                  {open.type}
                </div>
                <h3 className="mt-1 text-4xl font-bold tracking-[-.04em]">{open.title}</h3>
                <p className="serif text-xl mt-1">{open.tagline}</p>
              </div>
              <button onClick={() => setOpen(null)} aria-label="Close" className="w-12 h-12 rounded-full grid place-items-center flex-none" style={{ background: 'var(--card-2)', border: '1px solid var(--line-2)' }}>
                <X size={18} />
              </button>
            </div>
            <div className="px-7 sm:px-9 pb-9">
              <p className="text-[17px] leading-relaxed muted max-w-3xl">{open.description}</p>
              {open.gallery.length > 0 && <div className="mt-7 flex gap-4 overflow-x-auto no-scrollbar snap-x -mx-7 px-7 sm:-mx-9 sm:px-9 pb-2">
                {open.gallery.map(s => (
                  <img key={s.src} src={s.src} alt="" loading="lazy" className={`snap-start flex-none ${shotClass(s)}`} />
                ))}
              </div>}
              <div className="mt-9 grid md:grid-cols-[1.5fr_1fr] gap-10">
                <div>
                  <div className="label mb-4">What I did</div>
                  <ul className="space-y-3">
                    {open.details.map(d => (
                      <li key={d} className="flex gap-3 text-[15px] leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full flex-none" style={{ background: 'var(--accent)' }} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="label mb-4">Stack</div>
                  <p className="text-[15px] leading-relaxed">{open.stack.join(' · ')}</p>
                  <div className="label mt-7 mb-4">Year · Platform</div>
                  <p className="text-[15px]">{open.meta}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
