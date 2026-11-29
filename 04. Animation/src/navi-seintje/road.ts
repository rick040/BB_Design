// Geometry of the flat, unbranded navigation map (scene 1+2) and of the
// "route-zoom door de bocht" transition. Stage coordinates are the 1080 × 900
// design box; road coordinates (ry) move with the map as it scrolls.

/** Navigation screen on the stage. */
export const NAV = { x: 50, y: 0, w: 980, h: 870, bar: 210, r: 56 };
/** The nav scene's Stage offsetY (the bend point must include it). */
export const NAV_OFFSET = 18;

/** Visible map below the bar (map-local coordinates start at 0,0). */
export const MAP = { w: NAV.w, h: NAV.h - NAV.bar };

/** The car marker stays at this map-local y; the map scrolls under it. */
export const CAR_Y = 520;
/** Map scroll in px per frame. */
export const SPEED = 2.4;

export const scrollAt = (frame: number) => frame * SPEED;

/** x of the road centre at road coordinate ry (a soft S-curve). */
export const roadX = (ry: number) => MAP.w / 2 - 120 * Math.sin((CAR_Y - ry) / 300);

/** Heading of the road at ry in degrees (0 = straight up, + = to the right). */
export const roadAngle = (ry: number) => {
  const d = 2;
  const dx = roadX(ry - d) - roadX(ry + d);
  return (Math.atan2(dx, 2 * d) * 180) / Math.PI;
};

/** SVG path (map-local) of the road between two road coordinates. */
export const roadPath = (fromRy: number, toRy: number, scroll: number, step = 12) => {
  const pts: string[] = [];
  const dir = toRy < fromRy ? -1 : 1;
  for (let ry = fromRy; dir < 0 ? ry >= toRy : ry <= toRy; ry += step * dir) {
    pts.push(`${roadX(ry).toFixed(1)},${(ry + scroll).toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
};

/** Map-local → stage coordinates. */
export const mapToStage = (x: number, y: number): [number, number] => [NAV.x + x, NAV.y + NAV.bar + y];

/** Where the road bends ahead at a given frame of the nav shot (stage coords). */
export const bendAt = (frame: number, mapY = 400): [number, number] => {
  const ry = mapY - scrollAt(frame);
  const [x, y] = mapToStage(roadX(ry), mapY);
  return [x, y + NAV_OFFSET];
};
