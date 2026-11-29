import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../components/Buddy";
import { Headline, Subline } from "../components/Text";
import { BellGlyph } from "../draaiknop/DialStage";
import { blinkScale, clamp, pop, springs } from "../lib/anim";
import { useLayout } from "../lib/layout";
import { type Palette, usePalette } from "../lib/palette";
import { fonts } from "../theme";
import { CalendarIcon } from "../zo-werkt-het/components/CalendarIcon";
import { type BridgeCopy, defaultBridgeCopy } from "./schema";
import { Walker, WALKER_H, WALKER_W } from "./Walker";

// C2 "De brug" · scenes 1 to 3 as ONE continuous camera move along a bridge.
// A bridge runs from "Traject" (left) to "Weer zelf" (right) with a gap in the
// middle. A flat figure walks up, hesitates at the gap, bill chips blow past.
// Buddy jumps in and lies flat in the gap as a plank (squash); from him the
// blue spreads over the picture ("kleur-uitloop"), the figure walks across,
// and the chips land as seintjes in an agenda.
//
// Reusable (C3 opens with this bridge in short): import { BridgeScene } and
// give it its own length, e.g.
//   <Sequence durationInFrames={240}><BridgeScene durationInFrames={240} /></Sequence>
// All beats scale with `durationInFrames` (designed for BRIDGE_BASE_FRAMES).
// It draws in screen space from useVideoConfig(), so 9:16, 4:5 and 16:9 all
// get a bridge across the full width. Needs a <PaletteProvider> around it.

export const BRIDGE_BASE_FRAMES = 342;

/** Beats in base frames (scaled by durationInFrames / BRIDGE_BASE_FRAMES). */
export const BRIDGE_T = {
  zoomStart: 20, // establishing shot of the whole bridge until here
  zoomEnd: 90,
  walk1Start: 18,
  walk1End: 105, // figure at the edge of the gap
  stepBack: 116, // small step back: hesitation
  chips: [92, 106, 120], // bill chips blow in from the left
  chipIn: 34,
  headlineOut: 150,
  buddyJump: 146,
  buddyLand: 170, // Buddy lies in the gap as a plank
  blueRight: 170, // blue spreads from Buddy to the right
  blueRightLen: 14,
  blueLeft: 184, // ...and then to the left
  blueLeftLen: 24,
  walk2Start: 186,
  walk2End: 268, // figure on the far bank
  headline2: 204,
  agenda: 224,
  chipToRow: [228, 238, 248],
  chipToRowLen: 16,
  subline: 270,
  pullBack: 282, // camera pulls back to show the whole crossing
  pullBackEnd: 332,
  blink: 300,
};

// World (bridge) geometry in world units; deck top is y = 0, +y is down.
export const WORLD = {
  leftBankEnd: 330,
  gapL: 880,
  gapR: 1160,
  rightBankStart: 1690,
  end: 2020,
  deckT: 36,
  railH: 72,
  riverY: 210,
  piers: [520, 760, 1290, 1520],
  walkStart: 230,
  walkEdge: 850,
  walkBack: 834,
  walkEnd: 1760,
  leftSignX: 190,
  rightSignX: 1830,
};
const GAP_C = (WORLD.gapL + WORLD.gapR) / 2;
const BUDDY_SIZE = 200;
const PLANK_SQ = 0.45;

type Cam = { x: number; s: number; deckY: number };

type BridgeLayout = {
  sWide: number;
  sClose: number;
  sEnd: number;
  deckWide: number;
  deckClose: number;
  deckLate: number; // deck height while the figure crosses (room for the agenda card)
  deckEnd: number;
  camEndX: number;
  card: { x: number; y: number; w: number; headH: number; rowH: number; footH: number };
  hover: [number, number][];
  ui: number; // text scale for chips and agenda
};

