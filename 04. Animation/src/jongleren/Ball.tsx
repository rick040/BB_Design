import React from "react";
import { fonts } from "../theme";

// A flat juggling ball with a big day number. No gradient: a solid colour,
// a flat shade crescent at the lower right and a small highlight. The number
// stays upright (only a slight tilt) so the date is always readable.

export type BallTone = { fill: string; shade: string };

/** Darken a #rrggbb colour by a factor (0..1) for the flat shade. */
export const shadeOf = (hex: string, k = 0.14) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  const ch = (s: number) => Math.max(0, Math.round(((n >> s) & 255) * (1 - k)));
  return `rgb(${ch(16)}, ${ch(8)}, ${ch(0)})`;
};

export const Ball: React.FC<{
  size: number;
  day: string;
  fill: string;
  ink: string;
  outline?: string;
  outlineWidth?: number;
  /** Slight tilt in degrees (the number tilts with it). */
  tilt?: number;
  style?: React.CSSProperties;
}> = ({ size, day, fill, ink, outline, outlineWidth = 0, tilt = 0, style }) => {
  const id = `ball-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const r = 50;
  const ow = outline ? (outlineWidth / size) * 100 : 0;
  const fs = day.length > 1 ? 50 : 56;
  return (
    <div style={{ width: size, height: size, ...style }}>
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        style={{ display: "block", overflow: "visible", transform: `rotate(${tilt}deg)` }}
      >
        <defs>
          <clipPath id={id}>
            <circle cx={50} cy={50} r={r - ow / 2} />
          </clipPath>
        </defs>
        <circle cx={50} cy={50} r={r - ow / 2} fill={shadeOf(fill)} />
        <g clipPath={`url(#${id})`}>
          <circle cx={45} cy={44} r={r - 2} fill={fill} />
          <ellipse cx={30} cy={25} rx={9} ry={6} fill="#ffffff" opacity={0.55} transform="rotate(-35 30 25)" />
        </g>
        {outline ? (
          <circle cx={50} cy={50} r={r - ow / 2} fill="none" stroke={outline} strokeWidth={ow} />
        ) : null}
        <text
          x={50}
          y={52}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={fonts.display}
          fontWeight={700}
          fontSize={fs}
          letterSpacing="-0.05em"
          fill={ink}
        >
          {day}
        </text>
      </svg>
    </div>
  );
};
