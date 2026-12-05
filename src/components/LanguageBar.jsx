import { languages } from '../data/profile.js';

const colors = ['var(--signal)', 'var(--viridis-green)', 'var(--viridis-teal)'];

export default function LanguageBar() {
  const total = languages.reduce((s, l) => s + l.count, 0);
  return (
    <section className="langbar wrap" aria-labelledby="langbar-title">
      <h2 id="langbar-title" className="langbar__title">
        {total} public repositories on GitHub, by language
      </h2>
      <div className="langbar__bar" role="img" aria-label={languages.map((l) => `${l.name}: ${l.count}`).join(', ')}>
        {languages.map((l, i) => (
          <span key={l.name} style={{ flexGrow: l.count, background: colors[i] }} />
        ))}
      </div>
      <ul className="langbar__legend">
        {languages.map((l, i) => (
          <li key={l.name} style={{ flexGrow: l.count }}>
            <span className="langbar__swatch" style={{ background: colors[i] }} aria-hidden="true" />
            <span className="num">{l.count}</span> {l.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
