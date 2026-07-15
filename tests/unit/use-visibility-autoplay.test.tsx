import { cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { useRef } from "react";

import { useVisibilityAutoplay } from "@/src/lib/use-visibility-autoplay";

let observerCallback: ((entries: Pick<IntersectionObserverEntry, "isIntersecting">[]) => void) | null = null;
const observe = vi.fn();
const disconnect = vi.fn();

class MockIntersectionObserver {
  constructor(callback: NonNullable<typeof observerCallback>) {
    observerCallback = callback;
  }
  observe(...args: unknown[]) {
    observe(...args);
  }
  disconnect(...args: unknown[]) {
    disconnect(...args);
  }
}

beforeEach(() => {
  observerCallback = null;
  observe.mockClear();
  disconnect.mockClear();

  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function TestVideo({ enabled }: Readonly<{ enabled: boolean }>) {
  const videoRef = useRef<HTMLVideoElement>(null);
  useVisibilityAutoplay(videoRef, { enabled });
  return <video ref={videoRef} data-testid="video" />;
}

test("plays on mount and observes the video element", () => {
  const playSpy = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);

  render(<TestVideo enabled />);

  expect(playSpy).toHaveBeenCalled();
  expect(observe).toHaveBeenCalled();

  playSpy.mockRestore();
});

test("pauses when scrolled out of view and resumes when back in view", () => {
  const playSpy = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  const pauseSpy = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});

  render(<TestVideo enabled />);
  playSpy.mockClear();

  observerCallback?.([{ isIntersecting: false }]);
  expect(pauseSpy).toHaveBeenCalledTimes(1);

  observerCallback?.([{ isIntersecting: true }]);
  expect(playSpy).toHaveBeenCalledTimes(1);

  playSpy.mockRestore();
  pauseSpy.mockRestore();
});

test("does not observe when disabled", () => {
  render(<TestVideo enabled={false} />);

  expect(observe).not.toHaveBeenCalled();
});
