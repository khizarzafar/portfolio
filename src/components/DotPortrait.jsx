import { useEffect, useRef } from 'react';
import { useMotion } from './motion.jsx';

/*
 * Draws the avatar as a grid of dots, the way a model sees an image:
 * each cell's brightness becomes a dot's size. On load the dots fly in
 * from noise and settle into the face. Dots near the pointer "activate"
 * in the accent color and lean away from it.
 */

const PAPER = [236, 233, 226];
const SIGNAL = [240, 221, 78];
const TEAL = [33, 145, 140]; // viridis teal: the empty feature map around the face
const INTRO_MS = 1900;
// After the dots settle, one yellow scan line passes down the face, the
// way a model reads an image row by row. Then the portrait rests.
const SCAN_START = 1700;
const SCAN_MS = 1300;
const SETTLE_MS = SCAN_START + SCAN_MS + 500;
const REACH = 110; // pointer influence radius, CSS px

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

// Downscale in halving steps so each sample averages its whole cell,
// which keeps eyes and brows crisp instead of aliased.
function downscale(img, crop, cols) {
  const [sx, sy, sSize] = crop || [0, 0, Math.min(img.naturalWidth, img.naturalHeight)];
  let src = img;
  let srcX = sx;
  let srcY = sy;
  let cur = sSize;
  while (cur / 2 > cols) {
    const next = Math.round(cur / 2);
    const c = document.createElement('canvas');
    c.width = c.height = next;
    const cx = c.getContext('2d');
    cx.imageSmoothingQuality = 'high';
    cx.drawImage(src, srcX, srcY, cur, cur, 0, 0, next, next);
    src = c;
    srcX = srcY = 0;
    cur = next;
  }
  const out = document.createElement('canvas');
  out.width = out.height = cols;
  const ctx = out.getContext('2d', { willReadFrequently: true });
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(src, srcX, srcY, cur, cur, 0, 0, cols, cols);
  return ctx.getImageData(0, 0, cols, cols).data;
}

function sampleImage(img, crop, cols) {
  const rows = cols;
  const n = cols * rows;
  const data = downscale(img, crop, cols);
  const raw = new Float32Array(n);
  const subject = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const r = data[i * 4] / 255;
    const g = data[i * 4 + 1] / 255;
    const b = data[i * 4 + 2] / 255;
    raw[i] = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    // The photo has a blue studio backdrop: the bluer a pixel, the more
    // likely it is background. Skin, hair and shirt are neutral or warm.
    const blue = (b - r) * 255;
    subject[i] = Math.min(1, Math.max(0, (40 - blue) / 22));
  }

  // Despeckle: tiny highlights (the catchlights in the eyes) are only a
  // few cells wide. Left alone, the sharpening below turns them into a
  // cluster of bright dots that floats on the face. Cap each cell at its
  // fourth-brightest neighbor plus a little, which flattens specks of up
  // to about 2x2 cells but leaves edges and larger shapes untouched.
  const clean = new Float32Array(raw);
  const nb = new Float32Array(8);
  for (let y = 1; y < rows - 1; y++) {
    for (let x = 1; x < cols - 1; x++) {
      let k = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx || dy) nb[k++] = raw[(y + dy) * cols + x + dx];
        }
      }
      nb.sort();
      const cap = nb[4] + 0.05; // nb[4] is the 4th brightest of 8
      const i = y * cols + x;
      if (raw[i] > cap) clean[i] = cap;
    }
  }
  raw.set(clean);

  // Unsharp mask: boost local contrast so features read at dot scale.
  const lum = new Float32Array(n);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let sum = 0;
      let cnt = 0;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= cols || yy >= rows) continue;
          sum += raw[yy * cols + xx];
          cnt++;
        }
      }
      const i = y * cols + x;
      lum[i] = raw[i] + 0.9 * (raw[i] - sum / cnt);
    }
  }

  // Auto-levels over the person only, so the face uses the full dot range.
  const vals = [];
  for (let i = 0; i < n; i++) if (subject[i] > 0.5) vals.push(lum[i]);
  vals.sort((a, b) => a - b);
  const lo = vals.length ? vals[Math.floor(vals.length * 0.04)] : 0;
  const hi = vals.length ? vals[Math.floor(vals.length * 0.985)] : 1;
  for (let i = 0; i < n; i++) lum[i] = Math.min(1, Math.max(0, (lum[i] - lo) / (hi - lo || 1)));

  return { lum, subject, cols, rows };
}

