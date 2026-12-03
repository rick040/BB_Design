import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { MaandGratisProps } from "../schema";

// Timeline (frames, scene-local). Buddy himself is the present: the bow
// from the hook lands on his head, then the button.
export const CTA_T = {
  buddy: 4,
  bow: 18, // the bow drops onto Buddy's head
  wordmark: 14,
  button: 26,
  subline: 38,
  blink: 58,
};

const BUDDY = 150;
const FEET_Y = 260;

const Bow: React.FC<{ color: string; size: number }> = ({ color, size }) => (
  <svg width={size} height={size * 0.62} viewBox="-100 -62 200 124" style={{ overflow: "visible", display: "block" }}>
    {[-1, 1].map((s) => (
      <g key={s} transform={`rotate(${s * -20}) translate(${s * 46} -4)`}>
        <ellipse cx={0} cy={0} rx={50} ry={30} fill={color} />
        <ellipse cx={s * -8} cy={3} rx={26} ry={12} fill="rgba(0,0,0,0.13)" />
      </g>
    ))}
    <path d="M-10 10 L-44 58 L-26 54 L-18 70 Z" fill={color} />
    <path d="M10 10 L44 58 L26 54 L18 70 Z" fill={color} />
    <rect x={-18} y={-18} width={36} height={36} rx={10} fill={color} />
  </svg>
);

export const CtaScene: React.FC<{ props: MaandGratisProps["cta"] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const b = pop(frame, fps, CTA_T.buddy, springs.bouncy);
  const bowY = interpolate(frame, [CTA_T.bow, CTA_T.bow + 10], [-260, 0], { ...clamp, easing: Easing.in(Easing.quad) });
  const bowLand = frame >= CTA_T.bow + 10 ? pop(frame, fps, CTA_T.bow + 10, springs.bouncy) : 0;
  const squash = frame >= CTA_T.bow + 10 ? 1 - 0.12 * Math.sin(Math.min(1, (frame - CTA_T.bow - 10) / 8) * Math.PI) : 1;
  const wm = pop(frame, fps, CTA_T.wordmark, springs.smooth);
  const btn = pop(frame, fps, CTA_T.button, springs.pop);
  const arrow = pop(frame, fps, CTA_T.button + 8, springs.pop);
  const nudge = frame > CTA_T.button + 18 ? Math.max(0, Math.sin((frame - CTA_T.button - 18) / 4)) * 8 : 0;
  const sub = interpolate(frame, [CTA_T.subline, CTA_T.subline + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  const headTop = FEET_Y - BUDDY * BUDDY_RATIO * squash;

  return (
    <SceneBg color={p.blue}>
      <Stage offsetY={-60}>
        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          squash={squash}
          blink={frame > CTA_T.bow + 12 ? Math.min(0.2 + 0.8 * (1 - bowLand), blinkScale(frame, [CTA_T.blink])) : 1}
          look={{ x: 0, y: frame < CTA_T.bow + 10 ? -0.8 : 0.1 }}
          style={{
            position: "absolute",
            left: 540 - BUDDY / 2,
            top: FEET_Y - BUDDY * BUDDY_RATIO,
            opacity: Math.min(1, b * 2),
            transform: `translateY(${(1 - b) * 40}px)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 540 - 36 - 55,
            top: headTop - 38 + bowY,
            opacity: frame >= CTA_T.bow ? 1 : 0,
            transform: `rotate(${-12 + 6 * (1 - bowLand)}deg)`,
          }}
        >
          <Bow color={p.red} size={110} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", opacity: wm, transform: `translateY(${(1 - wm) * 30}px)` }}>
          <Wordmark size={124} betaal={p.blueSoft} buddy={p.white} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 480, display: "flex", justifyContent: "center" }}>
          <div style={{ transform: `scale(${1.12 * (0.7 + 0.3 * btn)})`, opacity: Math.min(1, btn * 1.6) }}>
            <CtaPill text={props.button} arrowIn={arrow} arrowNudge={nudge} />
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 660,
            textAlign: "center",
            fontFamily: fonts.display,
            fontSize: 40,
            lineHeight: 1.25,
            whiteSpace: "pre-line",
            color: p.blueText,
            opacity: sub,
            transform: `translateY(${(1 - sub) * 20}px)`,
          }}
        >
          {props.subline}
        </div>
      </Stage>
    </SceneBg>
  );
};
