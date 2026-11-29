import React from "react";

// A closed wallet (no brand): rounded body, stitching, a zipper along the top
// with its pull locked by a small padlock. Drawn at w × h, origin top-left.

export const Wallet: React.FC<{
  w: number;
  h: number;
  body: string;
  zip: string;
  lock: string;
  /** 0..1 little bounce of the padlock shackle. */
  click?: number;
  style?: React.CSSProperties;
}> = ({ w, h, body, zip, lock, click = 0, style }) => {
  const teeth = Math.floor((w - 120) / 16);
  const zy = h * 0.2;
  return (
    <div style={{ position: "absolute", width: w, height: h, ...style }}>
      <svg width={w} height={h + 80} viewBox={`0 -80 ${w} ${h + 80}`} style={{ overflow: "visible", position: "absolute", top: -80 }}>
        <rect x={0} y={0} width={w} height={h} rx={h * 0.2} fill={body} />
        <rect x={0} y={h * 0.62} width={w} height={h * 0.38} rx={h * 0.2} fill="rgba(0,0,0,0.07)" />
        <rect
          x={18}
          y={18}
          width={w - 36}
          height={h - 36}
          rx={h * 0.16}
          fill="none"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth={4}
          strokeDasharray="14 12"
        />
        {/* Zipper */}
        <rect x={40} y={zy - 9} width={w - 80} height={18} rx={9} fill={zip} />
        {Array.from({ length: teeth }).map((_, i) => (
          <rect key={i} x={52 + i * 16} y={zy - (i % 2 ? 9 : 2)} width={9} height={11} rx={2} fill="rgba(255,255,255,0.75)" />
        ))}
        {/* Pull */}
        <rect x={w - 92} y={zy - 16} width={34} height={32} rx={8} fill={zip} />
        {/* Padlock through the pull */}
        <g transform={`translate(${w - 75}, ${zy + 10}) scale(${Math.max(1, w / 400)})`}>
          <path
            d={`M -14 ${4 - 6 * click} v -16 a 14 14 0 0 1 28 0 v 16`}
            fill="none"
            stroke="#e6ebf7"
            strokeWidth={7}
            strokeLinecap="round"
          />
          <rect x={-24} y={2} width={48} height={42} rx={10} fill={lock} />
          <circle cx={0} cy={19} r={5} fill={zip} />
          <rect x={-2.5} y={21} width={5} height={10} rx={2} fill={zip} />
        </g>
      </svg>
    </div>
  );
};
