import React from "react";
import { AbsoluteFill } from "remotion";
import { Buddy, BUDDY_RATIO } from "../components/Buddy";
import { Checkmark } from "../components/Checkmark";
import { SafeZones } from "../components/SafeZones";
import { SceneBg, Stage } from "../components/Stage";
import { Headline, Subline } from "../components/Text";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider, usePalette } from "../lib/palette";
import { fonts, headlineTracking } from "../theme";
import type { Gm4Props } from "./schema";

const CARD = { w: 470, h: 600, top: 130, gap: 30 } as const;
const BUDDY = 120;

const Cross: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{ display: "block", flexShrink: 0 }}>
    <path d="M10 10 L30 30 M30 10 L10 30" stroke={color} strokeWidth={6} strokeLinecap="round" />
  </svg>
);

const Card: React.FC<{ x: number; title: string; items: string[]; good: boolean }> = ({ x, title, items, good }) => {
  const p = usePalette();
  const bg = good ? p.blue : p.grey;
  const fg = good ? p.white : p.ink;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: CARD.top,
        width: CARD.w,
        height: CARD.h,
        borderRadius: 48,
        background: bg,
        padding: "48px 40px",
        boxSizing: "border-box",
        boxShadow: good ? "0 30px 60px rgba(1, 40, 160, 0.22)" : "none",
      }}
    >
      <div
        style={{
          fontFamily: fonts.display,
          fontWeight: 500,
          fontSize: 50,
          lineHeight: 1.02,
          letterSpacing: headlineTracking,
          whiteSpace: "pre-line",
          color: good ? p.white : p.greyText,
          minHeight: 110,
        }}
      >
        {title}
      </div>
      <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 34 }}>
        {items.map((it) => (
          <div key={it} style={{ display: "flex", alignItems: "flex-start", gap: 20 }}>
            <div style={{ marginTop: 4 }}>
              {good ? <Checkmark size={44} color={p.red} progress={1} strokeWidth={14} /> : <Cross size={40} color={p.greyText} />}
            </div>
            <div
              style={{
                fontFamily: fonts.display,
                fontSize: 40,
                lineHeight: 1.12,
                whiteSpace: "pre-line",
                color: fg,
                textDecoration: good ? "none" : "line-through",
                textDecorationColor: p.greyText,
                textDecorationThickness: 3,
              }}
            >
              {it}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Inner: React.FC<Gm4Props> = (props) => {
  const p = usePalette();
  const x0 = (1080 - (CARD.w * 2 + CARD.gap)) / 2;
  const x1 = x0 + CARD.w + CARD.gap;
  return (
    <SceneBg color={p.light}>
      <Headline text={props.headline} color={p.blue} delay={-30} stagger={2} />
      <Stage offsetY={30}>
        <Card x={x0} title={props.left.title} items={props.left.items} good={false} />
        <Card x={x1} title={props.right.title} items={props.right.items} good />
        {/* Buddy sits on top of his own card */}
        <Buddy
          size={BUDDY}
          body={p.blueMascot}
          eye={p.white}
          blink={0.2}
          look={{ x: -0.4, y: 0.2 }}
          style={{ position: "absolute", left: x1 + CARD.w - BUDDY - 40, top: CARD.top - BUDDY * BUDDY_RATIO + 6 }}
        />
      </Stage>
      <Subline text={props.subline} color={p.blue} delay={-30} />
    </SceneBg>
  );
};

// Static image ad GM4: export the last frame (npm run still:gratis-maand-gm:statics).
export const Gm4Static: React.FC<Gm4Props> = (props) => (
  <PaletteProvider colors={props.colors}>
    <AdSafeZoneProvider enabled={props.adSafeZone}>
      <AbsoluteFill style={{ background: props.colors.light }}>
        <Inner {...props} />
        {props.showSafeZones ? <SafeZones /> : null}
      </AbsoluteFill>
    </AdSafeZoneProvider>
  </PaletteProvider>
);
