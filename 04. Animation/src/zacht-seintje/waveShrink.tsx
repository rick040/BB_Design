import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";
import { STAGE_H, STAGE_W, useLayout } from "../lib/layout";

// "Golfkrimp" (G9): the loud picture breaks up into the bars of a sound wave
// (like a voice memo). The bars calm down, shrink and draw together into one
// point: the small bell in Buddy's hand. The new scene shows around them.
// Plain CSS clip-path (evenodd). Not the expanding signal rings of concept
// 60, not the CRT squeeze of concept 59 and not a wavy-edge wipe.

type WaveShrinkProps = {
  /** End point on the 1080 × 900 stage (the small bell). */
  stageX: number;
  stageY: number;
  bars?: number;
};

// Heights of the bars once the wave has formed (0..1, loudest in the middle).
const ENV = [0.22, 0.4, 0.3, 0.62, 0.46, 0.82, 0.68, 1, 0.74, 0.88, 0.5, 0.66, 0.34, 0.44, 0.24];

const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));

const roundedRect = (x: number, y: number, w: number, h: number) => {
  const r = Math.min(w / 2, h / 2);
  if (w <= 0.5 || h <= 0.5) return "";
  return (
    `M ${(x + r).toFixed(1)} ${y.toFixed(1)} ` +
    `L ${(x + w - r).toFixed(1)} ${y.toFixed(1)} ` +
    `A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(x + w).toFixed(1)} ${(y + r).toFixed(1)} ` +
    `L ${(x + w).toFixed(1)} ${(y + h - r).toFixed(1)} ` +
    `A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(x + w - r).toFixed(1)} ${(y + h).toFixed(1)} ` +
    `L ${(x + r).toFixed(1)} ${(y + h).toFixed(1)} ` +
    `A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${(y + h - r).toFixed(1)} ` +
    `L ${x.toFixed(1)} ${(y + r).toFixed(1)} ` +
    `A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(x + r).toFixed(1)} ${y.toFixed(1)} Z `
  );
};

const WaveShrinkPresentation: React.FC<TransitionPresentationComponentProps<WaveShrinkProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const L = useLayout();
  if (presentationDirection === "exiting") return <AbsoluteFill>{children}</AbsoluteFill>;

  const W = L.width;
  const H = L.height;
  const p = presentationProgress;
  const n = passedProps.bars ?? ENV.length;
  const tx = W / 2 + (passedProps.stageX - STAGE_W / 2) * L.stageScale;
  const ty = L.stageCenterY + (passedProps.stageY - STAGE_H / 2) * L.stageScale;

  // a: full-screen bars form into a wave; s: the wave shrinks into the bell.
  const a = smooth(clamp01(p / 0.32));
  const s = smooth(clamp01((p - 0.22) / 0.78));
  const span = W * (1 - s) + 70 * L.stageScale * s;
  const cx = W / 2 + (tx - W / 2) * s;
  const cy = H / 2 + (ty - H / 2) * s;
  const slot = span / n;
  const barW = slot * (1.02 - 0.42 * a);
  const maxH = H * 0.6;
  const fade = Math.pow(1 - s, 1.15);

  let holes = "";
  for (let i = 0; i < n; i++) {
    const env = ENV[i % ENV.length];
    // A little life in the wave early on; it calms down as it shrinks.
    const wob = 1 + 0.12 * Math.sin(p * 22 + i * 1.7) * (1 - s);
    const h = (H * 1.1 * (1 - a) + maxH * env * wob * a) * fade;
    const x = cx - span / 2 + i * slot + (slot - barW) / 2;
    holes += roundedRect(x, cy - h / 2, barW, h);
  }
  const outer = `M 0 0 L ${W} 0 L ${W} ${H} L 0 ${H} Z `;
  const clip = `path(evenodd, "${outer}${holes}")`;

  return <AbsoluteFill style={{ clipPath: clip }}>{children}</AbsoluteFill>;
};

export const waveShrink = (props: WaveShrinkProps): TransitionPresentation<WaveShrinkProps> => ({
  component: WaveShrinkPresentation,
  props,
});
