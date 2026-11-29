import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · G8 "Jongleren" (koud)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subline forces a line break.

const ballSchema = z.object({
  // Day of the month on the ball (big number).
  day: z.string(),
  // Row label in the agenda once the rack turns into an agenda.
  label: z.string(),
});

export const jonglerenSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  juggle: z.object({
    // Scene 1: two hands juggle five dates.
    headline: z.string(),
    // Scene 2: one more ball comes in, the rhythm stutters.
    headline2: z.string(),
  }),
  // The five balls in the air from frame 0.
  balls: z.array(ballSchema).length(5),
  // The sixth ball: the one date too many (yellow).
  extra: ballSchema,
  rack: z.object({
    headline: z.string(),
    subline: z.string(),
    // Header of the agenda the rack turns into.
    month: z.string(),
    // Small text on the agenda icon in the header.
    iconText: z.string(),
  }),
  cta: z.object({
    button: z.string(),
    subline: z.string(),
  }),
  colors: z.object({
    blue: zColor(),
    light: zColor(),
    softBlue: zColor(),
    bodyOnBlue: zColor(),
    // Accent colour: the sixth ball (yellow in this campaign: no red).
    alert: zColor(),
    // Second ball colour next to white and soft blue.
    teal: zColor(),
    // Flat hands (no skin tone).
    hand: zColor(),
  }),
  timing: z.object({
    // Scene 1+2 are one shot: juggling, one ball more, stutter, freeze.
    juggle: z.number().min(4.5).max(8),
    // Seconds into the juggle shot when the sixth ball comes in.
    extraAt: z.number().min(1.8).max(4),
    // Scene 3: Buddy catches the balls and lays them in the rack.
    rack: z.number().min(5).max(9),
    cta: z.number().min(2).max(5),
    // The ball zoom between the scenes.
    transition: z.number().min(0.5).max(1.2),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type JonglerenProps = z.infer<typeof jonglerenSchema>;
export type BallData = z.infer<typeof ballSchema>;

export const defaultJonglerenProps: JonglerenProps = {
  adSafeZone: true,
  juggle: {
    headline: "Alle datums\nin je hoofd houden.",
    headline2: "Tot er net\néén bij komt.",
  },
  balls: [
    { day: "12", label: "Zorg" },
    { day: "3", label: "Telefoon" },
    { day: "20", label: "Internet" },
    { day: "28", label: "Huur" },
    { day: "8", label: "Water" },
  ],
  extra: { day: "15", label: "Energie" },
  rack: {
    headline: "Leg ze neer.\nBuddy houdt ze vast.",
    subline: "Seintje op het moment\ndat jij kiest.",
    month: "Februari",
    iconText: "feb",
  },
  cta: {
    button: "Zo werkt het",
    subline: "Geen app · geen bankkoppeling",
  },
  colors: {
    blue: brand.blue,
    light: brand.light,
    softBlue: brand.blueSoft,
    bodyOnBlue: brand.blueText,
    alert: brand.yellow,
    teal: brand.teal,
    hand: brand.blueSoft,
  },
  timing: {
    juggle: 5.8,
    extraAt: 2.6,
    rack: 6.8,
    cta: 2.6,
    transition: 0.8,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const jonglerenFrames = (t: JonglerenProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    juggle: f(t.juggle),
    extraAt: f(t.extraAt),
    rack: f(t.rack),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const jonglerenTotal = (t: JonglerenProps["timing"]) => {
  const s = jonglerenFrames(t);
  return s.juggle + s.rack + s.cta - 2 * s.transition;
};
