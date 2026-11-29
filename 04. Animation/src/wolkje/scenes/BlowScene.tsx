import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO, BUDDY_VIEWBOX } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { CalendarIcon } from "../../zo-werkt-het/components/CalendarIcon";
import { Cloud, CLOUD_RATIO, MailEnvelope } from "../Props";
import type { WolkjeProps } from "../schema";

// Scene 3 (blue): the forwarded envelope arrives with the cloud still above
// it. Buddy puffs his cheeks and blows the cloud away. The envelope opens,
// amount and date jump out as chips and land in an agenda item.
export const BLOW_T = {
  arrive: 0, // 0..22 envelope + cloud drift in from the left
  arriveLen: 22,
  inhale: 22, // 22..34 Buddy breathes in, cheeks puff
  blow: 34, // 34..58 Buddy blows; the cloud is pushed off to the right
  blowLen: 24,
  event: 52, // agenda item pops in
  open: 58, // 58..66 the flap opens
  chips: 64, // chips jump out of the envelope
  fly: 78, // 78..98 chips fly into the agenda item
  flyLen: 20,
  happy: 100, // Buddy hops, happy
};

const BUDDY = 230;
const BUDDY_X = 215;
const FEET_Y = 600;
const ENV_W = 380;
const ENV = { cx: 730, top: 300 };
const CLOUD_W = 270;
const CLOUD_H = CLOUD_W * CLOUD_RATIO;
const CLOUD = { cx: 730, top: 40 };
const EVENT = { x: 110, y: 640, w: 860, h: 190 };

