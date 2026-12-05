import { tools, timeline, links, person } from '../data/profile.js';

export function Tools() {
  return (
    <section className="tools wrap section" id="tools" aria-labelledby="tools-title">
      <header className="section-head">
        <h2 id="tools-title" className="display">
          Tools I work with.
        </h2>
        <p>The libraries and services behind the projects above, grouped by where they sit in the work.</p>
      </header>
      <div className="tools__grid">
        {tools.map((g) => (
          <div key={g.group} className="tools__group">
            <h3>{g.group}</h3>
            <ul className="plain">
              {g.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Timeline() {
  return (
    <section className="timeline wrap section" aria-labelledby="timeline-title">
      <header className="section-head">
        <h2 id="timeline-title" className="display">
          Started with code.
          <br />
          Stayed for the data.
        </h2>
      </header>
      <ol className="timeline__list">
        {timeline.map((t, i) => (
          <li key={t.year} data-last={i === timeline.length - 1}>
            <span className="timeline__year">{t.year}</span>
            <h3>{t.title}</h3>
            <p>{t.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Contact() {
  const email = links.find((l) => l.label === 'Email');
  const rest = links.filter((l) => l.label !== 'Email');
  return (
    <section className="contact wrap section section--signal" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="contact__title">
        Have a dataset and a question?
        <br />
        Let’s talk.
      </h2>
      <p className="contact__lead">
        Freelance projects, full-time roles, or just an idea you want to test. Tell me what you’re working on and what
        you’d like it to do.
      </p>
      <a className="contact__email" href={email.href}>
        {email.text}
      </a>
      <ul className="contact__links">
        {rest.map((l) => (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noreferrer">
              <span>{l.label}</span>
              <span className="contact__handle">{l.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer wrap">
      <p>© {new Date().getFullYear()} {person.name}</p>
      <p>The portrait at the top is my photo, redrawn as dots.</p>
    </footer>
  );
}
