import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { choiceAngle, DialStage } from "../DialStage";
import type { DraaiknopProps } from "../schema";

// Scene 1 (light): the knob stands on "2 dagen"; the seintje sits two days
// before the due date. The question is on frame 0.
export const HOOK_T = {
  pulse: 30, // the active choice and the bell pulse once
  nudge: 48, // the knob trembles a few degrees, as if it wants to turn
  nudgeLen: 18,
};

export const HookScene: React.FC<{ props: DraaiknopProps }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const { dial, agenda } = props;
  const n = dial.choices.length;
  const start = dial.startIndex;
  const pulse = pop(frame, fps, HOOK_T.pulse, springs.pop);
  const t = frame - HOOK_T.nudge;
  const nudge = t >= 0 && t <= HOOK_T.nudgeLen ? Math.sin((t / HOOK_T.nudgeLen) * Math.PI * 2) * 5 * (1 - t / HOOK_T.nudgeLen) : 0;

  return (
    <SceneBg color={p.light}>
      <Headline text={props.hook.headline} color={p.blue} delay={-24} stagger={3} />
      <Stage>
        <DialStage
          dial={dial}
          agenda={agenda}
          angle={choiceAngle(start, n) + nudge}
          active={start}
          activeIn={1}
          bellDays={dial.daysBefore[start] ?? 2}
          bellPulse={frame >= HOOK_T.pulse ? pulse : 0}
          onBlue={false}
        />
      </Stage>
    </SceneBg>
  );
};
