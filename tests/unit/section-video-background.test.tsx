import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { SectionVideoBackground } from "@/src/components/sections/SectionVideoBackground";

afterEach(cleanup);

test("renders a muted looping video with the given poster", () => {
  render(<SectionVideoBackground posterUrl="/poster.jpg" videoUrl="/video.mp4" />);

  const video = screen.getByTestId("section-bg-video") as HTMLVideoElement;
  expect(video).toHaveAttribute("loop");
  expect(video).toHaveAttribute("playsinline");
  expect(video).toHaveAttribute("poster", "/poster.jpg");
  expect(video.muted).toBe(true);
});

test("unmounts to let the static artwork show through if the video errors", () => {
  render(<SectionVideoBackground posterUrl="/poster.jpg" videoUrl="/video.mp4" />);

  fireEvent.error(screen.getByTestId("section-bg-video"));

  expect(screen.queryByTestId("section-bg-video")).not.toBeInTheDocument();
});

test("does not render for guests who prefer reduced motion", () => {
  const originalMatchMedia = window.matchMedia;
  window.matchMedia = () => ({ matches: true }) as MediaQueryList;

  render(<SectionVideoBackground posterUrl="/poster.jpg" videoUrl="/video.mp4" />);

  expect(screen.queryByTestId("section-bg-video")).not.toBeInTheDocument();

  window.matchMedia = originalMatchMedia;
});
