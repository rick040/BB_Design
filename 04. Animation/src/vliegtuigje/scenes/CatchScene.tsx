import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { bezier, PaperPlane, planeBox, trailPath } from "../PaperPlane";
import type { VliegtuigjeProps } from "../schema";

// Scene 3 (blue): Buddy catches the plane, unfolds it, reads amount and date,
// and the sheet lands as an item in the agenda.
export const CATCH_T = {
  flyIn: 12, // plane flies in from the left (after the wipe)
  flyLen: 20,
  catch: 32, // Buddy catches it (squash)
  unfold: 40, // 40..54 plane opens into a sheet
  unfoldLen: 14,
  content: 50, // sender / amount / date appear on the sheet
  markAmount: 60,
  markDue: 66,
  toAgenda: 80, // 80..98 sheet flies into the agenda
  toLen: 18,
  hop: 100, // Buddy hops, happy
  blink: 112,
};

const AG = { x: 60, y: 540, w: 960, h: 330, pad: 26, gap: 12, headH: 64 };
const CELL_W = (AG.w - AG.pad * 2 - AG.gap * 6) / 7;
const CELL_Y = AG.y + AG.headH + 30;
const CELL_H = AG.h - AG.headH - 30 - AG.pad;
const DUE_COL = 4; // vr
const cellX = (i: number) => AG.x + AG.pad + i * (CELL_W + AG.gap);

const BUDDY = 200;
const BUDDY_X = 240;
const FEET_Y = 470;
const CATCH: [number, number] = [BUDDY_X + 190, 320];
const SHEET = { w: 420, h: 260 };
const SHEET_C: [number, number] = [700, 280];
const PLANE_L = 230;

