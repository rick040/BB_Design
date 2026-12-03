import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne 2612 · W2b "Geen AI" (warm: vertrouwen, USP geen-ai)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subline forces a line break.

export const geenAiSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  bill: z.object({
    sender: z.string(),
    subject: z.string(),
    amount: z.string(),
    dueLabel: z.string(),
  }),
  hook: z.object({
    headline: z.string(),
    // Label on the chip that tries to read the bill.
    aiLabel: z.string(),
  }),
  rules: z.object({
    headline: z.string(),
    greeting: z.string(),
    amountLabel: z.string(),
    dueLabel: z.string(),
    // The date as it stands in the mail.
    dueRaw: z.string(),
    // Chips that come out of the mail.
    chipAmountLabel: z.string(),
    chipDateLabel: z.string(),
    chipDate: z.string(),
    subline: z.string(),
  }),
  maker: z.object({
    headline: z.string(),
    stampTop: z.string(),
    stampBig: z.string(),
    stampBottom: z.string(),
    // Text around the round postmark.
    postmark: z.string(),
    chip: z.string(),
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
    // Accent (yellow in this campaign: no red).
    alert: zColor(),
  }),
  timing: z.object({
    hook: z.number().min(2.4).max(6),
    rules: z.number().min(3).max(8),
    maker: z.number().min(2.4).max(6),
    cta: z.number().min(1.8).max(5),
    transition: z.number().min(0.2).max(1),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type GeenAiProps = z.infer<typeof geenAiSchema>;

export const defaultGeenAiProps: GeenAiProps = {
  adSafeZone: true,
  bill: {
    sender: "Zorgverzekeraar",
    subject: "Factuur december",
    amount: "€128,95",
    dueLabel: "vervalt vr 18 dec",
  },
  hook: {
    headline: "Leest er AI mee\nmet je rekening?",
    aiLabel: "AI-model",
  },
  rules: {
    headline: "Buddy leest met\nvaste regels.",
    greeting: "Beste klant,",
    amountLabel: "Te betalen",
    dueLabel: "Vervaldatum",
    dueRaw: "18-12-2026",
    chipAmountLabel: "Bedrag",
    chipDateLabel: "Datum",
    chipDate: "vr 18 dec",
    subline: "Bedrag en datum eruit. Mail weg.",
  },
  maker: {
    headline: "Van een klein\nNederlands bedrijf.",
    stampTop: "Gemaakt in",
    stampBig: "Geldrop",
    stampBottom: "Nederland",
    postmark: "GELDROP · NEDERLAND · GELDROP · NEDERLAND · ",
    chip: "KvK 89078802",
  },
  cta: {
    button: "Activeer Buddy",
    subline: "Geen AI. Geen bankkoppeling.",
  },
  colors: {
    blue: brand.blue,
    light: brand.light,
    softBlue: brand.blueSoft,
    bodyOnBlue: brand.blueText,
    alert: brand.yellow,
  },
  timing: {
    hook: 3.3,
    rules: 5.0,
    maker: 3.3,
    cta: 2.8,
    transition: 0.4,
  },
  // Voice-over (ElevenLabs, stem Roos), 3 dec 2026.
  music: "vo/geen-ai/voice-over.mp3",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const geenAiFrames = (t: GeenAiProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    hook: f(t.hook),
    rules: f(t.rules),
    maker: f(t.maker),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const geenAiTotal = (t: GeenAiProps["timing"]) => {
  const s = geenAiFrames(t);
  return s.hook + s.rules + s.maker + s.cta - 3 * s.transition;
};
