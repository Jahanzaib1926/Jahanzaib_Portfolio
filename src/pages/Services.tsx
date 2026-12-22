import { Palette, Code2, Rocket } from 'lucide-react';
import { services } from '../data';

const icons = [Palette, Code2, Rocket];

export const Services = () => (
  <section id="services" className="sec">
    <div className="wrap">
      <div className="label reveal">
        <b>01</b> What I do
      </div>
      <h2 className="h-sec mt-5 reveal">
        One person. <span className="serif">The whole product.</span>
      </h2>

      <div className="mt-16 grid md:grid-cols-3 gap-4">
        {services.map((s, i) => {
          const Icon = icons[i];
          return (
            <div key={s.no} className="card p-7 h-full flex flex-col reveal transition-transform duration-500 hover:-translate-y-1" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="flex items-start justify-between">
                <span className="w-11 h-11 rounded-xl grid place-items-center" style={{ background: 'var(--card-2)', border: '1px solid var(--line)' }}>
                  <Icon size={19} style={{ color: 'var(--accent)' }} />
                </span>
                <span className="mono text-[11px] muted">{s.no}</span>
              </div>
              <h3 className="mt-16 text-2xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-3 mb-6 text-[15px] leading-relaxed muted">{s.text}</p>
              <p className="mt-auto pt-5 mono text-[11px] leading-relaxed muted" style={{ borderTop: '1px solid var(--line)' }}>
                {s.meta}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);
