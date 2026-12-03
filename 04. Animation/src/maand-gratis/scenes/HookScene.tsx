import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline, Subline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import type { MaandGratisProps } from "../schema";
import { CARD, Gift } from "../components/Gift";

// Timeline (frames, scene-local).
export const HOOK_T = {
  look: 10, // Buddy looks from the tag to the camera
  blink: 26,
  subline: 30, // "Je eerste maand Buddy is gratis."
  tug: 70, // Buddy pulls the ribbon tail
  tugLen: 14,
  tagDrop: 74, // the tag falls off
};

const BUDDY = 130;
export const BUDDY_FEET = { x: 140, y: CARD.y + CARD.h } as const;

export const HookScene: React.FC<{ props: MaandGratisProps["hook"]; settled?: boolean }> = ({ props, settled = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const tug = settled ? 0 : interpolate(frame, [HOOK_T.tug, HOOK_T.tug + HOOK_T.tugLen], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const bow = 1 - 0.75 * tug;
  const tagDrop = settled ? 0 : interpolate(frame, [HOOK_T.tagDrop, HOOK_T.tagDrop + 18], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const swing = Math.sin(frame / 9) * 5;
  const look = pop(frame, fps, HOOK_T.look, springs.smooth);

  const lean = -16 * tug;
  const shiftX = -34 * tug;
  const hand = { x: BUDDY_FEET.x + BUDDY * 0.42 + shiftX - 24 * tug, y: BUDDY_FEET.y - BUDDY * BUDDY_RATIO * 0.42 + 6 * tug };

  return (
    <SceneBg color={p.light}>
      <Headline text={props.headline} color={p.blue} delay={-16} stagger={3} />
      <Stage offsetY={-16}>
        <Gift title={props.pageTitle} tag={props.tag} tagSmall={props.tagSmall} bow={bow} tagSwing={swing} tagDrop={tagDrop} tailTo={hand} />
        <Buddy
          size={BUDDY}
          body={p.blueMascot}
          eye={p.white}
          blink={blinkScale(frame, [HOOK_T.blink, 90])}
          squash={1 - 0.08 * tug}
          look={settled ? { x: 0.7, y: 0.2 } : { x: 0.8 - 0.8 * look - 0.6 * tug, y: 0.3 - 0.4 * look }}
          style={{
            position: "absolute",
            left: BUDDY_FEET.x - BUDDY / 2 + shiftX,
            top: BUDDY_FEET.y - BUDDY * BUDDY_RATIO,
            transform: `rotate(${lean}deg)`,
            transformOrigin: "50% 100%",
          }}
        />
      </Stage>
      {props.subline ? <Subline text={props.subline} color={p.blue} delay={settled ? -20 : HOOK_T.subline} /> : null}
    </SceneBg>
  );
};
