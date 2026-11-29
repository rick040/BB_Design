import React from "react";
import { type CalculateMetadataFunction, Composition, Folder } from "remotion";
import { PlantjeAd } from "./PlantjeAd";
import { defaultPlantjeProps, FPS, type PlantjeProps, plantjeSchema, plantjeTotal } from "./schema";

// Campagne "Rustig op tijd" · G6 "Het plantje" (organisch, ook koud te testen). Reel 9:16 + Feed 4:5.
const plantjeMetadata: CalculateMetadataFunction<PlantjeProps> = ({ props }) => ({
  durationInFrames: plantjeTotal(props.timing),
});

export const G6Compositions: React.FC = () => (
  <Folder name="Rustig-G6-Plantje">
    <Composition
      id="BB-G6Plantje-Reel"
      component={PlantjeAd}
      schema={plantjeSchema}
      defaultProps={defaultPlantjeProps}
      calculateMetadata={plantjeMetadata}
      durationInFrames={plantjeTotal(defaultPlantjeProps.timing)}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BB-G6Plantje-Feed"
      component={PlantjeAd}
      schema={plantjeSchema}
      defaultProps={defaultPlantjeProps}
      calculateMetadata={plantjeMetadata}
      durationInFrames={plantjeTotal(defaultPlantjeProps.timing)}
      fps={FPS}
      width={1080}
      height={1350}
    />
  </Folder>
);
