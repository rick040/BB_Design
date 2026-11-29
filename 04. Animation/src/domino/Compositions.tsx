import React from "react";
import { type CalculateMetadataFunction, Composition, Folder } from "remotion";
import { DominoAd } from "./DominoAd";
import { type DominoProps, defaultDominoProps, dominoSchema, dominoTotal, FPS } from "./schema";

// Campagne "Rustig op tijd" · G12 "Domino" (koud), Reel + Feed.
const dominoMetadata: CalculateMetadataFunction<DominoProps> = ({ props }) => ({
  durationInFrames: dominoTotal(props.timing),
});

export const G12Compositions: React.FC = () => (
  <Folder name="Rustig-G12-Domino">
    <Composition
      id="BB-G12Domino-Reel"
      component={DominoAd}
      schema={dominoSchema}
      defaultProps={defaultDominoProps}
      calculateMetadata={dominoMetadata}
      durationInFrames={dominoTotal(defaultDominoProps.timing)}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BB-G12Domino-Feed"
      component={DominoAd}
      schema={dominoSchema}
      defaultProps={defaultDominoProps}
      calculateMetadata={dominoMetadata}
      durationInFrames={dominoTotal(defaultDominoProps.timing)}
      fps={FPS}
      width={1080}
      height={1350}
    />
  </Folder>
);