/** Per-format layout (screen pixels). 16:9 draws the bridge across the full width. */
export const bridgeLayout = (width: number, height: number, ad: boolean): BridgeLayout => {
  const ratio = height / width;
  if (ratio > 1.5) {
    // 9:16. With the paid-Reels safe zone the picture lives between y≈480 and 1250.
    const top = ad ? 515 : 500;
    return {
      sWide: 0.5,
      sClose: 0.95,
      sEnd: 0.72,
      deckWide: 930,
      deckClose: 1030,
      deckLate: 1090,
      deckEnd: 1095,
      camEndX: 1400,
      card: { x: 100, y: top, w: 880, headH: 66, rowH: 78, footH: 62 },
      hover: [
        [360, 620],
        [720, 720],
        [470, 820],
      ],
      ui: 1,
    };
  }
  if (ratio > 1) {
    // 4:5 feed
    return {
      sWide: 0.5,
      sClose: 0.8,
      sEnd: 0.64,
      deckWide: 860,
      deckClose: 905,
      deckLate: 935,
      deckEnd: 945,
      camEndX: 1400,
      card: { x: 130, y: 280, w: 820, headH: 60, rowH: 70, footH: 56 },
      hover: [
        [370, 390],
        [720, 470],
        [440, 550],
      ],
      ui: 0.92,
    };
  }
  // 16:9 (presentation): the whole bridge fits; the camera moves less.
  return {
    sWide: 0.88,
    sClose: 1.0,
    sEnd: 0.92,
    deckWide: 720,
    deckClose: 760,
    deckLate: 840,
    deckEnd: 840,
    camEndX: 1100,
    card: { x: 1120, y: 280, w: 760, headH: 66, rowH: 74, footH: 60 },
    hover: [
      [1150, 390],
      [1500, 460],
      [1270, 530],
    ],
    ui: 1,
  };
};

const ease = Easing.inOut(Easing.cubic);

const keyframes = (t: number, times: number[], values: number[], easing = ease) =>
  interpolate(t, times, values, { ...clamp, easing });

const walkerX = (t: number) =>
  keyframes(
    t,
    [0, BRIDGE_T.walk1Start, BRIDGE_T.walk1End, BRIDGE_T.stepBack, BRIDGE_T.walk2Start, BRIDGE_T.walk2End],
    [WORLD.walkStart, WORLD.walkStart, WORLD.walkEdge, WORLD.walkBack, WORLD.walkBack, WORLD.walkEnd],
    Easing.inOut(Easing.sin),
  );

type Theme = {
  sky: string;
  deck: string;
  rail: string;
  pier: string;
  river: string;
  wave: string;
  bank: string;
  board: string;
  boardText: string;
  buddy: string;
  buddyEye: string;
  sun: string | null;
  cloud: string;
  outline?: string;
};

const themes = (p: Palette): { light: Theme; blue: Theme } => ({
  light: {
    sky: p.light,
    deck: p.blue,
    rail: p.blue,
    pier: p.blueSoft,
    river: p.blueSoft,
    wave: p.white,
    bank: "#dfe6ff",
    board: p.blue,
    boardText: p.white,
    buddy: p.blueMascot,
    buddyEye: p.white,
    sun: p.red, // palette "red" is the campaign accent (yellow)
    cloud: "#e4eaff",
  },
  blue: {
    sky: p.blue,
    deck: p.white,
    rail: p.white,
    pier: p.blueText,
    river: p.blueMid,
    wave: p.blueSoft,
    bank: p.blueSoft,
    board: p.white,
    boardText: p.blue,
    buddy: p.white,
    buddyEye: p.blueMascot,
    sun: null,
    cloud: p.blueMid,
    outline: p.white,
  },
});

const Lock: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: "block" }}>
    <path d="M7 10V7.5a5 5 0 0 1 10 0V10" fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
    <rect x={4} y={10} width={16} height={12} rx={3} fill={color} />
  </svg>
);

