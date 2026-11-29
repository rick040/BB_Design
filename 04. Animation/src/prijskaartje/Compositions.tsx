import React from "react";
import { type CalculateMetadataFunction, Composition, Folder } from "remotion";
import { PrijskaartjeAd } from "./PrijskaartjeAd";
import {
  defaultPrijskaartjeProps,
  FPS,
  type PrijskaartjeProps,
  prijskaartjeSchema,
  prijskaartjeTotal,
} from "./schema";

// Campagne "Rustig op tijd" · G4 "Gewoon duidelijk" (prijskaartje, warm)
const prijskaartjeMetadata: CalculateMetadataFunction<PrijskaartjeProps> = ({ props }) => ({
  durationInFrames: prijskaartjeTotal(props.timing),
});

export const G4Compositions: React.FC = () => (
  <Folder name="Rustig-G4-Prijskaartje">
    <Composition
      id="BB-G4Prijskaartje-Reel"
      component={PrijskaartjeAd}
      schema={prijskaartjeSchema}
      defaultProps={defaultPrijskaartjeProps}
      calculateMetadata={prijskaartjeMetadata}
      durationInFrames={prijskaartjeTotal(defaultPrijskaartjeProps.timing)}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BB-G4Prijskaartje-Feed"
      component={PrijskaartjeAd}
      schema={prijskaartjeSchema}
      defaultProps={defaultPrijskaartjeProps}
      calculateMetadata={prijskaartjeMetadata}
      durationInFrames={prijskaartjeTotal(defaultPrijskaartjeProps.timing)}
      fps={FPS}
      width={1080}
      height={1350}
    />
  </Folder>
);
