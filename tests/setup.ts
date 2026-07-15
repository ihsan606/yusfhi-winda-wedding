import "@testing-library/jest-dom/vitest";

// jsdom does not implement ResizeObserver; Radix UI primitives (e.g. RadioGroup)
// use it for indicator sizing. A no-op stub is sufficient for tests.
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}
