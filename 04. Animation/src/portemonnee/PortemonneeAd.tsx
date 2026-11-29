import { springTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { coinRoll } from "./coinRoll";
import { type PortemonneeProps, portemonneeFrames } from "./schema";
import { CtaScene } from "./scenes/CtaScene";
import { MailScene } from "./scenes/MailScene";
import { WalletScene } from "./scenes/WalletScene";

// Campagne "Rustig op tijd" · G5 "Je portemonnee blijft dicht" (koud)
export const PortemonneeAd: React.FC<PortemonneeProps> = (props) => {
  const f = portemonneeFrames(props.timing);
  const { width, height } = useVideoConfig();
  const timing = springTiming({ config: { damping: 200 }, durationInFrames: f.transition, durationRestThreshold: 0.001 });
  const c = props.colors;

  return (
    <PaletteProvider colors={c}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: c.blue }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.wallet} name="1+2 · Portemonnee dicht">
              <WalletScene props={props.wallet} knockAt={f.knockAt} />
            </TransitionSeries.Sequence>
            {/* A coin rolls in and opens the next scene behind it */}
            <TransitionSeries.Transition presentation={coinRoll({ width, height, coin: c.alert, rim: "#e0a800" })} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.mail} name="3 · Alleen de doorgestuurde rekening">
              <MailScene props={props.mail} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={coinRoll({ width, height, reverse: true, coin: c.alert, rim: "#e0a800" })} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="4 · CTA">
              <CtaScene props={props.cta} />
            </TransitionSeries.Sequence>
          </TransitionSeries>
          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};
