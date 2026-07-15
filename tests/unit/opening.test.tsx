import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { OpeningGate } from "@/src/components/opening/OpeningGate";
import { AudioPlayerProvider } from "@/src/components/audio/AudioPlayerProvider";
import { SongToggle } from "@/src/components/audio/SongToggle";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  document.getElementById("salam")?.remove();
});

test("presents a personalized opening gate and fades out once playback completes", () => {
  vi.useFakeTimers();

  render(<OpeningGate guestName="Keluarga Bapak Arif" />);

  expect(screen.getByRole("dialog", { name: "Undangan pernikahan Yushfi dan Winda" })).toBeVisible();
  expect(screen.getByText("Keluarga Bapak Arif")).toBeVisible();

  fireEvent.click(screen.getByRole("button", { name: "Buka undangan" }));
  expect(screen.getByRole("dialog", { name: "Undangan pernikahan Yushfi dan Winda" })).toBeVisible();

  fireEvent.ended(screen.getByTestId("opening-gate-video"));
  expect(screen.getByRole("dialog", { name: "Undangan pernikahan Yushfi dan Winda" })).toBeInTheDocument();

  act(() => {
    vi.advanceTimersByTime(600);
  });

  expect(screen.queryByRole("dialog", { name: "Undangan pernikahan Yushfi dan Winda" })).not.toBeInTheDocument();
});

test("scrolls to the salam section and focuses its heading once the video finishes", () => {
  vi.useFakeTimers();

  const salam = document.createElement("section");
  salam.id = "salam";
  const scrollIntoView = vi.fn();
  salam.scrollIntoView = scrollIntoView;
  const heading = document.createElement("h2");
  heading.id = "salam-title";
  salam.appendChild(heading);
  document.body.appendChild(salam);

  render(<OpeningGate guestName="Keluarga Bapak Arif" />);
  fireEvent.click(screen.getByRole("button", { name: "Buka undangan" }));
  fireEvent.ended(screen.getByTestId("opening-gate-video"));

  act(() => {
    vi.advanceTimersByTime(600);
  });

  expect(scrollIntoView).toHaveBeenCalledWith(expect.objectContaining({ block: "start" }));
  expect(heading).toHaveFocus();
});

test("fades out and reveals the invitation without jumping to salam if the gate video fails to play", () => {
  vi.useFakeTimers();

  const salam = document.createElement("section");
  salam.id = "salam";
  const scrollIntoView = vi.fn();
  salam.scrollIntoView = scrollIntoView;
  document.body.appendChild(salam);

  render(<OpeningGate guestName="Tamu Undangan" />);

  fireEvent.click(screen.getByRole("button", { name: "Buka undangan" }));
  fireEvent.error(screen.getByTestId("opening-gate-video"));

  act(() => {
    vi.advanceTimersByTime(600);
  });

  expect(screen.queryByRole("dialog", { name: "Undangan pernikahan Yushfi dan Winda" })).not.toBeInTheDocument();
  expect(scrollIntoView).not.toHaveBeenCalled();
});

test("reveals the invitation through a watchdog timer if the video never signals completion", () => {
  vi.useFakeTimers();

  render(<OpeningGate guestName="Tamu Undangan" />);
  fireEvent.click(screen.getByRole("button", { name: "Buka undangan" }));

  act(() => {
    vi.advanceTimersByTime(14000);
  });
  expect(screen.getByRole("dialog", { name: "Undangan pernikahan Yushfi dan Winda" })).toBeInTheDocument();

  act(() => {
    vi.advanceTimersByTime(2600);
  });
  expect(screen.queryByRole("dialog", { name: "Undangan pernikahan Yushfi dan Winda" })).not.toBeInTheDocument();
});

test("starts the background song on the same gesture that opens the gate", () => {
  render(
    <AudioPlayerProvider audioFile="/assets/song.mp3">
      <OpeningGate guestName="Keluarga Bapak Arif" />
      <SongToggle />
    </AudioPlayerProvider>,
  );

  expect(screen.getByRole("button", { name: "Putar musik latar" })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Buka undangan" }));

  expect(screen.getByRole("button", { name: "Bisukan musik latar" })).toBeInTheDocument();
});

test("does not hide invitation content for guests who prefer reduced motion", () => {
  const originalMatchMedia = window.matchMedia;
  window.matchMedia = () => ({ matches: true }) as MediaQueryList;

  render(<OpeningGate guestName="Tamu Undangan" />);

  expect(screen.queryByRole("dialog", { name: "Undangan pernikahan Yushfi dan Winda" })).not.toBeInTheDocument();

  window.matchMedia = originalMatchMedia;
});
