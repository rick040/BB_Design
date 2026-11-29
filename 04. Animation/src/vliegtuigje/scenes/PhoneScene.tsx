import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Arrow } from "../../components/CtaPill";
import { Phone } from "../../components/Phone";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { bezier, PaperPlane, planeBox, trailPath } from "../PaperPlane";
import { PHONE, type VliegtuigjeProps } from "../schema";

// Scene 1+2: one continuous shot on the phone. The headline swaps at
// `forwardAt`; later beats are relative to it (F + n).
export const PHONE_T = {
  mark: 26, // amount gets a yellow mark
  markDue: 36, // due date gets a yellow mark
  tap: 6, // F+6: tap on "Doorsturen"
  to: 12, // F+12: "Aan:" field slides in
  typeFrom: 18, // F+18..F+42: address types itself
  typeLen: 24,
  lift: 46, // F+46: the bill lifts out of the phone
  fold: 54, // F+54..F+68: it folds into a paper plane
  foldLen: 14,
  fly: 70, // F+70..F+100: the plane flies off, dashed trail
  flyLen: 30,
  sent: 80, // F+80: "Doorgestuurd" toast in the phone
};

const SCREEN_X = PHONE.x + 16;
const SCREEN_Y = PHONE.y + 16;
const SCREEN_W = PHONE.w - 32;
const CARD = { x: 22, y: 220, w: SCREEN_W - 44, h: 330 };
const CARD_CX = SCREEN_X + CARD.x + CARD.w / 2;
const CARD_CY = SCREEN_Y + CARD.y + CARD.h / 2;
const PLANE_L = 270;

