import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Easing } from "remotion";

// "Planken leggen": the next scene is laid down plank by plank, left to
// right, like a bridge deck being completed. Each plank is a vertical strip of
// the new scene that drops in from above and lands with a small bounce; thin
// seams between the planks fade out once the deck is complete.
// Plain CSS clip-path + transforms. Not jaloezie (strips that turn in place),
// not kam (strips sliding in from both sides) and not cellen (a grid).

type PlankDropProps = {
  width: number;
  height: number;
  planks?: number;
  seam?: string;
};

const easeBack = Easing.out(Easing.back(1.4));

const PlankDropPresentation: React.FC<TransitionPresentationComponentProps<PlankDropProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width: W, height: H, planks = 8, seam = "#b6c7ff" } = passedProps;
  if (presentationDirection === "exiting") {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const p = presentationProgress;
  const n = planks;
  const lag = 0.07; // start offset between planks (fraction of the transition)
  const span = 1 - lag * (n - 1);
  const w = W / n;
  const seamOpacity = Math.max(0, Math.min(1, (1 - p) * 5));

  return (
    <AbsoluteFill>
      {Array.from({ length: n }, (_, i) => {
        const u = Math.max(0, Math.min(1, (p - i * lag) / span));
        if (u <= 0) return null;
        const y = (1 - easeBack(u)) * -H * 0.9;
        const x0 = Math.floor(i * w);
        const x1 = Math.ceil((i + 1) * w);
        return (
          <AbsoluteFill
            key={i}
            style={{
              clipPath: `polygon(${x0}px 0, ${x1}px 0, ${x1}px ${H}px, ${x0}px ${H}px)`,
              transform: `translateY(${y}px)`,
            }}
          >
            {children}
            {seamOpacity > 0 ? (
              <div
                style={{
                  position: "absolute",
                  left: x0,
                  top: 0,
                  width: 6,
                  height: H,
                  background: seam,
                  opacity: seamOpacity,
                }}
              />
            ) : null}
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

export const plankDrop = (props: PlankDropProps): TransitionPresentation<PlankDropProps> => ({
  component: PlankDropPresentation,
  props,
});
