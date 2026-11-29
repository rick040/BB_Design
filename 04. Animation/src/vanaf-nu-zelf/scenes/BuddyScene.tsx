import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { Arrow } from "../../components/CtaPill";
import { Phone } from "../../components/Phone";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { BellGlyph } from "../../draaiknop/DialStage";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { CalendarIcon } from "../../zo-werkt-het/components/CalendarIcon";
import { Folder, FOLDER, MAP_SMALL, OFFSET } from "../Folder";
import type { VanafNuZelfProps } from "../schema";
import { folderColors } from "./TableScene";

// Scene 3 (blue): the folder lies open where the map-openklap left it.
// Buddy jumps out ("Ik onthoud de datums."), Noor's mails fly over as
// forwarded chips, the agenda fills and every item gets a bell: seintje
// a week before.
export const BUDDY_T = {
  jump: 26, // 26..44 Buddy jumps out of the folder
  jumpLen: 18,
  bubble: 46,
  send: [58, 72, 86], // chip i leaves
  flyLen: 18,
  ring: 110, // all bells ring once, softly
  notice: 114, // the seintje drops in at the bottom of the phone
  blink: [90, 150],
};

const PHONE_BOX = { x: 560, y: 10, w: 490, h: 900 };
const ROW = { top: 170, h: 132, gap: 14 };
const BUDDY = 170;
// Right panel of the open folder (same place as at the end of the table shot)
const PANEL = { x: MAP_SMALL.x, y: MAP_SMALL.y, w: FOLDER.w * MAP_SMALL.scale, h: FOLDER.h * MAP_SMALL.scale };
const BUDDY_X = PANEL.x + PANEL.w / 2;
const FEET_Y = PANEL.y + 40;

const bez = (a: number, c: number, b: number, t: number) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * c + t * t * b;

