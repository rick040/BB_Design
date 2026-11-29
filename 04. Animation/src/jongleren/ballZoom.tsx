import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";
import { STAGE_H, STAGE_W, useLayout } from "../lib/layout";

// "Bal-zoom" (G8): the camera dives into one ball. The old scene zooms in
// on the ball and slides it to the middle; the ball turns into a round
// window and the new scene comes out of it, growing from ball size to full
// size, while the rim of the ball flies past the edges. Not an iris (that
// reveals a fixed scene behind a growing circle, here the new scene itself
// zooms out of the ball together with the camera) and not a loupe or focus
// pull. Plain CSS transforms and a circle clip-path.

type BallZoomProps = {
  /** Ball centre on the 1080 × 900 stage, in the scene that is leaving. */
  stageX: number;
  stageY: number;
  /** Ball radius on the stage. */
  radius: number;
  /** Colour of the ball rim that flies past. */
  rim: string;
  /** Background of the new scene (fills the window around it). */
  bg: string;
};

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));

const useZoom = (p: number, props: BallZoomProps) => {
  const L = useLayout();
  const W = L.width;
  const H = L.height;
  const bx = W / 2 + (props.stageX - STAGE_W / 2) * L.stageScale;
  const by = L.stageCenterY + (props.stageY - STAGE_H / 2) * L.stageScale;
  const r0 = props.radius * L.stageScale;
  const rEnd = Math.hypot(W, H) / 2 + 30;
  const e = smooth(p);
  // Exponential zoom feels like a steady camera move.
  const S = Math.pow(rEnd / r0, e);
  const q = smooth(clamp01(p / 0.75));
  const Bx = bx + (W / 2 - bx) * q;
  const By = by + (H / 2 - by) * q;
  // The new scene grows from 40% to full size while the window opens.
  return { bx, by, Bx, By, S, r: r0 * S, k: 0.4 + 0.6 * e };
};

const BallZoomPresentation: React.FC<TransitionPresentationComponentProps<BallZoomProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const p = presentationProgress;
  const z = useZoom(p, passedProps);

  if (presentationDirection === "exiting") {
    return (
      <AbsoluteFill
        style={{
          transformOrigin: "0 0",
          transform: `translate(${z.Bx}px, ${z.By}px) scale(${z.S}) translate(${-z.bx}px, ${-z.by}px)`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  // The ball face stays visible for a moment, then becomes a window.
  const open = smooth(clamp01(p / 0.3));
  const rimW = z.r * 0.14;
  const rimFade = 1 - smooth(clamp01((p - 0.55) / 0.45));

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          clipPath: `circle(${z.r.toFixed(2)}px at ${z.Bx.toFixed(2)}px ${z.By.toFixed(2)}px)`,
          opacity: open,
          background: passedProps.bg,
        }}
      >
        <AbsoluteFill
          style={{
            transformOrigin: "0 0",
            transform: `translate(${z.Bx}px, ${z.By}px) scale(${z.k}) translate(${-z.Bx}px, ${-z.By}px)`,
          }}
        >
          {children}
        </AbsoluteFill>
      </AbsoluteFill>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
        <circle
          cx={z.Bx}
          cy={z.By}
          r={z.r + rimW / 2 - 1}
          fill="none"
          stroke={passedProps.rim}
          strokeWidth={rimW}
          opacity={open * rimFade}
        />
      </svg>
    </AbsoluteFill>
  );
};

export const ballZoom = (props: BallZoomProps): TransitionPresentation<BallZoomProps> => ({
  component: BallZoomPresentation,
  props,
});
