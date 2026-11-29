import React from "react";

// Flat hands (no skin tone, no outline): a cupped hand for juggling and an
// open hand for waving, each with a sleeve that runs out of the frame.
// Drawn for the LEFT hand (thumb on the inner side, sleeve to the lower
// left); the right hand is mirrored. (x, y) is the centre of the palm.

export type HandColors = { hand: string; line: string; sleeve: string; cuff: string };

/** Where a ball rests on a cupped hand, relative to the palm centre. */
export const restOffset = (ballR: number, scale = 1) => -ballR + 10 * scale;

// Sleeve from the wrist (wx, wy), `angle` degrees outward from straight down,
// long enough to always leave the frame.
const Sleeve: React.FC<{ c: HandColors; wx: number; wy: number; angle: number }> = ({ c, wx, wy, angle }) => {
  const a = (angle * Math.PI) / 180;
  const dx = -Math.sin(a);
  const dy = Math.cos(a);
  return (
    <g>
      <line x1={wx} y1={wy} x2={wx + dx * 1600} y2={wy + dy * 1600} stroke={c.sleeve} strokeWidth={96} strokeLinecap="round" />
      <line
        x1={wx + dx * 14}
        y1={wy + dy * 14}
        x2={wx + dx * 58}
        y2={wy + dy * 58}
        stroke={c.cuff}
        strokeWidth={104}
      />
    </g>
  );
};

const CupHand: React.FC<{ c: HandColors; sleeve: number }> = ({ c, sleeve }) => (
  <g>
    <Sleeve c={c} wx={-20} wy={50} angle={sleeve} />
    <ellipse cx={0} cy={22} rx={100} ry={38} fill={c.hand} />
    <line x1={-82} y1={26} x2={-78} y2={-44} stroke={c.hand} strokeWidth={46} strokeLinecap="round" />
    <line x1={74} y1={22} x2={98} y2={-22} stroke={c.hand} strokeWidth={32} strokeLinecap="round" />
    {[-30, -10, 10].map((y) => (
      <line key={y} x1={-102} y1={y} x2={-66} y2={y + 3} stroke={c.line} strokeWidth={3.5} strokeLinecap="round" />
    ))}
  </g>
);

const OpenHand: React.FC<{ c: HandColors; sleeve: number; wave: number; grow: number }> = ({ c, sleeve, wave, grow }) => (
  <g>
    <Sleeve c={c} wx={0} wy={50} angle={sleeve} />
    <g transform={`rotate(${wave} 0 46) translate(0 46) scale(${grow}) translate(0 -46)`}>
    {(
      [
        [-45, -142],
        [-15, -162],
        [15, -158],
        [45, -136],
      ] as const
    ).map(([x, top]) => (
      <line key={x} x1={x} y1={-40} x2={x} y2={top} stroke={c.hand} strokeWidth={30} strokeLinecap="round" />
    ))}
    <rect x={-64} y={-72} width={128} height={124} rx={46} fill={c.hand} />
    <line x1={52} y1={4} x2={100} y2={-52} stroke={c.hand} strokeWidth={32} strokeLinecap="round" />
    </g>
  </g>
);

export const Hand: React.FC<{
  x: number;
  y: number;
  side: "left" | "right";
  colors: HandColors;
  scale?: number;
  /** 0 = cupped (juggling), 1 = open (waving). */
  open?: number;
  /** Wave angle of the open hand in degrees (around the wrist). */
  wave?: number;
  /** Extra tilt of the cupped hand in degrees. */
  tilt?: number;
  /** Sleeve direction in degrees from straight down; positive = outward. */
  sleeve?: number;
}> = ({ x, y, side, colors, scale = 1, open = 0, wave = 0, tilt = 0, sleeve = 25 }) => {
  const m = side === "left" ? 1 : -1;
  return (
    <svg
      width={1}
      height={1}
      style={{ position: "absolute", left: x, top: y, overflow: "visible" }}
    >
      <g transform={`scale(${m * scale} ${scale})`}>
        {open < 1 ? (
          <g opacity={1 - open} transform={`rotate(${tilt})`}>
            <CupHand c={colors} sleeve={sleeve} />
          </g>
        ) : null}
        {open > 0 ? (
          <g opacity={Math.min(1, open * 1.5)}>
            <OpenHand c={colors} sleeve={sleeve - 16} wave={wave} grow={0.8 + 0.2 * open} />
          </g>
        ) : null}
      </g>
    </svg>
  );
};
