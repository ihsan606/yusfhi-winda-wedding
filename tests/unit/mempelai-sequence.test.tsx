import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { MempelaiSequence } from "@/src/components/sections/MempelaiSequence";
import { invitation } from "@/src/content/invitation";

afterEach(cleanup);

const { groom, bride } = invitation.couple;
const media = invitation.media.mempelai;

function renderSequence() {
  return render(<MempelaiSequence bride={bride} groom={groom} media={media} />);
}

function setCurrentTimeAndFire(currentTime: number) {
  const video = screen.getByTestId("mempelai-video") as HTMLVideoElement;
  Object.defineProperty(video, "currentTime", { value: currentTime, configurable: true });
  fireEvent.timeUpdate(video);
}

test("renders a muted looping full-screen video section", () => {
  renderSequence();

  const video = screen.getByTestId("mempelai-video") as HTMLVideoElement;
  expect(video).toHaveAttribute("loop");
  expect(video).toHaveAttribute("autoplay");
  expect(video).toHaveAttribute("playsinline");
  expect(video.muted).toBe(true);
  expect(document.getElementById("mempelai")).toBeInTheDocument();
  expect(document.getElementById("mempelai-title")).toHaveTextContent("Mempelai");
});

test("cycles the overlays with the video timeline", () => {
  renderSequence();

  const [groomAt, brideAt, coupleAt] = media.cueSeconds;

  expect(screen.getByRole("heading", { name: "Mempelai", level: 3 })).toBeVisible();

  setCurrentTimeAndFire(groomAt);
  expect(screen.getByRole("heading", { name: groom.name, level: 3 })).toBeVisible();
  expect(screen.getByText(groom.parents)).toBeVisible();

  setCurrentTimeAndFire(brideAt);
  expect(screen.getByRole("heading", { name: bride.name, level: 3 })).toBeVisible();
  expect(screen.getByText(bride.parents)).toBeVisible();

  setCurrentTimeAndFire(coupleAt);
  expect(screen.getByRole("heading", { name: "Yushfi & Winda", level: 3 })).toBeVisible();

  setCurrentTimeAndFire(0.5);
  expect(screen.getByRole("heading", { name: "Mempelai", level: 3 })).toBeVisible();
});

test("always exposes both complete profiles as text", () => {
  renderSequence();

  expect(screen.getByText(`${groom.name}, putra dari ${groom.parents}.`)).toBeInTheDocument();
  expect(screen.getByText(`${bride.name}, putri dari ${bride.parents}.`)).toBeInTheDocument();
});

test("shows the static profile panel when the video errors", () => {
  renderSequence();

  fireEvent.error(screen.getByTestId("mempelai-video"));

  expect(screen.queryByTestId("mempelai-video")).not.toBeInTheDocument();
  expect(screen.getByRole("heading", { name: groom.name, level: 3 })).toBeVisible();
  expect(screen.getByRole("heading", { name: bride.name, level: 3 })).toBeVisible();
});

test("shows the static profile panel when the play promise rejects", async () => {
  const playSpy = vi
    .spyOn(HTMLMediaElement.prototype, "play")
    .mockImplementation(() => Promise.reject(new Error("blocked")));

  renderSequence();

  expect(
    await screen.findByRole("heading", { name: groom.name, level: 3 }),
  ).toBeVisible();
  expect(screen.queryByTestId("mempelai-video")).not.toBeInTheDocument();

  playSpy.mockRestore();
});

test("skips the video entirely for guests who prefer reduced motion", () => {
  const originalMatchMedia = window.matchMedia;
  window.matchMedia = () => ({ matches: true }) as MediaQueryList;

  renderSequence();

  expect(screen.queryByTestId("mempelai-video")).not.toBeInTheDocument();
  expect(screen.getByRole("heading", { name: groom.name, level: 3 })).toBeVisible();
  expect(screen.getByRole("heading", { name: bride.name, level: 3 })).toBeVisible();

  window.matchMedia = originalMatchMedia;
});
