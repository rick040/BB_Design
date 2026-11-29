import React from "react";

// G9 "Zacht seintje": one bell, drawn twice. Big and loud in scene 1+2, small
// in Buddy's hand in scene 3. No text, no amounts, no red on the bell: it is
// a reminder, not a dunning letter.

const VB_W = 200;
const VB_H = 232;
/** Pivot (top loop) as a fraction of the bell's height. */
export const BELL_PIVOT = 16 / VB_H;
export const BELL_RATIO = VB_H / VB_W;
/** Centre of the bell body as a fraction of the bell's height. */
export const BELL_BODY_CY = 120 / VB_H;

const BODY =
  "M100 30 C62 30 48 62 48 100 L48 140 C48 160 30 168 22 180 L178 180 C170 168 152 160 152 140 L152 100 C152 62 138 30 100 30 Z";

export const BigBell: React.FC<{
  /** Rendered width in px. */
  size: number;
  /** Swing of the bell around its top loop, degrees. */
  angle: number;
  /** Swing of the clapper relative to the bell, degrees. */
  clapper: number;
  fill: string;
  outline: string;
  shade: string;
  style?: React.CSSProperties;
}> = ({ size, angle, clapper, fill, outline, shade, style }) => {
  const sw = 7;
  return (
    <div
      style={{
        width: size,
        height: size * BELL_RATIO,
        transform: `rotate(${angle}deg)`,
        transformOrigin: `50% ${BELL_PIVOT * 100}%`,
        ...style,
      }}
    >
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} width="100%" height="100%" style={{ display: "block", overflow: "visible" }}>
        {/* Clapper (behind the body, hangs out under the rim) */}
        <g transform={`rotate(${clapper} 100 120)`}>
          <line x1={100} y1={120} x2={100} y2={196} stroke={outline} strokeWidth={sw} strokeLinecap="round" />
          <circle cx={100} cy={204} r={17} fill={fill} stroke={outline} strokeWidth={sw} />
        </g>
        {/* Top loop */}
        <circle cx={100} cy={16} r={11} fill="none" stroke={outline} strokeWidth={sw} />
        {/* Body */}
        <path d={BODY} fill={fill} stroke={outline} strokeWidth={sw} strokeLinejoin="round" />
        {/* Soft shade on the right half and a highlight on the left */}
        <path d="M120 38 C140 50 146 72 146 100 L146 142 C146 158 160 166 168 176 L130 176 C134 160 134 120 120 38 Z" fill={shade} opacity={0.55} />
        <path d="M74 52 C64 64 62 82 62 100 L62 128" fill="none" stroke="#ffffff" strokeOpacity={0.75} strokeWidth={9} strokeLinecap="round" />
        {/* Rim */}
        <rect x={14} y={176} width={172} height={20} rx={10} fill={fill} stroke={outline} strokeWidth={sw} />
      </svg>
    </div>
  );
};

/**
 * Curved sound lines on both sides of a point: ")))" and "(((".
 * `phase` 0..1 moves each line outward; `count` lines per side.
 */
export const SoundArcs: React.FC<{
  cx: number;
  cy: number;
  /** Radius where the first line starts. */
  r0: number;
  /** Distance a line travels outward over one cycle. */
  travel: number;
  phase: number;
  count: number;
  color: string;
  width: number;
  /** Half the opening angle of each arc, degrees. */
  spread?: number;
  opacity?: number;
}> = ({ cx, cy, r0, travel, phase, count, color, width, spread = 34, opacity = 1 }) => {
  const arcs: React.ReactNode[] = [];
  const a = (spread * Math.PI) / 180;
  for (let k = 0; k < count; k++) {
    const t = (((phase + k / count) % 1) + 1) % 1;
    const r = r0 + travel * t;
    // Fade in quickly, fade out towards the outside.
    const o = Math.min(1, t * 5) * (1 - t * 0.75) * opacity;
    for (const side of [1, -1]) {
      const x1 = cx + side * r * Math.cos(a);
      const y1 = cy - r * Math.sin(a);
      const x2 = cx + side * r * Math.cos(a);
      const y2 = cy + r * Math.sin(a);
      arcs.push(
        <path
          key={`${k}-${side}`}
          d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${side === 1 ? 1 : 0} ${x2.toFixed(1)} ${y2.toFixed(1)}`}
          fill="none"
          stroke={color}
          strokeWidth={width}
          strokeLinecap="round"
          opacity={o}
        />,
      );
    }
  }
  return <>{arcs}</>;
};
