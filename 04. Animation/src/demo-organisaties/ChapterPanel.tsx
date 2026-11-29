import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../components/Buddy";
import { Checkmark } from "../components/Checkmark";
import { CtaPill } from "../components/CtaPill";
import { Wordmark } from "../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../lib/anim";
import { type Palette, usePalette } from "../lib/palette";
import { fonts, headlineTracking } from "../theme";
import type { DemoLayout } from "./layout";
import type { DemoProps } from "./schema";
import type { CardWindow, DemoTimeline } from "./timeline";

// "Tabbladtrek" (register-tab pull), the chapter transition of C3.
// The blue panel is a side bar (16:9) or top band (9:16) with five register
// tabs on its edge, one per chapter. On a chapter change the next tab lights
// up and the panel slides out over the whole picture, carrying its tabs to
// the edge of the screen: that full panel IS the chapter card (number, title,
// Buddy as guide). While it covers the frame the picture underneath changes;
// then the panel slides back into a side bar that keeps the chapter title.
// No push, no fold, no flip: the picture stays put and the panel's edge
// with its tabs sweeps over it and back.

const ease = Easing.inOut(Easing.cubic);

const smooth = (x: number, a: number, b: number) => interpolate(x, [a, b], [0, 1], { ...clamp, easing: ease });

/** Panel extent 0 (in) .. 1 (out) for one card window. */
const extentOf = (frame: number, c: CardWindow, panel: number) => {
  const out = interpolate(frame, [c.outStart, c.full], [0, 1], { ...clamp, easing: ease });
  const back = Number.isFinite(c.backStart)
    ? interpolate(frame, [c.backStart, c.backStart + panel], [1, 0], { ...clamp, easing: ease })
    : 1;
  return Math.min(out, back);
};

const ChapterDot: React.FC<{ n: number; size: number; p: Palette; scale?: number }> = ({ n, size, p, scale = 1 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      background: p.white,
      color: p.blue,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: fonts.display,
      fontWeight: 600,
      fontSize: size * 0.6,
      letterSpacing: "-0.04em",
      lineHeight: 1,
      paddingBottom: size * 0.04,
      boxSizing: "border-box",
      transform: `scale(${scale})`,
      flexShrink: 0,
    }}
  >
    {n}
  </div>
);

const Tabs: React.FC<{ L: DemoLayout; edge: number; active: number; pull: number; p: Palette }> = ({
  L,
  edge,
  active,
  pull,
  p,
}) => {
  const { tab } = L;
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => {
        const on = i === active;
        const ext = on ? 10 + 12 * pull : 0;
        const along = tab.start + i * (tab.long + tab.gap);
        const style: React.CSSProperties = L.wide
          ? {
              left: edge - 2,
              top: along,
              width: tab.short + ext,
              height: tab.long,
              borderRadius: "0 22px 22px 0",
              paddingLeft: 4,
            }
          : {
              top: edge - 2,
              left: along,
              width: tab.long,
              height: tab.short + ext,
              borderRadius: "0 0 20px 20px",
              paddingTop: 2,
            };
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              ...style,
              background: on ? p.blue : p.blueSoft,
              color: on ? p.white : p.blue,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: fonts.display,
              fontWeight: 600,
              fontSize: L.wide ? 34 : 28,
              boxSizing: "border-box",
            }}
          >
            {i + 1}
          </div>
        );
      })}
    </>
  );
};

