import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";
import { PaperPlane, planeBox } from "./PaperPlane";

// "Vliegtuig-wipe": a paper plane flies across the frame; the new scene is
// revealed behind it along a slanted edge, with a dashed flight trail.
// Plain CSS clip-path + SVG. Not the fold wipe of concept 96.

type PlaneWipeProps = {
  width: number;
  height: number;
  /** Fly left→right (default) or right→left. */
  reverse?: boolean;
  paper?: string;
  shade?: string;
  trail?: string;
};

const PlaneWipePresentation: React.FC<TransitionPresentationComponentProps<PlaneWipeProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width: W, height: H, reverse = false, paper = "#ffffff", shade = "#d7e0ff", trail = "#ffffff" } =
    passedProps;
  if (presentationDirection === "exiting") {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const p = presentationProgress;
  const tilt = W * 0.35;
  // Edge x at the top; the edge leans so the bottom lags behind.
  const span = W + tilt * 2;
  const xTop = -tilt + span * p;
  const xBot = xTop - tilt;
  const clip = reverse
    ? `polygon(${W - xTop}px 0, ${W}px 0, ${W}px ${H}px, ${W - xBot}px ${H}px)`
    : `polygon(0 0, ${xTop}px 0, ${xBot}px ${H}px, 0 ${H}px)`;
  // Plane rides the edge at 40% height.
  const yPlane = H * 0.4;
  const xEdge = xTop - tilt * 0.4;
  const xPlane = reverse ? W - xEdge : xEdge;
  const L = 240;
  const box = planeBox(10, 10, L);
  const ang = reverse ? 180 - 8 : 8;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: clip }}>{children}</AbsoluteFill>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <line
          x1={reverse ? W + 40 : -40}
          y1={yPlane + (reverse ? -60 : 60)}
          x2={xPlane}
          y2={yPlane}
          stroke={trail}
          strokeWidth={7}
          strokeDasharray="22 20"
          strokeLinecap="round"
          opacity={0.85 * Math.min(1, (1 - p) * 3)}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          left: xPlane - box / 2,
          top: yPlane - box / 2,
          transform: `rotate(${ang}deg)${reverse ? " scaleY(-1)" : ""}`,
          filter: "drop-shadow(0 18px 24px rgba(0,20,90,0.3))",
        }}
      >
        <PaperPlane fold={1} sheetW={10} sheetH={10} planeL={L} paper={paper} shade={shade} />
      </div>
    </AbsoluteFill>
  );
};

export const planeWipe = (props: PlaneWipeProps): TransitionPresentation<PlaneWipeProps> => ({
  component: PlaneWipePresentation,
  props,
});
