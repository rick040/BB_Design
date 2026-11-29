import React from "react";
import { Checkmark } from "../components/Checkmark";
import { STAGE_H, STAGE_W, useLayout } from "../lib/layout";
import { fonts } from "../theme";

// The hero object of G11: a document folder seen from above, flat shapes.
// Drawn at a base size of 300 × 400 (one panel) and scaled by the parent.
// `open` 0 = closed (cover on top), 1 = cover lying open to the left.

export const FOLDER = { w: 300, h: 400 } as const;

/** Stage offsets (stage units) of the two shots, shared with the transition. */
export const OFFSET = { table: 143, self: 50 } as const;

/**
 * Where the folder's right panel sits at the end of the table shot and in the
 * Buddy scene (same stage offset `OFFSET.self`), stage coordinates.
 * The map-openklap transition opens it right there.
 */
export const MAP_SMALL = { x: 268, y: 580, scale: 0.75 } as const;

/** Stage point → frame point for a stage drawn with `offsetY`. */
export const useStageToScreen = (offsetY: number) => {
  const L = useLayout();
  const s = L.stageScale;
  const left = (L.width - STAGE_W) / 2;
  const top = L.stageCenterY - STAGE_H / 2 + offsetY * s;
  return {
    s,
    W: L.width,
    H: L.height,
    pt: (x: number, y: number) => ({
      x: left + STAGE_W / 2 + (x - STAGE_W / 2) * s,
      y: top + STAGE_H / 2 + (y - STAGE_H / 2) * s,
    }),
  };
};

export type FolderColors = {
  cover: string;
  back: string;
  inside: string;
  paper: string;
  line: string;
  label: string;
  ink: string;
};

/** Back panel: tab on top, inside colour and two paper sheets (no text). */
const BackPanel: React.FC<{ c: FolderColors }> = ({ c }) => (
  <>
    <div
      style={{
        position: "absolute",
        right: 26,
        top: -34,
        width: 120,
        height: 52,
        borderRadius: "16px 16px 0 0",
        background: c.back,
      }}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: 20,
        background: c.back,
        boxShadow: "0 18px 36px rgba(1,30,140,0.18)",
      }}
    />
    <div style={{ position: "absolute", left: 12, top: 12, right: 12, bottom: 12, borderRadius: 14, background: c.inside }} />
    {[0, 1].map((i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: 34 + i * 12,
          top: 40 + i * 14,
          width: 220,
          height: 300,
          borderRadius: 8,
          background: c.paper,
          boxShadow: "0 3px 8px rgba(1,30,140,0.10)",
          transform: `rotate(${i === 0 ? -3 : 2}deg)`,
        }}
      >
        {i === 1
          ? [0, 1, 2, 3, 4, 5, 6].map((k) => (
              <div
                key={k}
                style={{
                  position: "absolute",
                  left: 26,
                  top: 40 + k * 34,
                  width: k === 0 ? 110 : k % 3 === 2 ? 120 : 168,
                  height: 10,
                  borderRadius: 5,
                  background: c.line,
                }}
              />
            ))
          : null}
      </div>
    ))}
  </>
);

/** Outside of the cover with the label. */
const CoverFront: React.FC<{ c: FolderColors; label: string | null; check: number; shadow: string }> = ({
  c,
  label,
  check,
  shadow,
}) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      borderRadius: 20,
      background: c.cover,
      backfaceVisibility: "hidden",
      boxShadow: `inset 0 0 0 4px rgba(255,255,255,0.35), ${shadow}`,
    }}
  >
    {label ? (
      <div
        style={{
          position: "absolute",
          left: 26,
          right: 26,
          top: 150,
          height: 96,
          borderRadius: 16,
          background: c.label,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          fontFamily: fonts.display,
          fontWeight: 600,
          fontSize: 44,
          letterSpacing: "-0.03em",
          color: c.ink,
          boxShadow: "0 4px 10px rgba(1,30,140,0.18)",
        }}
      >
        <Checkmark size={40} color={c.cover} progress={check} strokeWidth={16} />
        {label}
      </div>
    ) : null}
  </div>
);

/** Inside of the cover (seen when it lies open), with a pocket. */
const CoverBack: React.FC<{ c: FolderColors; shadow: string }> = ({ c, shadow }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      borderRadius: 20,
      background: c.back,
      backfaceVisibility: "hidden",
      transform: "rotateY(180deg)",
      boxShadow: shadow,
    }}
  >
    <div style={{ position: "absolute", left: 12, top: 12, right: 12, bottom: 12, borderRadius: 14, background: c.inside }} />
    <div
      style={{
        position: "absolute",
        left: 12,
        right: 12,
        bottom: 12,
        height: 130,
        borderRadius: "0 0 14px 14px",
        background: c.line,
        opacity: 0.55,
        clipPath: "polygon(0 30%, 100% 0, 100% 100%, 0 100%)",
      }}
    />
  </div>
);

