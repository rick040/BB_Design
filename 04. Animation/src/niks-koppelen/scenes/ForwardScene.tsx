import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { MailRow } from "../../components/MailRow";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline, Subline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { NiksKoppelenProps } from "../schema";

// Timeline (frames, scene-local). The first ~12 frames overlap the transition.
// One mail is forwarded to Buddy. Buddy looks at it, a date chip springs out,
// and the mail dissolves: only the date stays.
export const FWD_T = {
  mailIn: 8,
  toPill: 22,
  toBuddy: 40,
  toBuddyLen: 16,
  chip: 62,
  dissolve: 72,
  dissolveLen: 18,
  subline: 80,
  happy: 100,
};

const ROW_W = 860;
const BUDDY = 190;
const B_FEET = 720;

export const ForwardScene: React.FC<{ props: NiksKoppelenProps["forward"] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const inn = pop(frame, fps, FWD_T.mailIn, springs.smooth);
  const pill = pop(frame, fps, FWD_T.toPill, springs.pop);
  const go = interpolate(frame, [FWD_T.toBuddy, FWD_T.toBuddy + FWD_T.toBuddyLen], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const dis = interpolate(frame, [FWD_T.dissolve, FWD_T.dissolve + FWD_T.dissolveLen], [0, 1], clamp);

  // Mail row: slides in at the top, then moves above Buddy's head and shrinks.
  const rowX = 110 + (1 - inn) * -1000;
  const rowY = 40 + go * 300 - dis * 40;
  const rowScale = 1 - go * 0.4 - dis * 0.1;
  const pillOpacity = pill * (1 - go);

  // Date chip springs out of the mail.
  const chip = pop(frame, fps, FWD_T.chip, springs.bouncy);
  const chipY = 400 - chip * 170;

  // Buddy looks up at the mail, then at the camera, happy.
  const look = frame < FWD_T.toBuddy ? { x: 0, y: -0.5 } : frame < FWD_T.happy ? { x: 0, y: -1 } : { x: 0, y: 0.2 };
  const hop = interpolate(frame, [FWD_T.chip, FWD_T.chip + 4, FWD_T.chip + 10], [1, 0.82, 1], clamp);
  const happy = frame >= FWD_T.happy + 3 && frame < FWD_T.happy + 22 ? 0.18 : blinkScale(frame, [FWD_T.happy]);

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.headline} color={p.white} delay={6} sizeFactor={0.8} />
      <Stage offsetY={0}>
        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={happy}
          look={look}
          squash={hop}
          style={{ position: "absolute", left: 540 - BUDDY / 2, top: B_FEET - BUDDY * BUDDY_RATIO }}
        />

        {/* Mail row */}
        <div
          style={{
            position: "absolute",
            left: rowX,
            top: rowY,
            width: ROW_W,
            transform: `scale(${rowScale})`,
            transformOrigin: "50% 50%",
            opacity: 1 - dis,
            filter: dis > 0.01 ? `blur(${dis * 14}px)` : undefined,
          }}
        >
          <MailRow sender={props.sender} subject={props.subject} time={props.time} width={ROW_W} />
        </div>

        {/* Forward-to pill */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 215,
            display: "flex",
            justifyContent: "center",
            opacity: pillOpacity,
            transform: `translateY(${(1 - pill) * 20}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "16px 34px",
              borderRadius: 40,
              background: p.blueMid,
              fontFamily: fonts.ui,
              fontSize: 34,
              color: p.white,
            }}
          >
            <svg width={34} height={34} viewBox="0 0 40 40">
              <path d="M6 20h24M20 10l10 10-10 10" fill="none" stroke={p.white} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {props.to}
          </div>
        </div>

        {/* Date chip */}
        {frame >= FWD_T.chip ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: chipY,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                padding: "20px 40px",
                borderRadius: 44,
                background: p.red,
                fontFamily: fonts.display,
                fontWeight: 500,
                fontSize: 50,
                letterSpacing: "-0.04em",
                color: p.ink,
                transform: `scale(${0.5 + 0.5 * chip})`,
                opacity: Math.min(1, chip * 2),
                boxShadow: "0 20px 50px rgba(0,20,120,0.3)",
              }}
            >
              {props.dueChip}
            </div>
          </div>
        ) : null}
      </Stage>
      <Subline text={props.subline} color={p.blueText} delay={FWD_T.subline} />
    </SceneBg>
  );
};
