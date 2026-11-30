import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne 2701 · A1 "Vol hoofd" (koud): voor wie een vol hoofd heeft en
// dingen vergeet of uitstelt. Noemt geen diagnose en geen geldsituatie.
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subline forces a line break.

export const volHoofdSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  // Tabs in the "head". The bill tab is the one that drops out.
  tabs: z.object({
    // Open at frame 0.
    start: z.array(z.string()).min(3).max(9),
    // Keep popping in during the hook.
    extra: z.array(z.string()).min(0).max(14),
    bill: z.string(),
    // Index in `start` where the bill tab sits.
    billIndex: z.number().int().min(0).max(8),
  }),
  bill: z.object({
    sender: z.string(),
    amount: z.string(),
    due: z.string(),
    // Agenda: day number and weekday column (0 = ma … 6 = zo).
    dueDay: z.number().int().min(1).max(31),
    dueCol: z.number().int().min(0).max(6),
  }),
  hook: z.object({ headline: z.string(), subline: z.string() }),
  vol: z.object({ headline: z.string(), subline: z.string() }),
  forward: z.object({
    headline: z.string(),
    to: z.string(),
    month: z.string(),
    weekdays: z.array(z.string()).length(7),
    // Day number of the Monday of the week shown.
    weekStart: z.number().int().min(1).max(31),
    event: z.string(),
    reminder: z.string(),
  }),
  minder: z.object({ headline: z.string(), subline: z.string() }),
  cta: z.object({ button: z.string(), subline: z.string() }),
  colors: z.object({
    blue: zColor(),
    light: zColor(),
    softBlue: zColor(),
    bodyOnBlue: zColor(),
    // Accent for the bill tab and the reminder (yellow: no red).
    alert: zColor(),
  }),
  timing: z.object({
    hook: z.number().min(2.4).max(6),
    vol: z.number().min(2).max(6),
    forward: z.number().min(2.4).max(6),
    minder: z.number().min(2).max(6),
    cta: z.number().min(1.6).max(5),
    transition: z.number().min(0.2).max(1),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type VolHoofdProps = z.infer<typeof volHoofdSchema>;

export const defaultVolHoofdProps: VolHoofdProps = {
  adSafeZone: true,
  tabs: {
    start: ["Boodschappen", "Sanne jarig", "Tandarts bellen"],
    extra: ["Mail Kim terug", "Was ophangen", "Sportschool", "Pakketje ophalen", "Lamp kopen", "Afspraak verzetten", "Wifi-wachtwoord", "Cadeau Sanne", "Oven aan?", "Foto's back-uppen", "Kat vlooienmiddel"],
    bill: "Rekening Zorgverzekeraar",
    billIndex: 2,
  },
  bill: {
    sender: "Zorgverzekeraar",
    amount: "€128,95",
    due: "Vervalt vr 15 jan",
    dueDay: 15,
    dueCol: 4,
  },
  hook: {
    headline: "Twintig tabbladen\nopen in je hoofd.",
    subline: "Eentje valt er altijd af.",
  },
  vol: {
    headline: "Niet slordig.\nGewoon vol.",
    subline: "Er past maar zoveel in één hoofd.",
  },
  forward: {
    headline: "Stuur hem door.\nBuddy onthoudt.",
    to: "jouwcode@in.betaalbuddy.nl",
    month: "januari 2027",
    weekdays: ["ma", "di", "wo", "do", "vr", "za", "zo"],
    weekStart: 11,
    event: "Betalen",
    reminder: "Seintje: jij kiest wanneer",
  },
  minder: {
    headline: "Eén tabblad minder.",
    subline: "Jij hoeft het niet te onthouden.",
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
    hook: 3.8,
    vol: 3.0,
    forward: 3.8,
    minder: 3.2,
    cta: 2.6,
    transition: 0.4,
  },
  music: "",
  musicVolume: 0.6,
  showSafeZones: false,
};

export const FPS = 30;

export const volHoofdFrames = (t: VolHoofdProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    hook: f(t.hook),
    vol: f(t.vol),
    forward: f(t.forward),
    minder: f(t.minder),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const volHoofdTotal = (t: VolHoofdProps["timing"]) => {
  const s = volHoofdFrames(t);
  return s.hook + s.vol + s.forward + s.minder + s.cta - 4 * s.transition;
};
