import { expect, test } from "vitest";
import { measureDistance } from "./measureDistance.ts";

test("measures the straight line between two points", () => {
  expect(measureDistance({ x: 1, y: 1 }, { x: 4, y: 5 })).toBe(5);
});
