import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · G3 "Het wolkje" (koud)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline forces a line break.

export const wolkjeSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  bill: z.object({
    amount: z.string(),
    due: z.string(),
    // Day of the month of the due date (agenda icon).
    dueDay: z.number().int().min(1).max(31),
  }),
  hook: z.object({
    headline: z.string(),
  }),
  forward: z.object({
    headline: z.string(),
    button: z.string(),
    sent: z.string(),
  }),
  agenda: z.object({
    headline: z.string(),
    eventTitle: z.string(),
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
    // Accent colour: the little sun (yellow in this campaign: no red).
    alert: zColor(),
    // The rain cloud. Dark is allowed only for the cloud (PM-151).
    cloud: zColor(),
  }),
  timing: z.object({
    // Scene 1+2 are one continuous shot on the envelope.
    shot: z.number().min(4).max(10),
    // Seconds into the shot when "Stuur hem door." starts.
    forwardAt: z.number().min(2).max(5),
    agenda: z.number().min(3).max(8),
    notify: z.number().min(2.4).max(6),
    cta: z.number().min(2).max(6),
    transition: z.number().min(0.3).max(1),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type WolkjeProps = z.infer<typeof wolkjeSchema>;

export const defaultWolkjeProps: WolkjeProps = {
  adSafeZone: true,
  bill: {
    amount: "€86,40",
    due: "28 jan",
    dueDay: 28,
  },
  hook: {
    headline: "Die mail laat je\nliever even dicht.",
  },
  forward: {
    headline: "Stuur hem door.",
    button: "Doorsturen",
    sent: "Doorgestuurd",
  },
  agenda: {
    headline: "Buddy zet de\ndatum klaar.",
    eventTitle: "Rekening betalen",
  },
  notify: {
    headline: "Jij krijgt op tijd\neen seintje.",
    date: "donderdag 21 januari",
    clock: "09:00",
    appName: "Agenda",
    time: "nu",
    line1: "Rekening · over 7 dagen",
    line2: "Betaal €86,40 · 28 jan",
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
    cloud: "#111827",
  },
  timing: {
    shot: 6.0,
    forwardAt: 3.0,
    agenda: 4.0,
    notify: 2.8,
    cta: 2.5,
    transition: 0.5,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const wolkjeFrames = (t: WolkjeProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    shot: f(t.shot),
    forwardAt: f(t.forwardAt),
    agenda: f(t.agenda),
    notify: f(t.notify),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const wolkjeTotal = (t: WolkjeProps["timing"]) => {
  const s = wolkjeFrames(t);
  return s.shot + s.agenda + s.notify + s.cta - 3 * s.transition;
};
