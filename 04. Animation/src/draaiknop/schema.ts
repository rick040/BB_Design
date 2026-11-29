import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · G2 "Zo vroeg als jij wilt" (warm, draaiknop)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subline forces a line break.

export const draaiknopSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  hook: z.object({
    headline: z.string(),
  }),
  dial: z.object({
    // The choices on the scale, left to right. Set exactly the moments the
    // Buddy pakket offers (open check: see CONCEPT-G2.md).
    choices: z.array(z.string()).min(2).max(5),
    // Index of the choice at the start, and the stops Buddy turns to.
    startIndex: z.number().int().min(0).max(4),
    stops: z.array(z.number().int().min(0).max(4)).min(1).max(3),
    // How many days before the due date each choice puts the seintje
    // (same order as choices; used to move the bell in the agenda).
    daysBefore: z.array(z.number().int().min(0).max(30)),
  }),
  agenda: z.object({
    month: z.string(),
    weekdays: z.array(z.string()).length(7),
    // Day number of the first Monday shown, and how many days that month had
    // before it rolls over (for the grid of three weeks).
    firstDay: z.number().int().min(1).max(31),
    prevMonthDays: z.number().int().min(28).max(31),
    dueDay: z.number().int().min(1).max(31),
    dueLabel: z.string(),
    bellLabel: z.string(),
  }),
  notify: z.object({
    headline: z.string(),
    date: z.string(),
    clock: z.string(),
    appName: z.string(),
    time: z.string(),
    line1: z.string(),
    line2: z.string(),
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
    // Accent colour (yellow in this campaign: no red).
    alert: zColor(),
  }),
  timing: z.object({
    hook: z.number().min(2).max(6),
    turn: z.number().min(3).max(8),
    notify: z.number().min(2.4).max(6),
    cta: z.number().min(2).max(6),
    transition: z.number().min(0.3).max(1),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type DraaiknopProps = z.infer<typeof draaiknopSchema>;

export const defaultDraaiknopProps: DraaiknopProps = {
  adSafeZone: true,
  hook: {
    headline: "Hoe vroeg wil\njij het weten?",
  },
  dial: {
    choices: ["2 dagen", "1 week", "2 weken", "zelf kiezen"],
    startIndex: 0,
    stops: [1, 2],
    daysBefore: [2, 7, 14, 10],
  },
  agenda: {
    month: "december",
    weekdays: ["ma", "di", "wo", "do", "vr", "za", "zo"],
    firstDay: 30,
    prevMonthDays: 30,
    dueDay: 18,
    dueLabel: "Vervalt",
    bellLabel: "Seintje",
  },
  notify: {
    headline: "Jij kiest. Buddy zet\nhet in je agenda.",
    date: "vrijdag 4 december",
    clock: "09:41",
    appName: "Agenda",
    time: "nu",
    line1: "Zorgverzekeraar · over 14 dagen",
    line2: "Betaal €148,95 · vr 18 dec",
  },
  cta: {
    button: "Start met Buddy",
    subline: "Geen app · geen bankkoppeling",
  },
  colors: {
    blue: brand.blue,
    light: brand.light,
    softBlue: brand.blueSoft,
    bodyOnBlue: brand.blueText,
    alert: brand.yellow,
  },
  timing: {
    hook: 2.8,
    turn: 4.0,
    notify: 3.4,
    cta: 2.8,
    transition: 0.4,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const draaiknopFrames = (t: DraaiknopProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    hook: f(t.hook),
    turn: f(t.turn),
    notify: f(t.notify),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const draaiknopTotal = (t: DraaiknopProps["timing"]) => {
  const s = draaiknopFrames(t);
  return s.hook + s.turn + s.notify + s.cta - 3 * s.transition;
};

/** Knob centre and radius on the 1080 × 900 stage (also used by the wipe). */
export const KNOB = { x: 540, y: 290, r: 175 };
