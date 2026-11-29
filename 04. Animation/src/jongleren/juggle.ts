// A small, deterministic three-beat cascade for an odd number of balls.
// Beat n is thrown from the inner point of hand n % 2 (0 = left, 1 = right),
// lands on the outer point of the other hand and is thrown again N beats
// later. Hands move outward to catch and scoop back in while holding.
// `tau` is "juggling time" in frames, so a scene can speed it up or slow it
// down (stutter, freeze) without breaking the pattern.

export type JuggleCfg = {
  n: number; // number of balls (odd)
  beat: number; // frames between throws
  dwell: number; // frames a ball rests in a hand
  cx: number;
  handY: number;
  inner: number; // throw point, distance from cx
  outer: number; // catch point, distance from cx
  peakY: number; // highest point of a regular throw (ball centre)
  rest: number; // ball centre above the palm centre (negative)
};

const smooth = (t: number) => t * t * (3 - 2 * t);
const mod = (a: number, b: number) => ((a % b) + b) % b;
const side = (h: number) => (h === 0 ? -1 : 1);

/** Palm centre of hand h at juggling time tau. */
export const handAt = (cfg: JuggleCfg, h: number, tau: number) => {
  const B = cfg.beat;
  const u = mod(tau - h * B, 2 * B);
  const uc = 2 * B - cfg.dwell;
  if (u < uc) {
    const s = smooth(u / uc);
    const d = cfg.inner + (cfg.outer - cfg.inner) * s;
    return { x: cfg.cx + side(h) * d, y: cfg.handY - 22 * Math.sin(Math.PI * s), holding: false };
  }
  const s = (u - uc) / cfg.dwell;
  const d = cfg.outer + (cfg.inner - cfg.outer) * smooth(s);
  return { x: cfg.cx + side(h) * d, y: cfg.handY + 30 * Math.sin(Math.PI * s), holding: true };
};

/**
 * Centre of ball i at juggling time tau. `heightOf(n)` may scale the height
 * of the throw on beat n (1 = regular), which keeps the endpoints in place.
 */
export const ballAt = (cfg: JuggleCfg, i: number, tau: number, heightOf: (n: number) => number = () => 1) => {
  const B = cfg.beat;
  const N = cfg.n;
  const k = Math.floor((tau / B - i) / N);
  const n = i + N * k;
  const h = mod(n, 2);
  const t = tau - n * B;
  const flight = N * B - cfg.dwell;
  if (t < flight) {
    const p = t / flight;
    const x0 = cfg.cx + side(h) * cfg.inner;
    const x1 = cfg.cx + side(1 - h) * cfg.outer;
    const y0 = cfg.handY + cfg.rest;
    const H = (y0 - cfg.peakY) * heightOf(n);
    return { x: x0 + (x1 - x0) * p, y: y0 - 4 * H * p * (1 - p), hand: -1, beat: n };
  }
  const hp = handAt(cfg, 1 - h, tau);
  return { x: hp.x, y: hp.y + cfg.rest, hand: 1 - h, beat: n };
};

/**
 * Juggling time for scene frame f: runs at speed 1, hurries between
 * `hurryFrom` and `freezeFrom`, then slows down to a stop at `freezeTo`.
 */
export const juggleTime = (
  f: number,
  o: { start: number; hurryFrom: number; hurry: number; freezeFrom: number; freezeTo: number },
) => {
  let tau = o.start;
  const end = Math.max(0, Math.floor(f));
  for (let i = 0; i < end; i++) {
    tau += speedAt(i, o);
  }
  // Fractional remainder (keeps it smooth for sub-frame renders).
  tau += (f - end) * speedAt(end, o);
  return tau;
};

const speedAt = (i: number, o: { hurryFrom: number; hurry: number; freezeFrom: number; freezeTo: number }) => {
  if (i < o.hurryFrom) return 1;
  if (i < o.freezeFrom) {
    const ramp = smooth(Math.min(1, (i - o.hurryFrom) / 12));
    // A little unevenness: the rhythm stutters.
    return 1 + (o.hurry - 1) * ramp + 0.35 * ramp * Math.sin(i * 0.9);
  }
  if (i >= o.freezeTo) return 0;
  const s = (i - o.freezeFrom) / (o.freezeTo - o.freezeFrom);
  return o.hurry * Math.pow(1 - s, 2);
};
