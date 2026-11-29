import React from "react";
import { type CalculateMetadataFunction, Composition, Folder } from "remotion";
import { DeBrugAd } from "./DeBrugAd";
import { type DeBrugProps, deBrugSchema, deBrugTotal, defaultDeBrugProps, FPS } from "./schema";

// Campagne "Rustig op tijd" · C2 "De brug" (organisch, LinkedIn en presentatie).
// Reel 9:16, Feed 4:5 and Wide 16:9 (for a presentation).
const deBrugMetadata: CalculateMetadataFunction<DeBrugProps> = ({ props }) => ({
  durationInFrames: deBrugTotal(props.timing),
});

const FORMATS = [
  { id: "BB-C2DeBrug-Reel", width: 1080, height: 1920 },
  { id: "BB-C2DeBrug-Feed", width: 1080, height: 1350 },
  { id: "BB-C2DeBrug-Wide", width: 1920, height: 1080 },
] as const;

export const C2Compositions: React.FC = () => (
  <Folder name="Rustig-C2-DeBrug">
    {FORMATS.map((fm) => (
      <Composition
        key={fm.id}
        id={fm.id}
        component={DeBrugAd}
        schema={deBrugSchema}
        defaultProps={defaultDeBrugProps}
        calculateMetadata={deBrugMetadata}
        durationInFrames={deBrugTotal(defaultDeBrugProps.timing)}
        fps={FPS}
        width={fm.width}
        height={fm.height}
      />
    ))}
  </Folder>
);