/** Side bar (16:9) or band (9:16) content while a chapter plays. */
const SideContent: React.FC<{
  props: DemoProps;
  L: DemoLayout;
  chapter: number;
  contentStart: number;
  opacity: number;
  p: Palette;
}> = ({ props, L, chapter, contentStart, opacity, p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ch = props.chapters[chapter];
  const blink = blinkScale(frame % 96, [40]);
  const bob = Math.sin(frame / 22) * 4;
  if (!L.wide) {
    return (
      <div style={{ position: "absolute", inset: 0, opacity }}>
        <div style={{ position: "absolute", left: 64, top: 296, display: "flex", alignItems: "center", gap: 24 }}>
          <ChapterDot n={chapter + 1} size={78} p={p} />
          <div
            style={{
              fontFamily: fonts.display,
              fontWeight: 500,
              fontSize: 54,
              letterSpacing: headlineTracking,
              color: p.white,
              lineHeight: 1,
              whiteSpace: "nowrap",
            }}
          >
            {ch.title.replace(/\n/g, " ")}
          </div>
        </div>
        <Buddy
          size={84}
          body={p.white}
          eye={p.blueMascot}
          blink={blink}
          look={{ x: -0.5, y: 0.7 }}
          style={{ position: "absolute", left: 950, top: 382 - 84 * BUDDY_RATIO + bob * 0.5 }}
        />
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
      <Wordmark size={46} betaal={p.blueSoft} buddy={p.white} style={{ position: "absolute", left: 56, top: 52 }} />
      <div style={{ position: "absolute", left: 56, top: 150, display: "flex", alignItems: "center", gap: 22 }}>
        <ChapterDot n={chapter + 1} size={84} p={p} />
        <div style={{ fontFamily: fonts.display, fontWeight: 500, fontSize: 30, color: p.blueSoft }}>
          {props.chapterWord} {chapter + 1} van 5
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 268,
          width: 470,
          fontFamily: fonts.display,
          fontWeight: 500,
          fontSize: 72,
          lineHeight: 1.0,
          letterSpacing: headlineTracking,
          color: p.white,
          whiteSpace: "pre-line",
        }}
      >
        {ch.title}
      </div>
      <div style={{ position: "absolute", left: 56, top: 470, width: 470, display: "flex", flexDirection: "column", gap: 28 }}>
        {ch.points.map((pt, i) => {
          const at = contentStart + Math.round(pt.at * fps);
          const s = pop(frame, fps, at, springs.smooth);
          const draw = interpolate(frame, [at + 4, at + 14], [0, 1], clamp);
          if (frame < at) return null;
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 18,
                opacity: s,
                transform: `translateX(${(1 - s) * -30}px)`,
              }}
            >
              <div style={{ width: 44, height: 44, borderRadius: 22, background: p.white, position: "relative", flexShrink: 0, marginTop: 2 }}>
                <Checkmark size={26} color={p.blue} progress={draw} strokeWidth={16} style={{ position: "absolute", left: 9, top: 10 }} />
              </div>
              <div style={{ fontFamily: fonts.ui, fontWeight: 500, fontSize: 34, lineHeight: 1.22, color: p.white }}>{pt.text}</div>
            </div>
          );
        })}
      </div>
      <Buddy
        size={130}
        body={p.white}
        eye={p.blueMascot}
        blink={blink}
        look={{ x: 0.8, y: 0.2 }}
        style={{ position: "absolute", left: 60, top: 1030 - 130 * BUDDY_RATIO + bob }}
      />
    </div>
  );
};

