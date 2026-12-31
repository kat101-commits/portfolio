/* The water surface: a height field on a square grid that covers the dish
   as seen from above, plus a "drag" field for how far the pointer has pulled
   the surface along with it. */

const N = 160;
/** Grid cells per dish radius. */
const R = N / 2 - 3;
const WAVE = 0.2;
const DAMPING = 0.99;
const DRAG_DECAY = 0.965;
/** Fingertip size, in cells. */
const TOUCH = 3.2;

export type Water = ReturnType<typeof createWater>;

export function createWater() {
  const height = new Float32Array(N * N);
  const speed = new Float32Array(N * N);
  const dragX = new Float32Array(N * N);
  const dragY = new Float32Array(N * N);
  /** Per cell: slope x, slope y, drag x, drag y. */
  const texels = new Float32Array(N * N * 4);

  const wet = new Uint8Array(N * N);
  for (let y = 1; y < N - 1; y++)
    for (let x = 1; x < N - 1; x++)
      wet[y * N + x] = Math.hypot(x + 0.5 - N / 2, y + 0.5 - N / 2) < R ? 1 : 0;

  /** Glide a fingertip from a to b, in dish radii from its centre. */
  function stroke(ax: number, ay: number, bx: number, by: number) {
    const dx = (bx - ax) * R;
    const dy = (by - ay) * R;
    const length = Math.hypot(dx, dy);
    if (length < 0.05) return;
    const steps = Math.min(Math.ceil(length / 1.5), 40);
    const push = Math.min(length, 14) / steps;
    for (let s = 1; s <= steps; s++) {
      const cx = N / 2 + (ax * R + (dx * s) / steps);
      const cy = N / 2 + (ay * R + (dy * s) / steps);
      stamp(cx, cy, dx / length, dy / length, push);
    }
  }

  function stamp(cx: number, cy: number, ux: number, uy: number, push: number) {
    const reach = Math.ceil(TOUCH * 2.5);
    for (let y = Math.max(1, Math.floor(cy) - reach); y <= Math.min(N - 2, cy + reach); y++)
      for (let x = Math.max(1, Math.floor(cx) - reach); x <= Math.min(N - 2, cx + reach); x++) {
        const i = y * N + x;
        if (!wet[i]) continue;
        const ox = (x + 0.5 - cx) / TOUCH;
        const oy = (y + 0.5 - cy) / TOUCH;
        const g = Math.exp(-(ox * ox + oy * oy));
        // Water piles up ahead of the finger and dips behind it.
        speed[i] += push * g * (0.17 * (ox * ux + oy * uy) - 0.04);
        dragX[i] += push * g * ux * 0.3;
        dragY[i] += push * g * uy * 0.3;
      }
  }

  /** A single drop, in dish radii from the centre. */
  function drop(px: number, py: number) {
    const cx = N / 2 + px * R;
    const cy = N / 2 + py * R;
    for (let y = 1; y < N - 1; y++)
      for (let x = 1; x < N - 1; x++) {
        const i = y * N + x;
        if (wet[i]) speed[i] -= 0.35 * Math.exp(-((x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2) / 9);
      }
  }

  /** Advance one tick. Returns how disturbed the surface still is. */
  function step() {
    for (let y = 1; y < N - 1; y++)
      for (let x = 1; x < N - 1; x++) {
        const i = y * N + x;
        if (!wet[i]) continue;
        const h = height[i];
        // Dry neighbours mirror this cell, so waves bounce off the rim.
        const around =
          (wet[i - 1] ? height[i - 1] : h) +
          (wet[i + 1] ? height[i + 1] : h) +
          (wet[i - N] ? height[i - N] : h) +
          (wet[i + N] ? height[i + N] : h);
        speed[i] = (speed[i] + WAVE * (around - 4 * h)) * DAMPING;
      }
    let energy = 0;
    for (let i = 0; i < N * N; i++) {
      if (!wet[i]) continue;
      height[i] = (height[i] + speed[i]) * 0.998;
      dragX[i] *= DRAG_DECAY;
      dragY[i] *= DRAG_DECAY;
      energy = Math.max(energy, Math.abs(speed[i]), Math.abs(dragX[i]) * 0.05, Math.abs(dragY[i]) * 0.05);
    }
    return energy;
  }

  function still() {
    for (const field of [height, speed, dragX, dragY]) field.fill(0);
  }

  function read() {
    for (let y = 1; y < N - 1; y++)
      for (let x = 1; x < N - 1; x++) {
        const i = y * N + x;
        if (!wet[i]) continue;
        const h = height[i];
        texels[i * 4] = ((wet[i + 1] ? height[i + 1] : h) - (wet[i - 1] ? height[i - 1] : h)) / 2;
        texels[i * 4 + 1] = ((wet[i + N] ? height[i + N] : h) - (wet[i - N] ? height[i - N] : h)) / 2;
        texels[i * 4 + 2] = dragX[i];
        texels[i * 4 + 3] = dragY[i];
      }
    return texels;
  }

  return { size: N, radius: R, stroke, drop, step, still, read };
}
