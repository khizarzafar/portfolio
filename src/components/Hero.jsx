import DotPortrait from './DotPortrait.jsx';
import { person } from '../data/profile.js';

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="hero__portrait">
        <DotPortrait src={person.avatar} crop={person.avatarCrop} label={`Portrait of ${person.name}, drawn in dots`} />
      </div>

      <div className="hero__meta">
        <p>{person.role}</p>
        <p className="hero__status">
          <span className="live-dot" aria-hidden="true" />
          {person.status}
        </p>
      </div>

      <div className="hero__text">
        <h1 id="hero-name" className="hero__name">
          <span>Khizar</span>
          <span>Hayyat Zafar</span>
        </h1>
        <p className="hero__intro">{person.intro}</p>
        <div className="hero__actions">
          <a className="btn btn--signal" href="#work">
            See my projects
          </a>
          <a className="btn btn--ghost btn--beam" href="#contact">
            Get in touch
          </a>
        </div>
      </div>

      <p className="hero__hint" aria-hidden="true">
        Move your cursor over the portrait
      </p>
    </section>
  );
}
