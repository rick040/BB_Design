import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";

// "Koffiepeil": the whole frame is the glass. A coffee surface (crema on top,
// a band of coffee under it, a few bubbles) sinks from the top of the frame
// to the bottom. Above the surface the next scene appears; below it the old
// scene is still there, as if it is the coffee that is being drunk.
// Plain CSS clip-path + SVG. Not a flood (that rises), not a wipe with a
// straight edge, not the shrinking sound wave of G9.

type KoffiepeilProps = {
  width: number;
  height: number;
  coffee: string;
  crema: string;
  /** Height of the coffee band under the crema (px). */
  band?: number;
};

const surfaceAt = (x: number, y: number, W: number, p: number, amp: number) =>
  y + Math.sin((x / W) * Math.PI * 2.4 + p * 7) * amp + Math.sin((x / W) * Math.PI * 5.1 - p * 4) * amp * 0.35;

const KoffiepeilPresentation: React.FC<TransitionPresentationComponentProps<KoffiepeilProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width: W, height: H, coffee, crema, band = 46 } = passedProps;
  if (presentationDirection === "exiting") {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const p = presentationProgress;
  const amp = 16 + 10 * Math.sin(Math.PI * p);
  const cremaH = 22;
  // From just above the frame to fully below it (incl. the band).
  const y = -cremaH - 30 + (H + band + cremaH + 80) * p;
  const N = 36;
  const xs = Array.from({ length: N + 1 }, (_, i) => (W * i) / N);
  const top = xs.map((x) => `${x.toFixed(1)}px ${surfaceAt(x, y, W, p, amp).toFixed(1)}px`);
  // Incoming scene: everything above the surface.
  const clip = `polygon(0 0, ${W}px 0, ${top.slice().reverse().join(", ")})`;
  const line = xs.map((x) => [x, surfaceAt(x, y, W, p, amp)] as const);
  const path = (dy: number) => line.map(([x, yy], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${(yy + dy).toFixed(1)}`).join(" ");
  const bandShape = `${path(0)} ${line
    .slice()
    .reverse()
    .map(([x, yy]) => `L ${x.toFixed(1)} ${(yy + cremaH + band).toFixed(1)}`)
    .join(" ")} Z`;
  const cremaShape = `${path(0)} ${line
    .slice()
    .reverse()
    .map(([x, yy]) => `L ${x.toFixed(1)} ${(yy + cremaH).toFixed(1)}`)
    .join(" ")} Z`;
  // Bubbles ride along in the crema.
  const bubbles = [0.08, 0.21, 0.37, 0.52, 0.66, 0.79, 0.93].map((f, i) => {
    const bx = W * f + Math.sin(p * 6 + i) * 12;
    return { x: bx, y: surfaceAt(bx, y, W, p, amp) + 9 + (i % 2) * 4, r: 6 + (i % 3) * 3 };
  });

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: clip }}>{children}</AbsoluteFill>
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={bandShape} fill={coffee} />
        <path d={cremaShape} fill={crema} />
        {bubbles.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="#ffffff" opacity={0.55} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

export const koffiepeil = (props: KoffiepeilProps): TransitionPresentation<KoffiepeilProps> => ({
  component: KoffiepeilPresentation,
  props,
});