const Cloud: React.FC<{ x: number; y: number; r: number; color: string }> = ({ x, y, r, color }) => (
  <g fill={color}>
    <circle cx={x} cy={y} r={r} />
    <circle cx={x + r * 1.1} cy={y + r * 0.25} r={r * 0.8} />
    <circle cx={x - r * 1.05} cy={y + r * 0.3} r={r * 0.7} />
    <rect x={x - r * 1.7} y={y + r * 0.3} width={r * 3.6} height={r * 0.72} rx={r * 0.36} />
  </g>
);

/** Deck segment with railing; `brokenL/R` give that end a jagged break. */
const Deck: React.FC<{ x1: number; x2: number; th: Theme; brokenL?: boolean; brokenR?: boolean }> = ({
  x1,
  x2,
  th,
  brokenL,
  brokenR,
}) => {
  const T = WORLD.deckT;
  const posts: number[] = [];
  for (let x = x1 + 24; x <= x2 - 18; x += 78) posts.push(x);
  const jag = 16;
  const pts = [
    [x1, 0],
    [x2, 0],
    ...(brokenR ? [[x2 - 6, T * 0.35], [x2 + 4, T * 0.6], [x2 - jag, T]] : [[x2, T]]),
    ...(brokenL ? [[x1 + jag, T], [x1 - 4, T * 0.6], [x1 + 6, T * 0.35]] : [[x1, T]]),
  ];
  return (
    <g>
      <polygon points={pts.map((q) => q.join(",")).join(" ")} fill={th.deck} />
      {posts.map((x) => (
        <rect key={x} x={x - 5} y={-WORLD.railH} width={10} height={WORLD.railH} rx={4} fill={th.rail} />
      ))}
      <rect x={x1 + (brokenL ? 18 : 0)} y={-WORLD.railH - 6} width={x2 - x1 - (brokenL ? 18 : 0) - (brokenR ? 18 : 0)} height={12} rx={6} fill={th.rail} />
      <rect x={x1 + (brokenL ? 18 : 0)} y={-WORLD.railH / 2 - 4} width={x2 - x1 - (brokenL ? 18 : 0) - (brokenR ? 18 : 0)} height={8} rx={4} fill={th.rail} opacity={0.7} />
    </g>
  );
};

type Actors = {
  t: number;
  fps: number;
  figure: string;
};

