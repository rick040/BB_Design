import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import type { PortemonneeProps } from "../schema";
import { Wallet } from "../Wallet";

// Scene 1+2 (light): the closed wallet. At `knockAt` Buddy walks up, the
// wallet gently shakes "no", Buddy nods and sits down next to it.
export const WALLET_T = {
  click: 30, // padlock clicks
  walk: 6, // K+6..K+30: Buddy hops in from the right
  walkLen: 24,
  shake: 34, // K+34..K+56: wallet shakes "no" (soft)
  shakeLen: 22,
  nod: 60, // K+60..K+78: Buddy nods twice
  sit: 84, // K+84..K+96: Buddy sits down next to it
};

const W = { x: 190, y: 250, w: 640, h: 400 };
const BUDDY = 200;

export const WalletScene: React.FC<{ props: PortemonneeProps["wallet"]; knockAt: number }> = ({ props, knockAt }) => {
  const frame = useCurrentFrame();
  const p = usePalette();
  const K = knockAt;
  const r = (n: number) => K + n;

  const ct = frame - WALLET_T.click;
  const click = ct >= 0 && ct <= 10 ? Math.sin((ct / 10) * Math.PI) : 0;
  const st = frame - r(WALLET_T.shake);
  const shake = st >= 0 && st <= WALLET_T.shakeLen ? Math.sin((st / WALLET_T.shakeLen) * Math.PI * 3) * 6 * (1 - st / WALLET_T.shakeLen) : 0;

  const walk = interpolate(frame, [r(WALLET_T.walk), r(WALLET_T.walk + WALLET_T.walkLen)], [0, 1], clamp);
  const sit = interpolate(frame, [r(WALLET_T.sit), r(WALLET_T.sit + 12)], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const bx = 1250 + (930 - 1250) * walk + (-20) * sit;
  const hop = walk > 0 && walk < 1 ? Math.abs(Math.sin(walk * Math.PI * 3)) * 40 : 0;
  const nt = frame - r(WALLET_T.nod);
  const nod = nt >= 0 && nt <= 18 ? 1 - 0.1 * Math.abs(Math.sin((nt / 18) * Math.PI * 2)) : 1;
  const squash = Math.min(nod, 1 - 0.12 * sit);
  const feet = 668;
  const lookX = frame < r(WALLET_T.sit) ? -0.9 : -0.5;
  const h1Out = interpolate(frame, [K - 3, K + 2], [0, 1], clamp);

  return (
    <SceneBg color={p.light}>
      <div style={{ opacity: 1 - h1Out }}>
        <Headline text={props.headline} color={p.blue} delay={-20} stagger={3} />
      </div>
      {frame >= K - 1 ? <Headline text={props.knockHeadline} color={p.blue} delay={K + 1} stagger={3} /> : null}
      <Stage>
        <div
          style={{
            position: "absolute",
            left: W.x,
            top: W.y,
            width: W.w,
            height: W.h,
            transformOrigin: "50% 100%",
            transform: `rotate(${shake}deg)`,
            filter: "drop-shadow(0 26px 40px rgba(1,30,140,0.22))",
          }}
        >
          <Wallet w={W.w} h={W.h} body={p.blueMid} zip={p.blue} lock={p.red} click={click} />
        </div>
        {/* soft floor shadow */}
        <div style={{ position: "absolute", left: W.x + 40, top: W.y + W.h + 12, width: W.w - 80, height: 24, borderRadius: "50%", background: "rgba(1,30,140,0.08)" }} />
        {frame >= r(WALLET_T.walk) ? (
          <Buddy
            size={BUDDY}
            body={p.blueMascot}
            eye={p.white}
            blink={blinkScale(frame, [r(WALLET_T.nod) + 26, r(WALLET_T.sit) + 30])}
            look={{ x: lookX, y: 0.1 }}
            squash={squash}
            style={{ position: "absolute", left: bx - BUDDY / 2, top: feet - hop - BUDDY * BUDDY_RATIO }}
          />
        ) : null}
      </Stage>
    </SceneBg>
  );
};
