import React from "react";
import { Sequence } from "remotion";
import { AdSafeZoneProvider, STAGE_H, STAGE_W } from "../lib/layout";
import type { Box } from "./layout";

// Reused scenes read the screen size from useVideoConfig() and lay out their
// 1080 × 900 stage for that size. A <Sequence width height> gives its children
// a different size, so we draw a scene on a "virtual screen" of our choice and
// place a crop of it into a frame on the real screen. This way the 9:16 / 4:5
// scenes from G10, G2 and C1 and the 16:9 bridge from C2 play unchanged
// inside the C3 frame, in 16:9 and in 9:16.

/**
 * Tall virtual screen (ratio > 1.5, so the shared layout uses stage scale 1)
 * and wide enough to keep side bits of a scene (table, river) in view.
 */
export const TALL = { w: 1530, h: 2300 };
const TALL_STAGE_LEFT = (TALL.w - STAGE_W) / 2;
// Same formula as useLayout() for a tall screen without the ad safe zone.
const TALL_STAGE_TOP = (250 + 104 * 2.05 + (TALL.h - 330 - 46 * 2.7)) / 2 - STAGE_H / 2;

/** Crop in stage coordinates → crop in virtual-screen pixels. */
export const stageCrop = (c: Box): Box => ({
  x: TALL_STAGE_LEFT + c.x,
  y: TALL_STAGE_TOP + c.y,
  w: c.w,
  h: c.h,
});

/** A crop of `h` stage pixels centred on (cx, cy), with the frame's ratio. */
export const cropFor = (box: Box, h: number, cx = STAGE_W / 2, cy = STAGE_H / 2): Box => {
  const w = (h * box.w) / box.h;
  return stageCrop({ x: cx - w / 2, y: cy - h / 2, w, h });
};

export const VirtualCanvas: React.FC<{
  box: Box;
  /** Virtual screen size. */
  vw: number;
  vh: number;
  /** Part of the virtual screen (virtual px) to fit into the box. */
  crop: Box;
  durationInFrames: number;
  children: React.ReactNode;
}> = ({ box, vw, vh, crop, durationInFrames, children }) => {
  const s = Math.min(box.w / crop.w, box.h / crop.h);
  const cx = crop.x + crop.w / 2;
  const cy = crop.y + crop.h / 2;
  const tx = box.w / 2 - cx * s;
  const ty = box.h / 2 - cy * s;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: vw,
        height: vh,
        transform: `translate(${tx}px, ${ty}px) scale(${s})`,
        transformOrigin: "0 0",
      }}
    >
      <Sequence width={vw} height={vh} durationInFrames={durationInFrames} layout="none">
        <AdSafeZoneProvider enabled={false}>{children}</AdSafeZoneProvider>
      </Sequence>
    </div>
  );
};
