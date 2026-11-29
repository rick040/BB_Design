import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Phone } from "../components/Phone";
import { clamp } from "../lib/anim";
import { usePalette } from "../lib/palette";
import { fonts } from "../theme";
import { CalendarIcon } from "../zo-werkt-het/components/CalendarIcon";

// Campagne "Rustig op tijd": the seintje always comes from the viewer's own
// agenda on their phone (generic agenda icon, no BetaalBuddy app: Buddy has
// no app). Shared by several videos of this campaign.

export type LockNotice = {
  date: string;
  clock: string;
  appName: string;
  time: string;
  line1: string;
  line2: string;
};

export const LOCK_PHONE = { w: 410, h: 890 };

export const AgendaLockScreen: React.FC<{
  notice: LockNotice;
  day: number;
  /** Scene-local frame at which the notification slides in. */
  slideAt: number;
  /** Scene-local frame of a short, soft buzz (or -1 for none). */
  buzzAt?: number;
  /** false = lock screen only; draw <AgendaNotice> on top yourself (bigger). */
  showNotice?: boolean;
  style?: React.CSSProperties;
}> = ({ notice, day, slideAt, buzzAt = -1, showNotice = true, style }) => {
  const frame = useCurrentFrame();
  const p = usePalette();
  const slide = interpolate(frame, [slideAt, slideAt + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.2)),
  });
  // Soft and short: this audience gets no harsh shaking.
  const tb = frame - buzzAt;
  const buzz = buzzAt >= 0 && tb >= 0 && tb <= 10 ? Math.sin(tb * 2.4) * 4 * (1 - tb / 10) : 0;

  return (
    <div style={{ transform: `translateX(${buzz}px)`, ...style }}>
      <Phone width={LOCK_PHONE.w} height={LOCK_PHONE.h} screen={p.blueMascot}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 90,
            textAlign: "center",
            fontFamily: fonts.ui,
            color: p.white,
          }}
        >
          <div style={{ fontSize: 26, opacity: 0.85 }}>{notice.date}</div>
          <div style={{ fontSize: 120, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            {notice.clock}
          </div>
        </div>
        {showNotice ? (
        <div
          style={{
            position: "absolute",
            left: 12,
            right: 12,
            top: 330,
            borderRadius: 34,
            background: "rgba(255,255,255,0.97)",
            padding: "18px 18px",
            display: "flex",
            gap: 14,
            alignItems: "center",
            fontFamily: fonts.ui,
            boxShadow: "0 18px 40px rgba(0, 10, 60, 0.3)",
            opacity: Math.min(1, slide * 2),
            transform: `translateY(${(1 - slide) * -300}px)`,
          }}
        >
          <CalendarIcon size={64} day={String(day)} band={p.blue} ink={p.ink} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontSize: 24, fontWeight: 600, color: p.ink }}>{notice.appName}</span>
              <span style={{ fontSize: 20, color: p.greyText }}>{notice.time}</span>
            </div>
            <div style={{ fontSize: 23, fontWeight: 650, color: p.ink, marginTop: 4, lineHeight: 1.2 }}>
              {notice.line1}
            </div>
            <div style={{ fontSize: 21, color: "#4a4a55", marginTop: 2 }}>{notice.line2}</div>
          </div>
        </div>
        ) : null}
      </Phone>
    </div>
  );
};

/**
 * The same agenda notification, drawn large (for readability on a Reel) so
 * it can sit over a smaller lock screen. `slide` 0..1 drops it in from above.
 */
export const AgendaNotice: React.FC<{
  notice: LockNotice;
  day: number;
  width?: number;
  slide: number;
  style?: React.CSSProperties;
}> = ({ notice, day, width = 920, slide, style }) => {
  const p = usePalette();
  return (
    <div
      style={{
        width,
        borderRadius: 44,
        background: "rgba(255,255,255,0.98)",
        padding: "26px 28px",
        boxSizing: "border-box",
        display: "flex",
        gap: 24,
        alignItems: "center",
        fontFamily: fonts.ui,
        boxShadow: "0 30px 70px rgba(0, 10, 60, 0.35)",
        opacity: Math.min(1, slide * 2),
        transform: `translateY(${(1 - slide) * -160}px) scale(${0.9 + 0.1 * slide})`,
        ...style,
      }}
    >
      <CalendarIcon size={100} day={String(day)} band={p.blue} ink={p.ink} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: 30, fontWeight: 600, color: p.ink }}>{notice.appName}</span>
          <span style={{ fontSize: 26, color: p.greyText }}>{notice.time}</span>
        </div>
        <div style={{ fontSize: 36, fontWeight: 650, color: p.ink, marginTop: 6, lineHeight: 1.15 }}>
          {notice.line1}
        </div>
        <div style={{ fontSize: 31, color: "#4a4a55", marginTop: 4 }}>{notice.line2}</div>
      </div>
    </div>
  );
};
