import { springTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import React from "react";
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { planeWipe } from "./planeWipe";
import { type VliegtuigjeProps, vliegtuigjeFrames } from "./schema";
import { CatchScene } from "./scenes/CatchScene";
import { CtaScene } from "./scenes/CtaScene";
import { NotifyScene } from "./scenes/NotifyScene";
import { PhoneScene } from "./scenes/PhoneScene";

// Campagne "Rustig op tijd" · G10 "Papieren vliegtuigje" (warm)
export const VliegtuigjeAd: React.FC<VliegtuigjeProps> = (props) => {
  const f = vliegtuigjeFrames(props.timing);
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
            <TransitionSeries.Sequence durationInFrames={f.phone} name="1+2 · Rekening en doorsturen">
              <PhoneScene bill={props.bill} mail={props.mail} forward={props.forward} forwardAt={f.forwardAt} />
            </TransitionSeries.Sequence>
            {/* A paper plane flies across and pulls the blue scene in */}
            <TransitionSeries.Transition
              presentation={planeWipe({ width, height, reverse: true, paper: "#ffffff", shade: c.softBlue, trail: c.softBlue })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.agenda} name="3 · Buddy vangt, in je agenda">
              <CatchScene props={props.agenda} bill={props.bill} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={fade()} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.notify} name="4 · Seintje">
              <NotifyScene props={props.notify} bill={props.bill} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={planeWipe({ width, height, paper: "#ffffff", shade: c.softBlue, trail: "#ffffff" })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="5 · CTA">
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
