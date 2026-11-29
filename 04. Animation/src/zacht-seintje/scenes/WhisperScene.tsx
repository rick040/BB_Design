import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline, Subline } from "../../components/Text";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { AgendaLockScreen, AgendaNotice, LOCK_PHONE } from "../../rustig/AgendaLockScreen";
import { BELL_BODY_CY, BELL_PIVOT, BELL_RATIO, BigBell, SoundArcs } from "../Bell";
import type { ZachtSeintjeProps } from "../schema";

// Scene 3+4 (blue), one shot. The shrinking sound wave lands as a small bell
// in Buddy's hand. One soft tick, and the seintje from your own agenda
// appears on the phone. Then the phone steps back and the CTA comes in
// (wordmark and button), Buddy keeps his small bell.

export const CALM_T = {
  bellIn: 17, // the bell appears where the wave ends (transition is 24 frames)
  headline: 8,
  phoneIn: 24, // lock screen rises in softly
  tick: 44, // one soft tick of the small bell...
  notice: 46, // ...and the seintje drops in
  subline: 60,
  blink: 96,
  // Relative to ctaAt (C + n)
  out: 0, // C..C+12 headline, subline and phone step back
  outLen: 10,
  move: 2, // C+2..C+20 Buddy walks to the middle
  moveLen: 18,
  wordmark: 10,
  button: 22,
  ctaSub: 34,
  tick2: 46,
  blink2: 62,
};

const BUDDY = 280;
const BUDDY_H = BUDDY * BUDDY_RATIO;
const BELL_W = 170;
const BELL_H = BELL_W * BELL_RATIO;
// Hand (end of the little arm) relative to Buddy's centre-x and feet.
const HAND = { dx: 0.9 * BUDDY, dy: -0.72 * BUDDY_H };

const POS = {
  calm: { x: 215, feet: 775 },
  cta: { x: 420, feet: 810 },
};

/** Centre of the small bell body for a Buddy at (x, feet). */
const bellCentre = (x: number, feet: number) => {
  const hx = x + HAND.dx;
  const hy = feet + HAND.dy;
  return { hx, hy, cx: hx, cy: hy - BELL_PIVOT * BELL_H + BELL_BODY_CY * BELL_H };
};

/** Where the sound wave must end on the 1080 × 900 stage (the small bell). */
export const SMALL_BELL = (() => {
  const b = bellCentre(POS.calm.x, POS.calm.feet);
  return { x: b.cx, y: b.cy };
})();

const PHONE_SCALE = 0.72;
const PHONE_CX = 765;