export const PhoneScene: React.FC<{
  bill: VliegtuigjeProps["bill"];
  mail: VliegtuigjeProps["mail"];
  forward: VliegtuigjeProps["forward"];
  forwardAt: number;
}> = ({ bill, mail, forward, forwardAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const F = forwardAt;
  const r = (n: number) => F + n;

  const mark = interpolate(frame, [PHONE_T.mark, PHONE_T.mark + 10], [0, 1], clamp);
  const markDue = interpolate(frame, [PHONE_T.markDue, PHONE_T.markDue + 10], [0, 1], clamp);
  const tap = interpolate(frame, [r(PHONE_T.tap), r(PHONE_T.tap + 3), r(PHONE_T.tap + 8)], [1, 0.9, 1], clamp);
  const ripple = interpolate(frame, [r(PHONE_T.tap + 1), r(PHONE_T.tap + 16)], [0, 1], clamp);
  const toIn = interpolate(frame, [r(PHONE_T.to), r(PHONE_T.to + 10)], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const typed = Math.round(
    interpolate(frame, [r(PHONE_T.typeFrom), r(PHONE_T.typeFrom + PHONE_T.typeLen)], [0, forward.address.length], clamp),
  );
  const caret = Math.floor(frame / 8) % 2 === 0 && typed < forward.address.length;
  const lift = interpolate(frame, [r(PHONE_T.lift), r(PHONE_T.lift + 10)], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const fold = interpolate(frame, [r(PHONE_T.fold), r(PHONE_T.fold + PHONE_T.foldLen)], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const contentOut = interpolate(frame, [r(PHONE_T.fold), r(PHONE_T.fold + 5)], [1, 0], clamp);
  const fly = interpolate(frame, [r(PHONE_T.fly), r(PHONE_T.fly + PHONE_T.flyLen)], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.quad),
  });
  const sent = pop(frame, fps, r(PHONE_T.sent), springs.bouncy);

  // Lifted card position (stage coords)
  const start: [number, number] = [CARD_CX, CARD_CY - 70];
  const ctrl: [number, number] = [CARD_CX + 380, CARD_CY - 220];
  const end: [number, number] = [CARD_CX + 760, CARD_CY - 620];
  const b = bezier(start, ctrl, end, fly);
  const cx = frame < r(PHONE_T.fly) ? CARD_CX : b.x;
  const cy = frame < r(PHONE_T.fly) ? CARD_CY - 70 * lift : b.y;
  const sheetScale = 1 - 0.1 * lift;
  const angle = frame < r(PHONE_T.fly) ? -14 * fold : b.angle;

  const sheetW = CARD.w * sheetScale;
  const sheetH = CARD.h * sheetScale;
  const box = planeBox(sheetW, sheetH, PLANE_L);

  const h1Out = interpolate(frame, [F - 3, F + 2], [0, 1], clamp);

  const Row: React.FC<{ label: string; value: string; m: number }> = ({ label, value, m }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 31 }}>
      <span style={{ color: "#4a4a55" }}>{label}</span>
      <span
        style={{
          fontWeight: 650,
          color: p.ink,
          padding: "0 8px",
          borderRadius: 8,
          background: `linear-gradient(${p.red}, ${p.red}) no-repeat 0 85% / ${m * 100}% 42%`,
        }}
      >
        {value}
      </span>
    </div>
  );

  return (
    <SceneBg color={p.light}>
      <div style={{ opacity: 1 - h1Out }}>
        <Headline text={mail.headline} color={p.blue} delay={-12} stagger={3} />
      </div>
      {frame >= F - 1 ? <Headline text={forward.headline} color={p.blue} delay={F + 1} stagger={3} /> : null}

      <Stage offsetY={30}>
        <Phone
          width={PHONE.w}
          height={PHONE.h}
          screen="#eef2fb"
          style={{ position: "absolute", left: PHONE.x, top: PHONE.y }}
        >
          <div style={{ position: "absolute", inset: 0, fontFamily: fonts.ui }}>
            <div style={{ position: "absolute", left: 30, top: 70, fontSize: 28, color: p.blueMid, fontWeight: 500 }}>
              ‹ {mail.inbox}
            </div>
            {/* "Aan:" field of the forward screen */}
            <div
              style={{
                position: "absolute",
                left: 18,
                right: 18,
                top: 120,
                height: 80,
                borderRadius: 20,
                background: p.white,
                boxShadow: "0 6px 18px rgba(1,30,140,0.08)",
                display: "flex",
                alignItems: "center",
                padding: "0 18px",
                gap: 10,
                fontSize: 25,
                opacity: toIn,
                transform: `translateY(${(1 - toIn) * -24}px)`,
                whiteSpace: "nowrap",
                overflow: "hidden",
              }}
            >
              <span style={{ color: p.greyText }}>{forward.toLabel}</span>
              <span style={{ color: p.ink, fontWeight: 600 }}>
                {forward.address.slice(0, typed)}
                <span style={{ opacity: caret ? 1 : 0, color: p.blueMid }}>|</span>
              </span>
            </div>
            {/* Forward button */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 600,
                transform: `translateX(-50%) scale(${tap})`,
                height: 90,
                padding: "0 30px 0 12px",
                borderRadius: 38,
                background: p.blueMid,
                color: p.white,
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontSize: 32,
                fontWeight: 600,
                opacity: 1 - lift,
              }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Arrow size={30} />
              </div>
              {mail.forward}
              <div
                style={{
                  position: "absolute",
                  left: 39 - 60 * ripple,
                  top: 38 - 60 * ripple,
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
                top: 380,
                transform: `translateX(-50%) scale(${sent})`,
                opacity: Math.min(1, sent * 1.5),
                background: p.ink,
                color: p.white,
                borderRadius: 24,
                padding: "16px 26px",
                fontSize: 28,
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              ✓ Doorgestuurd
            </div>
          </div>
        </Phone>

        {/* Dashed flight trail */}
        {fly > 0 ? (
          <svg
            width={1080}
            height={900}
            style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
          >
            <path
              d={trailPath(start, ctrl, end, fly)}
              fill="none"
              stroke={p.blueMid}
              strokeOpacity={0.45}
              strokeWidth={7}
              strokeDasharray="20 18"
              strokeLinecap="round"
            />
          </svg>
        ) : null}

        {/* The bill: a card in the phone, then a sheet, then a plane */}
        <div
          style={{
            position: "absolute",
            left: cx - box / 2,
            top: cy - box / 2,
            width: box,
            height: box,
            transform: `rotate(${angle}deg)`,
            filter: `drop-shadow(0 ${8 + 20 * lift}px ${14 + 20 * lift}px rgba(1,30,140,${0.1 + 0.15 * lift}))`,
          }}
        >
          <PaperPlane
            fold={fold}
            sheetW={sheetW}
            sheetH={sheetH}
            planeL={PLANE_L}
            paper={p.white}
            shade={p.blueSoft}
            style={{ position: "absolute", left: 0, top: 0 }}
          />
          <div
            style={{
              position: "absolute",
              left: (box - sheetW) / 2,
              top: (box - sheetH) / 2,
              width: sheetW,
              height: sheetH,
              padding: "30px 30px",
              boxSizing: "border-box",
              fontFamily: fonts.ui,
              opacity: contentOut,
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: "50%",
                  background: p.grey,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 30,
                  fontWeight: 600,
                  color: p.blueMid,
                }}
              >
                {bill.sender[0]}
              </div>
              <div>
                <div style={{ fontSize: 31, fontWeight: 650, color: p.ink }}>{bill.sender}</div>
                <div style={{ fontSize: 25, color: p.greyText }}>{bill.subject}</div>
              </div>
            </div>
            <div style={{ height: 2, background: p.grey, margin: "4px 0" }} />
            <Row label={bill.amountLabel} value={bill.amount} m={mark} />
            <Row label={bill.dueLabel} value={bill.dueShort} m={markDue} />
          </div>
        </div>
      </Stage>
    </SceneBg>
  );
};
