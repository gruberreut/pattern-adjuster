export type Point = { x: number; y: number };

export const measureDistance = (from: Point, to: Point) =>
  Math.hypot(to.x - from.x, to.y - from.y);