/** One full picture of the world in one colour theme. */
const WorldLayer: React.FC<{ th: Theme; cam: Cam; actors: Actors; copy: BridgeCopy }> = ({ th, cam, actors, copy }) => {
  const { width } = useVideoConfig();
  const { t, fps, figure } = actors;
  const R = WORLD.riverY;

  // Walker
  const wx = walkerX(t);
  const stride = keyframes(
    t,
    [BRIDGE_T.walk1Start, BRIDGE_T.walk1Start + 8, BRIDGE_T.walk1End - 8, BRIDGE_T.walk1End, BRIDGE_T.walk2Start, BRIDGE_T.walk2Start + 8, BRIDGE_T.walk2End - 8, BRIDGE_T.walk2End],
    [0, 1, 1, 0, 0, 1, 1, 0],
    Easing.linear,
  );
  const phase = (wx - WORLD.walkStart) / 34;
  const lean =
    t < BRIDGE_T.walk2Start
      ? keyframes(t, [BRIDGE_T.walk1End, BRIDGE_T.walk1End + 6, BRIDGE_T.stepBack + 4, 126, 134, 146, 156], [0, -8, -4, -4, 7, 7, 0])
      : stride * 4;

  // Buddy: jumps in from the top right and lies in the gap as a plank.
  const jumpU = interpolate(t, [BRIDGE_T.buddyJump, BRIDGE_T.buddyLand], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const land = pop(t, fps, BRIDGE_T.buddyLand, springs.bouncy);
  const onBuddy = wx > WORLD.gapL - 30 && wx < WORLD.gapR + 30 ? Math.sin((Math.PI * (wx - WORLD.gapL + 30)) / (WORLD.gapR - WORLD.gapL + 60)) : 0;
  let sq = t < BRIDGE_T.buddyLand ? 1.12 : 1 - (1 - PLANK_SQ) * land;
  sq -= 0.03 * onBuddy;
  const buddyBottom = WORLD.deckT + 40;
  const bx = t < BRIDGE_T.buddyLand ? interpolate(jumpU, [0, 1], [GAP_C + 760, GAP_C]) : GAP_C;
  const byArc = t < BRIDGE_T.buddyLand ? interpolate(jumpU, [0, 1], [-1100, buddyBottom]) : buddyBottom;
  const buddyVisible = t >= BRIDGE_T.buddyJump;
  const buddyTop = buddyBottom - BUDDY_SIZE * BUDDY_RATIO * sq;
  const bump = Math.min(0, buddyTop + 2) * onBuddy * (t >= BRIDGE_T.buddyLand ? 1 : 0);
  const lookX = t < BRIDGE_T.walk2Start ? -0.9 : interpolate(wx, [WORLD.gapL, WORLD.walkEnd], [-0.6, 1], clamp);
  const blink = blinkScale(t, [BRIDGE_T.blink, BRIDGE_T.buddyLand + 30]);

  // Slow drift on the water
  const waves = [
    [-600, 260, 120],
    [-200, 330, 90],
    [420, 300, 140],
    [980, 360, 110],
    [1240, 270, 90],
    [1650, 320, 130],
    [2300, 280, 110],
    [2700, 350, 90],
  ];

  return (
    <div style={{ position: "absolute", inset: 0, background: th.sky, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 0,
          height: 0,
          transform: `translate(${width / 2 - cam.x * cam.s}px, ${cam.deckY}px) scale(${cam.s})`,
          transformOrigin: "0 0",
        }}
      >
        <svg
          width={9000}
          height={6000}
          viewBox="-3500 -3000 9000 6000"
          style={{ position: "absolute", left: -3500, top: -3000, overflow: "visible" }}
        >
          {th.sun ? <circle cx={1560} cy={-560} r={74} fill={th.sun} /> : null}
          <Cloud x={420 + t * 0.4} y={-620} r={56} color={th.cloud} />
          <Cloud x={1300 - t * 0.3} y={-430} r={44} color={th.cloud} />
          <Cloud x={2200 + t * 0.3} y={-700} r={60} color={th.cloud} />
          {/* River */}
          <rect x={-3500} y={R} width={9000} height={3000} fill={th.river} />
          {waves.map(([x, y, w], i) => (
            <rect key={i} x={x + ((t * (0.6 + (i % 3) * 0.2)) % 120)} y={y} width={w} height={10} rx={5} fill={th.wave} />
          ))}
          {/* Piers */}
          {WORLD.piers.map((x) => (
            <rect key={x} x={x - 24} y={WORLD.deckT - 2} width={48} height={R - WORLD.deckT + 24} fill={th.pier} />
          ))}
          {/* Banks */}
          <polygon points={`-3500,0 ${WORLD.leftBankEnd},0 ${WORLD.leftBankEnd + 90},3000 -3500,3000`} fill={th.bank} />
          <polygon points={`${WORLD.rightBankStart},0 5500,0 5500,3000 ${WORLD.rightBankStart - 90},3000`} fill={th.bank} />
          <rect x={-3500} y={-8} width={WORLD.leftBankEnd + 3500} height={12} fill={th.deck} />
          <rect x={WORLD.rightBankStart} y={-8} width={4000} height={12} fill={th.deck} />
          {/* Deck with a gap in the middle */}
          <Deck x1={WORLD.leftBankEnd - 10} x2={WORLD.gapL} th={th} brokenR />
          <Deck x1={WORLD.gapR} x2={WORLD.rightBankStart + 10} th={th} brokenL />
          {/* Signs on the banks */}
          {[
            { x: WORLD.leftSignX, text: copy.leftLabel },
            { x: WORLD.rightSignX, text: copy.rightLabel },
          ].map((s) => (
            <g key={s.x}>
              <rect x={s.x - 230} y={44} width={460} height={128} rx={26} fill={th.board} />
              <text
                x={s.x}
                y={132}
                textAnchor="middle"
                fontFamily="Space Grotesk, system-ui, sans-serif"
                fontWeight={600}
                fontSize={84}
                letterSpacing="-0.04em"
                fill={th.boardText}
              >
                {s.text}
              </text>
            </g>
          ))}
        </svg>

        {buddyVisible ? (
          <Buddy
            size={BUDDY_SIZE}
            body={th.buddy}
            eye={th.buddyEye}
            blink={blink}
            look={{ x: lookX, y: -0.7 }}
            squash={sq}
            style={{
              position: "absolute",
              left: bx - BUDDY_SIZE / 2,
              top: byArc - BUDDY_SIZE * BUDDY_RATIO,
              transform: t < BRIDGE_T.buddyLand ? `rotate(${-14 * (1 - jumpU)}deg)` : undefined,
            }}
          />
        ) : null}

        <Walker
          phase={phase}
          stride={stride}
          lean={lean}
          color={figure}
          outline={th.outline}
          style={{ position: "absolute", left: wx - WALKER_W / 2, top: bump - WALKER_H + 2 }}
        />
      </div>
    </div>
  );
};

/** Camera at base frame t for this format. */
const cameraAt = (t: number, L: BridgeLayout, width: number): Cam => {
  const T = BRIDGE_T;
  const s = keyframes(t, [0, T.zoomStart, T.zoomEnd, T.pullBack, T.pullBackEnd], [L.sWide, L.sWide, L.sClose, L.sClose, L.sEnd]);
  const deckY = keyframes(
    t,
    [0, T.zoomStart, T.zoomEnd, T.buddyLand, T.walk2End, T.pullBack, T.pullBackEnd],
    [L.deckWide, L.deckWide, L.deckClose, L.deckClose, L.deckLate, L.deckLate, L.deckEnd],
  );
  const raw = keyframes(
    t,
    [0, T.zoomStart, T.walk1End - 5, T.buddyLand + 5, T.walk2End, T.pullBack, T.pullBackEnd],
    [1010, 1010, 1000, 1000, 1650, 1650, L.camEndX],
  );
  // Keep the camera over the world: never show beyond the banks' far ends.
  const half = width / 2 / s;
  const lo = half - 160;
  const hi = WORLD.end + 160 - half;
  const x = lo > hi ? (WORLD.end) / 2 : Math.min(hi, Math.max(lo, raw));
  return { x, s, deckY };
};

/** Clip polygon between two wavy vertical edges (screen px). */
const bandClip = (xl: number, xr: number, h: number, wobble: number) => {
  const n = 24;
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= n; i++) {
    const y = (h * i) / n;
    right.push(`${xr + Math.sin(y / 90 + wobble) * 16}px ${y}px`);
    left.push(`${xl + Math.sin(y / 90 + wobble + 1.7) * 16}px ${y}px`);
  }
  return `polygon(${[...right, ...left.reverse()].join(", ")})`;
};

