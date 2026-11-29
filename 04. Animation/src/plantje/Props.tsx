import React from "react";
import { Checkmark } from "../components/Checkmark";
import { BellGlyph } from "../draaiknop/DialStage";
import { usePalette } from "../lib/palette";
import { fonts } from "../theme";

// Flat drawings for G6 "Het plantje": the plant in its pot, a wall calendar
// (one month per page, no ring binding), the bell, a flat hand, a watering
// can, the window and the sill. Plain SVG/CSS, no gradients, no red.

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOut = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);

/* ------------------------------------------------------------------ Plant */

// Plant geometry in its own units. The origin is the bottom centre of the pot.
export const PLANT_BOX = { w: 760, h: 900 };
const POT_H = 170;
const SOIL_Y = -POT_H - 2;
// Height of leaf node i above the soil, and the stem height for growth g.
const nodeH = (i: number) => 40 + 44 * i;
const stemH = (g: number) => 56 + 44 * Math.max(0, g);
const stemX = (h: number, sway: number, H: number) => 14 * Math.sin(h / 110 + 0.3) + sway * Math.pow(h / Math.max(1, H), 2);

/** Total height of the plant (pot + stem + top bud) for growth g, in plant units. */
export const plantHeight = (g: number) => POT_H + stemH(g) + 40;

const LeafShape: React.FC<{ L: number; fill: string; vein: string }> = ({ L, fill, vein }) => (
  <>
    <path
      d={`M0 0 C ${L * 0.25} ${-L * 0.34} ${L * 0.7} ${-L * 0.36} ${L} 0 C ${L * 0.7} ${L * 0.3} ${L * 0.25} ${L * 0.28} 0 0 Z`}
      fill={fill}
    />
    <path
      d={`M ${L * 0.08} 0 Q ${L * 0.5} ${-L * 0.05} ${L * 0.86} 0`}
      stroke={vein}
      strokeWidth={Math.max(3, L * 0.035)}
      strokeLinecap="round"
      fill="none"
      opacity={0.55}
    />
  </>
);

export const Plant: React.FC<{
  /** Growth: number of leaves (fractional = a leaf unfolding). */
  g: number;
  leaf: string;
  leafDark: string;
  soil: string;
  pot: string;
  rim: string;
  /** Sideways sway of the top of the stem (plant units). */
  sway?: number;
  /** Rendered scale (1 = plant units are px). */
  scale?: number;
  /** Position of the bottom centre of the pot. */
  x: number;
  y: number;
  /** Optional pot squash (watering bounce): 1 = neutral. */
  bounce?: number;
}> = ({ g, leaf, leafDark, soil, pot, rim, sway = 0, scale = 1, x, y, bounce = 1 }) => {
  const H = stemH(g);
  const W = PLANT_BOX.w;
  const BH = PLANT_BOX.h;
  // Stem as a smooth polyline.
  const pts: string[] = [];
  const N = 14;
  for (let k = 0; k <= N; k++) {
    const h = (H * k) / N;
    pts.push(`${stemX(h, sway, H).toFixed(1)},${(SOIL_Y - h).toFixed(1)}`);
  }
  const leaves: React.ReactNode[] = [];
  for (let i = 0; i < 12; i++) {
    const s = easeOut(g - i);
    if (s <= 0.001) continue;
    const h = nodeH(i);
    const side = i % 2 === 0 ? -1 : 1;
    const L = 150 - Math.min(i, 8) * 6;
    const base = side < 0 ? -150 : -30;
    const angle = base + side * (1 - s) * -40 + Math.sin(i * 1.7) * 6;
    leaves.push(
      <g key={i} transform={`translate(${stemX(h, sway, H)} ${SOIL_Y - h}) rotate(${angle}) scale(${s})`}>
        <LeafShape L={L} fill={leaf} vein={leafDark} />
      </g>,
    );
  }
  const tipX = stemX(H, sway, H);
  const tipY = SOIL_Y - H;

  return (
    <div
      style={{
        position: "absolute",
        left: x - (W / 2) * scale,
        top: y - BH * scale,
        width: W * scale,
        height: BH * scale,
        pointerEvents: "none",
      }}
    >
      <svg width={W * scale} height={BH * scale} viewBox={`0 0 ${W} ${BH}`} style={{ overflow: "visible", display: "block" }}>
        <g transform={`translate(${W / 2} ${BH}) scale(${1 / Math.sqrt(bounce)} ${bounce})`}>
          {/* Stem and leaves */}
          <polyline points={pts.join(" ")} fill="none" stroke={leafDark} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
          {leaves}
          {/* Top bud: two small leaves */}
          <g transform={`translate(${tipX} ${tipY}) rotate(-118)`}>
            <LeafShape L={52} fill={leaf} vein={leafDark} />
          </g>
          <g transform={`translate(${tipX} ${tipY}) rotate(-62)`}>
            <LeafShape L={46} fill={leaf} vein={leafDark} />
          </g>
          {/* Pot */}
          <path d={`M -82 0 L 82 0 L 106 ${-POT_H + 36} L -106 ${-POT_H + 36} Z`} fill={pot} />
          <rect x={-124} y={-POT_H} width={248} height={42} rx={12} fill={rim} />
          <ellipse cx={0} cy={-POT_H + 2} rx={104} ry={12} fill={soil} />
        </g>
      </svg>
    </div>
  );
};

