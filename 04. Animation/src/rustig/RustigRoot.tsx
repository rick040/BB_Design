import React from "react";
import { type CalculateMetadataFunction, Composition, Folder } from "remotion";
import { VliegtuigjeAd } from "../vliegtuigje/VliegtuigjeAd";
import {
  defaultVliegtuigjeProps,
  FPS,
  type VliegtuigjeProps,
  vliegtuigjeSchema,
  vliegtuigjeTotal,
} from "../vliegtuigje/schema";

// Campagne "Rustig op tijd" (PM-151). One Folder per video, Reel + Feed.

const vliegtuigjeMetadata: CalculateMetadataFunction<VliegtuigjeProps> = ({ props }) => ({
  durationInFrames: vliegtuigjeTotal(props.timing),
});

export const RustigCompositions: React.FC = () => (
  <>
    {/* G10 · Papieren vliegtuigje (warm) */}
    <Folder name="Rustig-G10-Vliegtuigje">
      <Composition
        id="BB-G10Vliegtuigje-Reel"
        component={VliegtuigjeAd}
        schema={vliegtuigjeSchema}
        defaultProps={defaultVliegtuigjeProps}
        calculateMetadata={vliegtuigjeMetadata}
        durationInFrames={vliegtuigjeTotal(defaultVliegtuigjeProps.timing)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="BB-G10Vliegtuigje-Feed"
        component={VliegtuigjeAd}
        schema={vliegtuigjeSchema}
        defaultProps={defaultVliegtuigjeProps}
        calculateMetadata={vliegtuigjeMetadata}
        durationInFrames={vliegtuigjeTotal(defaultVliegtuigjeProps.timing)}
        fps={FPS}
        width={1080}
        height={1350}
      />
    </Folder>
  </>
);
