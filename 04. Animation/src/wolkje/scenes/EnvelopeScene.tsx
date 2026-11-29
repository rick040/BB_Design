import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Arrow } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { Cloud, CLOUD_RATIO, MailEnvelope, Thumb } from "../Props";
import type { WolkjeProps } from "../schema";

// Scene 1+2 (light): one continuous shot. A mail envelope with a small dark
// rain cloud above it ("Die mail laat je liever even dicht."). At `forwardAt`
// the headline swaps, a thumb taps "Doorsturen" and the envelope flies off,
// the cloud drifting after it. Later beats are relative to F (F + n).
export const ENV_T = {
  sigh: 40, // the envelope sinks a little under the rain
  rumble: 58, // the cloud swells once, softly
  button: -8, // F-8: "Doorsturen" pops in under the envelope
  thumbIn: 2, // F+2..F+14 the thumb comes in
  tap: 14, // F+14: tap
  lift: 20, // F+20: the envelope lifts
  fly: 24, // F+24..F+50: it flies off to the top right
  flyLen: 26,
  cloudGo: 30, // F+30..F+62: the cloud drifts after it
  cloudLen: 32,
  sent: 34, // F+34: the button turns into "Doorgestuurd"
};

const ENV_W = 600;
const ENV = { cx: 540, top: 320 };
const CLOUD_W = 380;
const CLOUD_H = CLOUD_W * CLOUD_RATIO;
const CLOUD = { cx: 540, top: 30 };
const BTN = { cx: 540, cy: 820 };

export const EnvelopeScene: React.FC<{
  hook: WolkjeProps["hook"];
  forward: WolkjeProps["forward"];
  cloudColor: string;
  forwardAt: number;
}> = ({ hook, forward, cloudColor, forwardAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const F = forwardAt;
  const r = (n: number) => F + n;

  // Hook: the envelope sinks a touch, the cloud bobs and swells once.
  const sigh = interpolate(frame, [ENV_T.sigh, ENV_T.sigh + 16], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const bob = Math.sin(frame / 14) * 6;
  const rumble = frame >= ENV_T.rumble && frame <= ENV_T.rumble + 14
    ? Math.sin(((frame - ENV_T.rumble) / 14) * Math.PI) * 0.06
    : 0;

  // Forward
  const btn = pop(frame, fps, r(ENV_T.button), springs.pop);
  const thumbIn = interpolate(frame, [r(ENV_T.thumbIn), r(ENV_T.tap)], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const thumbOut = interpolate(frame, [r(ENV_T.tap + 6), r(ENV_T.tap + 20)], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  const press = interpolate(frame, [r(ENV_T.tap - 2), r(ENV_T.tap), r(ENV_T.tap + 6)], [1, 0.92, 1], clamp);
  const ripple = interpolate(frame, [r(ENV_T.tap), r(ENV_T.tap + 16)], [0, 1], clamp);
  const lift = interpolate(frame, [r(ENV_T.lift), r(ENV_T.fly)], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const fly = interpolate(frame, [r(ENV_T.fly), r(ENV_T.fly + ENV_T.flyLen)], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.quad),
  });
  const cloudGo = interpolate(frame, [r(ENV_T.cloudGo), r(ENV_T.cloudGo + ENV_T.cloudLen)], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.quad),
  });
  const sent = pop(frame, fps, r(ENV_T.sent), springs.pop);

  const envX = ENV.cx + fly * 820;
  const envY = ENV.top + sigh * 14 - lift * 30 - fly * 560;
  const envRot = -6 * lift + 18 * fly;
  const envScale = 1 - 0.35 * fly;
  // The cloud follows the envelope, lagging behind it.
  const cloudX = CLOUD.cx + cloudGo * 900;
  const cloudY = CLOUD.top + bob - cloudGo * 380;

  const h1Out = interpolate(frame, [F - 3, F + 2], [0, 1], clamp);

  // Thumb: from bottom right to the button
  const tip = { x: BTN.cx + 120, y: BTN.cy + 10 };
  const thumbX = tip.x + (1 - thumbIn) * 360 + thumbOut * 360;
  const thumbY = tip.y + (1 - thumbIn) * 380 + thumbOut * 380 + (press < 1 ? (1 - press) * 60 : 0);

  return (
    <SceneBg color={p.light}>
      <div style={{ opacity: 1 - h1Out }}>
        <Headline text={hook.headline} color={p.blue} delay={-30} stagger={3} />
      </div>
      {frame >= F - 1 ? <Headline text={forward.headline} color={p.blue} delay={F + 1} stagger={3} /> : null}

      <Stage>
        {/* The envelope */}
        <MailEnvelope
          width={ENV_W}
          paper={p.white}
          line={p.blueMid}
          style={{
            left: envX - ENV_W / 2,
            top: envY,
            transform: `rotate(${envRot}deg) scale(${envScale})`,
            filter: "drop-shadow(0 22px 36px rgba(1,30,140,0.14))",
          }}
        />
        {/* Unread dot */}
        <div
          style={{
            position: "absolute",
            left: envX + ENV_W / 2 - 34,
            top: envY - 22,
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: p.blueMid,
            border: `6px solid ${p.light}`,
            opacity: 1 - lift,
          }}
        />

        {/* The little rain cloud */}
        <Cloud
          width={CLOUD_W}
          color={cloudColor}
          rain={1 - cloudGo}
          rainColor={p.blueMid}
          frame={frame}
          fall={ENV.top - CLOUD.top - CLOUD_H + 10}
          style={{
            left: cloudX - CLOUD_W / 2,
            top: cloudY,
            transform: `scale(${1 + rumble - 0.3 * cloudGo}) rotate(${cloudGo * 10}deg)`,
            transformOrigin: "50% 30%",
          }}
        />

        {/* "Doorsturen" button, turns into "Doorgestuurd" */}
        <div
          style={{
            position: "absolute",
            left: BTN.cx,
            top: BTN.cy,
            transform: `translate(-50%, -50%) scale(${btn * press})`,
            opacity: Math.min(1, btn * 2),
            height: 104,
            padding: "0 40px 0 16px",
            borderRadius: 52,
            background: sent > 0.5 ? p.white : p.blueMid,
            border: sent > 0.5 ? `4px solid ${p.blueSoft}` : "4px solid transparent",
            color: sent > 0.5 ? p.blueMid : p.white,
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontFamily: fonts.ui,
            fontSize: 40,
            fontWeight: 600,
            whiteSpace: "nowrap",
            boxShadow: "0 16px 36px rgba(1,30,140,0.18)",
          }}
        >
          <div
            style={{
              width: 70,
              height: 70,
              borderRadius: "50%",
              background: sent > 0.5 ? p.blueMid : "rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {sent > 0.5 ? (
              <svg width={36} height={36} viewBox="0 0 40 40">
                <path d="M8 21l8 8 16-17" fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <Arrow size={38} />
            )}
          </div>
          {sent > 0.5 ? forward.sent : forward.button}
        </div>
        {/* Tap ripple */}
        <div
          style={{
            position: "absolute",
            left: tip.x - 80 * ripple,
            top: tip.y - 80 * ripple,
            width: 160 * ripple,
            height: 160 * ripple,
            borderRadius: "50%",
            border: `5px solid ${p.blueMid}`,
            opacity: ripple > 0 && ripple < 1 ? 1 - ripple : 0,
          }}
        />

        {/* Thumb */}
        {thumbIn > 0 && thumbOut < 1 ? (
          <Thumb fill={p.blueSoft} nail={p.white} scale={1} style={{ left: thumbX, top: thumbY }} />
        ) : null}
      </Stage>
    </SceneBg>
  );
};