/* --------------------------------------------------------------- Calendar */

export const CAL = { w: 380, h: 480, head: 118, padX: 26, gridTop: 146, rowH: 46 };

/** Centre of a day's cell on the page, in page coordinates. */
export const dayCell = (day: number, firstWeekday: number) => {
  const idx = firstWeekday + day - 1;
  const col = idx % 7;
  const row = Math.floor(idx / 7);
  const cellW = (CAL.w - CAL.padX * 2) / 7;
  return { x: CAL.padX + cellW * (col + 0.5), y: CAL.gridTop + CAL.rowH * (row + 0.5) };
};

export const CalendarSheet: React.FC<{
  month: string;
  firstWeekday: number;
  days: number;
  payDay: number;
  /** Yellow ring around the pay day, 0..1 draw progress. */
  ring?: number;
  /** Checkmark over the pay day, 0..1. */
  check?: number;
  /** The word under the grid ("betaald"), 0..1. */
  paidIn?: number;
  paidLabel?: string;
  ringColor: string;
  style?: React.CSSProperties;
}> = ({ month, firstWeekday, days, payDay, ring = 1, check = 0, paidIn = 0, paidLabel = "", ringColor, style }) => {
  const p = usePalette();
  const cellW = (CAL.w - CAL.padX * 2) / 7;
  const pay = dayCell(payDay, firstWeekday);
  const rows = Math.ceil((firstWeekday + days) / 7);
  return (
    <div
      style={{
        position: "absolute",
        width: CAL.w,
        height: CAL.h,
        borderRadius: 22,
        background: p.white,
        boxShadow: "0 18px 40px rgba(1,30,140,0.14)",
        overflow: "hidden",
        fontFamily: fonts.display,
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: CAL.head,
          background: p.blueMid,
          color: p.white,
          fontSize: 68,
          fontWeight: 500,
          letterSpacing: "-0.04em",
          textAlign: "center",
          lineHeight: `${CAL.head - 6}px`,
        }}
      >
        {month}
      </div>
      {Array.from({ length: days }).map((_, i) => {
        const d = i + 1;
        const c = dayCell(d, firstWeekday);
        return (
          <div
            key={d}
            style={{
              position: "absolute",
              left: c.x - cellW / 2,
              top: c.y - CAL.rowH / 2,
              width: cellW,
              height: CAL.rowH,
              lineHeight: `${CAL.rowH}px`,
              textAlign: "center",
              fontSize: 25,
              fontWeight: d === payDay ? 700 : 500,
              color: d === payDay ? p.blue : "#7f8fc4",
            }}
          >
            {d}
          </div>
        );
      })}
      {/* Ring + check on the pay day */}
      <svg width={CAL.w} height={CAL.h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <circle
          cx={pay.x}
          cy={pay.y}
          r={27}
          fill="none"
          stroke={ringColor}
          strokeWidth={7}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - clamp01(ring)}
          transform={`rotate(-90 ${pay.x} ${pay.y})`}
          strokeLinecap="round"
        />
      </svg>
      <div style={{ position: "absolute", left: pay.x - 40, top: pay.y - 46 }}>
        <Checkmark size={80} color={p.blue} progress={check} strokeWidth={15} />
      </div>
      {/* "betaald" */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: CAL.gridTop + rows * CAL.rowH + 2,
          textAlign: "center",
          fontSize: 46,
          fontWeight: 600,
          fontStyle: "italic",
          letterSpacing: "-0.03em",
          color: p.blue,
          opacity: clamp01(paidIn * 1.5),
          transform: `translateY(${(1 - easeOut(paidIn)) * 16}px) scale(${0.85 + 0.15 * easeOut(paidIn)})`,
        }}
      >
        {paidLabel}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------- Bell */

/** Yellow bell bubble with sound arcs; `ring` 0..1 drives the wiggle. */
export const BellBubble: React.FC<{
  size: number;
  color: string;
  glyph: string;
  wiggle: number;
  waves: number;
  style?: React.CSSProperties;
}> = ({ size, color, glyph, wiggle, waves, style }) => (
  <div style={{ position: "absolute", width: size, height: size, ...style }}>
    <svg
      width={size * 2}
      height={size}
      viewBox="-100 0 200 100"
      style={{ position: "absolute", left: -size / 2, top: 0, overflow: "visible" }}
    >
      {[0, 1].map((k) => (
        <React.Fragment key={k}>
          <path
            d={`M ${-58 - k * 14} ${30 - k * 6} Q ${-70 - k * 18} 50 ${-58 - k * 14} ${70 + k * 6}`}
            stroke={glyph}
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
            opacity={waves * (k === 0 ? 1 : 0.6)}
          />
          <path
            d={`M ${58 + k * 14} ${30 - k * 6} Q ${70 + k * 18} 50 ${58 + k * 14} ${70 + k * 6}`}
            stroke={glyph}
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
            opacity={waves * (k === 0 ? 1 : 0.6)}
          />
        </React.Fragment>
      ))}
    </svg>
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 12px 26px rgba(1,30,140,0.18)",
        transform: `rotate(${wiggle}deg)`,
      }}
    >
      <BellGlyph color={glyph} size={size * 0.62} />
    </div>
  </div>
);

