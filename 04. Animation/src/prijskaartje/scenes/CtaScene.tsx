import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { PriceTag, tagGeometry, TagString } from "../PriceTag";
import type { PrijskaartjeProps } from "../schema";
import { swing } from "../swing";
import { TagFace } from "./TagScene";

// CTA: wordmark, button, and the price tag drops in to hang from the button
// like a label on a product. Buddy gives it a little push.
export const CTA_T = {
  wordmark: 10,
  button: 18,
  tagDrop: 30, // the tag drops in on its string
  push: 62, // Buddy pushes the tag, it swings
  blink: [44, 84],
};

// Stage coordinates (1080 × 900).
const PILL_C: [number, number] = [540, 380];
const PILL_SCALE = 1.3;
const KNOT: [number, number] = [700, PILL_C[1] + 50];
const TAG = { w: 300, h: 350 };
const STRING_LEN = 96;
const BUDDY = 160;
const BUDDY_X = 380;
const FEET_Y = 860;

export const CtaScene: React.FC<{
  props: PrijskaartjeProps["cta"];
  tag: PrijskaartjeProps["tag"];
}> = ({ props, tag }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const wm = pop(frame, fps, CTA_T.wordmark, springs.smooth);
  const btn = pop(frame, fps, CTA_T.button, springs.bouncy);
  const arrow = pop(frame, fps, CTA_T.button + 6, springs.pop);
  const nudge = frame > CTA_T.button + 14 ? Math.max(0, Math.sin((frame - CTA_T.button - 14) / 4)) * 8 : 0;

  // Drop: the string unrolls, the tag bounces on it.
  const drop = pop(frame, fps, CTA_T.tagDrop, { damping: 9, stiffness: 140, mass: 0.7 });
  const tagIn = interpolate(frame, [CTA_T.tagDrop, CTA_T.tagDrop + 4], [0, 1], clamp);
  const angle = swing(frame, [
    { at: CTA_T.tagDrop + 6, amp: 5 },
    { at: CTA_T.push, amp: -9 },
  ], 44, 34);
  const g = tagGeometry(TAG.w, TAG.h);
  const len = STRING_LEN * drop;
  const tagTop = KNOT[1] + len - (g.holeY - g.holeR) - 4 + (1 - drop) * -80;

  // Buddy hops toward the tag and pushes it.
  const hop = interpolate(frame, [CTA_T.push - 12, CTA_T.push - 4, CTA_T.push + 2, CTA_T.push + 12], [0, 1, 1, 0], clamp);
  const sq = interpolate(frame, [CTA_T.push - 16, CTA_T.push - 12, CTA_T.push - 6, CTA_T.push + 12, CTA_T.push + 16], [1, 0.86, 1.08, 1.04, 1], clamp);

  return (
    <SceneBg color={p.blue}>
      <Stage offsetY={-20}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 140,
            display: "flex",
            justifyContent: "center",
            opacity: wm,
            transform: `translateY(${(1 - wm) * 30}px)`,
          }}
        >
          <Wordmark size={124} betaal={p.blueSoft} buddy={p.white} />
        </div>

        {/* Tag hanging from the button (behind the button) */}
        {tagIn > 0 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `rotate(${angle}deg)`,
              transformOrigin: `${KNOT[0]}px ${KNOT[1]}px`,
              opacity: tagIn,
            }}
          >
            <TagString x1={KNOT[0]} y1={KNOT[1] - 20} x2={KNOT[0]} y2={tagTop + g.holeY - g.holeR + 2} color={p.white} />
            <PriceTag
              w={TAG.w}
              h={TAG.h}
              paper={p.white}
              edge={p.white}
              ring={p.blueSoft}
              style={{ left: KNOT[0] - TAG.w / 2, top: tagTop, filter: "drop-shadow(0 18px 24px rgba(0,10,80,0.35))" }}
              front={
                <TagFace w={TAG.w} h={TAG.h} top="" big={tag.price} bottom={tag.per} bigSize={100} color={p.blue} ink={p.ink} />
              }
            />
            <TagString
              x1={KNOT[0]}
              y1={KNOT[1] - 20}
              x2={KNOT[0]}
              y2={tagTop + g.holeY}
              color={p.white}
              width={6}
            />
          </div>
        ) : null}

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: PILL_C[1] - 52,
            display: "flex",
            justifyContent: "center",
            opacity: Math.min(1, btn * 2),
            transform: `scale(${PILL_SCALE * btn})`,
          }}
        >
          <CtaPill text={props.button} arrowIn={arrow} arrowNudge={nudge} />
        </div>

        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, CTA_T.blink)}
          look={{ x: 0.7, y: frame < CTA_T.push + 10 ? 0.1 : -0.6 }}
          squash={sq}
          style={{
            position: "absolute",
            left: BUDDY_X - BUDDY / 2 + hop * 90,
            top: FEET_Y - BUDDY * BUDDY_RATIO - Math.sin(hop * Math.PI) * 60,
          }}
        />
      </Stage>
    </SceneBg>
  );
};
