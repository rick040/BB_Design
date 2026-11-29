// Pendulum swing for things hanging on a string: each impulse starts a
// damped sine. Returns degrees.
export const swing = (
  frame: number,
  impulses: { at: number; amp: number }[],
  period = 46,
  decay = 40,
) => {
  let a = 0;
  for (const { at, amp } of impulses) {
    const t = frame - at;
    if (t < 0) continue;
    a += amp * Math.sin((2 * Math.PI * t) / period) * Math.exp(-t / decay);
  }
  return a;
};
