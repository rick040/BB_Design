import React from "react";

// A sheet of paper that folds into a paper plane (and back).
// The sheet is split along its diagonal into two triangles; each corner
// morphs to a point of the plane, so fold=0 is a flat sheet and fold=1 a
// plane pointing right. Drawn around the centre of a `box` × `box` square.

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type Pt = [number, number];
const mix = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const pts = (list: Pt[]) => list.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");

export const PaperPlane: React.FC<{
  /** 0 = flat sheet, 1 = paper plane. */
  fold: number;
  /** Sheet size in px. */
  sheetW: number;
  sheetH: number;
  /** Plane length in px (nose to tail). */
  planeL?: number;
  paper?: string;
  shade?: string;
  style?: React.CSSProperties;
}> = ({ fold, sheetW, sheetH, planeL = 200, paper = "#ffffff", shade = "#d7e0ff", style }) => {
  const box = Math.max(sheetW, sheetH, planeL) + 20;
  const c = box / 2;
  // Sheet corners
  const TL: Pt = [c - sheetW / 2, c - sheetH / 2];
  const TR: Pt = [c + sheetW / 2, c - sheetH / 2];
  const BR: Pt = [c + sheetW / 2, c + sheetH / 2];
  const BL: Pt = [c - sheetW / 2, c + sheetH / 2];
  // Plane points (pointing right)
  const L = planeL;
  const N: Pt = [c + L / 2, c];
  const T1: Pt = [c - L / 2, c - L * 0.3];
  const C: Pt = [c - L * 0.14, c + L * 0.06];
  const T2: Pt = [c - L * 0.36, c + L * 0.32];

  const t = Math.max(0, Math.min(1, fold));
  const A = [mix(TR, N, t), mix(TL, T1, t), mix(BL, C, t)];
  const B = [mix(TR, N, t), mix(BL, C, t), mix(BR, T2, t)];
  // Shade the lower wing as it folds.
  const shadeOpacity = t;

  return (
    <svg width={box} height={box} viewBox={`0 0 ${box} ${box}`} style={{ overflow: "visible", ...style }}>
      <polygon points={pts(B)} fill={paper} />
      <polygon points={pts(B)} fill={shade} opacity={shadeOpacity} />
      <polygon points={pts(A)} fill={paper} />
      {t > 0.6 ? (
        <polyline
          points={pts([N, C])}
          fill="none"
          stroke={shade}
          strokeWidth={3}
          opacity={(t - 0.6) / 0.4}
          strokeLinecap="round"
        />
      ) : null}
    </svg>
  );
};

/** Box size the plane is drawn in (for centring). */
export const planeBox = (sheetW: number, sheetH: number, planeL = 200) =>
  Math.max(sheetW, sheetH, planeL) + 20;

/** Quadratic bezier point and angle (deg) at t. */
export const bezier = (p0: Pt, p1: Pt, p2: Pt, t: number) => {
  const u = 1 - t;
  const x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0];
  const y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1];
  const dx = 2 * u * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
  const dy = 2 * u * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
};

/** Dashed flight trail along the curve up to t (SVG path d). */
export const trailPath = (p0: Pt, p1: Pt, p2: Pt, t: number, from = 0) => {
  const steps = 24;
  const out: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const tt = from + ((t - from) * i) / steps;
    const b = bezier(p0, p1, p2, tt);
    out.push(`${i === 0 ? "M" : "L"}${b.x.toFixed(1)},${b.y.toFixed(1)}`);
  }
  return out.join(" ");
};
