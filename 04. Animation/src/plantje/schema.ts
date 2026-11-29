import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · G6 "Het plantje" (organisch, ook koud te testen)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline forces a line break.

export const plantjeSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  hook: z.object({
    headline: z.string(),
  }),
  calendar: z.object({
    // The months the wall calendar runs through in scene 2 (one leaf each).
    months: z.array(z.string()).min(1).max(4),
    // Weekday of the 1st for each month (0 = Monday) and the number of days.
    firstWeekday: z.array(z.number().int().min(0).max(6)),
    days: z.array(z.number().int().min(28).max(31)),
    // The circled day (the day the bill is due).
    payDay: z.number().int().min(1).max(28),
    // Month on the wall in scene 3: some time has passed.
    laterMonth: z.string(),
    laterFirstWeekday: z.number().int().min(0).max(6),
    laterDays: z.number().int().min(28).max(31),
    // The little chip next to the bell, and the word the hand ticks off.
    seintje: z.string(),
    paid: z.string(),
  }),
  grow: z.object({
    headline: z.string(),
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
    // Accent colour: bell, watering can, sunlight (yellow: no red in this campaign).
    alert: zColor(),
    leaf: zColor(),
    leafDark: zColor(),
    soil: zColor(),
  }),
  timing: z.object({
    // Scene 1+2 are one continuous shot at the window sill.
    shot: z.number().min(5).max(10),
    // Seconds into the shot when the first month's bell rings.
    firstMonthAt: z.number().min(1).max(4),
    // Seconds per month in scene 2 (bell, tap, leaf, page goes).
    monthEvery: z.number().min(1.2).max(2.4),
    grow: z.number().min(3).max(7),
    cta: z.number().min(2).max(6),
    transition: z.number().min(0.3).max(1),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type PlantjeProps = z.infer<typeof plantjeSchema>;

export const defaultPlantjeProps: PlantjeProps = {
  adSafeZone: true,
  hook: {
    headline: "Rust komt niet\nin één dag.",
  },
  calendar: {
    // 2027: 1 jan is a Friday, 1 feb and 1 mrt a Monday, 1 jun a Tuesday.
    months: ["januari", "februari", "maart"],
    firstWeekday: [4, 0, 0],
    days: [31, 28, 31],
    payDay: 28,
    laterMonth: "juni",
    laterFirstWeekday: 1,
    laterDays: 30,
    seintje: "Seintje",
    paid: "betaald",
  },
  grow: {
    headline: "Seintje. Betalen.\nWeer een maand.",
  },
  cta: {
    button: "Begin met één rekening",
    subline: "Geen app · geen bankkoppeling",
  },
  colors: {
    blue: brand.blue,
    light: brand.light,
    softBlue: brand.blueSoft,
    bodyOnBlue: brand.blueText,
    alert: brand.yellow,
    leaf: brand.teal,
    leafDark: "#1f9aa6",
    soil: "#6b5a4e",
  },
  timing: {
    shot: 7.6,
    firstMonthAt: 2.0,
    monthEvery: 1.4,
    grow: 4.4,
    cta: 3.4,
    transition: 0.7,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const plantjeFrames = (t: PlantjeProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    shot: f(t.shot),
    firstMonthAt: f(t.firstMonthAt),
    monthEvery: f(t.monthEvery),
    grow: f(t.grow),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const plantjeTotal = (t: PlantjeProps["timing"]) => {
  const s = plantjeFrames(t);
  return s.shot + s.grow + s.cta - 2 * s.transition;
};
