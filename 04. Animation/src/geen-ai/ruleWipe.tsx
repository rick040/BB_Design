import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";

// "Rule wipe": the next scene is revealed behind a straight horizontal line,
// like a ruler sliding over the page. A nod to "vaste regels" (fixed rules).
// Plain clip-path + one div, so it renders the same headless.
type RuleWipeProps = {
  direction: "down" | "up";
  /** Frame height in px. */
  size: number;
  /** Colour of the ruler line. */
  color: string;
  /** Thickness of the ruler line in px. */
  thickness: number;
};

const RuleWipePresentation: React.FC<TransitionPresentationComponentProps<RuleWipeProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const p = presentationProgress;
  const { direction, size, color, thickness } = passedProps;
  if (presentationDirection === "exiting") {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  // Edge position of the reveal, in px from the top.
  const edge = direction === "down" ? p * size : (1 - p) * size;
  const clip = direction === "down" ? `inset(0 0 ${size - edge}px 0)` : `inset(${edge}px 0 0 0)`;
  const lineOpacity = p > 0.02 && p < 0.98 ? 1 : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: clip }}>{children}</AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: edge - thickness / 2,
          height: thickness,
          background: color,
          opacity: lineOpacity,
        }}
      />
    </AbsoluteFill>
  );
};

export const ruleWipe = (props: RuleWipeProps): TransitionPresentation<RuleWipeProps> => ({
  component: RuleWipePresentation,
  props,
});
