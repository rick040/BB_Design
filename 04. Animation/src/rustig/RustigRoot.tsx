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

import { DraaiknopAd } from "../draaiknop/DraaiknopAd";
import { type DraaiknopProps, defaultDraaiknopProps, draaiknopSchema, draaiknopTotal } from "../draaiknop/schema";

import { VerjaardagAd } from "../verjaardagskalender/VerjaardagAd";
import { defaultVerjaardagProps, type VerjaardagProps, verjaardagSchema, verjaardagTotal } from "../verjaardagskalender/schema";

import { PortemonneeAd } from "../portemonnee/PortemonneeAd";
import { defaultPortemonneeProps, type PortemonneeProps, portemonneeSchema, portemonneeTotal } from "../portemonnee/schema";

// Campagne "Rustig op tijd" (PM-151). One Folder per video, Reel + Feed.

const vliegtuigjeMetadata: CalculateMetadataFunction<VliegtuigjeProps> = ({ props }) => ({
  durationInFrames: vliegtuigjeTotal(props.timing),
});

const draaiknopMetadata: CalculateMetadataFunction<DraaiknopProps> = ({ props }) => ({
  durationInFrames: draaiknopTotal(props.timing),
});

const verjaardagMetadata: CalculateMetadataFunction<VerjaardagProps> = ({ props }) => ({
  durationInFrames: verjaardagTotal(props.timing),
});

const portemonneeMetadata: CalculateMetadataFunction<PortemonneeProps> = ({ props }) => ({
  durationInFrames: portemonneeTotal(props.timing),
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
    {/* G2 · Zo vroeg als jij wilt (warm) */}
    <Folder name="Rustig-G2-Draaiknop">
      <Composition
        id="BB-G2Draaiknop-Reel"
        component={DraaiknopAd}
        schema={draaiknopSchema}
        defaultProps={defaultDraaiknopProps}
        calculateMetadata={draaiknopMetadata}
        durationInFrames={draaiknopTotal(defaultDraaiknopProps.timing)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="BB-G2Draaiknop-Feed"
        component={DraaiknopAd}
        schema={draaiknopSchema}
        defaultProps={defaultDraaiknopProps}
        calculateMetadata={draaiknopMetadata}
        durationInFrames={draaiknopTotal(defaultDraaiknopProps.timing)}
        fps={FPS}
        width={1080}
        height={1350}
      />
    </Folder>
    {/* G7 · De verjaardagskalender (koud) */}
    <Folder name="Rustig-G7-Verjaardagskalender">
      <Composition
        id="BB-G7Verjaardag-Reel"
        component={VerjaardagAd}
        schema={verjaardagSchema}
        defaultProps={defaultVerjaardagProps}
        calculateMetadata={verjaardagMetadata}
        durationInFrames={verjaardagTotal(defaultVerjaardagProps.timing)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="BB-G7Verjaardag-Feed"
        component={VerjaardagAd}
        schema={verjaardagSchema}
        defaultProps={defaultVerjaardagProps}
        calculateMetadata={verjaardagMetadata}
        durationInFrames={verjaardagTotal(defaultVerjaardagProps.timing)}
        fps={FPS}
        width={1080}
        height={1350}
      />
    </Folder>
    {/* G5 · Je portemonnee blijft dicht (koud) */}
    <Folder name="Rustig-G5-Portemonnee">
      <Composition
        id="BB-G5Portemonnee-Reel"
        component={PortemonneeAd}
        schema={portemonneeSchema}
        defaultProps={defaultPortemonneeProps}
        calculateMetadata={portemonneeMetadata}
        durationInFrames={portemonneeTotal(defaultPortemonneeProps.timing)}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="BB-G5Portemonnee-Feed"
        component={PortemonneeAd}
        schema={portemonneeSchema}
        defaultProps={defaultPortemonneeProps}
        calculateMetadata={portemonneeMetadata}
        durationInFrames={portemonneeTotal(defaultPortemonneeProps.timing)}
        fps={FPS}
        width={1080}
        height={1350}
      />
    </Folder>
  </>
);
