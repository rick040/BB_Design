import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";

// Two CSS transitions for M1:
// - lintKruis: the next scene opens out of a ribbon cross, like unwrapping a
//   present. A yellow ribbon edge runs just ahead of the opening.
// - afscheuren: the old scene is torn off like a page of a tear-off calendar
//   and flies up, revealing the next scene underneath.

type CrossProps = { width: number; height: number; cx: number; cy: number; band: number; ribbon: string };

const cross = (w: number, h: number, cx: number, cy: number, t: number) => {
  const pts = [
    [cx - t, 0], [cx + t, 0], [cx + t, cy - t], [w, cy - t], [w, cy + t], [cx + t, cy + t],
    [cx + t, h], [cx - t, h], [cx - t, cy + t], [0, cy + t], [0, cy - t], [cx - t, cy - t],
  ];
  return `polygon(${pts.map(([x, y]) => `${x}px ${y}px`).join(", ")})`;
};

const CrossPresentation: React.FC<TransitionPresentationComponentProps<CrossProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width, height, cx, cy, band, ribbon } = passedProps;
  const p = presentationProgress;
  if (presentationDirection === "entering") {
    const reach = Math.max(cx, width - cx, cy, height - cy) + 40;
    const t = band + (reach - band) * p * p;
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ background: ribbon, clipPath: cross(width, height, cx, cy, t + 18 * (1 - p)) }} />
        <AbsoluteFill style={{ clipPath: cross(width, height, cx, cy, t) }}>{children}</AbsoluteFill>
      </AbsoluteFill>
    );
  }
  return <AbsoluteFill style={{ filter: `brightness(${1 - 0.06 * p})` }}>{children}</AbsoluteFill>;
};

export const lintKruis = (props: CrossProps): TransitionPresentation<CrossProps> => ({
  component: CrossPresentation,
  props,
});

type TearProps = { width: number; height: number };

// Perforated top edge: small teeth along y≈0.
const torn = (w: number, h: number, depth: number) => {
  const n = 36;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = (w * i) / n;
    const y = i % 2 === 0 ? 0 : depth;
    pts.push(`${x}px ${y}px`);
  }
  pts.push(`${w}px ${h}px`, `0px ${h}px`);
  return `polygon(${pts.join(", ")})`;
};

const TearPresentation: React.FC<TransitionPresentationComponentProps<TearProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width, height } = passedProps;
  const p = presentationProgress;
  if (presentationDirection === "exiting") {
    const lift = p * p;
    return (
      <AbsoluteFill
        style={{
          clipPath: p > 0.02 ? torn(width, height, 16) : undefined,
          transform: `translate(${-lift * width * 0.18}px, ${-lift * height * 1.05}px) rotate(${-p * 16}deg)`,
          transformOrigin: "100% 0%",
          boxShadow: "0 30px 80px rgba(0, 20, 120, 0.35)",
          zIndex: 2,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }
  return <AbsoluteFill style={{ filter: `brightness(${0.9 + 0.1 * p})` }}>{children}</AbsoluteFill>;
};

export const afscheuren = (props: TearProps): TransitionPresentation<TearProps> => ({
  component: TearPresentation,
  props,
});
