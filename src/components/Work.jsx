import { work, moreWork, firstProjects } from '../data/profile.js';
import { InsuranceVisual, RagFlow, MnistVisual } from './Visuals.jsx';

const visuals = { insurance: InsuranceVisual, rag: RagFlow, mnist: MnistVisual };

export default function Work() {
  return (
    <section className="work wrap section" id="work" aria-labelledby="work-title">
      <header className="section-head">
        <h2 id="work-title" className="display">
          Things I’ve built.
        </h2>
        <p>Three projects that show the whole path: data in, a model in the middle, something usable out.</p>
      </header>

      <div className="work__list">
        {work.map((p) => {
          const Visual = visuals[p.id];
          return (
            <article className="project" key={p.id} aria-labelledby={`p-${p.id}`}>
              <div className="project__visual">
                <Visual />
              </div>
              <div className="project__text">
                <p className="project__kind">{p.kind}</p>
                <h3 id={`p-${p.id}`} className="project__title">
                  {p.title}
                </h3>
                <p>{p.summary}</p>
                <dl className="project__facts">
                  {p.facts.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="project__stack">{p.stack.join(', ')}</p>
                <div className="project__links">
                  {p.links.map((l, i) => (
                    <a
                      key={l.href}
                      className={i === 0 ? 'btn btn--ghost' : 'link'}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="more">
        <h3 className="more__title">More analysis and models</h3>
        <ul className="rows">
          {moreWork.map((m) => (
            <li key={m.href}>
              <a href={m.href} target="_blank" rel="noreferrer">
                <span className="rows__title">{m.title}</span>
                <span className="rows__note">{m.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="more more--first">
        <div>
          <h3 className="more__title">Where I started</h3>
          <p className="more__note">{firstProjects.note}</p>
        </div>
        <ul className="first">
          {firstProjects.items.map((f) => (
            <li key={f.href}>
              <a className="link" href={f.href} target="_blank" rel="noreferrer">
                {f.title}
              </a>
              <span className="first__lang">{f.lang}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
