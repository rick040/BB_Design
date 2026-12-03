import { springTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { type NiksKoppelenProps, niksKoppelenFrames } from "./schema";
import { AccessScene } from "./scenes/AccessScene";
import { CtaScene } from "./scenes/CtaScene";
import { ForwardScene } from "./scenes/ForwardScene";
import { zoomThrough } from "./zoomThrough";

// Campagne 2612 · W3 "Niks koppelen" (warm, privacybezwaar)
export const NiksKoppelenAd: React.FC<NiksKoppelenProps> = (props) => {
  const f = niksKoppelenFrames(props.timing);
  const timing = springTiming({
    config: { damping: 200 },
    durationInFrames: f.transition,
    durationRestThreshold: 0.001,
  });

  return (
    <PaletteProvider colors={props.colors}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: props.colors.light }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.access} name="1 · Bank of mailbox? Niet bij Buddy">
              <AccessScene props={props.access} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={zoomThrough({ grow: 0.25 })} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.forward} name="2 · Alleen wat jij doorstuurt">
              <ForwardScene props={props.forward} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="3 · CTA">
              <CtaScene button={props.cta.button} subline={props.cta.subline} />
            </TransitionSeries.Sequence>
          </TransitionSeries>

          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};
