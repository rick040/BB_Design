import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { STAGE_H, STAGE_W, useLayout } from "../lib/layout";

// "Route-zoom door de bocht": the camera dives into the bend of the road
// ahead (the old scene zooms in and leans into the curve) while the new scene
// opens inside the road itself: a curved road band through the bend that
// widens until it fills the frame. SVG clipPath of discs along the curve.
// Not the nav tilt of concept 39, not an iris, not a wipe.

type RouteZoomProps = {
  /** Bend point in stage coordinates (1080 × 900 design box). */
  bend: [number, number];
  /** +1 the road bends to the right, -1 to the left. */
  dir?: 1 | -1;
  /** Road edge colour (the band's border). */
  edge: string;
  /** Route line colour along the centre of the band. */
  route: string;
};

const useBendGlobal = (bend: [number, number]) => {
  const L = useLayout();
  const left = (L.width - STAGE_W) / 2;
  const top = L.stageCenterY - STAGE_H / 2;
  return {
    x: left + STAGE_W / 2 + (bend[0] - STAGE_W / 2) * L.stageScale,
    y: top + STAGE_H / 2 + (bend[1] - STAGE_H / 2) * L.stageScale,
    W: L.width,
    H: L.height,
  };
};

const curve = (x: number, y: number, W: number, H: number, dir: number) =>
  `M${x - dir * W * 0.25} ${H + 300} C${x - dir * W * 0.2} ${y + H * 0.25} ${x - dir * W * 0.12} ${y + 40} ${x} ${y} ` +
  `S${x + dir * W * 0.35} ${y - H * 0.18} ${x + dir * W * 0.9} ${-300}`;

// Points along the same curve (two cubic segments), for the disc clip.
const curvePoints = (x: number, y: number, W: number, H: number, dir: number, n: number) => {
  const a = [x - dir * W * 0.25, H + 300];
  const b = [x - dir * W * 0.2, y + H * 0.25];
  const c = [x - dir * W * 0.12, y + 40];
  const m = [x, y];
  // "S" mirrors c around m for the second segment's first control point.
  const b2 = [2 * x - c[0], 2 * y - c[1]];
  const c2 = [x + dir * W * 0.35, y - H * 0.18];
  const e = [x + dir * W * 0.9, -300];
  const cub = (p0: number[], p1: number[], p2: number[], p3: number[], t: number) => {
    const u = 1 - t;
    return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
  };
  const out: number[][] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    out.push(t < 0.5 ? cub(a, b, c, m, t * 2) : cub(m, b2, c2, e, (t - 0.5) * 2));
  }
  return out;
};

const RouteZoomPresentation: React.FC<TransitionPresentationComponentProps<RouteZoomProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { bend, dir = 1, edge, route } = passedProps;
  const g = useBendGlobal(bend);
  const p = presentationProgress;
  const clipId = `route-zoom-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  if (presentationDirection === "exiting") {
    const z = Easing.in(Easing.cubic)(p);
    return (
      <AbsoluteFill
        style={{
          transform: `scale(${1 + 3.2 * z}) rotate(${-dir * 14 * z}deg)`,
          transformOrigin: `${g.x}px ${g.y}px`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const d = curve(g.x, g.y, g.W, g.H, dir);
  const grow = Easing.in(Easing.quad)(interpolate(p, [0.08, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const sw = 40 + grow * Math.max(g.W, g.H) * 2.2;
  // The band is a union of discs along the curve (an SVG clipPath), which
  // stays a clean thick stroke at any width.
  const pts = curvePoints(g.x, g.y, g.W, g.H, dir, 320);
  const routeOpacity = interpolate(p, [0, 0.12, 0.45], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scale = 1.14 - 0.14 * Easing.out(Easing.cubic)(p);
  const full = p >= 0.995;

  return (
    <AbsoluteFill>
      <svg width={g.W} height={g.H} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            {pts.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={sw / 2} />
            ))}
          </clipPath>
        </defs>
        {!full ? <path d={d} fill="none" stroke={edge} strokeWidth={sw + 44} strokeLinecap="round" /> : null}
      </svg>
      <AbsoluteFill style={{ clipPath: full ? undefined : `url(#${clipId})` }}>
        <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: `${g.x}px ${g.y}px` }}>{children}</AbsoluteFill>
      </AbsoluteFill>
      <svg width={g.W} height={g.H} style={{ position: "absolute", inset: 0, opacity: routeOpacity }}>
        <path d={d} fill="none" stroke={route} strokeWidth={34} strokeLinecap="round" strokeDasharray="1 60" />
      </svg>
    </AbsoluteFill>
  );
};

export const routeZoom = (props: RouteZoomProps): TransitionPresentation<RouteZoomProps> => ({
  component: RouteZoomPresentation,
  props,
});
