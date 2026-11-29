import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";
import { STAGE_H, STAGE_W, useLayout } from "../lib/layout";

// "Draai-wipe": the new scene opens from the knob's centre as a ribbed
// (knurled) circle that turns while it grows, like a knob being turned open.
// Plain CSS clip-path. Different from the smooth iris and the clock wipe.

type KnurlProps = {
  /** Knob centre on the 1080 × 900 stage. */
  stageX: number;
  stageY: number;
  ribs?: number;
};

const KnurlPresentation: React.FC<TransitionPresentationComponentProps<KnurlProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const L = useLayout();
  if (presentationDirection === "exiting") return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = presentationProgress;
  const cx = L.width / 2 + (passedProps.stageX - STAGE_W / 2) * L.stageScale;
  const cy = L.stageCenterY + (passedProps.stageY - STAGE_H / 2) * L.stageScale;
  const far = Math.hypot(Math.max(cx, L.width - cx), Math.max(cy, L.height - cy)) * 1.1;
  const R = far * p;
  const ribs = passedProps.ribs ?? 18;
  const rot = p * Math.PI * 0.6;
  const N = ribs * 4;
  const pts: string[] = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + rot;
    const r = R * (i % 4 < 2 ? 1 : 0.94);
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)}px ${(cy + r * Math.sin(a)).toFixed(1)}px`);
  }
  return <AbsoluteFill style={{ clipPath: `polygon(${pts.join(",")})` }}>{children}</AbsoluteFill>;
};

export const knurlIris = (props: KnurlProps): TransitionPresentation<KnurlProps> => ({
  component: KnurlPresentation,
  props,
});
