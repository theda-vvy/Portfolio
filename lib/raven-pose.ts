/**
 * The raven's outline, bent as one unbroken line. At rest it is the mark exactly, looking back over its shoulder.
 * The head turns the way a head does: the beak shortens, passes the front, and comes out on the other side.
 */
const REST = [
  0.13,64.38,41.13,23.74,41.22,23.68,41.32,23.63,41.44,23.62,48.74,23.62,49.05,23.49,49.17,23.2,49.05,22.89,43.86,17.75,43.77,17.68,43.66,17.64,43.55,17.62,27.26,17.62,26.95,17.49,26.83,17.2,26.95,16.9,32.98,10.93,33.63,10.36,34.36,9.88,35.13,9.5,35.95,9.23,36.8,9.06,37.68,9,41.02,9,41.37,8.96,41.68,8.82,41.96,8.62,50.52,0.13,50.61,0.06,50.72,0.02,50.83,0,64.94,0,65.06,0.01,65.16,0.06,65.25,0.13,65.87,0.75,66.5,1.37,67.13,1.99,67.76,2.62,68.39,3.24,69.02,3.86,69.64,4.48,70.27,5.11,70.9,5.73,71.53,6.35,72.16,6.97,72.78,7.6,72.91,7.9,72.79,8.19,72.48,8.32,70.15,8.32,69.84,8.45,69.72,8.74,69.84,9.04,86.87,25.92,87,26.23,86.88,26.52,86.57,26.65,82.15,26.65,81.94,26.7,81.78,26.85,81.73,27.07,81.73,47.92,81.71,48.03,81.67,48.13,81.6,48.22,73.31,56.44,73,56.56,72.71,56.44,72.58,56.14,72.58,52.3,72.48,52.03,72.25,51.89,71.97,51.91,61.37,56.73,61.24,56.83,61.15,56.96,61.13,57.12,61.32,66.02,61.38,66.23,61.53,66.38,61.74,66.44,71.64,66.64,71.77,66.66,71.88,66.71,71.97,66.8,77.28,73.43,77.37,73.62,77.36,73.82,77.25,73.99,72.5,78.7,72.2,78.83,71.92,78.73,71.77,78.44,71.05,69.87,70.95,69.64,70.75,69.5,70.5,69.5,61.59,72.13,61.35,72.13,61.15,72.01,61.05,71.79,60.54,68.8,60.48,68.64,60.37,68.52,60.21,68.46,47.95,65.87,47.8,65.8,47.68,65.68,47.62,65.52,47.34,63.85,47.22,63.62,47,63.5,46.74,63.53,43.74,64.85,43.6,64.95,43.51,65.1,43.49,65.28,44.77,79.05,44.85,79.26,45.03,79.4,45.26,79.43,51.64,78.4,51.8,78.41,51.95,78.47,52.06,78.59,53.9,81.34,53.97,81.64,53.83,81.89,53.55,82,34.53,81.86,34.25,81.75,34.12,81.51,34.17,81.22,35.72,78.59,35.85,78.45,36.03,78.39,36.22,78.4,41.69,80.14,41.98,80.13,42.19,79.95,42.24,79.67,40.81,71.63,40.67,71.39,40.43,71.28,40.16,71.35,36.48,73.7,36.26,73.76,36.05,73.72,35.88,73.57,34,70.51,33.85,70.37,33.65,70.31,33.44,70.35,18.82,77.4,18.54,77.43,18.31,77.29,18.2,77.04,18.04,73.31,17.97,73.1,17.82,72.95,17.6,72.9,5.04,73.26,4.71,73.12,4.61,72.79,4.8,72.49,17.04,64.63,17.23,64.31,17.12,63.99,16.77,63.85,0.46,65.1,0.14,64.98,0,64.69,
];

/** Where the head's points sit when the bird faces forward: point number, across, down. Points in between are spread evenly. */
const AHEAD = [
  [4, 41.44, 23.62], [5, 44.6, 20.6], [8, 45.6, 19], [9, 48.9, 9.9], [12, 48.7, 9], [13, 46.1, 8.4], [15, 45.7, 7.9], [16, 45.9, 7.5],
  [17, 48.5, 4.9], [23, 49.8, 3.6], [27, 50.6, 2.8], [28, 53.2, 0.13], [31, 53.6, 0], [32, 67.2, 0], [35, 67.6, 0.13],
  [41, 76.3, 8.7], [42, 77, 9], [43, 80.8, 9.05], [44, 82.6, 9.4], [45, 84.2, 10.2], [46, 85.4, 11.2], [47, 91.3, 17], [48, 91.5, 17.3], [49, 91.3, 17.6], [50, 90.9, 17.72],
  [51, 79.4, 17.72], [54, 78.6, 17.8], [55, 86.87, 25.92],
];
const FIRST = 5, LAST = 54;
const target = new Map<number, [number, number]>();
AHEAD.slice(1).forEach(([end, x, y], index) => {
  const [start, fromX, fromY] = AHEAD[index];
  for (let k = start; k <= end; k += 1) {
    const part = (k - start) / (end - start);
    target.set(k, [fromX + (x - fromX) * part, fromY + (y - fromY) * part]);
  }
});

export type Pose = {
  /** 0 looks back, 1 looks ahead. */
  turn: number;
  /** Degrees the beak is raised (minus) or lowered (plus). */
  nod?: number;
  /** How far the body leans over its feet. */
  lean?: number;
  /** Chest filling, 0 to 1. */
  breath?: number;
};

export function ravenPose({ turn, nod = 0, lean = 0, breath = 0 }: Pose) {
  const t = Math.max(0, Math.min(1, turn)), around = -Math.cos(Math.PI * t);
  // The side facing away is gone by the time the bird faces us, and only then does the other side appear.
  const near = Math.min(1, 1 + around), far = Math.max(0, around), through = Math.sin(Math.PI * t);
  const angle = (nod * Math.PI) / 180, facing = -around, cos = Math.cos(angle), sin = Math.sin(angle) * -facing;
  let path = '';
  for (let index = 0; index * 2 < REST.length; index += 1) {
    let x = REST[index * 2], y = REST[index * 2 + 1];
    if (index >= FIRST && index <= LAST) {
      const [ax, ay] = target.get(index)!, part = index < 28 ? near : index > 35 ? far : (1 + around) / 2;
      x += (ax - x) * part;
      y += (ay - y) * part - 2 * t - 0.7 * through;
      const dx = x - 60, dy = y - 19, hold = index < 9 || index > 50 ? 0.4 : 1;
      x += (dx * cos - dy * sin - dx) * hold;
      y += (dx * sin + dy * cos - dy) * hold;
    }
    // Weight moves over the feet, the tail balances it and the chest fills.
    const high = Math.max(0, Math.min(1, (76 - y) / 60));
    if (x < 36 && y > 34) y += (lean * 0.55 + through * 0.9) * ((36 - x) / 36);
    x += lean * high;
    if (x > 66 && y > 24 && y < 60) x += breath * 0.8;
    y -= breath * 0.5 * high;
    path += `${index ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return `${path}Z`;
}
