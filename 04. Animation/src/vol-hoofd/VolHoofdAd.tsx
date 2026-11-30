import { springTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider, useLayout } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { CtaScene } from "./scenes/CtaScene";
import { ForwardScene } from "./scenes/ForwardScene";
import { HookScene } from "./scenes/HookScene";
import { MinderScene } from "./scenes/MinderScene";
import { VolScene } from "./scenes/VolScene";
import { type VolHoofdProps, volHoofdFrames } from "./schema";
import { tabClose, tabOpen } from "./tabWipes";

const Series: React.FC<VolHoofdProps> = (props) => {
  const f = volHoofdFrames(props.timing);
  const { width, height } = useVideoConfig();
  const L = useLayout();
  const timing = springTiming({ config: { damping: 200 }, durationInFrames: f.transition, durationRestThreshold: 0.001 });
  // The tab shape sits just above the headline.
  const tab = { width, height, tabY: Math.max(20, L.safeTop - 110) };
  const open = tabOpen(tab);
  const close = tabClose(tab);
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={f.hook} name="1 · Twintig tabbladen">
        <HookScene props={props.hook} tabs={props.tabs} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={open} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={f.vol} name="2 · Niet slordig, gewoon vol">
        <VolScene props={props.vol} tabs={props.tabs} bill={props.bill} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={open} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={f.forward} name="3 · Doorsturen, in je agenda">
        <ForwardScene props={props.forward} bill={props.bill} tabLabel={props.tabs.bill} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={close} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={f.minder} name="4 · Eén tabblad minder">
        <MinderScene props={props.minder} tabs={props.tabs} bill={props.bill} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={open} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={f.cta} name="5 · CTA">
        <CtaScene props={props.cta} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};

// Campagne 2701 · A1 "Vol hoofd" (koud)
export const VolHoofdAd: React.FC<VolHoofdProps> = (props) => (
  <PaletteProvider colors={props.colors}>
    <AdSafeZoneProvider enabled={props.adSafeZone}>
      <AbsoluteFill style={{ background: props.colors.light }}>
        <Series {...props} />
        {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
        {props.showSafeZones ? <SafeZones /> : null}
      </AbsoluteFill>
    </AdSafeZoneProvider>
  </PaletteProvider>
);