/* ------------------------------------------------------------------- Hand */

/**
 * A flat hand pointing left with the index finger. The finger tip is at
 * (0, 0) of the wrapper so it can be placed exactly on a day.
 */
export const Hand: React.FC<{ fill: string; line: string; scale?: number; tilt?: number; style?: React.CSSProperties }> = ({
  fill,
  line,
  scale = 1,
  tilt = -14,
  style,
}) => (
  <div style={{ position: "absolute", width: 0, height: 0, ...style }}>
    <svg
      width={460 * scale}
      height={220 * scale}
      viewBox="0 -60 460 220"
      style={{
        position: "absolute",
        left: 0,
        top: -60 * scale,
        overflow: "visible",
        transform: `rotate(${tilt}deg)`,
        transformOrigin: `0px ${60 * scale}px`,
      }}
    >
      {/* Sleeve */}
      <rect x={360} y={-46} width={140} height={190} rx={30} fill={line} opacity={0.9} />
      {/* Fist */}
      <rect x={150} y={-40} width={240} height={170} rx={64} fill={fill} />
      {/* Index finger */}
      <rect x={0} y={-24} width={230} height={52} rx={26} fill={fill} />
      {/* Folded fingers and thumb lines */}
      <path d="M 196 46 Q 250 54 300 46 M 200 88 Q 254 96 304 88" stroke={line} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.45} />
      <rect x={14} y={-14} width={34} height={32} rx={14} fill="#ffffff" opacity={0.55} />
    </svg>
  </div>
);

/* ---------------------------------------------------------- Watering can */

/** Spout tip relative to the can centre, before rotation. */
export const CAN_SPOUT = { x: -150, y: -78 };

export const WateringCan: React.FC<{ color: string; dark: string; tilt: number; scale?: number; style?: React.CSSProperties }> = ({
  color,
  dark,
  tilt,
  scale = 1,
  style,
}) => (
  <div style={{ position: "absolute", width: 0, height: 0, ...style }}>
    <svg
      width={360}
      height={260}
      viewBox="-180 -140 360 260"
      style={{ position: "absolute", left: -180, top: -140, overflow: "visible", transform: `rotate(${tilt}deg) scale(${scale})`, transformOrigin: "180px 140px" }}
    >
      {/* Spout */}
      <path d="M -60 10 L -140 -70" stroke={color} strokeWidth={22} strokeLinecap="round" />
      <rect x={-172} y={-96} width={44} height={30} rx={8} fill={dark} transform="rotate(-45 -150 -80)" />
      {/* Handle */}
      <path d="M 10 -50 Q 60 -110 110 -40" stroke={dark} strokeWidth={18} fill="none" strokeLinecap="round" />
      {/* Body */}
      <rect x={-70} y={-50} width={150} height={120} rx={26} fill={color} />
      <rect x={-70} y={-50} width={150} height={26} rx={13} fill={dark} opacity={0.35} />
    </svg>
  </div>
);

/** Spout tip position in the parent's coordinates for a can at (cx, cy). */
export const spoutTip = (cx: number, cy: number, tiltDeg: number, scale = 1) => {
  const a = (tiltDeg * Math.PI) / 180;
  const sx = CAN_SPOUT.x * scale;
  const sy = CAN_SPOUT.y * scale;
  return {
    x: cx + sx * Math.cos(a) - sy * Math.sin(a),
    y: cy + sx * Math.sin(a) + sy * Math.cos(a),
  };
};

/* ------------------------------------------------------- Window and sill */

export const WindowFrame: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  frame: string;
  pane: string;
  bar?: number;
}> = ({ x, y, w, h, frame, pane, bar = 22 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: frame, borderRadius: 14 }}>
    {[0, 1].map((r) =>
      [0, 1].map((c) => (
        <div
          key={`${r}${c}`}
          style={{
            position: "absolute",
            left: bar + c * ((w - bar) / 2),
            top: bar + r * ((h - bar) / 2),
            width: (w - bar * 3) / 2,
            height: (h - bar * 3) / 2,
            background: pane,
            borderRadius: 6,
          }}
        />
      )),
    )}
  </div>
);

export const Sill: React.FC<{ y: number; top: string; edge: string; wall?: string }> = ({ y, top, edge, wall }) => (
  <>
    {wall ? <div style={{ position: "absolute", left: -200, right: -200, top: y + 34, height: 1200, background: wall }} /> : null}
    <div style={{ position: "absolute", left: -200, right: -200, top: y, height: 26, background: top }} />
    <div style={{ position: "absolute", left: -200, right: -200, top: y + 26, height: 12, background: edge }} />
  </>
);
