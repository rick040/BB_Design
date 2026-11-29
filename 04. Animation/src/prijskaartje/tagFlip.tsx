import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { tagPath } from "./PriceTag";

// "Kaartje-flip": the whole frame shrinks into a hang tag on a string, the
// tag turns half a turn around its string, and its back side is the next
// scene, which grows out of the tag again. Not the plain flip (whole frame
// turns) and not the coin flip of concept 76 (scene tossed like a coin):
// here the frame takes the silhouette of a price tag with a hole and string.
// Plain CSS clip-path + transform.

type TagFlipProps = {
  width: number;
  height: number;
  /** Colour behind the tag while it is small. */
  backdrop: string;
  /** Paper rim around the tag. */
  rim?: string;
  string?: string;
};

const SMALL = 0.5;
const ease = Easing.inOut(Easing.cubic);

/** Shape (0 = full frame, 1 = tag), scale and turn for a progress value. */
const tagState = (p: number) => {
  const m = interpolate(p, [0, 0.3, 0.7, 1], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const turn = interpolate(p, [0.3, 0.7], [0, 180], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const scale = 1 - (1 - SMALL) * m;
  return { m, turn, scale };
};

const TagFlipPresentation: React.FC<TransitionPresentationComponentProps<TagFlipProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width: W, height: H, backdrop, rim = "#ffffff", string = "#ffffff" } = passedProps;
  const p = presentationProgress;
  const entering = presentationDirection === "entering";
  // The exiting scene is the front (turn 0..90), the entering scene the back.
  if (entering ? p < 0.5 : p >= 0.5) return null;
  if (!entering && p <= 0) return <AbsoluteFill>{children}</AbsoluteFill>;
  if (entering && p >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;

  const { m, turn, scale } = tagState(p);
  const faceTurn = entering ? turn - 180 : turn;
  const cos = Math.cos((faceTurn * Math.PI) / 180);
  const sx = Math.max(0.02, Math.abs(cos));

  // Tag shape in the frame's own (unscaled) coordinates.
  const chamfer = W * 0.24 * m;
  // In 9:16 the hole sits above the headline (y≈280); in 4:5 the headline
  // starts at y≈80, so the hole moves up and gets smaller.
  const tall = H / W > 1.5;
  const holeY = tall ? W * 0.17 : W * 0.056;
  const holeR = (tall ? W * 0.05 : W * 0.032) * m;
  const corner = W * 0.06 * m;
  const shape = tagPath(0, 0, W, H, chamfer, { cx: W / 2, cy: holeY, r: holeR }, corner);
  const b = 26 * m; // paper rim, frame units
  const rimShape = tagPath(0, 0, W + 2 * b, H + 2 * b, chamfer + b * 0.6, { cx: W / 2 + b, cy: holeY + b, r: holeR }, corner + b);

  // The tag hangs a bit above centre so the string stays short.
  const originY = H * 0.46;
  const holeScreenY = originY + (holeY - holeR - (tall ? 14 : 9) * m - originY) * scale;
  const shade = (1 - sx) * 0.4;

  return (
    <AbsoluteFill style={{ background: backdrop, overflow: "hidden" }}>
      {m > 0.01 ? (
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          <line
            x1={W / 2}
            y1={-10}
            x2={W / 2}
            y2={holeScreenY}
            stroke={string}
            strokeWidth={9}
            strokeLinecap="round"
            opacity={Math.min(1, m * 2)}
          />
        </svg>
      ) : null}
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) scaleX(${sx})`,
          transformOrigin: `50% ${originY}px`,
          filter: m > 0.01 ? `drop-shadow(0 ${30 * m}px ${40 * m}px rgba(0,20,90,${0.3 * m}))` : undefined,
        }}
      >
        {m > 0.01 ? (
          <div
            style={{
              position: "absolute",
              left: -b,
              top: -b,
              width: W + 2 * b,
              height: H + 2 * b,
              background: rim,
              clipPath: `path(evenodd, "${rimShape}")`,
            }}
          />
        ) : null}
        <AbsoluteFill style={{ clipPath: m > 0.01 ? `path(evenodd, "${shape}")` : undefined }}>
          {children}
          {shade > 0.01 ? <AbsoluteFill style={{ background: `rgba(0,20,90,${shade})` }} /> : null}
        </AbsoluteFill>
        {m > 0.01 ? (
          <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <circle cx={W / 2} cy={holeY} r={holeR + (tall ? 12 : 7) * m} fill="none" stroke={rim} strokeWidth={(tall ? 16 : 10) * m} />
          </svg>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const tagFlip = (props: TagFlipProps): TransitionPresentation<TagFlipProps> => ({
  component: TagFlipPresentation,
  props,
});
