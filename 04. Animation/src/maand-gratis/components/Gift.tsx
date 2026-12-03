import React from "react";
import { usePalette } from "../../lib/palette";
import { fonts, headlineTracking } from "../../theme";

// A calendar page wrapped as a present: yellow ribbon cross, bow, and a
// gift tag. All coordinates are in the 1080 × 900 stage.
export const CARD = { x: 220, y: 70, w: 640, h: 620 } as const;
export const KNOT = { x: CARD.x + CARD.w / 2, y: CARD.y + 360 } as const;
const BAND = 34; // half width of the ribbon band

export const Gift: React.FC<{
  title: string;
  tag: string;
  tagSmall: string;
  /** 1 = tied, 0 = bow gone (loops shrink into the knot). */
  bow?: number;
  /** Tag swing in degrees. */
  tagSwing?: number;
  /** 0 = hanging, 1 = fallen off. */
  tagDrop?: number;
  /** Left tail runs to this point (Buddy's hand), or hangs if undefined. */
  tailTo?: { x: number; y: number };
}> = ({ title, tag, tagSmall, bow = 1, tagSwing = 0, tagDrop = 0, tailTo }) => {
  const p = usePalette();
  const ribbon = p.red; // the "alert" colour, yellow by default
  const headerH = 96;
  const cell = 66;
  const gap = 14;
  const gridX = CARD.x + (CARD.w - (7 * cell + 6 * gap)) / 2;
  const gridY = CARD.y + headerH + 30;
  const firstCol = 4; // the month starts on a Friday

  const left = tailTo ?? { x: KNOT.x - 120, y: KNOT.y + 170 };
  const tailAngle = (Math.atan2(left.y - KNOT.y, left.x - KNOT.x) * 180) / Math.PI;
  const tailLen = Math.hypot(left.x - KNOT.x, left.y - KNOT.y);

  return (
    <>
      {/* The page */}
      <div
        style={{
          position: "absolute",
          left: CARD.x,
          top: CARD.y,
          width: CARD.w,
          height: CARD.h,
          borderRadius: 40,
          background: p.white,
          boxShadow: "0 30px 70px rgba(1, 40, 160, 0.16)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: headerH,
            background: p.blue,
            color: p.white,
            fontFamily: fonts.display,
            fontWeight: 500,
            fontSize: 34,
            lineHeight: 1.0,
            whiteSpace: "pre-line",
            letterSpacing: headlineTracking,
            display: "flex",
            alignItems: "center",
            paddingLeft: 34,
          }}
        >
          {title}
        </div>
      </div>
      {Array.from({ length: 31 }, (_, i) => {
        const idx = i + firstCol;
        const row = Math.floor(idx / 7);
        const col = idx % 7;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: gridX + col * (cell + gap),
              top: gridY + row * (cell + gap),
              width: cell,
              height: cell,
              borderRadius: 16,
              background: p.grey,
              fontFamily: fonts.ui,
              fontWeight: 600,
              fontSize: 22,
              color: p.greyText,
              padding: "8px 0 0 10px",
              boxSizing: "border-box",
            }}
          >
            {i + 1}
          </div>
        );
      })}
      {/* Ribbon cross */}
      <div
        style={{
          position: "absolute",
          left: KNOT.x - BAND,
          top: CARD.y,
          width: BAND * 2,
          height: CARD.h,
          background: ribbon,
          boxShadow: "inset 6px 0 0 rgba(0,0,0,0.07), inset -6px 0 0 rgba(0,0,0,0.07)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: CARD.x,
          top: KNOT.y - BAND,
          width: CARD.w,
          height: BAND * 2,
          background: ribbon,
          boxShadow: "inset 0 6px 0 rgba(0,0,0,0.07), inset 0 -6px 0 rgba(0,0,0,0.07)",
        }}
      />
      {/* Tails: left one can run to Buddy's hand */}
      <div
        style={{
          position: "absolute",
          left: KNOT.x,
          top: KNOT.y - 18,
          width: tailLen,
          height: 36,
          background: ribbon,
          transformOrigin: "0% 50%",
          transform: `rotate(${tailAngle}deg)`,
          boxShadow: "inset 0 -5px 0 rgba(0,0,0,0.08)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: KNOT.x,
          top: KNOT.y - 18,
          width: 150 * (0.4 + 0.6 * bow),
          height: 36,
          background: ribbon,
          transformOrigin: "0% 50%",
          transform: "rotate(62deg)",
          boxShadow: "inset 0 -5px 0 rgba(0,0,0,0.08)",
          clipPath: "polygon(0 0, 100% 0, 88% 50%, 100% 100%, 0 100%)",
        }}
      />
      {/* Bow */}
      <svg
        width={360}
        height={220}
        viewBox="-180 -110 360 220"
        style={{ position: "absolute", left: KNOT.x - 180, top: KNOT.y - 110, overflow: "visible" }}
      >
        {[-1, 1].map((s) => (
          <g key={s} transform={`scale(${bow}) rotate(${s * -22}) translate(${s * 78} -8)`}>
            <ellipse cx={0} cy={0} rx={84} ry={50} fill={ribbon} />
            <ellipse cx={s * -14} cy={4} rx={44} ry={20} fill="rgba(0,0,0,0.12)" />
          </g>
        ))}
        <rect x={-30} y={-30} width={60} height={60} rx={16} fill={ribbon} />
        <rect x={-30} y={-30} width={60} height={60} rx={16} fill="rgba(0,0,0,0.06)" />
      </svg>
      {/* Gift tag on a string */}
      {tagDrop < 1 ? (
        <div
          style={{
            position: "absolute",
            left: KNOT.x + 20,
            top: KNOT.y + 10,
            width: 0,
            height: 0,
            transform: `translateY(${tagDrop * tagDrop * 600}px) rotate(${tagSwing + tagDrop * 40}deg)`,
            transformOrigin: "0 0",
            opacity: 1 - tagDrop,
          }}
        >
          <div style={{ position: "absolute", left: 0, top: 0, width: 3, height: 110, background: p.ink, opacity: 0.55, transform: "rotate(-34deg)", transformOrigin: "50% 0" }} />
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 80,
              width: 236,
              height: 132,
              borderRadius: 24,
              background: p.white,
              boxShadow: "0 18px 40px rgba(1, 30, 140, 0.25)",
              border: `4px solid ${p.blue}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              transform: "rotate(-8deg)",
            }}
          >
            <div style={{ position: "absolute", left: 16, top: 16, width: 16, height: 16, borderRadius: 8, border: `3px solid ${p.blue}`, boxSizing: "border-box" }} />
            <div style={{ fontFamily: fonts.display, fontWeight: 500, fontSize: 62, letterSpacing: headlineTracking, color: p.blue, lineHeight: 1 }}>
              {tag}
            </div>
            <div style={{ fontFamily: fonts.ui, fontWeight: 500, fontSize: 24, color: p.blue, opacity: 0.6, marginTop: 6 }}>{tagSmall}</div>
          </div>
        </div>
      ) : null}
    </>
  );
};
