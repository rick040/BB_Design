import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne 2612 · W3 "Niks koppelen" (warm: privacybezwaar, USP geen-koppeling)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subline forces a line break.

export const niksKoppelenSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  access: z.object({
    // Question on frame 0 (the objection).
    question: z.string(),
    // Answer after both buttons are crossed out.
    answer: z.string(),
    bankButton: z.string(),
    mailButton: z.string(),
  }),
  forward: z.object({
    headline: z.string(),
    sender: z.string(),
    subject: z.string(),
    time: z.string(),
    to: z.string(),
    dueChip: z.string(),
    subline: z.string(),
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
    access: z.number().min(3).max(7),
    forward: z.number().min(3).max(7),
    cta: z.number().min(1.8).max(5),
    transition: z.number().min(0.2).max(1),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type NiksKoppelenProps = z.infer<typeof niksKoppelenSchema>;

export const defaultNiksKoppelenProps: NiksKoppelenProps = {
  adSafeZone: true,
  access: {
    question: "Je bank koppelen?\nJe mailbox delen?",
    answer: "Niet bij Buddy.",
    bankButton: "Koppel je bank",
    mailButton: "Geef toegang tot je mailbox",
  },
  forward: {
    headline: "Je stuurt alleen\nwat je wilt onthouden.",
    sender: "Zorgverzekeraar",
    subject: "Factuur december · €128,95",
    time: "09:12",
    to: "jouwcode@in.betaalbuddy.nl",
    dueChip: "vervalt vr 18 dec",
    subline: "Buddy pakt de datum. De mail gaat weg.",
  },
  cta: {
    button: "Zo werkt het",
    subline: "Geen bankkoppeling. Geen mailbox.",
  },
  colors: {
    blue: brand.blue,
    light: brand.light,
    softBlue: brand.blueSoft,
    bodyOnBlue: brand.blueText,
    alert: brand.yellow,
  },
  timing: {
    access: 4.6,
    forward: 4.4,
    cta: 2.6,
    transition: 0.4,
  },
  // Voice-over (ElevenLabs, stem Roos), 3 dec 2026.
  music: "vo/niks-koppelen/voice-over.mp3",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const niksKoppelenFrames = (t: NiksKoppelenProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    access: f(t.access),
    forward: f(t.forward),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const niksKoppelenTotal = (t: NiksKoppelenProps["timing"]) => {
  const s = niksKoppelenFrames(t);
  return s.access + s.forward + s.cta - 2 * s.transition;
};
