import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Folder, FOLDER, type FolderColors, MAP_SMALL, OFFSET, useStageToScreen } from "./Folder";

// "Map-openklap" (and its mirror "map-dichtklap"): the transition happens IN
// the folder that is on screen. Opening: the cover of the closed folder swings
// open to the left and the inside of the folder unfolds into the whole next
// scene (the inside page grows from the folder to the full frame). Closing:
// the whole scene shrinks back into the folder, the cover swings shut over it
// and the closed folder fades away. The hinge turn is a real 3D turn of the
// cover only; the frame itself never turns (not a page turn, door or flip).

type FolderFlapProps = {
  mode: "open" | "close";
  colors: FolderColors;
  label: string | null;
};

const ease = Easing.inOut(Easing.cubic);
const c01 = { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease } as const;

const FolderFlapPresentation: React.FC<TransitionPresentationComponentProps<FolderFlapProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { mode, colors, label } = passedProps;
  const p = presentationProgress;
  const S = useStageToScreen(OFFSET.self);
  const tl = S.pt(MAP_SMALL.x, MAP_SMALL.y);
  const k = MAP_SMALL.scale * S.s;
  const pw = FOLDER.w * k;
  const ph = FOLDER.h * k;
  const radius = 20 * k;

  // The scene that "lives inside the folder" during this transition
  const inside = mode === "open" ? presentationDirection === "entering" : presentationDirection === "exiting";
  if (!inside) return <AbsoluteFill>{children}</AbsoluteFill>;

  // grow 0 = clip is the right panel of the folder, 1 = full frame
  const grow = mode === "open" ? interpolate(p, [0.38, 1], [0, 1], c01) : interpolate(p, [0, 0.5], [1, 0], c01);
  const open = mode === "open" ? interpolate(p, [0, 0.45], [0, 1], c01) : interpolate(p, [0.42, 0.78], [1, 0], c01);
  const fade = mode === "close" ? interpolate(p, [0.8, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;

  const top = tl.y * (1 - grow);
  const left = tl.x * (1 - grow);
  const right = (S.W - (tl.x + pw)) * (1 - grow);
  const bottom = (S.H - (tl.y + ph)) * (1 - grow);
  const r = radius * (1 - grow);
  const cx = tl.x + pw / 2;
  const cy = tl.y + ph / 2;

  return (
    <AbsoluteFill
      style={{
        zIndex: mode === "close" ? 2 : 1,
        opacity: 1 - fade,
        transform: `scale(${1 - 0.12 * fade})`,
        transformOrigin: `${cx}px ${cy}px`,
      }}
    >
      <AbsoluteFill style={{ clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round ${r}px)` }}>
        {children}
      </AbsoluteFill>
      {/* The cover, drawn exactly where the scenes draw theirs */}
      <Folder x={tl.x} y={tl.y} scale={k} open={open} c={colors} label={label} check={1} showBack={false} />
    </AbsoluteFill>
  );
};

export const folderFlap = (props: FolderFlapProps): TransitionPresentation<FolderFlapProps> => ({
  component: FolderFlapPresentation,
  props,
});
