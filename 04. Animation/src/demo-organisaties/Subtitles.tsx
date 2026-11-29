import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp } from "../lib/anim";
import { fonts } from "../theme";
import type { DemoLayout } from "./layout";
import type { SubtitleCue } from "./schema";

// Burned-in subtitles, always on. One cue at a time, max two lines, in a
// white box under the picture frame (9:16: above y=1250).
export const Subtitles: React.FC<{ cues: SubtitleCue[]; L: DemoLayout; ink: string }> = ({ cues, L, ink }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cue = cues.find((c) => t >= c.start && t < c.end);
  if (!cue) return null;
  const a = interpolate(frame, [cue.start * fps, cue.start * fps + 4], [0, 1], clamp);
  const b = interpolate(frame, [cue.end * fps - 4, cue.end * fps], [1, 0], clamp);
  const o = Math.min(a, b);
  const { subs } = L;
  return (
    <div
      style={{
        position: "absolute",
        left: subs.cx - subs.maxW / 2,
        width: subs.maxW,
        bottom: subs.bottom,
        display: "flex",
        justifyContent: "center",
        opacity: o,
      }}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: 22,
          padding: L.wide ? "14px 30px 16px" : "12px 26px 14px",
          boxShadow: "0 0 0 3px #e3e9ff, 0 14px 40px rgba(1, 30, 140, 0.16)",
          fontFamily: fonts.ui,
          fontWeight: 500,
          fontSize: subs.size,
          lineHeight: 1.25,
          color: ink,
          textAlign: "center",
          whiteSpace: "pre-line",
          maxWidth: subs.maxW,
          boxSizing: "border-box",
        }}
      >
        {cue.text}
      </div>
    </div>
  );
};
