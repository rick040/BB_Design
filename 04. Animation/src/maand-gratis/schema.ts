import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne 2612 · M1 "Een maand op ons" (aanbod, eerste maand gratis).
// De maand is een cadeau: Buddy trekt het lint los, de maand loopt vol
// rekeningen met seintjes, en de bon laat zien wat het daarna kost.
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subline forces a line break.

const billSchema = z.object({
  sender: z.string(),
  amount: z.string(),
  // Day of the month shown in the grid (1..31).
  day: z.number().int().min(1).max(31),
});

export const maandGratisSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  hook: z.object({
    headline: z.string(),
    subline: z.string(),
    // Title band on the wrapped calendar page (left of the ribbon; use "\n").
    pageTitle: z.string(),
    tag: z.string(),
    tagSmall: z.string(),
  }),
  maand: z.object({
    headline: z.string(),
    label: z.string(),
    weekdays: z.array(z.string()).length(7),
    // Monday the grid starts on (5 weeks are shown). The month of the day
    // after it is the "current" month.
    gridStart: z.string(),
    bills: z.array(billSchema).min(1).max(4),
    notificationTime: z.string(),
  }),
  bon: z.object({
    headline: z.string(),
    rows: z.array(z.object({ label: z.string(), value: z.string() })).min(2).max(5),
    totalLabel: z.string(),
    totalValue: z.string(),
    stamp: z.string(),
  }),
  cta: z.object({ button: z.string(), subline: z.string() }),
  colors: z.object({
    blue: zColor(),
    light: zColor(),
    softBlue: zColor(),
    bodyOnBlue: zColor(),
    // Ribbon, stamp and highlight (yellow: no red).
    alert: zColor(),
  }),
  timing: z.object({
    hook: z.number().min(2.4).max(6),
    maand: z.number().min(3).max(7),
    bon: z.number().min(2.4).max(6),
    cta: z.number().min(1.6).max(5),
    transition: z.number().min(0.2).max(1),
  }),
  // Voice-over (path in public/). Each line is cut from the ElevenLabs take
  // and placed on its beat; see public/vo/maand-gratis/timing.json.
  voiceOver: z.string(),
  voiceVolume: z.number().min(0).max(1),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type MaandGratisProps = z.infer<typeof maandGratisSchema>;

export const defaultMaandGratisProps: MaandGratisProps = {
  adSafeZone: true,
  hook: {
    headline: "Een maand lang\nniks vergeten.",
    subline: "Je eerste maand Buddy is gratis.",
    pageTitle: "Jouw eerste\nmaand",
    tag: "Gratis",
    tagSmall: "eerste maand",
  },
  maand: {
    headline: "Stuur ze door.\nBuddy zet ze klaar.",
    label: "Je gratis maand",
    weekdays: ["ma", "di", "wo", "do", "vr", "za", "zo"],
    gridStart: "2026-12-28",
    bills: [
      { sender: "Telefoonprovider", amount: "€22,50", day: 8 },
      { sender: "Zorgverzekeraar", amount: "€128,95", day: 18 },
      { sender: "Energieleverancier", amount: "€87,60", day: 26 },
    ],
    notificationTime: "jij kiest",
  },
  // Video: the bon answers "En na die maand?", so the big number is the
  // price after the free month and the stamp is the reassurance.
  bon: {
    headline: "En na die maand?",
    rows: [
      { label: "Eerste maand", value: "€0,00" },
      { label: "Betalen", value: "Per factuur" },
      { label: "Opzeggen", value: "Eén mail" },
    ],
    totalLabel: "Daarna per maand",
    totalValue: "€3,49",
    stamp: "Geen\nincasso",
  },
  cta: {
    button: "Start je gratis maand",
    subline: "Daarna €3,49 per maand.\nGeen app. Geen bankkoppeling.",
  },
  colors: {
    blue: brand.blue,
    light: brand.light,
    softBlue: brand.blueSoft,
    bodyOnBlue: brand.blueText,
    alert: brand.yellow,
  },
  timing: {
    hook: 3.4,
    maand: 4.4,
    bon: 3.4,
    cta: 2.8,
    transition: 0.4,
  },
  voiceOver: "vo/maand-gratis/voice-over.mp3",
  voiceVolume: 1,
  music: "",
  musicVolume: 0.6,
  showSafeZones: false,
};

// Static image ads: one frame, two variants.
export const maandGratisStaticSchema = maandGratisSchema.extend({
  variant: z.enum(["cadeau", "bon"]),
  staticHeadline: z.string(),
  staticSubline: z.string(),
});

export type MaandGratisStaticProps = z.infer<typeof maandGratisStaticSchema>;

export const defaultCadeauStatic: MaandGratisStaticProps = {
  ...defaultMaandGratisProps,
  variant: "cadeau",
  staticHeadline: "Je eerste maand\nBuddy is gratis.",
  staticSubline: "Daarna €3,49 per maand.\nGeen automatische incasso.",
};

export const defaultBonStatic: MaandGratisStaticProps = {
  ...defaultMaandGratisProps,
  variant: "bon",
  // The static's headline is "Vandaag betaal je €0,00", so here the bon
  // shows today's total and the "Gratis" stamp.
  bon: {
    headline: "En na die maand?",
    rows: [
      { label: "Eerste maand", value: "€0,00" },
      { label: "Daarna per maand", value: "€3,49" },
      { label: "Automatische incasso", value: "Nee" },
      { label: "Opzeggen", value: "Eén mail" },
    ],
    totalLabel: "Vandaag betaal je",
    totalValue: "€0,00",
    stamp: "Gratis",
  },
  staticHeadline: "Vandaag betaal je\n€0,00.",
  staticSubline: "Je eerste maand is gratis.\nGeen app. Geen bankkoppeling.",
};

export const FPS = 30;

// Static image ads: export the last frame, when everything has settled.
export const STATIC_FRAMES = 60;

export const maandGratisFrames = (t: MaandGratisProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    hook: f(t.hook),
    maand: f(t.maand),
    bon: f(t.bon),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const maandGratisTotal = (t: MaandGratisProps["timing"]) => {
  const s = maandGratisFrames(t);
  return s.hook + s.maand + s.bon + s.cta - 3 * s.transition;
};