function buildDots(sample, size) {
  const { lum, subject, cols, rows } = sample;
  const cell = size / cols;
  const dots = [];
  const cx = size / 2;
  const cy = size * 0.44;
  const maxDist = size * 0.6;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      const tx = (x + 0.5) * cell;
      const ty = (y + 0.5) * cell;
      // Soft vignette so the square photo dissolves into the page.
      const d = Math.hypot(tx - cx, ty - cy) / maxDist;
      const fade = Math.max(0, 1 - Math.pow(d, 4));
      if (fade <= 0.02) continue;

      const s = subject[i];
      // Inside the person: a floor so dark hair still draws the silhouette,
      // then brightness stretched for contrast.
      const face = 0.22 + 0.78 * Math.pow(lum[i], 1.1);
      // Outside: a faint, even grid, like an empty feature map.
      const v = (face * s + 0.07 * (1 - s)) * fade;
      if (v <= 0.03) continue;
      dots.push({
        tx,
        ty,
        r: Math.max(0.55, v * cell * 0.58),
        a: s > 0.5 ? 0.45 + v * 0.55 : 0.5 * fade,
        // Face dots in paper, backdrop dots in teal, blended at the edge.
        c: mix(TEAL, PAPER, Math.min(1, Math.max(0, (s - 0.25) / 0.5))),
        rest: '', // resting fill style, filled in below
        sx: Math.random() * size,
        sy: Math.random() * size,
        delay: (Math.hypot(tx - cx, ty - cy) / maxDist) * 420 + Math.random() * 260,
        act: 0,
        ox: 0,
        oy: 0,
      });
    }
  }
  for (const d of dots) d.rest = `rgba(${d.c[0] | 0},${d.c[1] | 0},${d.c[2] | 0},${d.a})`;
  return { dots, cell };
}

function fillFor(d, m) {
  if (m < 0.004) return d.rest;
  const r = d.c[0] + (SIGNAL[0] - d.c[0]) * m;
  const g = d.c[1] + (SIGNAL[1] - d.c[1]) * m;
  const b = d.c[2] + (SIGNAL[2] - d.c[2]) * m;
  return `rgba(${r | 0},${g | 0},${b | 0},${Math.min(1, d.a + m * 0.4)})`;
}

