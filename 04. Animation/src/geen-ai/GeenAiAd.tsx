import { springTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { ruleWipe } from "./ruleWipe";
import { type GeenAiProps, geenAiFrames } from "./schema";
import { CtaScene } from "./scenes/CtaScene";
import { HookScene } from "./scenes/HookScene";
import { MakerScene } from "./scenes/MakerScene";
import { RulesScene } from "./scenes/RulesScene";

// Campagne 2612 · W2b "Geen AI" (warm, vertrouwen)
export const GeenAiAd: React.FC<GeenAiProps> = (props) => {
  const f = geenAiFrames(props.timing);
  const { height } = useVideoConfig();
  const timing = springTiming({
    config: { damping: 200 },
    durationInFrames: f.transition,
    durationRestThreshold: 0.001,
  });
  const down = ruleWipe({ direction: "down", size: height, color: props.colors.alert, thickness: 16 });
  const up = ruleWipe({ direction: "up", size: height, color: props.colors.alert, thickness: 16 });

  return (
    <PaletteProvider colors={props.colors}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: props.colors.light }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.hook} name="1 · Hook: AI leest mee?">
              <HookScene props={props.hook} bill={props.bill} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={down} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.rules} name="2 · Vaste regels">
              <RulesScene props={props.rules} bill={props.bill} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={up} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.maker} name="3 · Nederlands bedrijf">
              <MakerScene props={props.maker} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={down} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="4 · CTA">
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
