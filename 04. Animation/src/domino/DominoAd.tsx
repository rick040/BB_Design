import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import { brand } from "../theme";
import { type DominoProps, dominoFrames } from "./schema";
import { CatchScene } from "./scenes/CatchScene";
import { FallScene } from "./scenes/FallScene";
import { seintjeUitklap } from "./seintjeUitklap";

// Campagne "Rustig op tijd" · G12 "Domino" (koud)
export const DominoAd: React.FC<DominoProps> = (props) => {
  const f = dominoFrames(props.timing);
  const { width, height } = useVideoConfig();
  const c = props.colors;

  return (
    <PaletteProvider colors={c}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: c.light }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.fall} name="1+2 · De eerste steen valt">
              <FallScene stones={props.stones} props={props.fall} fallAt={f.fallAt} />
            </TransitionSeries.Sequence>
            {/* The seintje drops in as a banner and unfolds into the blue scene */}
            <TransitionSeries.Transition
              presentation={seintjeUitklap({
                width,
                height,
                title: props.catch.seintjeTitle,
                when: props.catch.seintjeWhen,
                iconDay: props.catch.iconDay,
                band: c.blue,
                ink: brand.ink,
                card: brand.white,
              })}
              timing={linearTiming({ durationInFrames: f.transition })}
            />
            <TransitionSeries.Sequence durationInFrames={f.catch} name="3+4 · Buddy vangt, jij betaalt, CTA">
              <CatchScene stones={props.stones} props={props.catch} cta={props.cta} ctaAt={f.ctaAt} />
            </TransitionSeries.Sequence>
          </TransitionSeries>

          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};
