import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";

// "Ringband": the whole frame flips up over its top edge like a calendar page
// on a ring binding; the next scene is the page underneath. Plain CSS 3D.

type RingFlipProps = { height: number };

const RingFlipPresentation: React.FC<TransitionPresentationComponentProps<RingFlipProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const p = presentationProgress;
  if (presentationDirection === "entering") {
    return <AbsoluteFill style={{ filter: `brightness(${0.8 + 0.2 * p})` }}>{children}</AbsoluteFill>;
  }
  const angle = p * 105;
  return (
    <AbsoluteFill style={{ perspective: passedProps.height * 1.6, zIndex: 2 }}>
      <AbsoluteFill
        style={{
          transformOrigin: "50% 0%",
          transform: `rotateX(${angle}deg)`,
          backfaceVisibility: "hidden",
          boxShadow: `0 ${40 * p}px ${80 * p}px rgba(0,10,60,${0.35 * p})`,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const ringFlip = (props: RingFlipProps): TransitionPresentation<RingFlipProps> => ({
  component: RingFlipPresentation,
  props,
});
