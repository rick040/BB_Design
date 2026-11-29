import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";

// "Wolkenschuif": a bank of round cloud puffs drifts sideways through the
// frame; the next scene is already there behind its bumpy trailing edge.
// Plain CSS clip-path (path with circles) + flat SVG puffs. It travels
// across the whole frame, unlike a thought bubble that grows from a point.

type CloudDriftProps = {
  width: number;
  height: number;
  /** Drift right→left instead of left→right. */
  reverse?: boolean;
  /** Colour of the puffs on the edge. */
  puff: string;
  /** Colour of the small inner puffs (a touch of depth, no gradient). */
  shade: string;
};

// Bumps along the edge: y as a fraction of the height, radius, x jitter.
const BUMPS = [
  { y: -0.04, r: 150, dx: 10 },
  { y: 0.08, r: 120, dx: 70 },
  { y: 0.19, r: 170, dx: -20 },
  { y: 0.31, r: 130, dx: 50 },
  { y: 0.42, r: 180, dx: -10 },
  { y: 0.54, r: 125, dx: 60 },
  { y: 0.65, r: 165, dx: 0 },
  { y: 0.77, r: 135, dx: 55 },
  { y: 0.88, r: 175, dx: -15 },
  { y: 1.02, r: 150, dx: 40 },
];

const circlePath = (cx: number, cy: number, r: number) =>
  `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;

const CloudDriftPresentation: React.FC<TransitionPresentationComponentProps<CloudDriftProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width: W, height: H, reverse = false, puff, shade } = passedProps;
  if (presentationDirection === "exiting") {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const p = presentationProgress;
  // Edge travels from fully left of the frame to fully right of it.
  const margin = 260;
  const x = -margin + (W + margin * 2) * p;
  const mirror = (v: number) => (reverse ? W - v : v);

  // Clip: everything behind the edge plus the bumps on it.
  const rect = reverse
    ? `M ${W} 0 L ${W} ${H} L ${mirror(x)} ${H} L ${mirror(x)} 0 Z`
    : `M 0 0 L ${x} 0 L ${x} ${H} L 0 ${H} Z`;
  const bumps = BUMPS.map((b) => circlePath(mirror(x + b.dx - 40), b.y * H, b.r * 0.82)).join(" ");
  const clip = `path(nonzero, "${rect} ${bumps}")`;

  // Puffs ride just ahead of the edge, slightly bigger, so it reads as a cloud.
  const bob = (i: number) => Math.sin(p * Math.PI * 2 + i) * 10;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: clip }}>{children}</AbsoluteFill>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <g style={{ filter: "drop-shadow(0 18px 30px rgba(0,20,90,0.22))" }}>
          {BUMPS.map((b, i) => (
            <circle key={i} cx={mirror(x + b.dx)} cy={b.y * H + bob(i)} r={b.r} fill={puff} />
          ))}
        </g>
        {BUMPS.map((b, i) => (
          <circle
            key={`s${i}`}
            cx={mirror(x + b.dx + b.r * 0.35)}
            cy={b.y * H + bob(i) + b.r * 0.3}
            r={b.r * 0.32}
            fill={shade}
            opacity={i % 2 === 0 ? 0.4 : 0}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

export const cloudDrift = (props: CloudDriftProps): TransitionPresentation<CloudDriftProps> => ({
  component: CloudDriftPresentation,
  props,
});
