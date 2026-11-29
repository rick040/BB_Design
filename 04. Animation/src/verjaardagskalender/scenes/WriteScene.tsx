import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { BellGlyph } from "../../draaiknop/DialStage";
import { Cake, CalendarPage, PaperPage, Rings, rowGeom } from "../CalendarPage";
import { PAGE, type VerjaardagProps } from "../schema";

// Scene 3 (blue): Buddy writes the bills between the birthdays with a thick
// marker; then the paper page morphs into the agenda on a phone.
export const WRITE_T = {
  write: [22, 58], // start of each bill
  writeLen: 18,
  hop: 44, // hop to the next row (44..54)
  hopLen: 10,
  morph: 86, // 86..112 paper page → phone agenda
  morphLen: 26,
  bells: 116,
  happy: 120,
};

const S = 0.9;
const T = 50;
const toStage = (x: number, y: number) => ({ x: 540 + (PAGE.x + x - 540) * S, y: T + PAGE.y + y * S });
const PHONE = { x: 345, y: 50, w: 390, h: 800 };
const BUDDY = 140;

export const WriteScene: React.FC<{
  calendar: VerjaardagProps["calendar"];
  write: VerjaardagProps["write"];
  agenda: VerjaardagProps["agenda"];
}> = ({ calendar, write, agenda }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const g = rowGeom(PAGE.w, PAGE.h);
  const bills = write.bills;

  const progress = bills.map((_, i) => {
    const s = WRITE_T.write[i] ?? WRITE_T.write[WRITE_T.write.length - 1] + 36 * i;
    return interpolate(frame, [s, s + WRITE_T.writeLen], [0, 1], clamp);
  });

  // Where the marker tip is: current bill row, along the written word
  let cur = 0;
  bills.forEach((_, i) => {
    const s = WRITE_T.write[i] ?? 0;
    if (frame >= s - 14) cur = i;
  });
  const rowOf = (i: number) => {
    const r = g.pos(bills[i].day);
    return { x: r.x + 54, y: r.y + g.rowH / 2 };
  };
  const a = rowOf(Math.max(0, cur - 1));
  const b = rowOf(cur);
  const hopU =
    cur > 0 ? interpolate(frame, [WRITE_T.hop, WRITE_T.hop + WRITE_T.hopLen], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) }) : 1;
  const rowY = a.y + (b.y - a.y) * hopU;
  const word = bills[cur].name.length * 18;
  const tipPage = { x: b.x + word * (progress[cur] ?? 0), y: rowY };
  const tip = toStage(tipPage.x, tipPage.y);
  const lift = cur > 0 ? Math.sin(Math.PI * hopU) * 50 : 0;

  const morph = interpolate(frame, [WRITE_T.morph, WRITE_T.morph + WRITE_T.morphLen], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const src = { x: toStage(0, 0).x, y: toStage(0, 0).y, w: PAGE.w * S, h: PAGE.h * S };
  const rect = {
    x: src.x + (PHONE.x - src.x) * morph,
    y: src.y + (PHONE.y - src.y) * morph,
    w: src.w + (PHONE.w - src.w) * morph,
    h: src.h + (PHONE.h - src.h) * morph,
  };
  const oldOut = interpolate(morph, [0, 0.5], [1, 0], clamp);
  const newIn = interpolate(morph, [0.5, 1], [0, 1], clamp);
  const bells = pop(frame, fps, WRITE_T.bells, springs.pop);
  const happy = frame > WRITE_T.happy && frame < WRITE_T.happy + 14 ? 0.18 : blinkScale(frame, [30, 100]);
  const writing = progress.some((v) => v > 0 && v < 1);
  const wobble = writing ? Math.sin(frame * 1.6) * 3 : 0;

  // Buddy: left of the page, next to the row; walks to the phone's side after the morph
  // Buddy stands right next to his marker; after the morph he steps aside.
  const holdX = Math.max(120, tip.x - 205);
  const bx = holdX + (170 - holdX) * morph;
  const feetY = tip.y + 90 - lift;
  const feet = feetY + (600 - feetY) * morph;

  return (
    <SceneBg color={p.blue}>
      <Headline text={write.headline} color={p.white} delay={6} stagger={2} sizeFactor={0.78} />
      <Stage offsetY={40}>
        {/* Paper page → phone */}
        <div
          style={{
            position: "absolute",
            left: rect.x,
            top: rect.y,
            width: rect.w,
            height: rect.h,
            borderRadius: 6 + 52 * morph,
            background: "#0b1640",
            padding: 14 * morph,
            boxSizing: "border-box",
            boxShadow: "0 30px 70px rgba(0,10,80,0.35)",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              borderRadius: 4 + 40 * morph,
              background: p.white,
              overflow: "hidden",
            }}
          >
            {oldOut > 0 ? (
              <div style={{ opacity: oldOut, transform: `scale(${(rect.w - 28 * morph) / PAGE.w})`, transformOrigin: "0 0" }}>
                <div style={{ position: "relative", width: PAGE.w, height: PAGE.h }}>
                  <PaperPage w={PAGE.w} h={PAGE.h} style={{ left: 0, top: 0, boxShadow: "none" }}>
                    <CalendarPage
                      w={PAGE.w}
                      h={PAGE.h}
                      month={calendar.nextMonth}
                      entries={calendar.nextEntries}
                      bills={bills}
                      billProgress={progress}
                    />
                  </PaperPage>
                </div>
              </div>
            ) : null}
            {newIn > 0 ? (
              <div style={{ position: "absolute", inset: 0, opacity: newIn, fontFamily: fonts.ui, padding: "62px 22px 0" }}>
                <div style={{ fontSize: 40, fontWeight: 650, color: p.ink, marginBottom: 20 }}>{agenda.title}</div>
                {agenda.rows.map((r, i) => {
                  const bill = r.kind === "bill";
                  return (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        padding: "18px 16px",
                        marginBottom: 14,
                        borderRadius: 20,
                        background: bill ? "#eaf0ff" : "#f5f6fa",
                        borderLeft: `8px solid ${bill ? p.blueMid : "#f7b6c8"}`,
                      }}
                    >
                      <div style={{ width: 78, fontSize: 24, fontWeight: 600, color: p.greyText }}>{r.date}</div>
                      <div style={{ flex: 1, fontSize: 28, fontWeight: 650, color: p.ink, whiteSpace: "nowrap", overflow: "hidden" }}>
                        {r.title}
                      </div>
                      {bill ? (
                        <div
                          style={{
                            width: 46,
                            height: 46,
                            borderRadius: 13,
                            background: p.red,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            transform: `scale(${1 + 0.25 * Math.sin(Math.PI * Math.min(1, bells))})`,
                          }}
                        >
                          <BellGlyph color={p.ink} size={26} />
                        </div>
                      ) : (
                        <Cake size={40} />
                      )}
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
          {morph < 0.5 ? (
            <div style={{ position: "absolute", left: 0, top: 0, width: rect.w, opacity: oldOut, transform: `scale(${rect.w / PAGE.w})`, transformOrigin: "0 0" }}>
              <div style={{ position: "relative", width: PAGE.w }}>
                <Rings w={PAGE.w} color="#c7d3ff" />
              </div>
            </div>
          ) : null}
        </div>

        {/* Marker */}
        {morph < 0.3 ? (
          <div
            style={{
              position: "absolute",
              left: tip.x - 6,
              top: tip.y - 150 + wobble,
              width: 34,
              height: 150,
              transformOrigin: "50% 100%",
              transform: "rotate(-40deg)",
              opacity: 1 - morph / 0.3,
            }}
          >
            <div style={{ position: "absolute", left: 4, top: 0, width: 26, height: 40, borderRadius: 8, background: p.white }} />
            <div style={{ position: "absolute", left: 0, top: 34, width: 34, height: 100, borderRadius: 10, background: p.blueMid, border: `3px solid ${p.white}`, boxSizing: "border-box" }} />
            <div style={{ position: "absolute", left: 10, top: 132, width: 14, height: 18, borderRadius: "0 0 7px 7px", background: p.blueMid }} />
          </div>
        ) : null}

        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={happy}
          look={{ x: morph > 0.5 ? 0.8 : 0.9, y: morph > 0.5 ? -0.2 : 0.3 }}
          squash={writing ? 1 + 0.04 * Math.sin(frame * 1.6) : 1}
          style={{ position: "absolute", left: bx - BUDDY / 2, top: feet - BUDDY * BUDDY_RATIO }}
        />
      </Stage>
    </SceneBg>
  );
};