export const BuddyScene: React.FC<{
  props: VanafNuZelfProps["buddy"];
  colors: VanafNuZelfProps["colors"];
}> = ({ props, colors }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const fc = folderColors(colors.folder, p.blue);

  // Buddy pops out of the right panel and lands on its top edge.
  const j = interpolate(frame, [BUDDY_T.jump, BUDDY_T.jump + BUDDY_T.jumpLen], [0, 1], clamp);
  const appear = interpolate(frame, [BUDDY_T.jump, BUDDY_T.jump + 6], [0, 1], clamp);
  const startY = PANEL.y + PANEL.h * 0.7;
  const feet = frame < BUDDY_T.jump ? startY : bez(startY, FEET_Y - 170, FEET_Y, j);
  const scaleIn = 0.35 + 0.65 * Math.min(1, j * 1.6);
  const landT = frame - (BUDDY_T.jump + BUDDY_T.jumpLen);
  const squash =
    j < 1 ? 1.08 : landT < 10 ? interpolate(landT, [0, 3, 10], [0.82, 1.06, 1], clamp) : 1;
  const bubble = pop(frame, fps, BUDDY_T.bubble, springs.pop);

  // Which chip has landed most recently (Buddy looks at the phone after that)
  const lookPhone = frame > BUDDY_T.send[0];
  const happy =
    BUDDY_T.send.some((s) => frame >= s + BUDDY_T.flyLen && frame < s + BUDDY_T.flyLen + 8) ? 0.25 : blinkScale(frame, BUDDY_T.blink);
  const hop = BUDDY_T.send.reduce((acc, s) => {
    const t = frame - (s + BUDDY_T.flyLen);
    return acc + (t >= 0 && t <= 10 ? Math.sin((Math.PI * t) / 10) * 22 : 0);
  }, 0);

  const notice = interpolate(frame, [BUDDY_T.notice, BUDDY_T.notice + 12], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.3)),
  });
  const ring = frame - BUDDY_T.ring;
  const bellRot = ring >= 0 && ring <= 16 ? Math.sin(ring * 1.3) * 16 * (1 - ring / 16) : 0;

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.headline} color={p.white} delay={14} stagger={2} sizeFactor={0.8} />
      <Stage offsetY={OFFSET.self}>
        {/* Agenda on the phone */}
        <Phone
          width={PHONE_BOX.w}
          height={PHONE_BOX.h}
          screen="#ffffff"
          style={{ position: "absolute", left: PHONE_BOX.x, top: PHONE_BOX.y }}
        >
          <div style={{ position: "absolute", inset: 0, fontFamily: fonts.ui }}>
            <div style={{ position: "absolute", left: 30, top: 64, fontSize: 42, fontWeight: 650, color: p.ink }}>
              {props.agendaTitle}
            </div>
            <div style={{ position: "absolute", left: 30, top: 116, fontSize: 28, color: p.greyText }}>{props.month}</div>
            {props.rows.map((row, i) => {
              const at = (BUDDY_T.send[i] ?? BUDDY_T.send[BUDDY_T.send.length - 1] + 16 * i) + BUDDY_T.flyLen;
              const s = pop(frame, fps, at - 2, springs.pop);
              const bell = pop(frame, fps, at + 6, springs.bouncy);
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: 14,
                    right: 14,
                    top: ROW.top + i * (ROW.h + ROW.gap),
                    height: ROW.h,
                    borderRadius: 24,
                    background: "#eaf0ff",
                    borderLeft: `10px solid ${p.blueMid}`,
                    boxSizing: "border-box",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "0 14px",
                    opacity: Math.min(1, s * 1.6),
                    transform: `translateY(${(1 - s) * -24}px) scale(${0.86 + 0.14 * s})`,
                  }}
                >
                  <div style={{ width: 70, textAlign: "center", flexShrink: 0 }}>
                    <div style={{ fontSize: 38, fontWeight: 700, color: p.ink, lineHeight: 1 }}>{row.day}</div>
                    <div style={{ fontSize: 28, color: p.blueMid, fontWeight: 600 }}>{row.month}</div>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 31, fontWeight: 650, color: p.ink, whiteSpace: "nowrap" }}>{row.title}</div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginTop: 6,
                        opacity: Math.min(1, bell * 1.5),
                      }}
                    >
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 12,
                          background: p.red,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transform: `scale(${0.6 + 0.4 * bell}) rotate(${bellRot}deg)`,
                          flexShrink: 0,
                        }}
                      >
                        <BellGlyph color={p.ink} size={26} />
                      </div>
                      <span style={{ fontSize: 28, color: "#3d4466", whiteSpace: "nowrap" }}>{props.reminder}</span>
                    </div>
                  </div>
                </div>
              );
            })}
            {/* The seintje: a week before, from the agenda */}
            <div
              style={{
                position: "absolute",
                left: 14,
                right: 14,
                top: 636,
                borderRadius: 28,
                background: p.blue,
                padding: "20px 18px",
                display: "flex",
                alignItems: "center",
                gap: 14,
                boxShadow: "0 16px 34px rgba(0,10,80,0.3)",
                opacity: Math.min(1, notice * 2),
                transform: `translateY(${(1 - notice) * 60}px) scale(${0.9 + 0.1 * notice})`,
              }}
            >
              <CalendarIcon size={70} day={String(props.notice.day)} band={p.blueMid} ink={p.ink} />
              <div style={{ flex: 1, minWidth: 0, color: p.white }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, opacity: 0.85 }}>
                  <span style={{ fontWeight: 600 }}>{props.notice.app}</span>
                  <span>{props.notice.time}</span>
                </div>
                <div style={{ fontSize: 30, fontWeight: 650, whiteSpace: "nowrap", marginTop: 2 }}>{props.notice.line1}</div>
                <div style={{ fontSize: 28, whiteSpace: "nowrap", opacity: 0.92 }}>{props.notice.line2}</div>
              </div>
            </div>
          </div>
        </Phone>

        {/* Open folder: cover lying to the left, papers on the right */}
        <Folder x={PANEL.x} y={PANEL.y} scale={MAP_SMALL.scale} open={1} c={fc} />

        {/* Buddy jumps out of the folder */}
        {frame >= BUDDY_T.jump ? (
          <Buddy
            size={BUDDY}
            body={p.white}
            eye={p.blueMascot}
            blink={happy}
            look={{ x: lookPhone ? 0.9 : 0.2, y: lookPhone ? -0.3 : -0.6 }}
            squash={squash}
            style={{
              position: "absolute",
              left: BUDDY_X - BUDDY / 2,
              top: feet - hop - BUDDY * BUDDY_RATIO,
              opacity: appear,
              transform: `scale(${scaleIn})`,
              transformOrigin: "50% 100%",
              filter: "drop-shadow(0 12px 18px rgba(0,10,80,0.3))",
            }}
          />
        ) : null}

        {/* Speech bubble */}
        <div
          style={{
            position: "absolute",
            left: 20,
            top: 210,
            width: 500,
            transformOrigin: "60% 100%",
            transform: `scale(${bubble})`,
            opacity: Math.min(1, bubble * 1.5),
          }}
        >
          <div
            style={{
              background: p.white,
              borderRadius: 34,
              padding: "24px 30px",
              fontFamily: fonts.display,
              fontWeight: 600,
              fontSize: 48,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: p.blue,
              textAlign: "center",
              whiteSpace: "pre-line",
              boxShadow: "0 18px 40px rgba(0,10,80,0.25)",
            }}
          >
            {props.bubble}
          </div>
          <div
            style={{
              position: "absolute",
              left: BUDDY_X - 20 - 24,
              bottom: -26,
              width: 48,
              height: 34,
              background: p.white,
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            }}
          />
        </div>

        {/* Forwarded mails fly from Noor's side into the agenda */}
        {props.rows.map((m, i) => {
          const s0 = BUDDY_T.send[i] ?? BUDDY_T.send[BUDDY_T.send.length - 1] + 16 * i;
          const t = interpolate(frame, [s0, s0 + BUDDY_T.flyLen], [0, 1], {
            ...clamp,
            easing: Easing.inOut(Easing.sin),
          });
          if (frame < s0 || t >= 1) return null;
          const tx = PHONE_BOX.x + 40;
          const ty = PHONE_BOX.y + ROW.top + i * (ROW.h + ROW.gap) + 30;
          // High arc above the speech bubble, then down into the agenda row
          const x = bez(-320, 420, tx, t);
          const y = bez(40, -150, ty, t);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                height: 76,
                borderRadius: 38,
                background: p.white,
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "0 24px 0 8px",
                fontFamily: fonts.ui,
                fontSize: 30,
                fontWeight: 650,
                color: p.ink,
                whiteSpace: "nowrap",
                boxShadow: "0 14px 30px rgba(0,10,80,0.3)",
                transform: `scale(${1 - 0.25 * t}) rotate(${-6 + 6 * t}deg)`,
                transformOrigin: "0 50%",
                opacity: t > 0.9 ? (1 - t) * 10 : 1,
                zIndex: 20,
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  background: p.blueMid,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Arrow size={32} />
              </div>
              {m.title}
            </div>
          );
        })}
      </Stage>
    </SceneBg>
  );
};
