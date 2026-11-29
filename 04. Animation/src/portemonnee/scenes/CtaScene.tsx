import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { PortemonneeProps } from "../schema";
import { Wallet } from "../Wallet";

// CTA: the wallet, still shut, with Buddy sitting next to it like a neighbour.
export const CTA_T = { wordmark: 8, button: 18, wallet: 24, buddy: 32, subline: 44, blink: 64 };

export const CtaScene: React.FC<{ props: PortemonneeProps["cta"] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const wm = pop(frame, fps, CTA_T.wordmark, springs.smooth);
  const btn = pop(frame, fps, CTA_T.button, springs.bouncy);
  const arrow = pop(frame, fps, CTA_T.button + 6, springs.pop);
  const wal = pop(frame, fps, CTA_T.wallet, springs.bouncy);
  const bud = pop(frame, fps, CTA_T.buddy, springs.bouncy);
  const nudge = frame > CTA_T.button + 18 ? Math.max(0, Math.sin((frame - CTA_T.button - 18) / 4)) * 8 : 0;
  const sub = interpolate(frame, [CTA_T.subline, CTA_T.subline + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  return (
    <SceneBg color={p.blue}>
      <Stage offsetY={-30}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 110, display: "flex", justifyContent: "center", opacity: wm, transform: `translateY(${(1 - wm) * 30}px)` }}>
          <Wordmark size={124} betaal={p.blueSoft} buddy={p.white} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", opacity: Math.min(1, btn * 2), transform: `scale(${1.3 * btn})` }}>
          <CtaPill text={props.button} arrowIn={arrow} arrowNudge={nudge} />
        </div>
        <div style={{ position: "absolute", left: 40, right: 40, top: 470, textAlign: "center", fontFamily: fonts.display, fontSize: 42, color: p.blueText, opacity: sub, transform: `translateY(${(1 - sub) * 20}px)` }}>
          {props.subline}
        </div>
        <div style={{ position: "absolute", left: 330, top: 620, width: 300, height: 185, transform: `scale(${wal})`, transformOrigin: "50% 100%" }}>
          <Wallet w={300} h={185} body={p.blueSoft} zip={p.blue} lock={p.red} />
        </div>
        <Buddy
          size={150}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, [CTA_T.blink])}
          look={{ x: -0.7, y: 0.2 }}
          squash={0.9 * (0.6 + 0.4 * bud)}
          style={{ position: "absolute", left: 660, top: 805 - 150 * 0.9 * BUDDY_RATIO, opacity: Math.min(1, bud * 2) }}
        />
      </Stage>
    </SceneBg>
  );
};