export type BridgeSceneProps = {
  /** Length of this scene in frames; all beats scale with it. */
  durationInFrames: number;
  copy?: BridgeCopy;
  /** Colour of the walking figure. */
  figureColor?: string;
  /** Turn off the headlines (e.g. when C3 lays its own subtitles over it). */
  showHeadlines?: boolean;
  /** Turn off the agenda card and chips (bridge, figure and Buddy only). */
  showAgenda?: boolean;
};

export const BridgeScene: React.FC<BridgeSceneProps> = ({
  durationInFrames,
  copy = defaultBridgeCopy,
  figureColor = "#1b2a6e",
  showHeadlines = true,
  showAgenda = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const p = usePalette();
  const lay = useLayout();
  const k = durationInFrames / BRIDGE_BASE_FRAMES;
  const t = frame / k; // base frames
  const L = bridgeLayout(width, height, lay.adSafeZone);
  const cam = cameraAt(t, L, width);
  const th = themes(p);
  const T = BRIDGE_T;
  const actors: Actors = { t, fps, figure: figureColor };

  // Blue spreads out from Buddy in the gap: first to the right, then left.
  const gapX = width / 2 + (GAP_C - cam.x) * cam.s;
  const eR = interpolate(t, [T.blueRight, T.blueRight + T.blueRightLen], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const eL = interpolate(t, [T.blueLeft, T.blueLeft + T.blueLeftLen], [0, 1], { ...clamp, easing: ease });
  const xr = interpolate(eR, [0, 1], [gapX, width + 80]);
  const xl = interpolate(eL, [0, 1], [gapX, -80]);
  const blueOn = t >= T.blueRight;
  const blueFull = eL >= 1 && eR >= 1;
  const lightOn = !blueFull;

  const h1Out = interpolate(t, [T.headlineOut, T.headlineOut + 10], [1, 0], clamp);
  const ui = L.ui;

  // Agenda card
  const cardIn = pop(t, fps, T.agenda, springs.smooth);
  const C = L.card;
  const foot = interpolate(t, [T.subline, T.subline + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const rowC = (i: number): [number, number] => [C.x + C.w / 2, C.y + C.headH + C.rowH * (i + 0.5)];

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: fonts.display }}>
      {lightOn ? <WorldLayer th={th.light} cam={cam} actors={actors} copy={copy} /> : null}
      {blueOn ? (
        <div style={{ position: "absolute", inset: 0, clipPath: blueFull ? undefined : bandClip(xl, xr, height, t / 9) }}>
          <WorldLayer th={th.blue} cam={cam} actors={actors} copy={copy} />
        </div>
      ) : null}

      {/* Agenda card (screen space) */}
      {showAgenda && t >= T.agenda ? (
        <div
          style={{
            position: "absolute",
            left: C.x,
            top: C.y,
            width: C.w,
            height: C.headH + C.rowH * 3 + C.footH + 10 * ui,
            borderRadius: 30 * ui,
            background: p.white,
            boxShadow: "0 30px 70px rgba(0,10,80,0.3)",
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 40}px) scale(${0.92 + 0.08 * cardIn})`,
            fontFamily: fonts.ui,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 26 * ui,
              top: 0,
              height: C.headH,
              display: "flex",
              alignItems: "center",
              gap: 16 * ui,
              fontSize: 34 * ui,
              fontWeight: 650,
              color: p.ink,
            }}
          >
            <CalendarIcon size={46 * ui} day={copy.chips[0].day} band={p.blueMid} ink={p.ink} />
            {copy.agendaTitle}
          </div>
          {copy.chips.map((c, i) => {
            const arrive = T.chipToRow[i] + T.chipToRowLen;
            const r = pop(t, fps, arrive, springs.pop);
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: 18 * ui,
                  right: 18 * ui,
                  top: C.headH + C.rowH * i + 4 * ui,
                  height: C.rowH - 8 * ui,
                  borderRadius: 18 * ui,
                  background: "#f2f5ff",
                  display: "flex",
                  alignItems: "center",
                  gap: 18 * ui,
                  padding: `0 ${20 * ui}px 0 ${14 * ui}px`,
                  boxSizing: "border-box",
                }}
              >
                {t >= arrive ? (
                  <>
                    <div
                      style={{
                        width: 62 * ui,
                        textAlign: "center",
                        color: p.blueMid,
                        lineHeight: 1,
                        transform: `scale(${0.7 + 0.3 * r})`,
                      }}
                    >
                      <div style={{ fontSize: 34 * ui, fontWeight: 700 }}>{c.day}</div>
                      <div style={{ fontSize: 22 * ui, fontWeight: 600 }}>{c.month}</div>
                    </div>
                    <div style={{ fontSize: 35 * ui, fontWeight: 650, color: p.ink, flex: 1, whiteSpace: "nowrap" }}>{c.label}</div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8 * ui,
                        fontSize: 27 * ui,
                        color: "#3d3d48",
                        whiteSpace: "nowrap",
                        opacity: r,
                        transform: `translateX(${(1 - r) * 20}px)`,
                      }}
                    >
                      <div
                        style={{
                          width: 40 * ui,
                          height: 40 * ui,
                          borderRadius: "50%",
                          background: p.red,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transform: `rotate(${Math.sin(Math.max(0, t - arrive) / 2) * 14 * Math.max(0, 1 - (t - arrive) / 18)}deg)`,
                        }}
                      >
                        <BellGlyph color={p.ink} size={24 * ui} />
                      </div>
                      {copy.notice}
                    </div>
                  </>
                ) : null}
              </div>
            );
          })}
          {/* Footer: the privacy line of the brief's headline */}
          <div
            style={{
              position: "absolute",
              left: 26 * ui,
              right: 26 * ui,
              top: C.headH + C.rowH * 3 + 4 * ui,
              height: C.footH,
              borderTop: `2px solid #e6ebf7`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 14 * ui,
              fontSize: 32 * ui,
              fontWeight: 650,
              color: p.blue,
              opacity: foot,
              transform: `translateY(${(1 - foot) * 12}px)`,
              whiteSpace: "nowrap",
            }}
          >
            <Lock size={30 * ui} color={p.blue} />
            {copy.subline2}
          </div>
        </div>
      ) : null}

      {/* Bill chips: blow in, hover in the wind, then fly into the agenda */}
      {showAgenda
        ? copy.chips.map((c, i) => {
            const start = T.chips[i];
            if (t < start) return null;
            const toStart = T.chipToRow[i];
            const toEnd = toStart + T.chipToRowLen;
            if (t >= toEnd) return null;
            const inU = interpolate(t, [start, start + T.chipIn], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
            const [hx, hy] = L.hover[i];
            let x = interpolate(inU, [0, 1], [-260, hx]);
            let y = interpolate(inU, [0, 1], [hy + 90, hy]) + Math.sin(t / 7 + i * 2) * 10 * inU;
            let rot = Math.sin(t / 6 + i) * 6 + (1 - inU) * -25;
            let sc = 1;
            if (t >= toStart) {
              const u = interpolate(t, [toStart, toEnd], [0, 1], { ...clamp, easing: ease });
              const [rx, ry] = rowC(i);
              const mx = (x + rx) / 2;
              const my = Math.min(y, ry) - 120;
              x = (1 - u) * (1 - u) * x + 2 * (1 - u) * u * mx + u * u * rx;
              y = (1 - u) * (1 - u) * y + 2 * (1 - u) * u * my + u * u * ry;
              rot = rot * (1 - u);
              sc = 1 - 0.15 * u;
            }
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: x,
                  top: y,
                  transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${sc})`,
                  background: p.white,
                  border: `3px solid ${p.blueSoft}`,
                  borderRadius: 20 * ui,
                  padding: `${12 * ui}px ${22 * ui}px`,
                  fontFamily: fonts.ui,
                  fontSize: 40 * ui,
                  fontWeight: 650,
                  color: p.ink,
                  whiteSpace: "nowrap",
                  boxShadow: "0 14px 34px rgba(0,20,90,0.2)",
                }}
              >
                {c.label} · {c.day} {c.month}
              </div>
            );
          })
        : null}

      {showHeadlines ? (
        <>
          {h1Out > 0 ? (
            <div style={{ position: "absolute", inset: 0, opacity: h1Out }}>
              <Headline text={copy.headline} color={p.blue} delay={-24} stagger={3} sizeFactor={0.86} />
            </div>
          ) : null}
          {t >= T.headline2 - 1 ? <Headline text={copy.headline2} color={p.white} delay={T.headline2 * k} stagger={3} /> : null}
          {!showAgenda && t >= T.subline - 1 ? <Subline text={copy.subline2} color={p.white} delay={T.subline * k} /> : null}
        </>
      ) : null}
    </div>
  );
};
