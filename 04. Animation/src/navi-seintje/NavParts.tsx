import React from "react";

// Flat, unbranded navigation parts (no map service, no app logo).

/** "Keep right, then turn" arrow as used in a navigation bar. */
export const TurnArrow: React.FC<{ size: number; color?: string; flip?: boolean }> = ({
  size,
  color = "#ffffff",
  flip = false,
}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", transform: flip ? "scaleX(-1)" : undefined }}>
    <path
      d="M34 92 V52 C34 38 44 30 58 30 H74"
      fill="none"
      stroke={color}
      strokeWidth={13}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M66 12 L92 30 L66 48 Z" fill={color} stroke={color} strokeWidth={6} strokeLinejoin="round" />
  </svg>
);

/** The "you are here" marker: white disc with a blue chevron. */
export const CarMarker: React.FC<{ size: number; color: string; angle?: number; style?: React.CSSProperties }> = ({
  size,
  color,
  angle = 0,
  style,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: "#ffffff",
      boxShadow: "0 10px 26px rgba(1,30,140,0.28)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      ...style,
    }}
  >
    <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 100 100" style={{ transform: `rotate(${angle}deg)` }}>
      <path d="M50 6 L88 92 L50 72 L12 92 Z" fill={color} strokeLinejoin="round" stroke={color} strokeWidth={6} />
    </svg>
  </div>
);

/** Destination pin with a check mark. */
export const DestinationPin: React.FC<{
  size: number;
  body: string;
  check: string;
  /** 0..1 draws the check. */
  checkIn?: number;
}> = ({ size, body, check, checkIn = 1 }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 100 130" style={{ display: "block", overflow: "visible" }}>
    <path d="M50 126 C50 126 8 76 8 46 A42 42 0 0 1 92 46 C92 76 50 126 50 126 Z" fill={body} />
    <circle cx={50} cy={46} r={27} fill={check} opacity={0.18} />
    <path
      d="M35 47 L46 58 L67 36"
      fill="none"
      stroke={check}
      strokeWidth={10}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - checkIn}
    />
  </svg>
);
