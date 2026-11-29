import { useVideoConfig } from "remotion";

// Screen layout per format. 16:9 (main format): the blue panel is a side bar
// on the left (register tabs on its right edge), the picture sits in a frame
// on the right, subtitles under the frame. 9:16: the panel is a band at the
// top (tabs on its bottom edge), the frame below it, subtitles under the
// frame; with the ad safe zone everything stays between y=270 and y=1250.

export type Box = { x: number; y: number; w: number; h: number };

export type DemoLayout = {
  wide: boolean;
  width: number;
  height: number;
  /** Panel thickness when it is "in" (side bar width / band height). */
  panelMin: number;
  /** Panel thickness when fully out (covers the frame, tabs off-screen). */
  panelMax: number;
  tab: { long: number; short: number; gap: number; start: number };
  box: Box;
  boxRadius: number;
  subs: { cx: number; bottom: number; maxW: number; size: number };
};

export const useDemoLayout = (adSafeZone: boolean): DemoLayout => {
  const { width, height } = useVideoConfig();
  const wide = width / height > 1.2;
  if (wide) {
    return {
      wide,
      width,
      height,
      panelMin: 580,
      panelMax: width + 80,
      tab: { long: 104, short: 56, gap: 22, start: 150 },
      box: { x: 680, y: 48, w: 1196, h: 800 },
      boxRadius: 34,
      subs: { cx: 680 + 1196 / 2, bottom: 34, maxW: 1196, size: 40 },
    };
  }
  // 9:16
  const boxBottom = adSafeZone ? 1088 : 1380;
  const subsBottom = adSafeZone ? 1920 - 1246 : 1920 - 1560;
  return {
    wide,
    width,
    height,
    panelMin: 392,
    panelMax: height + 60,
    tab: { long: 150, short: 40, gap: 20, start: 125 },
    box: { x: 40, y: 452, w: 1000, h: boxBottom - 452 },
    boxRadius: 28,
    subs: { cx: 540, bottom: subsBottom, maxW: 1000, size: 38 },
  };
};
