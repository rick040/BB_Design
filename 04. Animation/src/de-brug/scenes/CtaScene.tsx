import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { DeBrugProps } from "../schema";
import { Walker, WALKER_H, WALKER_W } from "../Walker";

// CTA: wordmark, "Nazorg die doorloopt", pill. Underneath, one unbroken
// bridge deck draws across the full width; Buddy and the figure stand on it.
export const CTA_T = {
  wordmark: 8,
  deck: 10, // 10..40 the deck draws left to right
  deckLen: 30,
  line: 20,
  button: 32,
  hop: 54,
  blink: 74,
};

const DECK_Y = 700;
const BUDDY = 130;

export const CtaScene: React.FC<{ props: DeBrugProps["cta"]; figure: string }> = ({ props, figure }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const wm = pop(frame, fps, CTA_T.wordmark, springs.smooth);
  const line = interpolate(frame, [CTA_T.line, CTA_T.line + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const btn = pop(frame, fps, CTA_T.button, springs.bouncy);
  const arrow = pop(frame, fps, CTA_T.button + 6, springs.pop);
  const nudge = frame > CTA_T.button + 14 ? Math.max(0, Math.sin((frame - CTA_T.button - 14) / 4)) * 8 : 0;
  const deck = interpolate(frame, [CTA_T.deck, CTA_T.deck + CTA_T.deckLen], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const hopU = interpolate(frame, [CTA_T.hop, CTA_T.hop + 12], [0, 1], clamp);
  const hop = Math.sin(Math.PI * hopU) * 40;
  const standIn = pop(frame, fps, CTA_T.deck + 16, springs.smooth);

  // Deck runs far beyond the stage so it spans the full width in every format.
  const X0 = -2200;
  const X1 = 3280;
  const xEnd = X0 + (X1 - X0) * deck;
  const posts: number[] = [];
  for (let x = X0 + 30; x < X1; x += 90) posts.push(x);

  return (
    <SceneBg color={p.blue}>
      <Stage>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 60,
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
            left: -200,
            right: -200,
            top: 230,
            textAlign: "center",
            fontFamily: fonts.display,
            fontWeight: 500,
            fontSize: 64,
            letterSpacing: "-0.04em",
            color: p.white,
            opacity: line,
            transform: `translateY(${(1 - line) * 24}px)`,
          }}
        >
          {props.line}
        </div>
        <div
          style={{
            position: "absolute",
            left: -200,
            right: -200,
            top: 380,
            display: "flex",
            justifyContent: "center",
            opacity: Math.min(1, btn * 2),
            transform: `scale(${1.2 * btn})`,
          }}
        >
          <CtaPill text={props.button} arrowIn={arrow} arrowNudge={nudge} />
        </div>

        {/* One unbroken deck */}
        <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <defs>
            <clipPath id="debrug-cta-deck">
              <rect x={X0} y={DECK_Y - 120} width={xEnd - X0} height={200} />
            </clipPath>
          </defs>
          <g clipPath="url(#debrug-cta-deck)">
            <rect x={X0} y={DECK_Y} width={X1 - X0} height={30} fill={p.white} />
            {posts.map((x) => (
              <rect key={x} x={x - 4} y={DECK_Y - 60} width={8} height={60} rx={4} fill={p.white} opacity={0.75} />
            ))}
            <rect x={X0} y={DECK_Y - 66} width={X1 - X0} height={10} rx={5} fill={p.white} opacity={0.75} />
          </g>
        </svg>

        <div style={{ position: "absolute", left: 0, top: 0, opacity: standIn }}>
          <Walker
            phase={0}
            stride={0}
            color={figure}
            outline={p.white}
            style={{ position: "absolute", left: 640 - WALKER_W / 2, top: DECK_Y - WALKER_H + 2 }}
          />
          <Buddy
            size={BUDDY}
            body={p.white}
            eye={p.blueMascot}
            blink={frame > CTA_T.hop + 2 && frame < CTA_T.hop + 16 ? 0.2 : blinkScale(frame, [CTA_T.blink])}
            look={{ x: 0.7, y: -0.5 }}
            style={{ position: "absolute", left: 470 - BUDDY / 2, top: DECK_Y - hop - BUDDY * BUDDY_RATIO }}
          />
        </div>
      </Stage>
    </SceneBg>
  );
};
