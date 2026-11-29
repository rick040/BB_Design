import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";

// "Muntrol": a coin rolls across the frame; the new scene opens behind it in
// a circle that travels with the coin and grows until it fills the frame.
// Plain CSS clip-path + a rotating SVG coin. Not the zipper of 101/123/126.

type CoinRollProps = {
  width: number;
  height: number;
  /** Roll from the right instead of from the left. */
  reverse?: boolean;
  coin: string;
  rim: string;
};

const CoinPresentation: React.FC<TransitionPresentationComponentProps<CoinRollProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width: W, height: H, reverse = false, coin, rim } = passedProps;
  if (presentationDirection === "exiting") return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = presentationProgress;
  const cy = H * 0.45;
  const r0 = 120;
  const travel = Math.min(1, p / 0.55);
  const cxL = -r0 + (W / 2 + r0) * travel;
  const cx = reverse ? W - cxL : cxL;
  const grow = p < 0.55 ? 0 : (p - 0.55) / 0.45;
  const far = Math.hypot(W, H);
  const R = r0 + (far - r0) * grow * grow;
  const spin = (reverse ? -1 : 1) * travel * 540;
  const C = 150;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `circle(${R}px at ${cx}px ${cy}px)` }}>{children}</AbsoluteFill>
      {grow < 1 ? (
        <div
          style={{
            position: "absolute",
            left: cx + (reverse ? -1 : 1) * (R - C / 2) * 0.0 - C / 2 + (reverse ? -1 : 1) * R * 0.9,
            top: cy - C / 2,
            width: C,
            height: C,
            transform: `rotate(${spin}deg) scale(${1 - grow})`,
            filter: "drop-shadow(0 14px 22px rgba(0,10,60,0.3))",
          }}
        >
          <svg width={C} height={C} viewBox="0 0 100 100">
            <circle cx={50} cy={50} r={48} fill={rim} />
            <circle cx={50} cy={50} r={40} fill={coin} />
            <circle cx={50} cy={50} r={30} fill="none" stroke={rim} strokeWidth={4} strokeDasharray="6 6" />
            <rect x={44} y={22} width={12} height={56} rx={6} fill={rim} opacity={0.6} />
          </svg>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const coinRoll = (props: CoinRollProps): TransitionPresentation<CoinRollProps> => ({
  component: CoinPresentation,
  props,
});
