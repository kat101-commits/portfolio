/* Where everything is in the artwork. Units are px of the 1054 × 1340
   lotus.png, with y down. */

export const ART = { width: 1054, height: 1340 };

/** The water line inside the rim. */
export const DISH = { x: 545, y: 1059, rx: 388, ry: 116 };

/** Boxes in lotus-layers.webp: [art x, art y, width, height, sheet x, sheet y]. */
export const LAYERS = {
  dish: [129, 915, 830, 312, 129, 811],
  bud: [449, 244, 100, 809, 0, 0],
  bigLeaf: [458, 320, 387, 711, 102, 0],
  pinkFlower: [565, 562, 177, 469, 491, 0],
  leaf: [333, 666, 248, 385, 670, 0],
  smallLeaf: [499, 755, 127, 313, 0, 811],
  openFlower: [265, 806, 306, 263, 0, 1126],
  petalsWithin: [515, 146, 53, 102, 472, 1126],
  petalRightTall: [527, 144, 49, 103, 421, 1126],
  petalLeft: [495, 173, 54, 78, 527, 1126],
  petalLeftTall: [495, 142, 65, 105, 308, 1126],
  petalCentre: [521, 142, 44, 104, 375, 1126],
  petalRight: [525, 192, 52, 59, 583, 1126],
} as const satisfies Record<string, readonly number[]>;

export type LayerName = keyof typeof LAYERS;

type Point = readonly [number, number];

export type Plant = {
  layer: LayerName;
  /** Where the stem meets the pebbles, and where the head meets the stem. */
  base: Point;
  neck: Point;
  /** The stretch of stem over which the head takes over from the stem:
   *  its axis, where the stem ends and where the head begins. */
  join: readonly ["x" | "y", number, number];
  /** Head hit area: centre and radii. */
  head: readonly [number, number, number, number];
  stem: readonly Point[];
  /** Furthest sideways travel of the head, in px. */
  reach: number;
  /** Swings per second. */
  pace: number;
};

/** Back to front. */
export const PLANTS: readonly Plant[] = [
  {
    layer: "bud",
    base: [533, 1043],
    neck: [526, 246],
    join: ["y", 300, 246],
    head: [536, 196, 40, 54],
    stem: [[526, 246], [480, 340], [461, 420], [457, 560], [465, 680], [490, 780], [515, 860], [532, 1000]],
    reach: 20,
    pace: 0.55,
  },
  {
    layer: "bigLeaf",
    base: [622, 1024],
    neck: [648, 500],
    join: ["y", 560, 495],
    head: [650, 418, 192, 92],
    stem: [[650, 505], [670, 590], [681, 700], [680, 800], [660, 900], [630, 1000]],
    reach: 15,
    pace: 0.6,
  },
  {
    layer: "leaf",
    base: [512, 1040],
    neck: [475, 760],
    join: ["y", 810, 762],
    head: [457, 720, 120, 52],
    stem: [[475, 765], [500, 860], [512, 1000]],
    reach: 11,
    pace: 0.8,
  },
  {
    layer: "pinkFlower",
    base: [612, 1024],
    neck: [660, 675],
    join: ["y", 725, 680],
    head: [655, 628, 86, 64],
    stem: [[660, 680], [666, 770], [650, 890], [620, 1000]],
    reach: 14,
    pace: 0.7,
  },
  {
    layer: "smallLeaf",
    base: [577, 1060],
    neck: [565, 792],
    join: ["y", 830, 790],
    head: [562, 774, 62, 22],
    stem: [[566, 795], [581, 870], [578, 1000]],
    reach: 10,
    pace: 0.95,
  },
  {
    layer: "openFlower",
    base: [555, 1060],
    neck: [483, 873],
    join: ["x", 545, 484],
    head: [376, 920, 106, 110],
    stem: [[483, 873], [512, 866], [540, 890], [553, 1000]],
    reach: 8,
    pace: 0.75,
  },
];

/** The bud's petals, back to front, with how far each opens (radians). */
export const PETALS: readonly { layer: LayerName; open: number; grow: number }[] = [
  { layer: "petalsWithin", open: 0.02, grow: 0.02 },
  { layer: "petalLeftTall", open: -0.14, grow: 0.02 },
  { layer: "petalRightTall", open: 0.13, grow: 0.02 },
  { layer: "petalCentre", open: 0.01, grow: 0.04 },
  { layer: "petalRight", open: 0.17, grow: 0 },
  { layer: "petalLeft", open: -0.19, grow: 0 },
];

export function overHead({ head: [x, y, rx, ry] }: Plant, px: number, py: number, slack = 1) {
  return ((px - x) / (rx * slack)) ** 2 + ((py - y) / (ry * slack)) ** 2 < 1;
}

export function overStem({ stem }: Plant, px: number, py: number) {
  for (let i = 1; i < stem.length; i++) {
    const [ax, ay] = stem[i - 1];
    const [bx, by] = stem[i];
    const t = Math.min(1, Math.max(0, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
    if (Math.hypot(px - ax - t * (bx - ax), py - ay - t * (by - ay)) < 14) return true;
  }
  return false;
}
