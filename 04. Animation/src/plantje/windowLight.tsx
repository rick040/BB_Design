import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";

// "Raamlicht": sunlight falls through a window with four panes. The light
// patch (a slanted window shape) slides in from the side and grows; the next
// scene is already there inside the panes. The bars of the window get thinner
// until the light fills the whole frame. Plain CSS clip-path (four
// parallelograms) plus a flat light rim; no gradient, no blur.

type WindowLightProps = {
  width: number;
  height: number;
  /** Light comes in from the right instead of the left. */
  fromRight?: boolean;
  /** Colour of the thin rim of light around each pane. */
  rim: string;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const panes = (W: number, H: number, p: number, fromRight: boolean, grow = 0) => {
  const skew = 0.36;
  const e = p * p * (3 - 2 * p);
  const cx0 = fromRight ? W * 1.15 : -W * 0.15;
  const cx = lerp(cx0, W * 0.5, Math.min(1, e * 1.25));
  const cy = lerp(H * 0.62, H * 0.5, e);
  const pw = lerp(W * 0.34, W * 3.4, e * e) + grow * 2;
  const ph = lerp(H * 0.3, H * 2.4, e * e) + grow * 2;
  // The window bars stay visible for most of the way, then melt away.
  const gap = Math.max(0, pw * 0.07 * (1 - Math.min(1, e * 1.15))) - grow * 2;
  const left = cx - pw / 2;
  const top = cy - ph / 2;
  const dir = fromRight ? -1 : 1;
  const out: { x: number; y: number }[][] = [];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const x0 = left + (c * (pw + gap)) / 2;
      const x1 = x0 + (pw - gap) / 2;
      const y0 = top + (r * (ph + gap)) / 2;
      const y1 = y0 + (ph - gap) / 2;
      const sk = (y: number) => dir * skew * (y - cy);
      out.push([
        { x: x0 + sk(y0), y: y0 },
        { x: x1 + sk(y0), y: y0 },
        { x: x1 + sk(y1), y: y1 },
        { x: x0 + sk(y1), y: y1 },
      ]);
    }
  }
  return out;
};

const toPath = (polys: { x: number; y: number }[][]) =>
  polys
    .map((q) => `M ${q.map((pt) => `${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(" L ")} Z`)
    .join(" ");

const WindowLightPresentation: React.FC<TransitionPresentationComponentProps<WindowLightProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width: W, height: H, fromRight = false, rim } = passedProps;
  if (presentationDirection === "exiting") {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const p = presentationProgress;
  const inner = panes(W, H, p, fromRight);
  const outer = panes(W, H, p, fromRight, 20);
  const clip = `path(nonzero, "${toPath(inner)}")`;
  // The rim fades out at the end, when the panes have merged.
  // It is gone before the panes cover the next scene's headline.
  const rimOpacity = Math.max(0, Math.min(1, (0.8 - p) / 0.25)) * Math.min(1, p * 8);

  return (
    <AbsoluteFill>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        <path d={toPath(outer)} fill={rim} opacity={rimOpacity} />
      </svg>
      <AbsoluteFill style={{ clipPath: clip }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

export const windowLight = (props: WindowLightProps): TransitionPresentation<WindowLightProps> => ({
  component: WindowLightPresentation,
  props,
});
