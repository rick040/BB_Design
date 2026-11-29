import React from "react";

// A glass coffee cup seen from the side, on a saucer. The coffee level is the
// "clock" of C1: it drops a notch with every set-up step. Flat shapes only
// (no gradients). Size: CUP_BOX.w × CUP_BOX.h; the saucer's bottom is at
// CUP_BOX.h, the cup's centre at CUP_BOX.w / 2.

export const CUP_BOX = { w: 330, h: 380 };
const BODY = { x0: 72, x1: 258, top: 132, bottom: 360, taper: 14, r: 26 };
const STEAM_TOP = 10;

export type CoffeeCupProps = {
  /** 0 = empty, 1 = to the brim. */
  level: number;
  /** 0..1, size of the wobble on the surface (after a drop). */
  slosh?: number;
  /** Scene frame, drives the steam and the wobble. */
  frame: number;
  /** 0..1, how much steam rises. */
  steam?: number;
  handle?: "left" | "right";
  glass: string;
  glassLine: string;
  coffee: string;
  crema: string;
  saucer: string;
  steamColor: string;
  /** Small marks on the glass (levels 0..1), like a measuring cup. */
  ticks?: number[];
  scale?: number;
  style?: React.CSSProperties;
};

export const CoffeeCup: React.FC<CoffeeCupProps> = ({
  level,
  slosh = 0,
  frame,
  steam = 0,
  handle = "right",
  glass,
  glassLine,
  coffee,
  crema,
  saucer,
  steamColor,
  ticks = [],
  scale = 1,
  style,
}) => {
  const id = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const { x0, x1, top, bottom, taper, r } = BODY;
  const inset = 9;
  // Glass outline: a little narrower at the bottom, rounded base.
  const outline = `M ${x0} ${top} L ${x1} ${top} L ${x1 - taper} ${bottom - r} Q ${x1 - taper} ${bottom} ${
    x1 - taper - r
  } ${bottom} L ${x0 + taper + r} ${bottom} Q ${x0 + taper} ${bottom} ${x0 + taper} ${bottom - r} Z`;
  const ix0 = x0 + inset;
  const ix1 = x1 - inset;
  const itop = top + inset;
  const ibot = bottom - inset;
  const inner = `M ${ix0} ${itop} L ${ix1} ${itop} L ${ix1 - taper} ${ibot - r + 6} Q ${ix1 - taper} ${ibot} ${
    ix1 - taper - r + 6
  } ${ibot} L ${ix0 + taper + r - 6} ${ibot} Q ${ix0 + taper} ${ibot} ${ix0 + taper} ${ibot - r + 6} Z`;

  const lv = Math.max(0, Math.min(1, level));
  const surfaceY = ibot - lv * (ibot - itop);
  // Surface wobble: a slow sine, bigger right after a drop.
  const amp = 7 * slosh;
  const pts: string[] = [];
  const N = 16;
  for (let i = 0; i <= N; i++) {
    const x = ix0 - 10 + ((ix1 - ix0 + 20) * i) / N;
    const y = surfaceY + Math.sin(i / 2.2 + frame / 4) * amp + (i / N - 0.5) * amp * 1.4;
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  const surface = `M ${pts.join(" L ")}`;
  const liquid = `${surface} L ${ix1 + 10} ${bottom + 10} L ${ix0 - 10} ${bottom + 10} Z`;
  const cremaH = Math.min(16, Math.max(0, (ibot - surfaceY) * 0.6));
  const cremaBand = `${surface} L ${ix1 + 10} ${surfaceY + cremaH} L ${ix0 - 10} ${surfaceY + cremaH} Z`;

  const cx = (x0 + x1) / 2;
  const hx = handle === "right" ? x1 - 4 : x0 + 4;
  const dir = handle === "right" ? 1 : -1;
  const handlePath = `M ${hx} ${top + 40} C ${hx + dir * 78} ${top + 30} ${hx + dir * 82} ${top + 150} ${
    hx - dir * 6
  } ${top + 160}`;
  const tickX = handle === "right" ? x0 + 6 : x1 - 6;

  return (
    <div
      style={{
        width: CUP_BOX.w,
        height: CUP_BOX.h,
        transform: scale !== 1 ? `scale(${scale})` : undefined,
        transformOrigin: "50% 100%",
        ...style,
      }}
    >
      <svg width={CUP_BOX.w} height={CUP_BOX.h} viewBox={`0 0 ${CUP_BOX.w} ${CUP_BOX.h}`} style={{ overflow: "visible" }}>
        <defs>
          <clipPath id={`in-${id}`}>
            <path d={inner} />
          </clipPath>
        </defs>
        {/* Steam: three soft wavy lines that rise and fade */}
        {steam > 0.01
          ? [0, 1, 2].map((i) => {
              const t = ((frame + i * 20) % 60) / 60;
              const sx = cx - 44 + i * 44;
              const y0 = top - 18 - t * 40;
              const wob = Math.sin(frame / 9 + i) * 6;
              return (
                <path
                  key={i}
                  d={`M ${sx} ${y0} C ${sx + 18 + wob} ${y0 - 26} ${sx - 18 + wob} ${y0 - 52} ${sx + wob} ${Math.max(
                    STEAM_TOP,
                    y0 - 78,
                  )}`}
                  fill="none"
                  stroke={steamColor}
                  strokeWidth={9}
                  strokeLinecap="round"
                  opacity={steam * Math.sin(Math.PI * t) * 0.9}
                />
              );
            })
          : null}
        {/* Saucer */}
        <rect x={cx - 140} y={bottom - 4} width={280} height={20} rx={10} fill={saucer} />
        {/* Handle */}
        <path d={handlePath} fill="none" stroke={glassLine} strokeWidth={13} strokeLinecap="round" />
        {/* Glass body */}
        <path d={outline} fill={glass} />
        {/* Coffee */}
        <g clipPath={`url(#in-${id})`}>
          <path d={liquid} fill={coffee} />
          {cremaH > 0.5 ? <path d={cremaBand} fill={crema} /> : null}
        </g>
        {/* Measuring marks */}
        {ticks.map((t, i) => {
          const y = ibot - t * (ibot - itop);
          return (
            <line
              key={i}
              x1={tickX}
              x2={tickX + (handle === "right" ? 26 : -26)}
              y1={y}
              y2={y}
              stroke={glassLine}
              strokeWidth={5}
              strokeLinecap="round"
              opacity={0.55}
            />
          );
        })}
        <path d={outline} fill="none" stroke={glassLine} strokeWidth={7} strokeLinejoin="round" />
        {/* A little shine on the glass */}
        <line
          x1={handle === "right" ? x1 - 30 : x0 + 30}
          y1={top + 26}
          x2={handle === "right" ? x1 - 38 : x0 + 38}
          y2={top + 96}
          stroke="#ffffff"
          strokeWidth={8}
          strokeLinecap="round"
          opacity={0.7}
        />
      </svg>
    </div>
  );
};
