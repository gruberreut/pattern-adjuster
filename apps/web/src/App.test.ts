import { render, screen } from "@testing-library/svelte";
import { expect, test } from "vitest";
import App from "./App.svelte";

test("shows the project's name as the heading", () => {
  render(App);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "PatternAdjuster",
  );
});