export const CatchScene: React.FC<{
  props: VliegtuigjeProps["agenda"];
  bill: VliegtuigjeProps["bill"];
}> = ({ props, bill }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const fly = interpolate(frame, [CATCH_T.flyIn, CATCH_T.flyIn + CATCH_T.flyLen], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.quad),
  });
  const s0: [number, number] = [-220, 60];
  const s1: [number, number] = [180, -40];
  const fb = bezier(s0, s1, CATCH, fly);

  const unfold = interpolate(frame, [CATCH_T.unfold, CATCH_T.unfold + CATCH_T.unfoldLen], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const content = interpolate(frame, [CATCH_T.content, CATCH_T.content + 8], [0, 1], clamp);
  const mA = pop(frame, fps, CATCH_T.markAmount, springs.pop);
  const mD = pop(frame, fps, CATCH_T.markDue, springs.pop);
  const to = interpolate(frame, [CATCH_T.toAgenda, CATCH_T.toAgenda + CATCH_T.toLen], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const landed = frame >= CATCH_T.toAgenda + CATCH_T.toLen;
  const landPop = pop(frame, fps, CATCH_T.toAgenda + CATCH_T.toLen, springs.bouncy);

  // Sheet position: catch point → sheet centre → due cell
  const cellC: [number, number] = [cellX(DUE_COL) + CELL_W / 2, CELL_Y + CELL_H / 2 + 10];
  let x = frame < CATCH_T.catch ? fb.x : CATCH[0];
  let y = frame < CATCH_T.catch ? fb.y : CATCH[1];
  if (frame >= CATCH_T.unfold) {
    x = interpolate(unfold, [0, 1], [CATCH[0], SHEET_C[0]]);
    y = interpolate(unfold, [0, 1], [CATCH[1], SHEET_C[1]]);
  }
  if (frame >= CATCH_T.toAgenda) {
    x = interpolate(to, [0, 1], [SHEET_C[0], cellC[0]]);
    y = interpolate(to, [0, 1], [SHEET_C[1], cellC[1]]) - Math.sin(Math.PI * to) * 60;
  }
  const sheetScale = interpolate(to, [0, 1], [1, 0.28]);
  const angle = frame < CATCH_T.catch ? fb.angle : interpolate(unfold, [0, 1], [10, -3]) * (1 - to);
  const fold = 1 - unfold;
  const sw = SHEET.w * sheetScale;
  const sh = SHEET.h * sheetScale;
  const box = planeBox(SHEET.w, SHEET.h, PLANE_L);

  // Buddy
  const sq =
    frame >= CATCH_T.catch && frame <= CATCH_T.catch + 10
      ? interpolate(frame, [CATCH_T.catch, CATCH_T.catch + 3, CATCH_T.catch + 10], [1, 0.82, 1], clamp)
      : 1;
  const hopU = interpolate(frame, [CATCH_T.hop, CATCH_T.hop + 12], [0, 1], clamp);
  const hop = Math.sin(Math.PI * hopU) * 60;
  const lookX = frame < CATCH_T.catch ? -0.8 + 1.6 * fly : frame < CATCH_T.toAgenda ? 0.8 : 0.9;
  const lookY = frame < CATCH_T.toAgenda ? -0.2 : 0.7;
  const happy = frame > CATCH_T.hop + 4 && frame < CATCH_T.hop + 20 ? 0.2 : blinkScale(frame, [CATCH_T.blink]);
  const agIn = pop(frame, fps, 4, springs.smooth);

  const chip = (label: string, m: number) => (
    <span
      style={{
        display: "inline-block",
        padding: "4px 12px",
        borderRadius: 12,
        background: m > 0.05 ? p.red : p.grey,
        transform: `scale(${1 + 0.12 * Math.sin(Math.PI * Math.min(1, m))})`,
        fontWeight: 700,
        color: p.ink,
      }}
    >
      {label}
    </span>
  );

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.headline} color={p.white} delay={4} stagger={3} />
      <Stage>
        {/* Agenda week */}
        <div
          style={{
            position: "absolute",
            left: AG.x,
            top: AG.y,
            width: AG.w,
            height: AG.h,
            borderRadius: 34,
            background: p.white,
            boxShadow: "0 30px 70px rgba(0,10,80,0.3)",
            fontFamily: fonts.ui,
            opacity: agIn,
            transform: `translateY(${(1 - agIn) * 40}px)`,
          }}
        >
          <div style={{ position: "absolute", left: AG.pad + 6, top: 18, fontSize: 34, fontWeight: 650, color: p.ink }}>
            {props.month}
          </div>
        </div>
        {props.weekdays.map((wd, i) => {
          const due = i === DUE_COL;
          return (
            <div
              key={wd}
              style={{
                position: "absolute",
                left: cellX(i),
                top: AG.y + AG.headH,
                width: CELL_W,
                height: AG.h - AG.headH - AG.pad,
                fontFamily: fonts.ui,
                textAlign: "center",
                opacity: agIn,
              }}
            >
              <div style={{ fontSize: 24, color: p.greyText }}>{wd}</div>
              <div
                style={{
                  margin: "4px auto 0",
                  width: 52,
                  height: 52,
                  lineHeight: "52px",
                  borderRadius: "50%",
                  fontSize: 28,
                  fontWeight: 600,
                  color: due && landed ? p.white : p.ink,
                  background: due && landed ? p.blueMid : "transparent",
                }}
              >
                {props.weekStart + i}
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 100,
                  bottom: 0,
                  borderRadius: 14,
                  background: "#f3f5fb",
                }}
              />
            </div>
          );
        })}
        {/* Landed event */}
        {landed ? (
          <div
            style={{
              position: "absolute",
              left: cellX(DUE_COL) - 4,
              top: CELL_Y + 44,
              width: CELL_W + 8,
              height: CELL_H - 44,
              borderRadius: 14,
              background: p.blueMid,
              color: p.white,
              fontFamily: fonts.ui,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
              transform: `scale(${0.6 + 0.4 * landPop})`,
              boxShadow: "0 10px 24px rgba(1,30,140,0.3)",
            }}
          >
            <div style={{ fontSize: 20, opacity: 0.9 }}>Betaal</div>
            <div style={{ fontSize: 23, fontWeight: 700 }}>{bill.amount}</div>
          </div>
        ) : null}
        {landed ? (
          <div
            style={{
              position: "absolute",
              left: cellX(DUE_COL) + CELL_W / 2,
              top: AG.y - 78,
              transform: `translateX(-50%) scale(${landPop})`,
              background: p.white,
              color: p.ink,
              borderRadius: 18,
              padding: "12px 22px",
              fontFamily: fonts.ui,
              fontSize: 30,
              fontWeight: 600,
              whiteSpace: "nowrap",
              boxShadow: "0 12px 30px rgba(0,10,80,0.25)",
            }}
          >
            {props.eventTitle} · {bill.amount}
          </div>
        ) : null}

        {/* Incoming trail */}
        {frame < CATCH_T.catch + 8 ? (
          <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path
              d={trailPath(s0, s1, CATCH, fly)}
              fill="none"
              stroke={p.white}
              strokeOpacity={0.55 * (frame < CATCH_T.catch ? 1 : 1 - (frame - CATCH_T.catch) / 8)}
              strokeWidth={7}
              strokeDasharray="20 18"
              strokeLinecap="round"
            />
          </svg>
        ) : null}

        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={happy}
          look={{ x: lookX, y: lookY }}
          squash={sq}
          style={{ position: "absolute", left: BUDDY_X - BUDDY / 2, top: FEET_Y - hop - BUDDY * BUDDY_RATIO }}
        />

        {/* Plane / sheet */}
        {!landed ? (
          <div
            style={{
              position: "absolute",
              left: x - box / 2,
              top: y - box / 2,
              width: box,
              height: box,
              transform: `rotate(${angle}deg)`,
              filter: "drop-shadow(0 16px 26px rgba(0,10,80,0.3))",
            }}
          >
            <PaperPlane
              fold={fold}
              sheetW={sw}
              sheetH={sh}
              planeL={PLANE_L}
              paper={p.white}
              shade={p.blueSoft}
              style={{ position: "absolute", left: 0, top: 0 }}
            />
            <div
              style={{
                position: "absolute",
                left: (box - SHEET.w) / 2,
                top: (box - SHEET.h) / 2,
                width: SHEET.w,
                height: SHEET.h,
                transform: `scale(${sheetScale})`,
                padding: "28px 30px",
                boxSizing: "border-box",
                fontFamily: fonts.ui,
                opacity: content * (1 - Math.max(0, (to - 0.5) * 2)),
                display: "flex",
                flexDirection: "column",
                gap: 20,
                fontSize: 30,
              }}
            >
              <div style={{ fontWeight: 650, color: p.ink, fontSize: 32 }}>{bill.sender}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#4a4a55" }}>
                {bill.amountLabel} {chip(bill.amount, mA)}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#4a4a55" }}>
                {bill.dueLabel} {chip(bill.dueShort, mD)}
              </div>
            </div>
          </div>
        ) : null}
      </Stage>
    </SceneBg>
  );
};
