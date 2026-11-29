import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { Phone } from "../../components/Phone";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline, Subline } from "../../components/Text";
import { blinkScale, clamp } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { AgendaNotice } from "../../rustig/AgendaLockScreen";
import { fonts } from "../../theme";
import { CalendarIcon } from "../../zo-werkt-het/components/CalendarIcon";
import type { NaviProps } from "../schema";

// Scene 3 (blue): inside the car. You drive (steering wheel), Buddy sits in
// the passenger seat and points at the phone in its holder: the seintje from
// your own agenda, on the moment you chose. The notification is drawn large.
export const SEIN_T = {
  slide: 20, // big agenda notification drops in
  buzz: 30, // phone buzzes once, soft and short
  point: 34, // 34..44 Buddy leans over and points at the phone
  pointLen: 10,
  subline: 52,
  blink: 84,
};

const PH = { x: 420, y: 400, w: 240, h: 390 };
const BUDDY = 200;
const BUDDY_X = 875;
const FEET_Y = 790;
const WHEEL = { cx: 190, cy: 610, r: 160 };

export const SeintjeScene: React.FC<{ props: NaviProps["seintje"] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const p = usePalette();

  const slide = interpolate(frame, [SEIN_T.slide, SEIN_T.slide + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.2)),
  });
  const tb = frame - SEIN_T.buzz;
  const buzz = tb >= 0 && tb <= 10 ? Math.sin(tb * 2.4) * 4 * (1 - tb / 10) : 0;
  const point = interpolate(frame, [SEIN_T.point, SEIN_T.point + SEIN_T.pointLen], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.6)),
  });
  // Road dashes move towards you; the wheel moves a little: you drive.
  const dash = (frame * 9) % 80;
  const wheelRot = Math.sin(frame / 22) * 5;

  // Buddy's arm: from his left side towards the phone.
  const armFrom: [number, number] = [BUDDY_X - 70, FEET_Y - 120];
  const armTo: [number, number] = [PH.x + PH.w + 24, PH.y + 190];
  const ax = armFrom[0] + (armTo[0] - armFrom[0]) * point;
  const ay = armFrom[1] + (armTo[1] - armFrom[1]) * point;

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.headline} color={p.white} delay={14} stagger={3} sizeFactor={0.86} />
      <Stage>
        {/* Windshield with the road ahead */}
        <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <defs>
            <clipPath id="navi-windshield">
              <path d="M110 10 Q120 -10 150 -10 H930 Q960 -10 970 10 L1040 360 H40 Z" />
            </clipPath>
          </defs>
          <g clipPath="url(#navi-windshield)">
            <rect x={0} y={-20} width={1080} height={100} fill="#eaf0ff" />
            <rect x={0} y={70} width={1080} height={380} fill="#c9d7ff" />
            {/* Road bending to the right on the horizon */}
            <path d="M250 380 C380 280 520 170 610 70 L650 70 C610 170 650 280 840 380 Z" fill="#ffffff" />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const t = ((i * 80 + dash) % 480) / 480; // 0 far .. 1 near
              const y = 78 + 290 * t * t;
              const x = 632 - 50 * t + 20 * (1 - t) * (1 - t);
              const len = 10 + 46 * t;
              return (
                <line
                  key={i}
                  x1={x}
                  y1={y}
                  x2={x - 8 * t}
                  y2={y + len}
                  stroke={p.blueSoft}
                  strokeWidth={4 + 10 * t}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        </svg>

        {/* Dashboard (runs off the frame at the bottom) */}
        <div
          style={{
            position: "absolute",
            left: -1500,
            width: 4080,
            top: 320,
            height: 2500,
            background: p.blueMascot,
            borderRadius: "50% 50% 0 0 / 60px 60px 0 0",
          }}
        />

        {/* Steering wheel: you drive */}
        <svg
          width={WHEEL.r * 2 + 40}
          height={WHEEL.r * 2 + 40}
          viewBox={`${-WHEEL.r - 20} ${-WHEEL.r - 20} ${WHEEL.r * 2 + 40} ${WHEEL.r * 2 + 40}`}
          style={{
            position: "absolute",
            left: WHEEL.cx - WHEEL.r - 20,
            top: WHEEL.cy - WHEEL.r - 20,
            transform: `rotate(${wheelRot}deg)`,
          }}
        >
          <circle r={WHEEL.r - 20} fill="none" stroke={p.blueSoft} strokeWidth={40} />
          <path d={`M${-WHEEL.r + 30} 10 Q0 40 ${WHEEL.r - 30} 10`} fill="none" stroke={p.blueSoft} strokeWidth={34} strokeLinecap="round" />
          <line x1={0} y1={30} x2={0} y2={WHEEL.r - 30} stroke={p.blueSoft} strokeWidth={34} strokeLinecap="round" />
          <circle r={46} cy={24} fill={p.blueSoft} />
        </svg>

        {/* Passenger seat */}
        <div
          style={{
            position: "absolute",
            left: 735,
            top: 500,
            width: 290,
            height: 300,
            borderRadius: "70px 70px 30px 30px",
            background: p.blueMid,
          }}
        />

        {/* Phone holder + phone with the lock screen */}
        <div
          style={{
            position: "absolute",
            left: PH.x + PH.w / 2 - 22,
            top: PH.y + PH.h - 20,
            width: 44,
            height: 50,
            borderRadius: 14,
            background: "#0b1640",
          }}
        />
        <div style={{ position: "absolute", left: PH.x, top: PH.y, transform: `translateX(${buzz}px) rotate(${buzz * 0.4}deg)` }}>
          <Phone width={PH.w} height={PH.h} screen={p.blue}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 50, textAlign: "center", fontFamily: fonts.ui, color: p.white }}>
              <div style={{ fontSize: 17, opacity: 0.85 }}>{props.date}</div>
              <div style={{ fontSize: 70, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.05 }}>{props.clock}</div>
            </div>
            {/* Mini notification in the phone (the big one is drawn on top) */}
            <div
              style={{
                position: "absolute",
                left: 10,
                right: 10,
                top: 165,
                borderRadius: 20,
                background: "rgba(255,255,255,0.97)",
                padding: "12px 12px",
                display: "flex",
                gap: 10,
                alignItems: "center",
                opacity: Math.min(1, slide * 2),
                transform: `translateY(${(1 - slide) * -120}px)`,
              }}
            >
              <CalendarIcon size={42} day={String(props.dueDay)} band={p.blue} ink={p.ink} />
              <div style={{ flex: 1 }}>
                <div style={{ height: 10, width: "70%", borderRadius: 5, background: p.ink, opacity: 0.8 }} />
                <div style={{ height: 8, width: "90%", borderRadius: 4, background: p.greyText, marginTop: 8 }} />
              </div>
            </div>
          </Phone>
        </div>

        {/* Buddy in the passenger seat, pointing at the phone */}
        <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {point > 0 ? (
            <>
              <line x1={armFrom[0]} y1={armFrom[1]} x2={ax} y2={ay} stroke={p.white} strokeWidth={30} strokeLinecap="round" />
              <circle cx={ax} cy={ay} r={22} fill={p.white} />
            </>
          ) : null}
        </svg>
        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, [SEIN_T.blink])}
          look={{ x: interpolate(frame, [SEIN_T.point - 6, SEIN_T.point + 4], [0.2, -1], clamp), y: -0.2 }}
          style={{
            position: "absolute",
            left: BUDDY_X - BUDDY / 2,
            top: FEET_Y - BUDDY * BUDDY_RATIO,
            transform: `rotate(${-8 * point}deg)`,
            transformOrigin: "50% 100%",
          }}
        />

        {/* The seintje, large and readable */}
        <div style={{ position: "absolute", left: 80, top: 196, transform: `translateX(${buzz}px)` }}>
          <AgendaNotice notice={props} day={props.dueDay} slide={slide} />
        </div>
      </Stage>
      <Subline text={props.subline} color={p.white} delay={SEIN_T.subline} />
    </SceneBg>
  );
};
