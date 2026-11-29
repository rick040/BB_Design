import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { Checkmark } from "../../components/Checkmark";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline, Subline } from "../../components/Text";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { CalendarIcon } from "../../zo-werkt-het/components/CalendarIcon";
import { DominoStone, STONE_H, STONE_W } from "../DominoStone";
import type { DominoProps } from "../schema";
import { CONTACT } from "./FallScene";

// Scene 3+4 (blue), one shot. The seintje came in time: Buddy drops into the
// gap after the first stone and catches it, the chip "Seintje · over 7 dagen"
// pops up. Then you pay: "Betaald" and the stone stands up straight again.
// From `ctaAt` the row shrinks to the bottom and the wordmark and CTA appear.
export const CATCH_T = {
  drop: 12, // 12..24 Buddy drops into the gap
  land: 24,
  rest: 30, // stone 1 rests on Buddy
  chip: 38,
  headline: 12,
  subline: 52,
  paid: 74, // tap + "Betaald"
  upright: 78, // 78..96 stone stands up straight
  hop: 98,
  blink: 116,
  // relative to ctaAt
  ctaOut: 0, // headline, chip, subline fade out
  shrink: 2, // row shrinks to the bottom
  wordmark: 14,
  button: 26,
  ctaSub: 38,
  ctaBlink: 56,
};

const GROUND_Y = 790;
const BUDDY = 180;
const LEAN = 18; // degrees stone 1 leans on Buddy
const X1 = 10;
const PIVOT = X1 + STONE_W[0];
// Buddy stands where stone 1, leaning by LEAN, meets his top.
const BUDDY_L = PIVOT + BUDDY * BUDDY_RATIO * 0.9 * Math.tan((LEAN * Math.PI) / 180) - 20;
const X2 = BUDDY_L + BUDDY + 22;
const GAP_B = 40;
const CHIP_L = 20;
const ROW_X = [X1, X2];
for (let i = 2; i < 5; i++) ROW_X.push(ROW_X[i - 1] + STONE_W[i - 1] + GAP_B);

