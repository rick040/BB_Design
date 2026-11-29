import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { Arrow } from "../../components/CtaPill";
import { Phone } from "../../components/Phone";
import { SceneBg } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { BellGlyph } from "../../draaiknop/DialStage";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { AgendaNotice } from "../../rustig/AgendaLockScreen";
import { fonts } from "../../theme";
import { CoffeeCup } from "../CoffeeCup";
import type { SamenInstellenProps } from "../schema";
import { C1Stage, CUP_LEFT_X, CUP_RIGHT_X, CUP_TOP, PHONE_BOX, PHONE_TOP, Table } from "../TableStage";

// Scene 3 (blue): the cups are empty. A test bill is forwarded on the phone,
// it shows up in the agenda and the seintje drops in, drawn large on top.
export const PROEF_T = {
  headline: 4,
  tap: 20,
  sent: 28,
  swap: 40, // 40..52 the mail slides out, the agenda slides in
  swapLen: 12,
  block: 52, // agenda block pops
  notice: 62, // large agenda seintje drops in
  buzz: 76,
  buddy: 74, // Buddy rises from behind the seintje
  blink: [104],
};

const NOTICE_Y = 400;

export const ProefScene: React.FC<{
  proef: SamenInstellenProps["proef"];
  notify: SamenInstellenProps["notify"];
  coffee: SamenInstellenProps["coffee"];
}> = ({ proef, notify, coffee }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const T = PROEF_T;

  const tap = interpolate(frame, [T.tap, T.tap + 3, T.tap + 8], [1, 0.9, 1], clamp);
  const ripple = interpolate(frame, [T.tap + 1, T.tap + 16], [0, 1], clamp);
  const sent = pop(frame, fps, T.sent, springs.bouncy);
  const sentOut = interpolate(frame, [T.swap, T.swap + 6], [1, 0], clamp);
  const swap = interpolate(frame, [T.swap, T.swap + T.swapLen], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const block = pop(frame, fps, T.block, springs.pop);
  const slide = interpolate(frame, [T.notice, T.notice + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.2)),
  });
  const tb = frame - T.buzz;
  const buzz = tb >= 0 && tb <= 10 ? Math.sin(tb * 2.4) * 4 * (1 - tb / 10) : 0;
  const peek = interpolate(frame, [T.buddy, T.buddy + 12], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.4)),
  });
  const SW = PHONE_BOX.w - 32;

  const cup = {
    frame,
    level: 0.035,
    slosh: 0,
    steam: 0,
    glass: "rgba(255,255,255,0.16)",
    glassLine: p.blueSoft,
    coffee: coffee.coffee,
    crema: coffee.crema,
    saucer: p.blueMid,
    steamColor: p.blueSoft,
  };

  return (
    <SceneBg color={p.blue}>
      <Headline text={proef.headline} color={p.white} delay={T.headline} stagger={3} />
      <C1Stage>
        <Table color={coffee.tableOnBlue} edge={p.blueMid} />
        <CoffeeCup {...cup} handle="left" style={{ position: "absolute", left: CUP_LEFT_X, top: CUP_TOP }} />
        <CoffeeCup {...cup} handle="right" style={{ position: "absolute", left: CUP_RIGHT_X, top: CUP_TOP }} />

        <Phone
          width={PHONE_BOX.w}
          height={PHONE_BOX.h}
          screen="#eef2fb"
          style={{ position: "absolute", left: PHONE_BOX.x, top: PHONE_TOP }}
        >
          <div style={{ position: "absolute", inset: 0, fontFamily: fonts.ui }}>
            {/* Mail with the test bill */}
            <div style={{ position: "absolute", inset: 0, transform: `translateX(${-swap * SW}px)` }}>
              <div style={{ position: "absolute", left: 30, top: 70, fontSize: 28, color: p.blueMid, fontWeight: 500 }}>
                ‹ {proef.inbox}
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 20,
                  right: 20,
                  top: 140,
                  borderRadius: 30,
                  background: p.white,
                  boxShadow: "0 10px 26px rgba(1,30,140,0.1)",
                  padding: "28px 26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div
                    style={{
                      width: 70,
                      height: 70,
                      borderRadius: "50%",
                      background: p.grey,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 32,
                      fontWeight: 600,
                      color: p.blueMid,
                    }}
                  >
                    {proef.sender[0]}
                  </div>
                  <div>
                    <div style={{ fontSize: 34, fontWeight: 650, color: p.ink }}>{proef.sender}</div>
                    <div style={{ fontSize: 28, color: "#6b6b75" }}>{proef.subject}</div>
                  </div>
                </div>
                <div style={{ height: 2, background: p.grey }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32 }}>
                  <span style={{ color: "#6b6b75" }}>{proef.dueLabel}</span>
                  <span style={{ fontWeight: 650, color: p.ink }}>{proef.dueShort}</span>
                </div>
              </div>
              {/* Forward button */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: 470,
                  transform: `translateX(-50%) scale(${tap})`,
                  height: 92,
                  padding: "0 32px 0 12px",
                  borderRadius: 46,
                  background: p.blueMid,
                  color: p.white,
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  fontSize: 34,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Arrow size={30} />
                </div>
                {proef.forward}
                <div
                  style={{
                    position: "absolute",
                    left: 40 - 60 * ripple,
                    top: 46 - 60 * ripple,
                    width: 120 * ripple,
                    height: 120 * ripple,
                    borderRadius: "50%",
                    border: `4px solid ${p.blueMid}`,
                    opacity: ripple > 0 && ripple < 1 ? 1 - ripple : 0,
                  }}
                />
              </div>
              {/* Toast */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: 620,
                  transform: `translateX(-50%) scale(${sent})`,
                  opacity: Math.min(1, sent * 1.5) * sentOut,
                  background: p.ink,
                  color: p.white,
                  borderRadius: 26,
                  padding: "16px 28px",
                  fontSize: 30,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                ✓ {proef.sent}
              </div>
            </div>

            {/* The agenda after forwarding */}
            <div style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - swap) * SW}px)` }}>
              <div
                style={{
                  position: "absolute",
                  left: 30,
                  top: 74,
                  fontSize: 32,
                  fontWeight: 650,
                  color: p.ink,
                }}
              >
                {proef.agendaDay}
              </div>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: 30,
                    right: 24,
                    top: 260 + i * 92,
                    height: 2,
                    background: p.grey,
                  }}
                >
                  <span style={{ position: "absolute", top: -14, left: 0, fontSize: 22, color: p.greyText }}>
                    {`${9 + i}:00`}
                  </span>
                </div>
              ))}
              <div
                style={{
                  position: "absolute",
                  left: 22,
                  right: 22,
                  top: 140,
                  height: 92,
                  borderRadius: 22,
                  background: p.blueMid,
                  color: p.white,
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "0 22px",
                  fontSize: 34,
                  fontWeight: 650,
                  transform: `scale(${0.8 + 0.2 * block})`,
                  opacity: Math.min(1, block * 1.5),
                }}
              >
                <BellGlyph color={p.white} size={34} />
                {proef.agendaTitle}
              </div>
            </div>
          </div>
        </Phone>

        {/* Buddy rises from behind the seintje, right of the phone, and looks at it */}
        <Buddy
          size={140}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, T.blink)}
          look={{ x: -0.6, y: 0.6 }}
          style={{
            position: "absolute",
            left: 812,
            top: NOTICE_Y + 8 + (1 - peek) * 150 - 140 * BUDDY_RATIO,
            opacity: peek > 0 ? 1 : 0,
          }}
        />

        <div style={{ position: "absolute", left: 80, top: NOTICE_Y, transform: `translateX(${buzz}px)` }}>
          <AgendaNotice notice={notify} day={proef.dueDay} slide={slide} />
        </div>
      </C1Stage>
    </SceneBg>
  );
};
