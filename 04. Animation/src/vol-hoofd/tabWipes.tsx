import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";

// Two CSS transitions built on a browser tab:
// - tabOpen: the new scene opens out of a small tab shape at the top, like
//   clicking a tab that grows to fill the screen.
// - tabClose: the old scene folds up into a tab at the top and closes,
//   revealing the next scene underneath.
type TabProps = { width: number; height: number; tabY: number };

const tabInset = (w: number, h: number, tabY: number, p: number) => {
  // p = 0: a tab of 260 × 70 centred at tabY; p = 1: full frame.
  const tw = 260;
  const th = 70;
  const top = tabY * (1 - p);
  const bottom = (h - tabY - th) * (1 - p);
  const side = ((w - tw) / 2) * (1 - p);
  const r = 26 * (1 - p);
  return `inset(${top}px ${side}px ${bottom}px ${side}px round ${r}px)`;
};

const OpenPresentation: React.FC<TransitionPresentationComponentProps<TabProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const p = presentationProgress;
  const { width, height, tabY } = passedProps;
  if (presentationDirection === "entering") {
    return <AbsoluteFill style={{ clipPath: tabInset(width, height, tabY, p) }}>{children}</AbsoluteFill>;
  }
  return <AbsoluteFill style={{ filter: `brightness(${1 - 0.08 * p})` }}>{children}</AbsoluteFill>;
};

const ClosePresentation: React.FC<TransitionPresentationComponentProps<TabProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const p = presentationProgress;
  const { width, height, tabY } = passedProps;
  if (presentationDirection === "exiting") {
    // Folds into a tab, then the tab shrinks away to nothing.
    const fold = Math.min(1, p / 0.75);
    const gone = Math.max(0, (p - 0.75) / 0.25);
    return (
      <AbsoluteFill
        style={{
          clipPath: tabInset(width, height, tabY, 1 - fold),
          transform: `scale(${1 - gone})`,
          transformOrigin: `50% ${tabY + 35}px`,
          zIndex: 2,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }
  return <AbsoluteFill>{children}</AbsoluteFill>;
};

export const tabOpen = (props: TabProps): TransitionPresentation<TabProps> => ({
  component: OpenPresentation,
  props,
});

export const tabClose = (props: TabProps): TransitionPresentation<TabProps> => ({
  component: ClosePresentation,
  props,
});