export const CatchScene: React.FC<{
  stones: DominoProps["stones"];
  props: DominoProps["catch"];
  cta: DominoProps["cta"];
  ctaAt: number;
}> = ({ stones, props, cta, ctaAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const C = ctaAt;

  // Buddy drops in, lands, takes the weight of the stone.
  const drop = interpolate(frame, [CATCH_T.drop, CATCH_T.land], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.quad),
  });
  const buddyY = -420 * (1 - drop);
  const landSq = interpolate(frame, [CATCH_T.land, CATCH_T.land + 4, CATCH_T.land + 10], [1, 0.84, 1], clamp);
  const weight = interpolate(frame, [CATCH_T.rest, CATCH_T.rest + 5], [0, 1], clamp);
  const release = interpolate(frame, [CATCH_T.upright, CATCH_T.upright + 10], [0, 1], clamp);
  const holdSq = 1 - 0.07 * weight * (1 - release);
  const hopT = frame - CATCH_T.hop;
  const hop = hopT >= 0 && hopT <= 16 ? Math.sin((hopT / 16) * Math.PI) * 46 : 0;
  const hopSq = hopT >= 0 && hopT <= 4 ? interpolate(hopT, [0, 2, 4], [1, 0.9, 1.06]) : 1;
  const squash = frame < CATCH_T.land + 10 ? landSq : holdSq * hopSq;

  // Stone 1: still falling when the scene opens, rests on Buddy, then upright.
  const fallIn = interpolate(frame, [0, CATCH_T.rest - 4, CATCH_T.rest], [CONTACT - 2, LEAN - 3, LEAN], {
    ...clamp,
    easing: Easing.in(Easing.quad),
  });
  const up = spring({ frame: frame - CATCH_T.upright, fps, config: { damping: 15, stiffness: 120 } });
  const a1 = frame < CATCH_T.upright ? fallIn : Math.max(0, LEAN * (1 - up));

  const chip = pop(frame, fps, CATCH_T.chip, springs.pop);
  const paid = pop(frame, fps, CATCH_T.paid, springs.bouncy);
  const check = interpolate(frame, [CATCH_T.paid + 4, CATCH_T.paid + 14], [0, 1], clamp);
  const ripple = interpolate(frame, [CATCH_T.paid - 4, CATCH_T.paid + 10], [0, 1], clamp);

  // CTA phase
  const out = interpolate(frame, [C + CATCH_T.ctaOut, C + CATCH_T.ctaOut + 10], [1, 0], clamp);
  const shrink = interpolate(frame, [C + CATCH_T.shrink, C + CATCH_T.shrink + 24], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const rowScale = 1 - 0.38 * shrink;
  const rowY = 30 * shrink;
  const wm = pop(frame, fps, C + CATCH_T.wordmark, springs.smooth);
  const btn = pop(frame, fps, C + CATCH_T.button, springs.bouncy);
  const arrow = pop(frame, fps, C + CATCH_T.button + 6, springs.pop);
  const nudge =
    frame > C + CATCH_T.button + 14 ? Math.max(0, Math.sin((frame - C - CATCH_T.button - 14) / 4)) * 8 : 0;
  const ctaSub = interpolate(frame, [C + CATCH_T.ctaSub, C + CATCH_T.ctaSub + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const look =
    frame < CATCH_T.paid
      ? { x: -0.8, y: -0.7 }
      : frame < C
        ? { x: -0.5, y: -0.9 }
        : { x: 0, y: -0.6 };
  const blink = blinkScale(frame, [CATCH_T.blink, C + CATCH_T.ctaBlink]);

  return (
    <SceneBg color={p.blue}>
      {out > 0 ? (
        <div style={{ opacity: out }}>
          <Headline text={props.headline} color={p.white} delay={CATCH_T.headline} stagger={3} />
          <Subline text={props.subline} color={p.blueText} delay={CATCH_T.subline} />
        </div>
      ) : null}

      <Stage offsetY={0}>
        {/* The row, Buddy and the "Betaald" badge shrink together for the CTA */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformOrigin: `540px ${GROUND_Y}px`,
            transform: `translateY(${rowY}px) scale(${rowScale})`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: -40,
              right: -40,
              top: GROUND_Y,
              height: 6,
              borderRadius: 3,
              background: p.blueText,
              opacity: 0.6,
            }}
          />
          {stones.map((label, i) =>
            i === 0 ? null : (
              <DominoStone
                key={i}
                label={label}
                x={ROW_X[i]}
                groundY={GROUND_Y}
                w={STONE_W[i]}
                h={STONE_H[i]}
                face={p.white}
                ink={p.blue}
                pip={p.blueSoft}
                edge={p.white}
              />
            ),
          )}
          <Buddy
            size={BUDDY}
            body={p.white}
            eye={p.blueMascot}
            blink={blink}
            look={look}
            squash={squash}
            style={{
              position: "absolute",
              left: BUDDY_L,
              top: GROUND_Y - BUDDY * BUDDY_RATIO + buddyY - hop,
              opacity: frame >= CATCH_T.drop ? 1 : 0,
            }}
          />
          {/* Stone 1 in front of Buddy, so it visibly leans on him */}
          <DominoStone
            label={stones[0]}
            x={X1}
            groundY={GROUND_Y}
            w={STONE_W[0]}
            h={STONE_H[0]}
            angle={a1}
            face={p.white}
            ink={p.blue}
            pip={p.blueSoft}
            edge={p.white}
          >
            {/* Tap ripple + "Betaald" badge, riding on stone 1 */}
            <div
              style={{
                position: "absolute",
                left: STONE_W[0] / 2 - 70 * ripple,
                top: 150 - 70 * ripple,
                width: 140 * ripple,
                height: 140 * ripple,
                borderRadius: "50%",
                border: `6px solid ${p.red}`,
                opacity: ripple > 0 && ripple < 1 ? 1 - ripple : 0,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: STONE_W[0] / 2 - 160,
                width: 320,
                top: -112,
                display: "flex",
                justifyContent: "center",
                opacity: Math.min(1, paid * 2) * (frame >= C ? out : 1),
                transform: `scale(${paid})`,
                transformOrigin: "50% 100%",
              }}
            >
              <div
                style={{
                  height: 92,
                  padding: "0 30px 0 18px",
                  borderRadius: 46,
                  background: p.red,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: fonts.display,
                  fontWeight: 600,
                  fontSize: 48,
                  color: p.ink,
                  whiteSpace: "nowrap",
                }}
              >
                <Checkmark size={54} color={p.ink} progress={check} strokeWidth={15} />
                {props.paid}
              </div>
            </div>
          </DominoStone>
        </div>

        {/* Seintje chip above Buddy */}
        <div
          style={{
            position: "absolute",
            left: CHIP_L,
            top: 46,
            display: "flex",
            opacity: Math.min(1, chip * 1.6) * out,
            transform: `scale(${0.8 + 0.2 * chip})`,
            transformOrigin: `${BUDDY_L + BUDDY / 2 - CHIP_L}px 100%`,
          }}
        >
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: 18,
              background: p.white,
              borderRadius: 30,
              padding: "16px 30px 16px 18px",
              boxShadow: "0 16px 30px rgba(0,10,80,0.25)",
              fontFamily: fonts.ui,
              fontSize: 48,
              color: p.ink,
              whiteSpace: "nowrap",
            }}
          >
            <CalendarIcon size={80} day={props.iconDay} band={p.blue} ink={p.ink} />
            <span style={{ fontWeight: 650 }}>{props.seintjeTitle}</span>
            <span style={{ fontWeight: 450 }}>· {props.seintjeWhen}</span>
            {/* Tail pointing at Buddy */}
            <div
              style={{
                position: "absolute",
                left: BUDDY_L + BUDDY / 2 - CHIP_L,
                bottom: -16,
                width: 34,
                height: 34,
                background: p.white,
                transform: "translateX(-50%) rotate(45deg)",
                borderRadius: 6,
              }}
            />
          </div>
        </div>

        {/* CTA */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: -90,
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
            top: 120,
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
            top: 300,
            textAlign: "center",
            fontFamily: fonts.display,
            fontSize: 42,
            color: p.blueText,
            opacity: ctaSub,
            transform: `translateY(${(1 - ctaSub) * 20}px)`,
          }}
        >
          {cta.subline}
        </div>
      </Stage>
    </SceneBg>
  );
};
