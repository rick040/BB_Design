import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { choiceAngle, DialStage } from "../DialStage";
import type { DraaiknopProps } from "../schema";

// Scene 2 (blue): Buddy drops onto the grip and turns the knob, one click per
// stop. The bell in the agenda moves earlier with every click.
export const TURN_T = {
  drop: 10, // Buddy drops onto the grip
  dropLen: 12,
  stops: [36, 72], // start of each turn
  turnLen: 12,
  happy: 96,
  blink: 110,
};

export const TurnScene: React.FC<{ props: DraaiknopProps }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const { dial, agenda } = props;
  const n = dial.choices.length;
  const seq = [dial.startIndex, ...dial.stops];

  // Angle and bell follow the turns
  let angle = choiceAngle(seq[0], n);
  let bell = dial.daysBefore[seq[0]] ?? 2;
  let active = seq[0];
  let activeIn = 1;
  let squash = 1;
  let swing = 0;
  dial.stops.forEach((stop, i) => {
    const s = TURN_T.stops[i] ?? TURN_T.stops[TURN_T.stops.length - 1] + 36 * (i - 1);
    const u = interpolate(frame, [s, s + TURN_T.turnLen], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    if (frame >= s) {
      const from = seq[i];
      angle = choiceAngle(from, n) + (choiceAngle(stop, n) - choiceAngle(from, n)) * u;
      bell = (dial.daysBefore[from] ?? 2) + ((dial.daysBefore[stop] ?? 2) - (dial.daysBefore[from] ?? 2)) * u;
      active = u > 0.5 ? stop : from;
      activeIn = u > 0.5 ? pop(frame, fps, s + TURN_T.turnLen, springs.pop) : 1 - u * 2;
    }
    const click = s + TURN_T.turnLen;
    const tc = frame - click;
    if (tc >= 0 && tc <= 8) squash = interpolate(tc, [0, 3, 8], [1, 0.84, 1], clamp);
    if (tc >= 0 && tc <= 24) swing = Math.sin(tc * 0.5) * 7 * (1 - tc / 24);
    if (frame >= s && frame < click) swing = -6 * Math.sin(Math.PI * u);
  });

  const drop = interpolate(frame, [TURN_T.drop, TURN_T.drop + TURN_T.dropLen], [260, 0], {
    ...clamp,
    easing: Easing.out(Easing.back(1.6)),
  });
  const landT = frame - (TURN_T.drop + TURN_T.dropLen);
  if (landT >= 0 && landT <= 8) squash = Math.min(squash, interpolate(landT, [0, 3, 8], [1, 0.8, 1], clamp));
  const appear = interpolate(frame, [TURN_T.drop, TURN_T.drop + 4], [0, 1], clamp);
  const lastClick = (TURN_T.stops[dial.stops.length - 1] ?? 72) + TURN_T.turnLen;
  const bellPulse = frame >= lastClick ? pop(frame, fps, lastClick, springs.pop) : 0;
  const happy = frame > TURN_T.happy && frame < TURN_T.happy + 14 ? 0.18 : blinkScale(frame, [TURN_T.blink]);

  return (
    <SceneBg color={p.blue}>
      {/* Same question, carried over from scene 1 (no re-pop). */}
      <Headline text={props.hook.headline} color={p.white} delay={-20} stagger={0} />
      <Stage>
        <DialStage
          dial={dial}
          agenda={agenda}
          angle={angle}
          active={active}
          activeIn={Math.max(0, Math.min(1, activeIn))}
          bellDays={bell}
          bellPulse={bellPulse}
          onBlue
          buddy={appear > 0 ? { size: 130, drop, squash, swing, blink: happy } : null}
        />
      </Stage>
    </SceneBg>
  );
};