/** The chapter card: the panel fully out. */
const CardContent: React.FC<{
  props: DemoProps;
  L: DemoLayout;
  card: CardWindow;
  opacity: number;
  p: Palette;
}> = ({ props, L, card, opacity, p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const i = card.chapter;
  const ch = props.chapters[i];
  // The first card is on screen from frame 0: already settled there.
  const t0 = card.outStart < 0 ? -40 : card.full - 8;
  const dot = pop(frame, fps, t0, springs.pop);
  const title = pop(frame, fps, t0 + 4, springs.smooth);
  const line = pop(frame, fps, t0 + 10, springs.smooth);
  const buddyIn = pop(frame, fps, t0 + 6, springs.bouncy);
  const hopU = interpolate(frame, [card.full + 12, card.full + 26], [0, 1], clamp);
  const hop = Math.sin(Math.PI * hopU) * 34;
  const blink = blinkScale(frame, [card.full + 40]);
  const rise = (s: number) => ({ opacity: Math.min(1, s * 1.3), transform: `translateY(${(1 - s) * 30}px)` });

  if (L.wide) {
    const BS = 250;
    return (
      <div style={{ position: "absolute", inset: 0, opacity }}>
        <div style={{ position: "absolute", left: 110, top: 70, fontFamily: fonts.display, fontWeight: 500, fontSize: 36, color: p.blueSoft }}>
          {props.kicker}
        </div>
        <div style={{ position: "absolute", left: 110, top: 300 }}>
          <ChapterDot n={i + 1} size={180} p={p} scale={0.6 + 0.4 * dot} />
        </div>
        <div style={{ position: "absolute", left: 336, top: 294, fontFamily: fonts.display, fontWeight: 500, fontSize: 40, color: p.blueSoft, ...rise(title) }}>
          {props.chapterWord} {i + 1} van 5
        </div>
        <div
          style={{
            position: "absolute",
            left: 330,
            top: 350,
            width: 1100,
            fontFamily: fonts.display,
            fontWeight: 500,
            fontSize: 128,
            lineHeight: 0.98,
            letterSpacing: headlineTracking,
            color: p.white,
            whiteSpace: "pre-line",
            ...rise(title),
          }}
        >
          {ch.title}
        </div>
        <div
          style={{
            position: "absolute",
            left: 336,
            top: ch.title.includes("\n") ? 628 : 510,
            width: 1050,
            fontFamily: fonts.ui,
            fontWeight: 500,
            fontSize: 44,
            lineHeight: 1.2,
            color: p.blueSoft,
            ...rise(line),
          }}
        >
          {ch.cardLine}
        </div>
        <Buddy
          size={BS}
          body={p.white}
          eye={p.blueMascot}
          blink={blink}
          look={{ x: -0.9, y: -0.2 }}
          squash={hopU > 0.92 || hopU < 0.04 ? 1 : 1.04}
          style={{
            position: "absolute",
            left: 1520,
            top: 790 - BS * BUDDY_RATIO - hop + (1 - buddyIn) * 80,
            opacity: Math.min(1, buddyIn * 1.5),
          }}
        />
      </div>
    );
  }
  const BS = 170;
  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: fonts.display, fontWeight: 500, fontSize: 36, color: p.blueSoft }}>
        {props.kicker}
      </div>
      <div style={{ position: "absolute", left: 540 - 85, top: 390 }}>
        <ChapterDot n={i + 1} size={170} p={p} scale={0.6 + 0.4 * dot} />
      </div>
      <Buddy
        size={BS}
        body={p.white}
        eye={p.blueMascot}
        blink={blink}
        look={{ x: -0.9, y: 0 }}
        style={{
          position: "absolute",
          left: 690,
          top: 560 - BS * BUDDY_RATIO - hop + (1 - buddyIn) * 60,
          opacity: Math.min(1, buddyIn * 1.5),
        }}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: 604, textAlign: "center", fontFamily: fonts.display, fontWeight: 500, fontSize: 40, color: p.blueSoft, ...rise(title) }}>
        {props.chapterWord} {i + 1} van 5
      </div>
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 664,
          textAlign: "center",
          fontFamily: fonts.display,
          fontWeight: 500,
          fontSize: 108,
          lineHeight: 0.98,
          letterSpacing: headlineTracking,
          color: p.white,
          whiteSpace: "pre-line",
          ...rise(title),
        }}
      >
        {ch.title}
      </div>
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: ch.title.includes("\n") ? 896 : 790,
          textAlign: "center",
          fontFamily: fonts.ui,
          fontWeight: 500,
          fontSize: 40,
          lineHeight: 1.2,
          color: p.blueSoft,
          textWrap: "balance",
          ...rise(line),
        }}
      >
        {ch.cardLine}
      </div>
    </div>
  );
};

