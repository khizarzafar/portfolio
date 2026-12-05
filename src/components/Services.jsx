import { useRef, useState } from 'react';
import { services } from '../data/profile.js';

export default function Services() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const s = services[active];

  const onKeyDown = (e) => {
    const last = services.length - 1;
    let next = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = active === last ? 0 : active + 1;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = active === 0 ? last : active - 1;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = last;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <section className="services wrap section" id="services" aria-labelledby="services-title">
      <header className="section-head">
        <h2 id="services-title" className="display">
          What I can build for you.
        </h2>
        <p>Pick what you need. Each one comes with the tools I use and a project where I’ve already done it.</p>
      </header>

      <div className="services__grid">
        <div className="services__tabs" role="tablist" aria-label="Services" aria-orientation="vertical">
          {services.map((item, i) => (
            <button
              key={item.id}
              ref={(el) => (tabs.current[i] = el)}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={i === active}
              aria-controls={`panel-${item.id}`}
              tabIndex={i === active ? 0 : -1}
              className="services__tab"
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div
          key={s.id}
          className="services__panel"
          role="tabpanel"
          id={`panel-${s.id}`}
          aria-labelledby={`tab-${s.id}`}
          tabIndex={0}
        >
          <h3 className="services__title">{s.title}</h3>
          <p className="services__body">{s.body}</p>
          <div className="services__cols">
            <div>
              <h4>You get</h4>
              <ul className="plain">
                {s.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Tools</h4>
              <ul className="plain">
                {s.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>See it in</h4>
              <ul className="plain">
                {s.proof.map((p) => (
                  <li key={p.href}>
                    <a className="link" href={p.href} target="_blank" rel="noreferrer">
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <a className="btn btn--solid" href="#contact">
            Start a project
          </a>
        </div>
      </div>
    </section>
  );
}