export const BlowScene: React.FC<{
  props: WolkjeProps["agenda"];
  bill: WolkjeProps["bill"];
  cloudColor: string;
}> = ({ props, bill, cloudColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const arrive = interpolate(frame, [BLOW_T.arrive, BLOW_T.arrive + BLOW_T.arriveLen], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const inhale = interpolate(frame, [BLOW_T.inhale, BLOW_T.blow], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const blowU = interpolate(frame, [BLOW_T.blow, BLOW_T.blow + BLOW_T.blowLen], [0, 1], clamp);
  const blowing = frame >= BLOW_T.blow && frame < BLOW_T.blow + BLOW_T.blowLen;
  const push = interpolate(frame, [BLOW_T.blow + 2, BLOW_T.blow + BLOW_T.blowLen], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.quad),
  });
  const open = interpolate(frame, [BLOW_T.open, BLOW_T.open + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const ev = pop(frame, fps, BLOW_T.event, springs.bouncy);
  const aOut = pop(frame, fps, BLOW_T.chips, springs.bouncy);
  const dOut = pop(frame, fps, BLOW_T.chips + 5, springs.bouncy);
  const fly = interpolate(frame, [BLOW_T.fly, BLOW_T.fly + BLOW_T.flyLen], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const landed = frame >= BLOW_T.fly + BLOW_T.flyLen;
  const landPop = pop(frame, fps, BLOW_T.fly + BLOW_T.flyLen, springs.pop);

  // Squash & stretch: stretch on the in-breath, wide and flat while blowing.
  let squash = 1 + 0.1 * inhale;
  if (frame >= BLOW_T.blow) {
    squash = interpolate(frame, [BLOW_T.blow, BLOW_T.blow + 4, BLOW_T.blow + BLOW_T.blowLen, BLOW_T.blow + BLOW_T.blowLen + 8], [1.1, 0.84, 0.88, 1], clamp);
  }
  const cheeks = frame < BLOW_T.blow + BLOW_T.blowLen ? inhale : interpolate(frame, [BLOW_T.blow + BLOW_T.blowLen, BLOW_T.blow + BLOW_T.blowLen + 6], [1, 0], clamp);
  const hopU = interpolate(frame, [BLOW_T.happy, BLOW_T.happy + 12], [0, 1], clamp);
  const hop = Math.sin(Math.PI * hopU) * 50;
  const lookX = frame < BLOW_T.fly ? 0.9 : 0.5;
  const lookY = frame < BLOW_T.fly ? -0.6 : 0.8;
  const eyes = blowing ? 0.35 : frame > BLOW_T.happy + 2 && frame < BLOW_T.happy + 16 ? 0.2 : blinkScale(frame, [14]);

  // Envelope + cloud drift in
  // They come down from the top right, where they flew off in scene 2.
  const envX = ENV.cx + (1 - arrive) * 520;
  const envY = ENV.top - (1 - arrive) * 760;
  const cloudX = CLOUD.cx + (1 - arrive) * 560 + push * 700;
  const cloudY = CLOUD.top - (1 - arrive) * 820 + Math.sin(frame / 12) * 5 - push * 160;
  const rain = 1 - Math.min(1, blowU * 2.5);

  // Chips: from inside the envelope, up, then into the agenda item.
  const aStart = { x: ENV.cx - 110, y: ENV.top + 40 - 150 * aOut };
  const dStart = { x: ENV.cx + 110, y: ENV.top + 40 - 150 * dOut };
  const aEnd = { x: EVENT.x + 262, y: EVENT.y + 128 };
  const dEnd = { x: EVENT.x + 480, y: EVENT.y + 128 };
  const lerp = (a: { x: number; y: number }, b: { x: number; y: number }, t: number, arc: number) => ({
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t - Math.sin(Math.PI * t) * arc,
  });
  const aPos = lerp(aStart, aEnd, fly, 80);
  const dPos = lerp(dStart, dEnd, fly, 120);
  const envOut = interpolate(frame, [BLOW_T.fly + 4, BLOW_T.fly + 16], [1, 0], clamp);

  const chip = (text: string, s: number, pos: { x: number; y: number }) =>
    s > 0.01 && !landed ? (
      <div
        style={{
          position: "absolute",
          left: pos.x,
          top: pos.y,
          transform: `translate(-50%, -50%) scale(${Math.min(1, s) * (1 - 0.15 * fly)})`,
          padding: "10px 22px",
          borderRadius: 18,
          background: p.white,
          border: `4px solid ${p.red}`,
          fontFamily: fonts.ui,
          fontSize: 44,
          fontWeight: 700,
          color: p.ink,
          whiteSpace: "nowrap",
          boxShadow: "0 14px 30px rgba(0,10,80,0.3)",
        }}
      >
        {text}
      </div>
    ) : null;

  // Breath lines from Buddy's mouth towards the cloud
  const bTop = FEET_Y - BUDDY * BUDDY_RATIO;
  const mouth = { x: BUDDY_X - BUDDY / 2 + (155 / 465) * BUDDY + 40, y: bTop + (225 / 506) * BUDDY * BUDDY_RATIO };
  const target = { x: CLOUD.cx - 60, y: CLOUD.top + 120 };
  const ang = Math.atan2(target.y - mouth.y, target.x - mouth.x);
  const dist = Math.hypot(target.x - mouth.x, target.y - mouth.y);
  const gust = (i: number) => {
    const t = interpolate(frame, [BLOW_T.blow + i * 5, BLOW_T.blow + i * 5 + 18], [0, 1], clamp);
    if (t <= 0 || t >= 1) return null;
    const off = (i - 1) * 46;
    const d0 = 30 + t * (dist - 180);
    return (
      <path
        key={i}
        d={`M ${d0} ${off} q 45 -26 90 0 t 90 0`}
        transform={`translate(${mouth.x} ${mouth.y}) rotate(${(ang * 180) / Math.PI})`}
        fill="none"
        stroke={p.white}
        strokeWidth={13}
        strokeLinecap="round"
        opacity={Math.sin(Math.PI * t)}
      />
    );
  };

  const vb = BUDDY_VIEWBOX;
  const cheekR = 46 * cheeks;

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.headline} color={p.white} delay={4} stagger={3} />
      <Stage>
        {/* Agenda item */}
        <div
          style={{
            position: "absolute",
            left: EVENT.x,
            top: EVENT.y,
            width: EVENT.w,
            height: EVENT.h,
            borderRadius: 34,
            background: p.white,
            display: "flex",
            alignItems: "center",
            gap: 26,
            padding: "0 30px",
            boxSizing: "border-box",
            fontFamily: fonts.ui,
            boxShadow: "0 24px 60px rgba(0,10,80,0.3)",
            opacity: Math.min(1, ev * 2),
            transform: `scale(${0.8 + 0.2 * ev})`,
          }}
        >
          <CalendarIcon size={128} day={String(bill.dueDay)} band={p.blue} ink={p.ink} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 40, fontWeight: 650, color: p.ink, whiteSpace: "nowrap" }}>{props.eventTitle}</div>
            <div
              style={{
                fontSize: 44,
                fontWeight: 700,
                color: p.blueMid,
                marginTop: 8,
                opacity: landed ? 1 : 0,
                transform: `scale(${landed ? 0.85 + 0.15 * landPop : 1})`,
                transformOrigin: "0% 50%",
                whiteSpace: "nowrap",
              }}
            >
              {bill.amount} · {bill.due}
            </div>
          </div>
        </div>

        {/* Envelope */}
        <MailEnvelope
          width={ENV_W}
          paper={p.white}
          line={p.blueSoft}
          open={open}
          style={{
            left: envX - ENV_W / 2,
            top: envY,
            opacity: envOut,
            transform: `rotate(${(1 - arrive) * 16}deg) scale(${1 - 0.2 * (1 - envOut)})`,
            filter: "drop-shadow(0 22px 36px rgba(0,10,80,0.3))",
          }}
        />

        {chip(bill.amount, aOut, frame < BLOW_T.fly ? aStart : aPos)}
        {chip(bill.due, dOut, frame < BLOW_T.fly ? dStart : dPos)}

        {/* The cloud, blown away */}
        {push < 1 ? (
          <Cloud
            width={CLOUD_W}
            color={cloudColor}
            rain={rain}
            rainColor={p.blueSoft}
            frame={frame}
            fall={ENV.top - CLOUD.top - CLOUD_H + 10}
            style={{
              left: cloudX - CLOUD_W / 2,
              top: cloudY,
              transform: `scale(${1 - 0.5 * push}) rotate(${push * 14}deg)`,
              transformOrigin: "50% 30%",
            }}
          />
        ) : null}

        <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {[0, 1, 2].map(gust)}
        </svg>

        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={eyes}
          look={{ x: lookX, y: lookY }}
          squash={squash}
          accessory={
            cheekR > 0.5 ? (
              <g>
                <circle cx={vb.eyes[0].cx - 30} cy={vb.eyes[0].cy + 100} r={cheekR} fill={p.blueSoft} />
                <circle cx={vb.eyes[1].cx + 30} cy={vb.eyes[1].cy + 100} r={cheekR} fill={p.blueSoft} />
                <ellipse
                  cx={(vb.eyes[0].cx + vb.eyes[1].cx) / 2}
                  cy={vb.eyes[0].cy + 120}
                  rx={blowing ? 22 : 12}
                  ry={blowing ? 28 : 8}
                  fill={p.blueMascot}
                />
              </g>
            ) : undefined
          }
          style={{ position: "absolute", left: BUDDY_X - BUDDY / 2, top: FEET_Y - hop - BUDDY * BUDDY_RATIO }}
        />
      </Stage>
    </SceneBg>
  );
};
