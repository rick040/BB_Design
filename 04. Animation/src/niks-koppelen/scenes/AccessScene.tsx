import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts, headlineTracking } from "../../theme";
import type { NiksKoppelenProps } from "../schema";

// Timeline (frames, scene-local).
// Two "give access" buttons pulse; a yellow line crosses out each one, they
// fall away, the question makes room for "Niet bij Buddy." and Buddy pops up.
export const ACCESS_T = {
  strike1: 36,
  strike2: 48,
  strikeLen: 9,
  fall1: 62,
  fall2: 68,
  fallLen: 22,
  questionOut: 74,
  answer: 84,
  buddy: 90,
  blink: 116,
};

const BTN = { x: 110, w: 860, h: 150 };
const BTN_Y = [120, 330];
const BUDDY = 240;

const BankIcon: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{ display: "block" }}>
    <path d="M20 5 5 13v3h30v-3L20 5Z" fill={color} />
    <rect x="8" y="18" width="4" height="12" rx="1" fill={color} />
    <rect x="18" y="18" width="4" height="12" rx="1" fill={color} />
    <rect x="28" y="18" width="4" height="12" rx="1" fill={color} />
    <rect x="5" y="32" width="30" height="4" rx="1" fill={color} />
  </svg>
);

const MailIcon: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{ display: "block" }}>
    <rect x="5" y="9" width="30" height="22" rx="4" fill="none" stroke={color} strokeWidth="3.2" />
    <path d="M7 12l13 10 13-10" fill="none" stroke={color} strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

const AccessButton: React.FC<{
  label: string;
  icon: "bank" | "mail";
  y: number;
  strike: number;
  fall: number;
  pulse: number;
  dir: number;
}> = ({ label, icon, y, strike, fall, pulse, dir }) => {
  const p = usePalette();
  const circle = BTN.h * 0.7;
  return (
    <div
      style={{
        position: "absolute",
        left: BTN.x,
        top: y + fall * fall * 900,
        width: BTN.w,
        height: BTN.h,
        transform: `rotate(${fall * 22 * dir}deg) scale(${pulse})`,
        opacity: 1 - interpolate(fall, [0.6, 1], [0, 1], clamp),
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: BTN.h / 2,
          background: p.blue,
          display: "flex",
          alignItems: "center",
          gap: 30,
          padding: `0 40px 0 ${(BTN.h - circle) / 2}px`,
          boxSizing: "border-box",
          boxShadow: "0 24px 60px rgba(1,40,160,0.22)",
        }}
      >
        <div
          style={{
            width: circle,
            height: circle,
            borderRadius: "50%",
            background: p.white,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {icon === "bank" ? <BankIcon size={circle * 0.56} color={p.blue} /> : <MailIcon size={circle * 0.56} color={p.blue} />}
        </div>
        <span
          style={{
            fontFamily: fonts.display,
            fontWeight: 500,
            fontSize: 46,
            letterSpacing: headlineTracking,
            color: p.white,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </span>
      </div>
      {/* Strike */}
      <div
        style={{
          position: "absolute",
          left: -30,
          right: -30,
          top: BTN.h / 2 - 11,
          height: 22,
          borderRadius: 11,
          background: p.red,
          transform: `rotate(-6deg) scaleX(${strike})`,
          transformOrigin: "0% 50%",
        }}
      />
    </div>
  );
};

export const AccessScene: React.FC<{ props: NiksKoppelenProps["access"] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const strikeAt = (s: number) =>
    interpolate(frame, [s, s + ACCESS_T.strikeLen], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const fallAt = (s: number) => interpolate(frame, [s, s + ACCESS_T.fallLen], [0, 1], clamp);
  const pulse = (i: number) => (frame < ACCESS_T.strike1 ? 1 + 0.025 * Math.max(0, Math.sin((frame + i * 10) / 5)) : 1);

  const qOut = interpolate(frame, [ACCESS_T.questionOut, ACCESS_T.questionOut + 8], [0, 1], clamp);

  const up = pop(frame, fps, ACCESS_T.buddy, springs.bouncy);
  const feet = 620 + (1 - up) * 420;
  const squash = interpolate(frame, [ACCESS_T.buddy, ACCESS_T.buddy + 5, ACCESS_T.buddy + 12, ACCESS_T.buddy + 18], [0.7, 1.15, 0.92, 1], clamp);

  return (
    <SceneBg color={p.light}>
      <div style={{ opacity: 1 - qOut, filter: `blur(${qOut * 12}px)` }}>
        <Headline text={props.question} color={p.blue} delay={-40} />
      </div>
      {frame >= ACCESS_T.answer ? <Headline text={props.answer} color={p.blue} delay={ACCESS_T.answer} stagger={4} /> : null}
      <Stage offsetY={20}>
        {frame >= ACCESS_T.buddy ? (
          <Buddy
            size={BUDDY}
            body={p.blueMascot}
            eye={p.white}
            blink={blinkScale(frame, [ACCESS_T.blink])}
            look={{ x: 0, y: 0.3 }}
            squash={squash}
            style={{ position: "absolute", left: 540 - BUDDY / 2, top: feet - BUDDY * BUDDY_RATIO }}
          />
        ) : null}
        <AccessButton label={props.bankButton} icon="bank" y={BTN_Y[0]} strike={strikeAt(ACCESS_T.strike1)} fall={fallAt(ACCESS_T.fall1)} pulse={pulse(0)} dir={-1} />
        <AccessButton label={props.mailButton} icon="mail" y={BTN_Y[1]} strike={strikeAt(ACCESS_T.strike2)} fall={fallAt(ACCESS_T.fall2)} pulse={pulse(1)} dir={1} />
      </Stage>
    </SceneBg>
  );
};
