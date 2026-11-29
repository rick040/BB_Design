import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { VerjaardagProps } from "../schema";

// CTA: Buddy underlines the button with his marker, like a date you circle.
export const CTA_T = {
  wordmark: 8,
  button: 18,
  underline: 30, // 30..46
  underlineLen: 16,
  subline: 48,
  blink: 68,
};

export const CtaScene: React.FC<{ props: VerjaardagProps["cta"] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const wm = pop(frame, fps, CTA_T.wordmark, springs.smooth);
  const btn = pop(frame, fps, CTA_T.button, springs.bouncy);
  const arrow = pop(frame, fps, CTA_T.button + 6, springs.pop);
  const ul = interpolate(frame, [CTA_T.underline, CTA_T.underline + CTA_T.underlineLen], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.sin),
  });
  const nudge = frame > CTA_T.underline + CTA_T.underlineLen ? Math.max(0, Math.sin((frame - CTA_T.underline - CTA_T.underlineLen) / 4)) * 8 : 0;
  const sub = interpolate(frame, [CTA_T.subline, CTA_T.subline + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const x0 = 290;
  const x1 = 790;
  const ux = x0 + (x1 - x0) * ul;
  const uy = 450;
  const BUD = 120;

  return (
    <SceneBg color={p.blue}>
      <Stage offsetY={-30}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 130, display: "flex", justifyContent: "center", opacity: wm, transform: `translateY(${(1 - wm) * 30}px)` }}>
          <Wordmark size={124} betaal={p.blueSoft} buddy={p.white} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", opacity: Math.min(1, btn * 2), transform: `scale(${1.3 * btn})` }}>
          <CtaPill text={props.button} arrowIn={arrow} arrowNudge={nudge} />
        </div>
        <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path
            d={`M${x0},${uy} Q${(x0 + x1) / 2},${uy + 18} ${ux},${uy - 4 * ul}`}
            fill="none"
            stroke={p.red}
            strokeWidth={12}
            strokeLinecap="round"
            opacity={ul > 0 ? 1 : 0}
          />
        </svg>
        <div style={{ position: "absolute", left: 40, right: 40, top: 520, textAlign: "center", fontFamily: fonts.display, fontSize: 42, color: p.blueText, opacity: sub, transform: `translateY(${(1 - sub) * 20}px)` }}>
          {props.subline}
        </div>
        <Buddy
          size={BUD}
          body={p.white}
          eye={p.blueMascot}
          blink={frame > CTA_T.underline + CTA_T.underlineLen && frame < CTA_T.underline + CTA_T.underlineLen + 14 ? 0.18 : blinkScale(frame, [CTA_T.blink])}
          look={{ x: -0.6, y: -0.6 }}
          style={{ position: "absolute", left: Math.max(x0, ux) - 10, top: 720 - BUD * BUDDY_RATIO - Math.abs(Math.sin(ul * Math.PI * 3)) * 20 * (ul < 1 ? 1 : 0) }}
        />
      </Stage>
    </SceneBg>
  );
};