export const Folder: React.FC<{
  /** Stage position of the right panel (top-left) and scale. */
  x: number;
  y: number;
  scale: number;
  open: number;
  c: FolderColors;
  label?: string | null;
  check?: number;
  showBack?: boolean;
  showCover?: boolean;
  style?: React.CSSProperties;
}> = ({ x, y, scale, open, c, label = null, check = 1, showBack = true, showCover = true, style }) => {
  const angle = -180 * open;
  const lift = Math.sin(Math.PI * open);
  // Shadow per face: a CSS filter here would flatten the 3D turn.
  const shadow = `0 ${8 + 30 * lift}px ${14 + 24 * lift}px rgba(1,30,140,${0.16 + 0.1 * lift})`;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: FOLDER.w,
        height: FOLDER.h,
        transform: `scale(${scale})`,
        transformOrigin: "0 0",
        perspective: 1400,
        ...style,
      }}
    >
      {showBack ? <BackPanel c={c} /> : null}
      {showCover ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformOrigin: "0% 50%",
            transformStyle: "preserve-3d",
            transform: `rotateY(${angle}deg)`,
          }}
        >
          <CoverFront c={c} label={label} check={check} shadow={shadow} />
          <CoverBack c={c} shadow={shadow} />
        </div>
      ) : null}
    </div>
  );
};

/** A person at the table seen from above: shoulders and hair, no face. */
export const PersonTop: React.FC<{
  x: number;
  y: number;
  /** Direction the person faces (degrees, 0 = up). */
  rot: number;
  body: string;
  hair: string;
  /** Hands / forearm ends, a lighter tone of the body (no skin tone). */
  hand: string;
  bun?: boolean;
  scale?: number;
  style?: React.CSSProperties;
}> = ({ x, y, rot, body, hair, hand, bun = false, scale = 1, style }) => (
  <div
    style={{
      position: "absolute",
      left: x - 170,
      top: y - 150,
      width: 340,
      height: 300,
      transform: `rotate(${rot}deg) scale(${scale})`,
      ...style,
    }}
  >
    {/* Forearms resting on the table, pointing forward */}
    {[34, 248].map((ax, i) => (
      <React.Fragment key={i}>
        <div
          style={{
            position: "absolute",
            left: ax,
            top: 22,
            width: 58,
            height: 190,
            transformOrigin: "50% 100%",
            transform: `rotate(${i === 0 ? 14 : -14}deg)`,
          }}
        >
          <div style={{ position: "absolute", left: 0, top: 18, width: 58, height: 172, borderRadius: 29, background: body, filter: "brightness(0.93)" }} />
          <div style={{ position: "absolute", left: 4, top: 0, width: 50, height: 50, borderRadius: "50%", background: hand }} />
        </div>
      </React.Fragment>
    ))}
    {/* Shoulders */}
    <div style={{ position: "absolute", left: 14, top: 150, width: 312, height: 128, borderRadius: 64, background: body }} />
    {bun ? (
      <div style={{ position: "absolute", left: 170 - 34, top: 236, width: 68, height: 68, borderRadius: "50%", background: hair }} />
    ) : null}
    {/* Head seen from above: hair only, no face */}
    <div style={{ position: "absolute", left: 170 - 64, top: 150, width: 128, height: 128, borderRadius: "50%", background: hair }} />
  </div>
);

/** A coffee cup on a saucer seen from above. */
export const CupTop: React.FC<{ x: number; y: number; handle?: number; coffee: string; style?: React.CSSProperties }> = ({
  x,
  y,
  handle = 0,
  coffee,
  style,
}) => (
  <div style={{ position: "absolute", left: x - 70, top: y - 70, width: 140, height: 140, ...style }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#ffffff", boxShadow: "0 6px 14px rgba(1,30,140,0.12)" }} />
    <div
      style={{
        position: "absolute",
        left: 70 - 9,
        top: 70 - 70,
        width: 18,
        height: 50,
        borderRadius: 9,
        background: "#ffffff",
        border: "3px solid #d5ddf2",
        boxSizing: "border-box",
        transformOrigin: "50% 70px",
        transform: `rotate(${handle}deg)`,
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 22,
        top: 22,
        width: 96,
        height: 96,
        borderRadius: "50%",
        background: "#ffffff",
        border: "4px solid #d5ddf2",
        boxSizing: "border-box",
      }}
    />
    <div style={{ position: "absolute", left: 34, top: 34, width: 72, height: 72, borderRadius: "50%", background: coffee }} />
  </div>
);
