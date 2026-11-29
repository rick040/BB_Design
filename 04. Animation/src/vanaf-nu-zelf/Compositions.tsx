import React from "react";
import { type CalculateMetadataFunction, Composition, Folder } from "remotion";
import { VanafNuZelfAd } from "./VanafNuZelfAd";
import {
  defaultVanafNuZelfProps,
  FPS,
  type VanafNuZelfProps,
  vanafNuZelfSchema,
  vanafNuZelfTotal,
} from "./schema";

// Campagne "Rustig op tijd" · G11 "Vanaf nu zelf" (map "Afgerond", koud)
const vanafNuZelfMetadata: CalculateMetadataFunction<VanafNuZelfProps> = ({ props }) => ({
  durationInFrames: vanafNuZelfTotal(props.timing),
});

export const G11Compositions: React.FC = () => (
  <Folder name="Rustig-G11-VanafNuZelf">
    <Composition
      id="BB-G11VanafNuZelf-Reel"
      component={VanafNuZelfAd}
      schema={vanafNuZelfSchema}
      defaultProps={defaultVanafNuZelfProps}
      calculateMetadata={vanafNuZelfMetadata}
      durationInFrames={vanafNuZelfTotal(defaultVanafNuZelfProps.timing)}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BB-G11VanafNuZelf-Feed"
      component={VanafNuZelfAd}
      schema={vanafNuZelfSchema}
      defaultProps={defaultVanafNuZelfProps}
      calculateMetadata={vanafNuZelfMetadata}
      durationInFrames={vanafNuZelfTotal(defaultVanafNuZelfProps.timing)}
      fps={FPS}
      width={1080}
      height={1350}
    />
  </Folder>
);
