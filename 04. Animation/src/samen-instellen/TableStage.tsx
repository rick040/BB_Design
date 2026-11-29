import React from "react";
import { useVideoConfig } from "remotion";
import { Stage } from "../components/Stage";
import { STAGE_H, STAGE_W, useLayout } from "../lib/layout";

// Shared layout for C1: a table seen from the side, the phone in the middle
// and a glass cup on either side. All in stage coordinates (1080 × 900).

export const TABLE_Y = 860;
export const PHONE_BOX = { x: 300, w: 480, h: 820 };
export const PHONE_TOP = TABLE_Y - PHONE_BOX.h;
// Left edges of the two cup boxes (CUP_BOX is 330 × 380; saucer bottom at 376).
export const CUP_LEFT_X = 0;
export const CUP_RIGHT_X = 750;
export const CUP_TOP = TABLE_Y - 376;

/** 1:1 (LinkedIn) is laid out like the 4:5 feed but has less height. */
export const useIsSquare = () => {
  const { width, height } = useVideoConfig();
  return height / width < 1.15;
};

/**
 * The stage per format. 9:16 uses the shared Stage (safe zone). 1:1 sits a bit
 * lower, so the top of the phone stays clear of the two-line headline. 4:5 has
 * room to spare under the default (0.78) stage, so it is drawn larger there.
 */
export const C1Stage: React.FC<{ children: React.ReactNode; offsetY?: number; squareOffsetY?: number }> = ({
  children,
  offsetY = 0,
  squareOffsetY = 52,
}) => {
  const square = useIsSquare();
  const L = useLayout();
  if (!L.tall && !square) {
    const scale = 0.9;
    const top = L.safeTop + L.headlineSize * 2.05 + 24 + offsetY * scale;
    return (
      <div
        style={{
          position: "absolute",
          width: STAGE_W,
          height: STAGE_H,
          left: (L.width - STAGE_W) / 2,
          top,
          transform: `scale(${scale})`,
          transformOrigin: "50% 0%",
        }}
      >
        {children}
      </div>
    );
  }
  return <Stage offsetY={offsetY + (square ? squareOffsetY : 0)}>{children}</Stage>;
};

/** The table top: a flat band that runs on to the bottom of the frame. */
export const Table: React.FC<{ color: string; edge: string; y?: number }> = ({ color, edge, y = TABLE_Y }) => (
  <>
    <div style={{ position: "absolute", left: -1500, width: 4080, top: y, height: 1400, background: color }} />
    <div style={{ position: "absolute", left: -1500, width: 4080, top: y, height: 12, background: edge }} />
  </>
);
