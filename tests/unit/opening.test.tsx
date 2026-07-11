import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { OpeningGate } from "@/src/components/opening/OpeningGate";

afterEach(cleanup);

test("presents a personalized opening gate and reveals the invitation after a click", () => {
  render(<OpeningGate guestName="Keluarga Bapak Arif" />);

  expect(screen.getByRole("dialog", { name: "Undangan pernikahan Yushfi dan Winda" })).toBeVisible();
  expect(screen.getByText("Keluarga Bapak Arif")).toBeVisible();

  fireEvent.click(screen.getByRole("button", { name: "Buka undangan" }));

  expect(screen.queryByRole("dialog", { name: "Undangan pernikahan Yushfi dan Winda" })).not.toBeInTheDocument();
});

test("does not hide invitation content for guests who prefer reduced motion", () => {
  const originalMatchMedia = window.matchMedia;
  window.matchMedia = () => ({ matches: true }) as MediaQueryList;

  render(<OpeningGate guestName="Tamu Undangan" />);

  expect(screen.queryByRole("dialog", { name: "Undangan pernikahan Yushfi dan Winda" })).not.toBeInTheDocument();

  window.matchMedia = originalMatchMedia;
});
