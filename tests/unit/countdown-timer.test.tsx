import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { CountdownTimer } from "@/src/components/sections/CountdownTimer";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

test("counts down to the target and updates every second", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-08-01T07:00:00+07:00"));

  render(<CountdownTimer targetIso="2026-08-02T07:00:00+07:00" />);

  act(() => {
    vi.advanceTimersByTime(0);
  });

  expect(screen.getByText("01")).toBeInTheDocument();
  expect(screen.getByText("Hari")).toBeInTheDocument();
  expect(screen.getByText("Detik")).toBeInTheDocument();

  act(() => {
    vi.advanceTimersByTime(1000);
  });

  expect(
    screen.getByLabelText(/0 hari 23 jam 59 menit 59 detik menuju hari bahagia/),
  ).toBeInTheDocument();
});

test("shows a completion message once the target has passed", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-08-02T07:00:00+07:00"));

  render(<CountdownTimer targetIso="2026-08-02T07:00:00+07:00" />);

  act(() => {
    vi.advanceTimersByTime(0);
  });

  expect(screen.getByText("Hari bahagia telah tiba!")).toBeVisible();
});
