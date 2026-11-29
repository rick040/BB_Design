import React from "react";

// Flat drawings for G3 "Het wolkje": the rain cloud, a plain mail envelope
// (an icon: no text, no letter, nothing that looks like a reminder), a small
// sun and a thumb. All plain SVG, no gradients.

/** Cloud outline in a 200 × 110 box (union of circles + a rounded base). */
export const CLOUD_VB = { w: 200, h: 110 };
export const CLOUD_RATIO = CLOUD_VB.h / CLOUD_VB.w;

export const Cloud: React.FC<{
  width: number;
  color: string;
  /** Rain drops below the cloud; 0 = dry, 1 = full drizzle. */
  rain?: number;
  rainColor?: string;
  /** Frame used to animate the drops. */
  frame?: number;
  /** How far the drops fall, in px (rendered size). */
  fall?: number;
  style?: React.CSSProperties;
}> = ({ width, color, rain = 0, rainColor = "#8ea4e6", frame = 0, fall = 120, style }) => {
  const s = width / CLOUD_VB.w;
  const h = width * CLOUD_RATIO;
  const drops = [
    { x: 52, phase: 0 },
    { x: 80, phase: 11 },
    { x: 108, phase: 5 },
    { x: 136, phase: 15 },
    { x: 162, phase: 8 },
    { x: 66, phase: 19 },
    { x: 122, phase: 23 },
  ];
  const period = 26;
  return (
    <div style={{ position: "absolute", width, height: h + fall, ...style }}>
      <svg width={width} height={h + fall} style={{ overflow: "visible", display: "block" }}>
        {rain > 0
          ? drops.map((d, i) => {
              const t = (((frame + d.phase) % period) + period) % period / period;
              const y = h - 8 * s + t * fall;
              const len = 16 * s;
              return (
                <line
                  key={i}
                  x1={d.x * s - 2 * s * t}
                  y1={y}
                  x2={d.x * s - 2 * s * t - 3 * s}
                  y2={y + len}
                  stroke={rainColor}
                  strokeWidth={5 * s}
                  strokeLinecap="round"
                  opacity={rain * Math.min(1, (1 - t) * 3) * Math.min(1, t * 6)}
                />
              );
            })
          : null}
        <g transform={`scale(${s})`} fill={color}>
          <circle cx={58} cy={70} r={34} />
          <circle cx={98} cy={48} r={44} />
          <circle cx={142} cy={64} r={36} />
          <circle cx={168} cy={84} r={24} />
          <rect x={30} y={70} width={160} height={38} rx={19} />
        </g>
      </svg>
    </div>
  );
};

/** Plain envelope icon with a flap that can open (0 closed .. 1 open). */
export const ENVELOPE_RATIO = 0.68;

export const MailEnvelope: React.FC<{
  width: number;
  paper: string;
  line: string;
  open?: number;
  style?: React.CSSProperties;
}> = ({ width, paper, line, open = 0, style }) => {
  const w = width;
  const h = width * ENVELOPE_RATIO;
  const sw = Math.max(5, w * 0.022);
  const r = w * 0.07;
  // Flap: closed it points down into the envelope; open it flips up.
  const flapY = interpolateFlap(open);
  return (
    <div style={{ position: "absolute", width: w, height: h, ...style }}>
      <svg width={w} height={h} style={{ overflow: "visible", display: "block" }}>
        {/* Open flap sits behind the body */}
        {flapY < 0 ? (
          <path
            d={`M ${sw / 2} ${sw / 2 + r * 0.3} L ${w / 2} ${h * 0.56 * flapY} L ${w - sw / 2} ${sw / 2 + r * 0.3} Z`}
            fill={paper}
            stroke={line}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
        ) : null}
        <rect x={sw / 2} y={sw / 2} width={w - sw} height={h - sw} rx={r} fill={paper} stroke={line} strokeWidth={sw} />
        {/* Bottom folds */}
        <path
          d={`M ${sw} ${h - sw} L ${w * 0.4} ${h * 0.5} M ${w - sw} ${h - sw} L ${w * 0.6} ${h * 0.5}`}
          stroke={line}
          strokeWidth={sw * 0.7}
          strokeLinecap="round"
          opacity={0.5}
        />
        {flapY >= 0 ? (
          <path
            d={`M ${sw / 2 + r * 0.3} ${sw / 2 + r * 0.3} L ${w / 2} ${h * 0.56 * flapY + sw} L ${w - sw / 2 - r * 0.3} ${sw / 2 + r * 0.3}`}
            fill={paper}
            stroke={line}
            strokeWidth={sw}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ) : null}
      </svg>
    </div>
  );
};

const interpolateFlap = (open: number) => 1 - 2 * Math.max(0, Math.min(1, open));

/** Small sun: a disc with eight rounded rays. */
export const Sun: React.FC<{
  size: number;
  color: string;
  /** Ray rotation in degrees. */
  spin?: number;
  style?: React.CSSProperties;
}> = ({ size, color, spin = 0, style }) => (
  <div style={{ position: "absolute", width: size, height: size, ...style }}>
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible" }}>
      <g transform={`rotate(${spin} 50 50)`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <rect
            key={i}
            x={46}
            y={2}
            width={8}
            height={16}
            rx={4}
            fill={color}
            transform={`rotate(${i * 45} 50 50)`}
          />
        ))}
      </g>
      <circle cx={50} cy={50} r={26} fill={color} />
    </svg>
  </div>
);

/**
 * A flat thumb seen from above, pointing up-left. The tip is at (0, 0) of
 * the wrapper so it can be placed exactly on a button.
 */
export const Thumb: React.FC<{
  scale?: number;
  fill: string;
  nail: string;
  style?: React.CSSProperties;
}> = ({ scale = 1, fill, nail, style }) => (
  <div style={{ position: "absolute", width: 0, height: 0, ...style }}>
    <svg
      width={140 * scale}
      height={360 * scale}
      viewBox="0 0 140 360"
      style={{
        position: "absolute",
        left: -70 * scale,
        top: 0,
        overflow: "visible",
        transform: "rotate(-28deg)",
        transformOrigin: "50% 0%",
      }}
    >
      <rect x={10} y={0} width={120} height={380} rx={60} fill={fill} />
      <rect x={34} y={18} width={72} height={84} rx={32} fill={nail} opacity={0.85} />
      <path d="M 40 170 Q 70 182 100 170" stroke={nail} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
    </svg>
  </div>
);
