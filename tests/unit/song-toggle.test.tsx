import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { AudioPlayerProvider } from "@/src/components/audio/AudioPlayerProvider";
import { SongToggle } from "@/src/components/audio/SongToggle";

afterEach(cleanup);

test("renders nothing when no song is configured", () => {
  render(
    <AudioPlayerProvider audioFile={null}>
      <SongToggle />
    </AudioPlayerProvider>,
  );

  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});

test("starts playback on first click and offers a mute toggle afterwards", () => {
  render(
    <AudioPlayerProvider audioFile="/assets/song.mp3">
      <SongToggle />
    </AudioPlayerProvider>,
  );

  const button = screen.getByRole("button", { name: "Putar musik latar" });
  expect(button).toHaveAttribute("aria-pressed", "false");

  fireEvent.click(button);
  expect(screen.getByRole("button", { name: "Bisukan musik latar" })).toHaveAttribute("aria-pressed", "true");

  fireEvent.click(screen.getByRole("button", { name: "Bisukan musik latar" }));
  expect(screen.getByRole("button", { name: "Aktifkan musik latar" })).toHaveAttribute("aria-pressed", "false");

  fireEvent.click(screen.getByRole("button", { name: "Aktifkan musik latar" }));
  expect(screen.getByRole("button", { name: "Bisukan musik latar" })).toHaveAttribute("aria-pressed", "true");
});

test("automatically resumes playback if the browser pauses it unexpectedly", () => {
  const playSpy = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);

  render(
    <AudioPlayerProvider audioFile="/assets/song.mp3">
      <SongToggle />
    </AudioPlayerProvider>,
  );

  fireEvent.click(screen.getByRole("button", { name: "Putar musik latar" }));
  expect(playSpy).toHaveBeenCalledTimes(1);

  const audio = document.querySelector("audio") as HTMLAudioElement;
  fireEvent.pause(audio);

  expect(playSpy).toHaveBeenCalledTimes(2);

  playSpy.mockRestore();
});
