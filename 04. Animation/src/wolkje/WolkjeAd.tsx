import { springTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { cloudDrift } from "./cloudDrift";
import { type WolkjeProps, wolkjeFrames } from "./schema";
import { BlowScene } from "./scenes/BlowScene";
import { CtaScene } from "./scenes/CtaScene";
import { EnvelopeScene } from "./scenes/EnvelopeScene";
import { NotifyScene } from "./scenes/NotifyScene";

// Campagne "Rustig op tijd" · G3 "Het wolkje" (koud)
export const WolkjeAd: React.FC<WolkjeProps> = (props) => {
  const f = wolkjeFrames(props.timing);
  const { width, height } = useVideoConfig();
  const timing = springTiming({
    config: { damping: 200 },
    durationInFrames: f.transition,
    durationRestThreshold: 0.001,
  });
  const c = props.colors;

  return (
    <PaletteProvider colors={c}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: c.blue }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.shot} name="1+2 · Mail dicht, doorsturen">
              <EnvelopeScene hook={props.hook} forward={props.forward} cloudColor={c.cloud} forwardAt={f.forwardAt} />
            </TransitionSeries.Sequence>
            {/* A cloud bank drifts through and leaves the blue scene behind */}
            <TransitionSeries.Transition
              presentation={cloudDrift({ width, height, puff: c.softBlue, shade: "#ffffff" })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.agenda} name="3 · Buddy blaast het wolkje weg">
              <BlowScene props={props.agenda} bill={props.bill} cloudColor={c.cloud} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={cloudDrift({ width, height, reverse: true, puff: "#ffffff", shade: c.softBlue })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.notify} name="4 · Seintje met zonnetje">
              <NotifyScene props={props.notify} bill={props.bill} sunColor={c.alert} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={cloudDrift({ width, height, puff: "#ffffff", shade: c.softBlue })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="5 · CTA">
              <CtaScene props={props.cta} sunColor={c.alert} />
            </TransitionSeries.Sequence>
          </TransitionSeries>

          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};
