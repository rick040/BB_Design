import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Phone } from "../../components/Phone";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { clamp, pop, springs } from "../../lib/anim";
import { useLayout } from "../../lib/layout";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { CupTop, Folder, FOLDER, type FolderColors, MAP_SMALL, OFFSET, PersonTop } from "../Folder";
import type { VanafNuZelfProps } from "../schema";

// Scene 1+2: one continuous shot of a round table seen from above.
// 1 "Het laatste gesprek.": the folder closes, label "Afgerond" ticks.
// 2 (from `selfAt`) "Vanaf nu doet ze het zelf.": the other person leaves,
// the folder slides to Noor, her phone lands on the table and mails come in.
export const TABLE_T = {
  close: 10, // 10..34 the folder closes
  closeLen: 24,
  check: 36, // tick on the label
  // Relative to selfAt (F + n):
  pan: 0, // F..F+26 camera moves in a little
  panLen: 26,
  leave: 2, // F+2..F+28 the other person and their cup slide out
  leaveLen: 26,
  slide: 6, // F+6..F+34 folder slides to Noor and gets smaller
  slideLen: 28,
  phone: 18, // F+18..F+38 Noor's phone slides onto the table
  phoneLen: 20,
  mails: [44, 60, 76], // F+n each mail comes in
};

// Stage geometry (1080 × 900)
const TABLE = { cx: 540, cy: 470, r: 450 };
const MAP_BIG = { x: 375, y: 200, scale: 1.1 }; // right panel when closed (centred)
const PHONE_BOX = { x: 590, y: 40, w: 430, h: 860 };
const NOOR = { x: 110, y: 850, rot: 40 };
const OTHER = { x: 1015, y: 330, rot: -90 };

export const folderColors = (cover: string, ink: string): FolderColors => ({
  cover,
  back: "#0f44e6",
  inside: "#eef2ff",
  paper: "#ffffff",
  line: "#d5ddf2",
  label: "#ffffff",
  ink,
});