/** End card: wordmark, audience, CTA pill, contact line. */
const EndContent: React.FC<{ props: DemoProps; L: DemoLayout; card: CardWindow; opacity: number; p: Palette }> = ({
  props,
  L,
  card,
  opacity,
  p,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t0 = card.full - 6;
  const wm = pop(frame, fps, t0, springs.smooth);
  const aud = pop(frame, fps, t0 + 8, springs.smooth);
  const btn = pop(frame, fps, t0 + 16, springs.bouncy);
  const arrow = pop(frame, fps, t0 + 22, springs.pop);
  const contact = pop(frame, fps, t0 + 28, springs.smooth);
  const buddyIn = pop(frame, fps, t0 + 4, springs.bouncy);
  const nudge = frame > t0 + 34 ? Math.max(0, Math.sin((frame - t0 - 34) / 5)) * 8 : 0;
  const hopU = interpolate(frame, [t0 + 40, t0 + 54], [0, 1], clamp);
  const hop = Math.sin(Math.PI * hopU) * 36;
  const blink = blinkScale(frame, [t0 + 70]);
  const rise = (s: number) => ({ opacity: Math.min(1, s * 1.3), transform: `translateY(${(1 - s) * 26}px)` });
  const e = props.end;

  const W = L.wide;
  const BS = W ? 210 : 170;
  const cx = W ? 960 : 540;
  const top = W ? { buddy: 300, wm: 320, aud: 560, btn: 705, contact: 865 } : { buddy: 480, wm: 520, aud: 680, btn: 840, contact: 990 };
  const buddyLeft = W ? 1500 : cx - BS / 2;
  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
      {W ? (
        <div style={{ position: "absolute", left: 110, top: 70, fontFamily: fonts.display, fontWeight: 500, fontSize: 36, color: p.blueSoft }}>
          {props.kicker}
        </div>
      ) : null}
      <Buddy
        size={BS}
        body={p.white}
        eye={p.blueMascot}
        blink={blink}
        look={{ x: W ? -0.8 : 0, y: W ? 0 : 0.6 }}
        style={{
          position: "absolute",
          left: buddyLeft,
          top: (W ? 720 : top.buddy) - BS * BUDDY_RATIO - hop + (1 - buddyIn) * 60,
          opacity: Math.min(1, buddyIn * 1.5),
        }}
      />
      <div style={{ position: "absolute", left: 0, width: W ? 1920 : 1080, top: top.wm, display: "flex", justifyContent: "center", ...rise(wm) }}>
        <Wordmark size={W ? 160 : 124} betaal={p.blueSoft} buddy={p.white} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          width: W ? 1920 : 1080,
          top: top.aud,
          textAlign: "center",
          fontFamily: fonts.display,
          fontWeight: 500,
          fontSize: W ? 50 : 44,
          lineHeight: 1.14,
          letterSpacing: "-0.02em",
          color: p.white,
          whiteSpace: "pre-line",
          ...rise(aud),
        }}
      >
        {e.audience}
      </div>
      <div style={{ position: "absolute", left: 0, width: W ? 1920 : 1080, top: top.btn, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `scale(${(W ? 1.1 : 1) * (0.5 + 0.5 * btn)})`, opacity: Math.min(1, btn * 1.5) }}>
          <CtaPill text={e.button} arrowIn={arrow} arrowNudge={nudge} />
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          width: W ? 1920 : 1080,
          top: top.contact,
          textAlign: "center",
          fontFamily: fonts.ui,
          fontWeight: 500,
          fontSize: W ? 40 : 38,
          color: p.blueSoft,
          ...rise(contact),
        }}
      >
        {e.contact}
      </div>
    </div>
  );
};

export const ChapterPanel: React.FC<{ props: DemoProps; tl: DemoTimeline; L: DemoLayout }> = ({ props, tl, L }) => {
  const frame = useCurrentFrame();
  const p = usePalette();

  let e = 0;
  tl.cards.forEach((c) => {
    e = Math.max(e, extentOf(frame, c, tl.panel));
  });
  // Card shown: the latest card that has started sliding out.
  let card = tl.cards[0];
  tl.cards.forEach((c) => {
    if (frame >= c.outStart) card = c;
  });
  // Side bar: the chapter whose picture is playing.
  let side = tl.cards[0];
  tl.cards.forEach((c) => {
    if (c.chapter < 5 && frame >= c.backStart) side = c;
  });
  const pull = interpolate(frame, [card.outStart - 8, card.outStart + 4], [0, 1], clamp);
  const thick = L.panelMin + (L.panelMax - L.panelMin) * e;
  const cardOpacity = smooth(e, 0.5, 0.95);
  const sideOpacity = 1 - smooth(e, 0.04, 0.35);
  const activeTab = Math.min(4, card.chapter);

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: L.wide ? thick : L.width,
          height: L.wide ? L.height : thick,
          background: p.blue,
          overflow: "hidden",
          boxShadow: "0 0 50px rgba(1, 30, 140, 0.18)",
        }}
      >
        {sideOpacity > 0.01 ? (
          <SideContent props={props} L={L} chapter={side.chapter} contentStart={side.contentStart} opacity={sideOpacity} p={p} />
        ) : null}
        {cardOpacity > 0.01 ? (
          card.chapter === 5 ? (
            <EndContent props={props} L={L} card={card} opacity={cardOpacity} p={p} />
          ) : (
            <CardContent props={props} L={L} card={card} opacity={cardOpacity} p={p} />
          )
        ) : null}
      </div>
      <Tabs L={L} edge={thick} active={activeTab} pull={pull * (1 - e)} p={p} />
    </>
  );
};
