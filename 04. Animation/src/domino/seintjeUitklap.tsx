import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { useLayout } from "../lib/layout";
import { fonts } from "../theme";
import { CalendarIcon } from "../zo-werkt-het/components/CalendarIcon";

// "Seintje-uitklap": a seintje banner drops in from the top, buzzes once,
// then unfolds until it fills the frame; the next scene is inside it.
// Plain CSS clip-path. New in this campaign (not a sheet sliding up, not an
// iris: it grows from a pill-shaped banner at the top).

type SeintjeUitklapProps = {
  width: number;
  height: number;
  title: string;
  when: string;
  iconDay: string;
  band: string;
  ink: string;
  card: string;
};

const ease = Easing.inOut(Easing.cubic);

const SeintjeUitklapPresentation: React.FC<TransitionPresentationComponentProps<SeintjeUitklapProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const L = useLayout();
  const { width: W, height: H, title, when, iconDay, band, ink, card } = passedProps;
  if (presentationDirection === "exiting") {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const p = presentationProgress;
  const bw = 700;
  const bh = 132;
  const restTop = L.safeTop + 20;
  // 1) drop in (0 → 0.3), 2) buzz (0.3 → 0.42), 3) unfold (0.42 → 1)
  const drop = interpolate(p, [0, 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });
  const tb = interpolate(p, [0.3, 0.42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const buzz = tb > 0 && tb < 1 ? Math.sin(tb * Math.PI * 4) * 7 * (1 - tb) : 0;
  const grow = interpolate(p, [0.42, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const top0 = -bh - 40 + (restTop + bh + 40) * drop;
  const left0 = (W - bw) / 2 + buzz;
  const top = top0 * (1 - grow);
  const left = left0 * (1 - grow);
  const right = W - (left0 + bw) * (1 - grow) - W * grow;
  const bottom = H - (top0 + bh) * (1 - grow) - H * grow;
  const r = (bh / 2) * (1 - grow);
  const clip = `inset(${top}px ${Math.max(0, right)}px ${Math.max(0, bottom)}px ${left}px round ${r}px)`;
  const cardFade = interpolate(p, [0.5, 0.78], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const textFade = interpolate(p, [0.42, 0.58], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      {/* Soft shadow under the banner while it is still a banner */}
      <div
        style={{
          position: "absolute",
          left: left0,
          top: top0 + 16,
          width: bw,
          height: bh,
          borderRadius: bh / 2,
          background: "rgba(1,30,140,0.16)",
          opacity: 1 - grow,
        }}
      />
      <AbsoluteFill style={{ clipPath: clip }}>
        {children}
        <AbsoluteFill style={{ background: card, opacity: cardFade }} />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: left0,
          top: top0,
          width: bw,
          height: bh,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 22,
          opacity: textFade,
          fontFamily: fonts.ui,
          fontSize: 42,
          color: ink,
          whiteSpace: "nowrap",
        }}
      >
        <CalendarIcon size={76} day={iconDay} band={band} ink={ink} />
        <span style={{ fontWeight: 650 }}>{title}</span>
        <span style={{ fontWeight: 450 }}>· {when}</span>
      </div>
    </AbsoluteFill>
  );
};

export const seintjeUitklap = (props: SeintjeUitklapProps): TransitionPresentation<SeintjeUitklapProps> => ({
  component: SeintjeUitklapPresentation,
  props,
});
