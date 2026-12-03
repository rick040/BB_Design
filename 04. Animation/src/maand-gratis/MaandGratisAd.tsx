import { springTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { STAGE_H, AdSafeZoneProvider, useLayout } from "../lib/layout";
import { PaletteProvider, usePalette } from "../lib/palette";
import { Subline } from "../components/Text";
import "../theme";
import { KNOT } from "./components/Gift";
import { BonScene } from "./scenes/BonScene";
import { CtaScene } from "./scenes/CtaScene";
import { HookScene } from "./scenes/HookScene";
import { MaandScene } from "./scenes/MaandScene";
import { type MaandGratisProps, type MaandGratisStaticProps, maandGratisFrames } from "./schema";
import { afscheuren, lintKruis } from "./wipes";

const HOOK_OFFSET = -16; // must match <Stage offsetY> in HookScene

const Series: React.FC<MaandGratisProps> = (props) => {
  const f = maandGratisFrames(props.timing);
  const { width, height } = useVideoConfig();
  const L = useLayout();
  const p = usePalette();
  const timing = springTiming({ config: { damping: 200 }, durationInFrames: f.transition, durationRestThreshold: 0.001 });
  // The first cross opens exactly where the ribbon crosses on the gift.
  const knotY = L.stageCenterY + (KNOT.y - STAGE_H / 2 + HOOK_OFFSET) * L.stageScale;
  const band = 34 * L.stageScale;
  const open = lintKruis({ width, height, cx: width / 2, cy: knotY, band, ribbon: p.red });
  const close = lintKruis({ width, height, cx: width / 2, cy: height / 2, band: 6, ribbon: p.red });
  const tear = afscheuren({ width, height });
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={f.hook} name="1 · Een maand cadeau">
        <HookScene props={props.hook} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={open} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={f.maand} name="2 · De maand loopt">
        <MaandScene props={props.maand} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={tear} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={f.bon} name="3 · De bon">
        <BonScene props={props.bon} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={close} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={f.cta} name="4 · CTA">
        <CtaScene props={props.cta} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};

// Campagne 2612 · M1 "Een maand op ons" (aanbod: eerste maand gratis)
export const MaandGratisAd: React.FC<MaandGratisProps> = (props) => (
  <PaletteProvider colors={props.colors}>
    <AdSafeZoneProvider enabled={props.adSafeZone}>
      <AbsoluteFill style={{ background: props.colors.light }}>
        <Series {...props} />
        {props.voiceOver ? <Audio src={staticFile(props.voiceOver)} volume={props.voiceVolume} /> : null}
        {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
        {props.showSafeZones ? <SafeZones /> : null}
      </AbsoluteFill>
    </AdSafeZoneProvider>
  </PaletteProvider>
);

const StaticInner: React.FC<MaandGratisStaticProps> = (props) => {
  const p = usePalette();
  if (props.variant === "cadeau") {
    return (
      <HookScene props={{ ...props.hook, headline: props.staticHeadline, subline: props.staticSubline }} settled />
    );
  }
  return (
    <>
      <BonScene props={{ ...props.bon, headline: props.staticHeadline }} settled />
      {props.staticSubline ? <Subline text={props.staticSubline} color={p.blue} delay={-30} /> : null}
    </>
  );
};

// Static image ads: "cadeau" (the wrapped month) and "bon" (€0,00). The
// compositions are STATIC_FRAMES long so every pop-in has settled; export the
// last frame (npm run still:maand-gratis:statics).
export const MaandGratisStatic: React.FC<MaandGratisStaticProps> = (props) => (
  <PaletteProvider colors={props.colors}>
    <AdSafeZoneProvider enabled={props.adSafeZone}>
      <AbsoluteFill style={{ background: props.colors.light }}>
        <StaticInner {...props} />
        {props.showSafeZones ? <SafeZones /> : null}
      </AbsoluteFill>
    </AdSafeZoneProvider>
  </PaletteProvider>
);