function dot(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// crop: [x, y, size] in source pixels, a square region of the photo to draw.
export default function DotPortrait({ src, crop, label }) {
  const cropRef = useRef(crop);
  cropRef.current = crop;
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const { motion } = useMotion();
  const motionRef = useRef(motion);
  const kickRef = useRef(() => {});

  useEffect(() => {
    motionRef.current = motion;
    kickRef.current();
  }, [motion]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let img = null;
    let state = null; // { dots, size }
    let start = 0;
    let raf = 0;
    let visible = true;
    let introDone = !motionRef.current;
    const pointer = { x: -9999, y: -9999, inside: false };

    const layout = () => {
      if (!img) return;
      const size = Math.round(wrap.clientWidth);
      if (!size) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // About one dot per 5 CSS px: dense enough for eyes and brows to read.
      const cols = Math.max(64, Math.min(124, Math.round(size / 5)));
      const { dots } = buildDots(sampleImage(img, cropRef.current, cols), size);

      // The resting portrait, drawn once. Once the intro is over, each frame
      // copies this layer and redraws only the dots the pointer is moving.
      const base = document.createElement('canvas');
      base.width = canvas.width;
      base.height = canvas.height;
      const bctx = base.getContext('2d');
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const d of dots) {
        bctx.fillStyle = d.rest;
        dot(bctx, d.tx, d.ty, d.r);
      }
      state = { dots, size, base };
    };

    const draw = (now) => {
      raf = 0;
      if (!state) return;
      const { dots, size, base } = state;
      const moving = motionRef.current;
      const t = now - start;

      // At rest (intro over): copy the resting layer, update every dot's
      // physics, and redraw only the few the pointer has moved or lit.
      if (!moving || introDone) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(base, 0, 0);
        ctx.restore();
        if (!moving) {
          for (const d of dots) d.act = d.ox = d.oy = 0;
          return;
        }

        let active = false;
        const px = pointer.x;
        const py = pointer.y;
        const moved = [];
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          let targetAct = 0;
          let pushX = 0;
          let pushY = 0;
          const dx = d.tx - px;
          const dy = d.ty - py;
          // Cheap box test first: almost every dot is out of reach.
          if (pointer.inside && dx < REACH && dx > -REACH && dy < REACH && dy > -REACH) {
            const dist = Math.hypot(dx, dy);
            if (dist < REACH) {
              const k = 1 - dist / REACH;
              targetAct = k;
              const f = (k * k * 10) / (dist || 1);
              pushX = dx * f;
              pushY = dy * f;
            }
          }
          if (targetAct === 0 && d.act < 0.004 && Math.abs(d.ox) < 0.02 && Math.abs(d.oy) < 0.02) {
            d.act = d.ox = d.oy = 0;
            continue;
          }
          d.act += (targetAct - d.act) * 0.14;
          d.ox += (pushX - d.ox) * 0.16;
          d.oy += (pushY - d.oy) * 0.16;
          active = true;
          moved.push(d);
        }

        // Erase the moved dots from their resting spots, then draw them where they are now.
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = '#000';
        for (const d of moved) dot(ctx, d.tx, d.ty, d.r + 0.5);
        ctx.globalCompositeOperation = 'source-over';
        for (const d of moved) {
          ctx.fillStyle = fillFor(d, d.act);
          dot(ctx, d.tx + d.ox, d.ty + d.oy, d.r * (1 + d.act * 0.35));
        }

        if (visible && (active || pointer.inside)) raf = requestAnimationFrame(draw);
        return;
      }

      // Intro: dots fly in from noise, then one scan line passes down the face.
      ctx.clearRect(0, 0, size, size);
      // Scan line position, or null when it is not running.
      let scanY = null;
      const band = size * 0.07;
      if (t >= SCAN_START && t <= SCAN_START + SCAN_MS) {
        scanY = -band + easeInOut((t - SCAN_START) / SCAN_MS) * (size + 2 * band);
      }
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const p = Math.min(1, Math.max(0, (t - d.delay) / (INTRO_MS - 700)));
        const e = easeOutCubic(p);
        const x = d.sx + (d.tx - d.sx) * e;
        const y = d.sy + (d.ty - d.sy) * e;
        // The scan glow is applied directly (not smoothed) so it stays crisp.
        const scan = scanY === null ? 0 : Math.max(0, 1 - Math.abs(d.ty - scanY) / band);
        const m = scan * scan * 0.95;
        ctx.fillStyle = fillFor(d, m);
        dot(ctx, x, y, d.r * (1 + m * 0.35));
      }

      if (t >= SETTLE_MS) introDone = true;
      if (visible || introDone) raf = requestAnimationFrame(draw);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    kickRef.current = () => {
      if (!motionRef.current) introDone = true;
      kick();
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = true;
      kick();
    };
    const onLeave = () => {
      pointer.inside = false;
      kick();
    };

    const image = new Image();
    image.decoding = 'async';
    image.onload = () => {
      img = image;
      layout();
      start = performance.now();
      kick();
    };
    image.src = src;

    const ro = new ResizeObserver(() => {
      const prev = state?.size;
      if (img && Math.round(wrap.clientWidth) !== prev) {
        layout();
        introDone = true;
        kick();
      }
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(wrap);

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, [src]);

  return (
    <div className="portrait" ref={wrapRef}>
      <canvas ref={canvasRef} role="img" aria-label={label} />
    </div>
  );
}