export const TableScene: React.FC<{
  table: VanafNuZelfProps["table"];
  self: VanafNuZelfProps["self"];
  colors: VanafNuZelfProps["colors"];
  selfAt: number;
}> = ({ table, self, colors, selfAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const L = useLayout();
  const F = selfAt;
  const r = (n: number) => F + n;
  const fc = folderColors(colors.folder, p.blue);

  const close = interpolate(frame, [TABLE_T.close, TABLE_T.close + TABLE_T.closeLen], [1, 0], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const check = interpolate(frame, [TABLE_T.check, TABLE_T.check + 10], [0, 1], clamp);
  const pan = interpolate(frame, [r(TABLE_T.pan), r(TABLE_T.pan + TABLE_T.panLen)], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const leave = interpolate(frame, [r(TABLE_T.leave), r(TABLE_T.leave + TABLE_T.leaveLen)], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const slide = interpolate(frame, [r(TABLE_T.slide), r(TABLE_T.slide + TABLE_T.slideLen)], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const phoneIn = interpolate(frame, [r(TABLE_T.phone), r(TABLE_T.phone + TABLE_T.phoneLen)], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  // Folder: opens → closes in the middle of the table, later slides to Noor.
  const bigX = MAP_BIG.x + (FOLDER.w * MAP_BIG.scale * close) / 2;
  const mapX = bigX + (MAP_SMALL.x - bigX) * slide;
  const mapY = MAP_BIG.y + (MAP_SMALL.y - MAP_BIG.y) * slide;
  const mapScale = MAP_BIG.scale + (MAP_SMALL.scale - MAP_BIG.scale) * slide;
  const offsetY = OFFSET.table + (OFFSET.self - OFFSET.table) * pan;

  // Soft buzz when a mail arrives (short, no shaking).
  let buzz = 0;
  for (const m of TABLE_T.mails) {
    const t = frame - r(m);
    if (t >= 0 && t <= 8) buzz = Math.sin(t * 2.6) * 3 * (1 - t / 8);
  }

  const h1Out = interpolate(frame, [F - 3, F + 2], [0, 1], clamp);
  const subOut = interpolate(frame, [F - 6, F + 2], [0, 1], clamp);
  const subTop = L.safeTop + L.headlineSize * 2 + 14;

  return (
    <SceneBg color={p.light}>
      <div style={{ opacity: 1 - h1Out }}>
        <Headline text={table.headline} color={p.blue} delay={-24} stagger={3} />
      </div>
      {frame >= F - 1 ? <Headline text={self.headline} color={p.blue} delay={F + 1} stagger={3} /> : null}
      {/* Third-person subtitle: visible on frame 0, gone when the story moves on */}
      <div
        style={{
          position: "absolute",
          top: subTop,
          left: L.sidePadding,
          right: L.sidePadding,
          textAlign: "center",
          fontFamily: fonts.display,
          fontWeight: 400,
          fontSize: L.sublineSize,
          lineHeight: 1.2,
          color: p.ink,
          whiteSpace: "pre-line",
          opacity: 1 - subOut,
          transform: `translateY(${-14 * subOut}px)`,
        }}
      >
        {table.subtitle}
      </div>

      <Stage offsetY={offsetY}>
        {/* Clip only at the top so nothing slides under the headline */}
        <div style={{ position: "absolute", inset: 0, clipPath: "inset(0 -600px -600px -600px)" }}>
          <div
            style={{
              position: "absolute",
              left: TABLE.cx - TABLE.r,
              top: TABLE.cy - TABLE.r,
              width: TABLE.r * 2,
              height: TABLE.r * 2,
              borderRadius: "50%",
              background: colors.table,
              boxShadow: "0 20px 50px rgba(1,30,140,0.10)",
            }}
          />
          {/* The other person (neutral, no role for Buddy) leaves the table */}
          <div style={{ opacity: 1 - leave, transform: `translate(${200 * leave}px, ${-260 * leave}px)` }}>
            <CupTop x={900} y={700} handle={-120} coffee="#7a5a48" />
            <PersonTop x={OTHER.x} y={OTHER.y} rot={OTHER.rot} body="#c9d3ee" hair="#a3b1d6" hand="#dde4f6" scale={0.85} />
          </div>
          <CupTop x={135} y={560} handle={150} coffee="#7a5a48" />

          {/* Noor's phone lands on the table; mails come in */}
          {phoneIn > 0 ? (
            <div
              style={{
                position: "absolute",
                left: PHONE_BOX.x + (1 - phoneIn) * 480 + buzz,
                top: PHONE_BOX.y + (1 - phoneIn) * 160,
                transform: `rotate(${(1 - phoneIn) * 14}deg)`,
              }}
            >
              <Phone width={PHONE_BOX.w} height={PHONE_BOX.h} screen="#f2f5fd">
                <div style={{ position: "absolute", inset: 0, fontFamily: fonts.ui }}>
                  <div style={{ position: "absolute", left: 28, top: 66, fontSize: 40, fontWeight: 650, color: p.ink }}>
                    {self.inbox}
                  </div>
                  {self.mails.map((m, i) => {
                    const at = r(TABLE_T.mails[i] ?? TABLE_T.mails[TABLE_T.mails.length - 1] + 16 * i);
                    const s = pop(frame, fps, at, springs.pop);
                    if (frame < at) return null;
                    return (
                      <div
                        key={i}
                        style={{
                          position: "absolute",
                          left: 14,
                          right: 14,
                          top: 136 + i * 132,
                          height: 118,
                          borderRadius: 24,
                          background: p.white,
                          boxShadow: "0 6px 16px rgba(1,30,140,0.10)",
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          padding: "0 16px",
                          boxSizing: "border-box",
                          opacity: Math.min(1, s * 1.6),
                          transform: `translateY(${(1 - s) * -30}px) scale(${0.88 + 0.12 * s})`,
                          zIndex: 10 + i,
                        }}
                      >
                        <div
                          style={{
                            width: 62,
                            height: 62,
                            borderRadius: "50%",
                            background: p.grey,
                            flexShrink: 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <MailGlyph color={p.blueMid} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                            <span
                              style={{
                                fontSize: 31,
                                fontWeight: 650,
                                color: p.ink,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {m.sender}
                            </span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 2 }}>
                            <span style={{ fontSize: 28, color: "#4a4a55", whiteSpace: "nowrap" }}>{m.subject}</span>
                            <span style={{ fontSize: 24, color: p.greyText, marginLeft: 8 }}>{self.time}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Phone>
            </div>
          ) : null}

          <Folder
            x={mapX}
            y={mapY}
            scale={mapScale}
            open={close}
            c={fc}
            label={table.folderLabel}
            check={check}
          />

          <PersonTop x={NOOR.x} y={NOOR.y} rot={NOOR.rot} body={p.blueMid} hair="#0b2a9e" hand="#8fa8ff" bun scale={0.85} />
        </div>
      </Stage>
    </SceneBg>
  );
};

/** Small envelope glyph for the mail rows (SVG, no emoji). */
export const MailGlyph: React.FC<{ color: string; size?: number }> = ({ color, size = 34 }) => (
  <svg width={size} height={size * 0.75} viewBox="0 0 40 30">
    <rect x="2" y="2" width="36" height="26" rx="5" fill="none" stroke={color} strokeWidth="3.4" />
    <path d="M4 5 L20 17 L36 5" fill="none" stroke={color} strokeWidth="3.4" strokeLinejoin="round" />
  </svg>
);
