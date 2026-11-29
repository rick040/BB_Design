import React from "react";
import { fonts, headlineTracking } from "../theme";

// One standing domino stone, flat vector. The word runs up the stone
// (read bottom to top), two pips above a divider make it read as a domino.
// It tips over its bottom-right corner: `angle` > 0 leans to the right.

/** Stone sizes left to right: each one a little taller (the chain grows). */
export const STONE_W = [136, 140, 144, 148, 152];
export const STONE_H = [440, 490, 540, 590, 640];

export const stoneFont = (label: string, h: number) => {
  const area = h * 0.74;
  return Math.min(60, (area * 0.92) / (Math.max(4, label.length) * 0.52));
};

export const DominoStone: React.FC<{
  label: string;
  x: number;
  groundY: number;
  w: number;
  h: number;
  angle?: number;
  face: string;
  ink: string;
  pip: string;
  edge: string;
  children?: React.ReactNode;
}> = ({ label, x, groundY, w, h, angle = 0, face, ink, pip, edge, children }) => {
  const top = h * 0.24;
  const fs = stoneFont(label, h);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: groundY - h,
        width: w,
        height: h,
        transformOrigin: "100% 100%",
        transform: `rotate(${angle}deg)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 20,
          background: face,
          boxShadow: `0 0 0 4px ${edge}, 10px 14px 0 rgba(1,30,140,0.12)`,
          overflow: "hidden",
        }}
      >
        {/* Two pips and a divider */}
        <div
          style={{
            position: "absolute",
            left: w / 2 - 15,
            top: top * 0.24,
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: pip,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: w / 2 - 15,
            top: top * 0.62,
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: pip,
          }}
        />
        <div style={{ position: "absolute", left: 16, right: 16, top, height: 5, borderRadius: 3, background: pip }} />
        {/* The word, running up the stone */}
        <div
          style={{
            position: "absolute",
            left: w / 2 - (h - top) / 2,
            top: top + (h - top) / 2 - w / 2,
            width: h - top,
            height: w,
            transform: "rotate(-90deg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: fonts.display,
            fontWeight: 600,
            fontSize: fs,
            letterSpacing: headlineTracking,
            color: ink,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
      </div>
      {children}
    </div>
  );
};
