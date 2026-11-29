import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { CalendarIcon } from "../../zo-werkt-het/components/CalendarIcon";
import type { PortemonneeProps } from "../schema";
import { Wallet } from "../Wallet";

// Scene 3 (blue): only the forwarded bill comes to Buddy. He reads amount and
// date, the mail dissolves, the date lands in the agenda. Wallet stays shut.
export const MAIL_T = {
  slide: 10, // forwarded mail slides in (10..26)
  slideLen: 16,
  markAmount: 34,
  markDue: 42,
  event: 58, // agenda item appears
  fly: 64, // 64..86 amount + date fly into the agenda item
  flyLen: 22,
  dissolve: 66, // 66..84 the mail dissolves
  dissolveLen: 18,
  gone: 82, // "Mail weggegooid"
  happy: 96,
};

const CARD = { x: 430, y: 70, w: 620, h: 380 };
const EVENT = { x: 410, y: 610, w: 640, h: 170 };
const BUDDY = 170;

export const MailScene: React.FC<{ props: PortemonneeProps["mail"] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const slide = interpolate(frame, [MAIL_T.slide, MAIL_T.slide + MAIL_T.slideLen], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const mA = pop(frame, fps, MAIL_T.markAmount, springs.pop);
  const mD = pop(frame, fps, MAIL_T.markDue, springs.pop);
  const ev = pop(frame, fps, MAIL_T.event, springs.bouncy);
  const fly = interpolate(frame, [MAIL_T.fly, MAIL_T.fly + MAIL_T.flyLen], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const landed = frame >= MAIL_T.fly + MAIL_T.flyLen;
  const dis = interpolate(frame, [MAIL_T.dissolve, MAIL_T.dissolve + MAIL_T.dissolveLen], [0, 1], clamp);
  const gone = pop(frame, fps, MAIL_T.gone, springs.smooth);
  const goneOut = interpolate(frame, [MAIL_T.gone + 28, MAIL_T.gone + 38], [1, 0], clamp);

  // Chip start (on the card) and end (in the agenda item)
  const aStart = { x: CARD.x + CARD.w - 220, y: CARD.y + 232 };
  const dStart = { x: CARD.x + CARD.w - 220, y: CARD.y + 300 };
  const aEnd = { x: EVENT.x + 150, y: EVENT.y + 112 };
  const dEnd = { x: EVENT.x + 320, y: EVENT.y + 112 };
  const lerp = (a: { x: number; y: number }, b: { x: number; y: number }, t: number, arc: number) => ({
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t - Math.sin(Math.PI * t) * arc,
  });
  const aPos = lerp(aStart, aEnd, fly, 70);
  const dPos = lerp(dStart, dEnd, fly, 110);
  const cardX = CARD.x + (1 - slide) * 700;
  const lookX = frame < MAIL_T.fly ? 0.9 : 0.7;
  const lookY = frame < MAIL_T.fly ? -0.2 : 0.7;
  const happy = frame > MAIL_T.happy && frame < MAIL_T.happy + 14 ? 0.18 : blinkScale(frame, [30, 120]);

  const chip = (text: string, m: number, pos: { x: number; y: number }, show: boolean) =>
    show ? (
      <div
        style={{
          position: "absolute",
          left: pos.x,
          top: pos.y,
          transform: `translateY(-50%) scale(${1 + 0.1 * Math.sin(Math.PI * Math.min(1, m))})`,
          padding: "6px 16px",
          borderRadius: 14,
          background: m > 0.05 ? p.red : p.grey,
          fontFamily: fonts.ui,
          fontSize: 34,
          fontWeight: 700,
          color: p.ink,
          whiteSpace: "nowrap",
          boxShadow: fly > 0 ? "0 10px 24px rgba(0,10,80,0.3)" : "none",
        }}
      >
        {text}
      </div>
    ) : null;

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.headline} color={p.white} delay={4} stagger={3} />
      <Stage>
        {/* The wallet stays shut */}
        <div style={{ position: "absolute", left: 20, top: 400, width: 300, height: 185 }}>
          <Wallet w={300} h={185} body={p.blueSoft} zip={p.blue} lock={p.red} />
        </div>
        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={happy}
          look={{ x: lookX, y: lookY }}
          squash={0.9}
          style={{ position: "absolute", left: 300, top: 586 - BUDDY * 0.9 * BUDDY_RATIO }}
        />

        {/* Forwarded mail */}
        <div
          style={{
            position: "absolute",
            left: cardX,
            top: CARD.y,
            width: CARD.w,
            height: CARD.h,
            borderRadius: 30,
            background: p.white,
            boxShadow: "0 30px 70px rgba(0,10,80,0.3)",
            fontFamily: fonts.ui,
            padding: "26px 30px",
            boxSizing: "border-box",
            opacity: 1 - dis,
            filter: `blur(${dis * 10}px)`,
            transform: `scale(${1 - 0.1 * dis})`,
          }}
        >
          <div style={{ fontSize: 26, color: p.blueMid, fontWeight: 600 }}>Doorgestuurd ›</div>
          <div style={{ fontSize: 36, fontWeight: 650, color: p.ink, marginTop: 10 }}>{props.from}</div>
          <div style={{ fontSize: 28, color: p.greyText, marginTop: 4 }}>{props.subject}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 18, opacity: 1 - 0.7 * Math.min(1, mA) }}>
            <div style={{ width: 200, height: 12, borderRadius: 6, background: p.grey }} />
          </div>
          <div style={{ position: "absolute", left: 30, top: 212, fontSize: 30, color: "#4a4a55" }}>Te betalen</div>
          <div style={{ position: "absolute", left: 30, top: 280, fontSize: 30, color: "#4a4a55" }}>Vervaldatum</div>
        </div>
        {chip(props.amount, mA, frame < MAIL_T.fly ? { x: aStart.x + (cardX - CARD.x), y: aStart.y } : aPos, !landed)}
        {chip(props.due, mD, frame < MAIL_T.fly ? { x: dStart.x + (cardX - CARD.x), y: dStart.y } : dPos, !landed)}

        {/* "Mail weggegooid" */}
        <div
          style={{
            position: "absolute",
            left: CARD.x + CARD.w / 2,
            top: CARD.y + CARD.h / 2,
            transform: `translate(-50%, -50%) scale(${gone})`,
            opacity: Math.min(gone, goneOut),
            padding: "14px 24px",
            borderRadius: 24,
            background: "rgba(255,255,255,0.16)",
            border: "2px solid rgba(255,255,255,0.4)",
            fontFamily: fonts.ui,
            fontSize: 30,
            fontWeight: 600,
            color: p.white,
            whiteSpace: "nowrap",
          }}
        >
          ✓ {props.gone}
        </div>

        {/* Agenda item */}
        <div
          style={{
            position: "absolute",
            left: EVENT.x,
            top: EVENT.y,
            width: EVENT.w,
            height: EVENT.h,
            borderRadius: 30,
            background: p.white,
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "0 24px",
            boxSizing: "border-box",
            fontFamily: fonts.ui,
            boxShadow: "0 24px 60px rgba(0,10,80,0.3)",
            opacity: Math.min(1, ev * 2),
            transform: `scale(${0.8 + 0.2 * ev})`,
          }}
        >
          <CalendarIcon size={110} day={String(props.dueDay)} band={p.blue} ink={p.ink} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 33, fontWeight: 650, color: p.ink, whiteSpace: "nowrap" }}>{props.eventTitle}</div>
            <div style={{ fontSize: 31, color: "#4a4a55", marginTop: 6, opacity: landed ? 1 : 0 }}>{props.eventLine}</div>
          </div>
        </div>
      </Stage>
    </SceneBg>
  );
};
