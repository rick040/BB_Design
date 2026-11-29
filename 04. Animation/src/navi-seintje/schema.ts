import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · G1 "Jij rijdt, Buddy kijkt vooruit" (koud)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subline forces a line break.

const turn = z.object({
  // Top line of the navigation bar, e.g. "Over 7 dagen".
  when: z.string(),
  // The bill the next "afslag" is for, e.g. "Energie".
  what: z.string(),
});

const sign = z.object({
  name: z.string(),
  date: z.string(),
});

export const naviSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  nav: z.object({
    // Scene 1 and 2 are one continuous shot on the navigation screen.
    headline: z.string(),
    headline2: z.string(),
    barFirst: turn,
    barNext: turn,
    // Road signs that come up along the route (both on the right of the road, the second further ahead).
    signs: z.array(sign).length(2),
  }),
  seintje: z.object({
    headline: z.string(),
    subline: z.string(),
    // Lock screen of the phone in the holder.
    date: z.string(),
    clock: z.string(),
    // The agenda notification (sender "Agenda", generic icon: no app).
    appName: z.string(),
    time: z.string(),
    line1: z.string(),
    line2: z.string(),
    // Day of the month on the agenda icon (the due date).
    dueDay: z.number().int().min(1).max(31),
  }),
  cta: z.object({
    // "Destination reached" line above the wordmark.
    arrival: z.string(),
    button: z.string(),
    subline: z.string(),
  }),
  colors: z.object({
    blue: zColor(),
    light: zColor(),
    softBlue: zColor(),
    bodyOnBlue: zColor(),
    // Accent / urgency colour (yellow in this campaign: no red).
    alert: zColor(),
  }),
  timing: z.object({
    // Scene 1+2: the navigation screen (one shot).
    nav: z.number().min(4).max(10),
    // Seconds into the nav shot when "Buddy kijkt vooruit." starts.
    swapAt: z.number().min(2).max(4),
    seintje: z.number().min(3).max(8),
    cta: z.number().min(2).max(6),
    transition: z.number().min(0.3).max(1),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type NaviProps = z.infer<typeof naviSchema>;

export const defaultNaviProps: NaviProps = {
  adSafeZone: true,
  nav: {
    headline: "Jij rijdt.",
    headline2: "Buddy kijkt\nvooruit.",
    barFirst: { when: "Over 14 dagen", what: "Huur" },
    barNext: { when: "Over 7 dagen", what: "Energie" },
    signs: [
      { name: "Energie", date: "12 jan" },
      { name: "Zorgverzekeraar", date: "20 jan" },
    ],
  },
  seintje: {
    headline: "Een seintje op het\nmoment dat jij kiest.",
    subline: "Een week, twee weken, of zelf kiezen.",
    date: "dinsdag 5 januari",
    clock: "08:30",
    appName: "Agenda",
    time: "nu",
    line1: "Energie · over 7 dagen",
    line2: "Betaal €74,20 · di 12 jan",
    dueDay: 12,
  },
  cta: {
    arrival: "Op tijd.",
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
    nav: 6.0,
    swapAt: 2.5,
    seintje: 4.4,
    cta: 2.8,
    transition: 0.6,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const naviFrames = (t: NaviProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    nav: f(t.nav),
    swapAt: f(t.swapAt),
    seintje: f(t.seintje),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const naviTotal = (t: NaviProps["timing"]) => {
  const s = naviFrames(t);
  return s.nav + s.seintje + s.cta - 2 * s.transition;
};
