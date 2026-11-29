import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { CoffeeCup } from "../CoffeeCup";
import type { SamenInstellenProps } from "../schema";
import { C1Stage, Table, TABLE_Y } from "../TableStage";

// CTA (blue): wordmark, who it is for, the button. On the table the two empty
// cups, Buddy between them gives a small happy hop.
export const CTA_T = {
  wordmark: 12,
  audience: 22,
  button: 34,
  hop: 38, // 38..56 small hop
  hopLen: 18,
  blink: [78],
};

const CUP_SCALE = 0.7;
const BUDDY = 170;

export const CtaScene: React.FC<{
  cta: SamenInstellenProps["cta"];
  coffee: SamenInstellenProps["coffee"];
}> = ({ cta, coffee }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const T = CTA_T;

  const wm = pop(frame, fps, T.wordmark, springs.smooth);
  const aud = interpolate(frame, [T.audience, T.audience + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const btn = pop(frame, fps, T.button, springs.bouncy);
  const arrow = pop(frame, fps, T.button + 6, springs.pop);
  const nudge = frame > T.button + 14 ? Math.max(0, Math.sin((frame - T.button - 14) / 4)) * 8 : 0;
  const hopT = interpolate(frame, [T.hop, T.hop + T.hopLen], [0, 1], clamp);
  const hop = Math.sin(Math.PI * hopT) * 70;
  const squash =
    frame < T.hop
      ? interpolate(frame, [T.hop - 6, T.hop], [1, 0.86], clamp)
      : hopT < 1
        ? 1.06
        : interpolate(frame, [T.hop + T.hopLen, T.hop + T.hopLen + 4, T.hop + T.hopLen + 10], [0.88, 1.03, 1], clamp);

  const cup = {
    frame,
    level: 0.035,
    glass: "rgba(255,255,255,0.16)",
    glassLine: p.blueSoft,
    coffee: coffee.coffee,
    crema: coffee.crema,
    saucer: p.blueMid,
    steamColor: p.blueSoft,
    scale: CUP_SCALE,
  };

  return (
    <SceneBg color={p.blue}>
      <C1Stage offsetY={-10} squareOffsetY={20}>
        <Table color={coffee.tableOnBlue} edge={p.blueMid} />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 40,
            display: "flex",
            justifyContent: "center",
            opacity: wm,
            transform: `translateY(${(1 - wm) * 30}px)`,
          }}
        >
          <Wordmark size={128} betaal={p.blueSoft} buddy={p.white} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 220,
            textAlign: "center",
            fontFamily: fonts.display,
            fontSize: 54,
            fontWeight: 500,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            color: p.white,
            whiteSpace: "pre-line",
            opacity: aud,
            transform: `translateY(${(1 - aud) * 20}px)`,
          }}
        >
          {cta.audience}
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 420,
            display: "flex",
            justifyContent: "center",
            opacity: Math.min(1, btn * 2),
            transform: `scale(${1.2 * btn})`,
          }}
        >
          <CtaPill text={cta.button} arrowIn={arrow} arrowNudge={nudge} />
        </div>

        <CoffeeCup {...cup} handle="left" style={{ position: "absolute", left: 250 - 165, top: TABLE_Y - 380 }} />
        <CoffeeCup {...cup} handle="right" style={{ position: "absolute", left: 830 - 165, top: TABLE_Y - 380 }} />
        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, T.blink)}
          look={{ x: 0, y: -0.7 }}
          squash={squash}
          style={{ position: "absolute", left: 540 - BUDDY / 2, top: TABLE_Y + 4 - BUDDY * BUDDY_RATIO - hop }}
        />
      </C1Stage>
    </SceneBg>
  );
};