export const WhisperScene: React.FC<{
  whisper: ZachtSeintjeProps["whisper"];
  notify: ZachtSeintjeProps["notify"];
  cta: ZachtSeintjeProps["cta"];
  ctaAt: number;
}> = ({ whisper, notify, cta, ctaAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const C = ctaAt;
  const c = (n: number) => C + n;

  // Calm part
  const bellIn = pop(frame, fps, CALM_T.bellIn, springs.smooth);
  const phoneIn = interpolate(frame, [CALM_T.phoneIn, CALM_T.phoneIn + 16], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const slide = interpolate(frame, [CALM_T.notice, CALM_T.notice + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.1)),
  });

  // CTA part
  const out = interpolate(frame, [c(CALM_T.out), c(CALM_T.out + CALM_T.outLen)], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const move = interpolate(frame, [c(CALM_T.move), c(CALM_T.move + CALM_T.moveLen)], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const wm = pop(frame, fps, c(CALM_T.wordmark), springs.smooth);
  const btn = pop(frame, fps, c(CALM_T.button), springs.bouncy);
  const arrow = pop(frame, fps, c(CALM_T.button + 6), springs.pop);
  const nudge = frame > c(CALM_T.button + 14) ? Math.max(0, Math.sin((frame - c(CALM_T.button + 14)) / 4)) * 8 : 0;
  const ctaSub = interpolate(frame, [c(CALM_T.ctaSub), c(CALM_T.ctaSub + 14)], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  // Buddy and his bell
  const bx = POS.calm.x + (POS.cta.x - POS.calm.x) * move;
  const feet = POS.calm.feet + (POS.cta.feet - POS.calm.feet) * move;
  // Small hop while walking (low arc, stays far below the headline).
  const hop = Math.sin(Math.PI * move) * 26;
  const b = bellCentre(bx, feet - hop);

  // One soft tick: a small swing that dies out, and a single pair of lines.
  const tickAt = (t0: number) => {
    const t = frame - t0;
    if (t < 0 || t > 22) return { angle: 0, arc: -1 };
    return { angle: 7 * Math.sin(t * 0.75) * (1 - t / 22), arc: t / 22 };
  };
  const t1 = tickAt(CALM_T.tick);
  const t2 = tickAt(c(CALM_T.tick2));
  const tick = t1.arc >= 0 ? t1 : t2;
  const look =
    frame < CALM_T.notice
      ? { x: 0.7, y: 0.1 }
      : frame < C
        ? { x: 0.6, y: -0.9 }
        : { x: 0.1, y: -0.7 };

  return (
    <SceneBg color={p.blue}>
      <div style={{ opacity: 1 - out }}>
        <Headline text={whisper.headline} color={p.white} delay={CALM_T.headline} stagger={3} />
        <Subline text={whisper.subline} color={p.blueText} delay={CALM_T.subline} />
      </div>
      <Stage>
        {/* Phone with the seintje from the agenda */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: phoneIn * (1 - out),
            transform: `translateY(${(1 - phoneIn) * 70 + out * 90}px)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: PHONE_CX - LOCK_PHONE.w / 2,
              top: 0,
              transform: `scale(${PHONE_SCALE})`,
              transformOrigin: "50% 0%",
            }}
          >
            <AgendaLockScreen notice={notify} day={notify.day} slideAt={CALM_T.notice} showNotice={false} />
          </div>
          <div style={{ position: "absolute", left: 80, top: 250 }}>
            <AgendaNotice notice={notify} day={notify.day} slide={slide} />
          </div>
        </div>

        {/* CTA: wordmark, button, subline */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: -110,
            display: "flex",
            justifyContent: "center",
            opacity: wm,
            transform: `translateY(${(1 - wm) * 30}px)`,
          }}
        >
          <Wordmark size={124} betaal={p.blueSoft} buddy={p.white} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 200 - 52,
            display: "flex",
            justifyContent: "center",
            opacity: Math.min(1, btn * 2),
            transform: `scale(${1.3 * btn})`,
          }}
        >
          <CtaPill text={cta.button} arrowIn={arrow} arrowNudge={nudge} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 330,
            textAlign: "center",
            fontFamily: fonts.display,
            fontSize: 48,
            color: p.blueText,
            opacity: ctaSub,
            transform: `translateY(${(1 - ctaSub) * 20}px)`,
          }}
        >
          {cta.subline}
        </div>

        {/* Buddy holds the small bell on a little arm */}
        <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path
            d={`M ${bx + 0.36 * BUDDY} ${feet - hop - 0.42 * BUDDY_H} Q ${bx + 0.62 * BUDDY} ${feet - hop - 0.5 * BUDDY_H} ${b.hx} ${b.hy}`}
            fill="none"
            stroke={p.white}
            strokeWidth={20}
            strokeLinecap="round"
            opacity={Math.min(1, bellIn * 1.5)}
          />
          {tick.arc >= 0 ? (
            <SoundArcs
              cx={b.cx}
              cy={b.cy}
              r0={100}
              travel={56}
              phase={tick.arc * 0.999}
              count={1}
              color={p.white}
              width={10}
              spread={30}
              opacity={0.9 * (1 - tick.arc)}
            />
          ) : null}
        </svg>
        <BigBell
          size={BELL_W}
          angle={tick.angle}
          clapper={-tick.angle * 1.4}
          fill={p.red}
          outline={p.blueMascot}
          shade="#f0b400"
          style={{
            position: "absolute",
            left: b.hx - BELL_W / 2,
            top: b.hy - BELL_PIVOT * BELL_H,
            opacity: Math.min(1, bellIn * 1.5),
            scale: String(0.6 + 0.4 * bellIn),
          }}
        />
        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, [CALM_T.blink, c(CALM_T.blink2)])}
          look={look}
          style={{ position: "absolute", left: bx - BUDDY / 2, top: feet - hop - BUDDY_H }}
        />
      </Stage>
    </SceneBg>
  );
};
