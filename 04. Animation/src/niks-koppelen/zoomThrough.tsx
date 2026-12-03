import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";

// "Zoom through": the old scene grows and fades as if you walk through it,
// the new scene settles in from slightly small. Plain transform + opacity.
type ZoomThroughProps = {
  /** How much the outgoing scene grows (e.g. 0.25 = to 125%). */
  grow: number;
};

const ZoomThroughPresentation: React.FC<TransitionPresentationComponentProps<ZoomThroughProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const p = presentationProgress;
  if (presentationDirection === "exiting") {
    return (
      <AbsoluteFill style={{ transform: `scale(${1 + passedProps.grow * p})`, opacity: 1 - p }}>{children}</AbsoluteFill>
    );
  }
  return <AbsoluteFill style={{ transform: `scale(${0.9 + 0.1 * p})`, opacity: Math.min(1, p * 1.6) }}>{children}</AbsoluteFill>;
};

export const zoomThrough = (props: ZoomThroughProps): TransitionPresentation<ZoomThroughProps> => ({
  component: ZoomThroughPresentation,
  props,
});
