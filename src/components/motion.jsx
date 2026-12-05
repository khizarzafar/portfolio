import { createContext, useContext, useEffect, useState } from 'react';

const MotionContext = createContext({ motion: true, setMotion: () => {} });

const query = '(prefers-reduced-motion: reduce)';

export function MotionProvider({ children }) {
  const [motion, setMotion] = useState(() =>
    typeof window === 'undefined' ? true : !window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMotion(!mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off';
  }, [motion]);

  return <MotionContext.Provider value={{ motion, setMotion }}>{children}</MotionContext.Provider>;
}

export const useMotion = () => useContext(MotionContext);

export function MotionToggle() {
  const { motion, setMotion } = useMotion();
  return (
    <button
      type="button"
      className="motion-toggle"
      aria-pressed={!motion}
      onClick={() => setMotion(!motion)}
    >
      <span className="motion-toggle__dot" data-on={motion} aria-hidden="true" />
      {motion ? 'Pause motion' : 'Play motion'}
    </button>
  );
}
