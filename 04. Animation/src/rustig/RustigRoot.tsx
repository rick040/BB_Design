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

import { G1Compositions } from "../navi-seintje/Compositions";
import { G3Compositions } from "../wolkje/Compositions";
import { G9Compositions } from "../zacht-seintje/Compositions";
import { G12Compositions } from "../domino/Compositions";
import { G4Compositions } from "../prijskaartje/Compositions";
import { G6Compositions } from "../plantje/Compositions";
import { G8Compositions } from "../jongleren/Compositions";
import { G11Compositions } from "../vanaf-nu-zelf/Compositions";
import { C1Compositions } from "../samen-instellen/Compositions";
import { C2Compositions } from "../de-brug/Compositions";
import { C3Compositions } from "../demo-organisaties/Compositions";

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
    {/* Batch B, C en D: elke video registreert zichzelf in src/<slug>/Compositions.tsx */}
    <G1Compositions />
    <G3Compositions />
    <G9Compositions />
    <G12Compositions />
    <G4Compositions />
    <G6Compositions />
    <G8Compositions />
    <G11Compositions />
    <C1Compositions />
    <C2Compositions />
    <C3Compositions />
  </>
);
