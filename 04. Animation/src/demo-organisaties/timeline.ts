import { FPS, type DemoProps } from "./schema";

// The whole video on one clock. Each chapter: the panel slides out over the
// picture (`panel` frames), stays out (`hold`), slides back; the chapter's
// picture starts the moment the panel starts sliding back, so it is revealed
// from under the panel. The next card slides out over the last `panel`
// frames of the picture.

export type ShotKind =
  | "bridge"
  | "phone"
  | "catch"
  | "turn"
  | "notify"
  | "privacy"
  | "setup"
  | "proef"
  | "pilot";

export type Shot = { kind: ShotKind; from: number; dur: number; chapter: number; fadeIn: boolean };

export type CardWindow = {
  /** Chapter index 0..4, or 5 for the end card. */
  chapter: number;
  /** Frame the panel starts sliding out (can be negative for the first card). */
  outStart: number;
  /** Frame the panel is fully out. */
  full: number;
  /** Frame the panel starts sliding back (Infinity for the end card). */
  backStart: number;
  /** Start of this chapter's picture (= backStart). */
  contentStart: number;
};

const f = (s: number) => Math.round(s * FPS);

export const demoTimeline = (t: DemoProps["timing"]) => {
  const panel = f(t.panel);
  const hold = f(t.cardHold);
  const xf = f(t.crossfade);

  const chapterShots: [ShotKind, number][][] = [
    [["bridge", f(t.bridge)]],
    [
      ["phone", f(t.phone)],
      ["catch", f(t.catch)],
      ["turn", f(t.turn)],
      ["notify", f(t.notify)],
    ],
    [["privacy", f(t.privacy)]],
    [
      ["setup", f(t.setup)],
      ["proef", f(t.proef)],
    ],
    [["pilot", f(t.pilot)]],
  ];

  const cards: CardWindow[] = [];
  const shots: Shot[] = [];
  // First card is already out on frame 0.
  let outStart = -panel;
  chapterShots.forEach((list, ci) => {
    const full = outStart + panel;
    const backStart = full + (ci === 0 ? f(t.firstHold) : hold);
    cards.push({ chapter: ci, outStart, full, backStart, contentStart: backStart });
    let at = backStart;
    list.forEach(([kind, dur], si) => {
      const from = si === 0 ? at : at - xf;
      shots.push({ kind, from, dur, chapter: ci, fadeIn: si > 0 });
      at = from + dur;
    });
    // Next card slides out over the end of this chapter.
    outStart = at - panel;
  });
  const endFull = outStart + panel;
  cards.push({ chapter: 5, outStart, full: endFull, backStart: Infinity, contentStart: Infinity });
  const total = endFull + f(t.end);

  return {
    panel,
    hold,
    xf,
    cards,
    shots,
    total,
    forwardAt: f(t.forwardAt),
    firstStep: f(t.firstStep),
    stepGap: f(t.stepGap),
  };
};

export type DemoTimeline = ReturnType<typeof demoTimeline>;

export const demoTotal = (t: DemoProps["timing"]) => demoTimeline(t).total;
