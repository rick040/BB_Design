import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { bendAt } from "./road";
import { routeZoom } from "./routeZoom";
import { type NaviProps, naviFrames } from "./schema";
import { CtaScene } from "./scenes/CtaScene";
import { NavScene } from "./scenes/NavScene";
import { SeintjeScene } from "./scenes/SeintjeScene";

// Campagne "Rustig op tijd" · G1 "Jij rijdt, Buddy kijkt vooruit" (koud)
export const NaviAd: React.FC<NaviProps> = (props) => {
  const f = naviFrames(props.timing);
  // Linear timing with a soft in-out, so the dive through the bend is
  // visible over the whole transition (a spring front-loads it).
  const timing = linearTiming({ durationInFrames: f.transition, easing: Easing.inOut(Easing.sin) });
  const c = props.colors;
  // The zoom dives into the bend just ahead of the car marker, measured
  // halfway through the transition.
  const bend = bendAt(f.nav - Math.round(f.transition / 2));

  return (
    <PaletteProvider colors={c}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: c.blue }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.nav} name="1+2 · Navigatie: jij rijdt, Buddy kijkt vooruit">
              <NavScene props={props.nav} swapAt={f.swapAt} />
            </TransitionSeries.Sequence>
            {/* Route-zoom through the bend into the car */}
            <TransitionSeries.Transition
              presentation={routeZoom({ bend, dir: -1, edge: "#ffffff", route: c.softBlue })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.seintje} name="3 · Buddy wijst: seintje">
              <SeintjeScene props={props.seintje} />
            </TransitionSeries.Sequence>
            {/* Through the bend of the road in the windshield, to the destination */}
            <TransitionSeries.Transition
              presentation={routeZoom({ bend: [620, 160], dir: 1, edge: "#ffffff", route: c.softBlue })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="4 · Op tijd + CTA">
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
