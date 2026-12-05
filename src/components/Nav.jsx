import { useEffect, useState } from 'react';

const items = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#tools', label: 'Tools' },
  { href: '#about', label: 'About' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="nav" data-scrolled={scrolled} data-open={open}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="nav__inner">
        <a className="nav__name" href="#top" onClick={close}>
          Khizar Hayyat Zafar
        </a>
        <button
          type="button"
          className="nav__menu"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav-links" className="nav__links" aria-label="Main">
          {items.map((i) => (
            <a key={i.href} href={i.href} onClick={close}>
              {i.label}
            </a>
          ))}
          <a className="btn btn--ghost btn--small btn--beam" href="#contact" onClick={close}>
            Let’s talk
          </a>
        </nav>
      </div>
    </header>
  );
}
