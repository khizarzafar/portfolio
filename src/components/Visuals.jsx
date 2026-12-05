// Small diagrams that show how each featured project works.

export function InsuranceVisual() {
  return (
    <figure className="viz viz--code">
      <figcaption>An example request to the deployed model</figcaption>
      <pre>
        <code>
          <span className="tok-verb">POST</span> /predict{'\n'}
          {'{'}
          {'\n  '}
          <span className="tok-key">"age"</span>: <span className="tok-num">31</span>,{'\n  '}
          <span className="tok-key">"bmi"</span>: <span className="tok-num">27.4</span>,{'\n  '}
          <span className="tok-key">"children"</span>: <span className="tok-num">1</span>,{'\n  '}
          <span className="tok-key">"smoker"</span>: <span className="tok-str">"no"</span>,{'\n  '}
          <span className="tok-key">"region"</span>: <span className="tok-str">"southeast"</span>
          {'\n}'}
        </code>
      </pre>
      <div className="viz__flow" aria-hidden="true">
        <span>StandardScaler</span>
        <span className="viz__arrow" />
        <span>Linear regression</span>
        <span className="viz__arrow" />
        <span className="viz__out">Yearly charges, USD</span>
      </div>
    </figure>
  );
}

const ragSteps = ['Lecture playlist', 'Audio via ffmpeg', 'Whisper transcribes', 'Timestamped chunks', 'Retrieval'];

export function RagFlow() {
  const h = 52;
  const gap = 22;
  const total = ragSteps.length * h + (ragSteps.length - 1) * gap;
  return (
    <figure className="viz viz--rag">
      <figcaption>How a lecture becomes searchable text</figcaption>
      <svg viewBox={`0 0 320 ${total}`} role="img" aria-label={ragSteps.join(', then ')}>
        {ragSteps.map((s, i) => {
          const y = i * (h + gap);
          const last = i === ragSteps.length - 1;
          return (
            <g key={s}>
              <rect
                x="1"
                y={y + 1}
                width="318"
                height={h - 2}
                rx="6"
                fill={last ? 'var(--signal)' : 'transparent'}
                stroke={last ? 'var(--signal)' : 'var(--rule)'}
              />
              <text
                x="20"
                y={y + h / 2 + 5}
                fill={last ? 'var(--slate)' : 'var(--paper)'}
                fontFamily="var(--font-body)"
                fontSize="15"
              >
                {s}
              </text>
              {i === 2 && (
                <text x="300" y={y + h / 2 + 4} textAnchor="end" fill="var(--fog)" fontFamily="var(--font-mono)" fontSize="11">
                  hi → en
                </text>
              )}
              {!last && (
                <path
                  d={`M160 ${y + h + 3} V ${y + h + gap - 4} m -4 -5 l 4 5 l 4 -5`}
                  stroke="var(--fog)"
                  fill="none"
                  strokeWidth="1.2"
                />
              )}
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

// A 28 x 28 handwritten-looking "7", generated from two strokes.
function digitSeven() {
  const n = 28;
  const segs = [
    [6, 7, 21, 6.5],
    [21, 6.5, 12, 23],
  ];
  const cells = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      let d = Infinity;
      for (const [x1, y1, x2, y2] of segs) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)));
        d = Math.min(d, Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy)));
      }
      const v = Math.max(0, 1 - d / 2.1);
      if (v > 0) cells.push({ x, y, v });
    }
  }
  return cells;
}
const seven = digitSeven();

export function MnistVisual() {
  return (
    <figure className="viz viz--mnist">
      <figcaption>28 × 28 pixels in, ten classes out</figcaption>
      <div className="mnist">
        <svg viewBox="0 0 28 28" className="mnist__digit" role="img" aria-label="A handwritten seven as a 28 by 28 pixel grid">
          <rect width="28" height="28" fill="var(--slate)" />
          {seven.map((c) => (
            <rect key={`${c.x}-${c.y}`} x={c.x + 0.06} y={c.y + 0.06} width="0.88" height="0.88" fill="var(--paper)" opacity={c.v} />
          ))}
        </svg>
        <ol className="mnist__classes" aria-label="Output classes, 7 selected">
          {Array.from({ length: 10 }, (_, i) => (
            <li key={i} data-hit={i === 7}>
              {i}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
