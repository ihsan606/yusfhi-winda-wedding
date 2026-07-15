import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { invitation } from "@/src/content/invitation";
import { SectionNavigation } from "@/src/components/navigation/SectionNavigation";

let observerCallback: ((entries: Partial<IntersectionObserverEntry>[]) => void) | null = null;

class MockIntersectionObserver {
  constructor(callback: NonNullable<typeof observerCallback>) {
    observerCallback = callback;
  }
  observe() {}
  disconnect() {}
}

function mountSectionElements() {
  for (const item of invitation.menu) {
    const section = document.createElement("section");
    section.id = item.id;
    document.body.appendChild(section);
  }
}

function cleanupSectionElements() {
  for (const item of invitation.menu) {
    document.getElementById(item.id)?.remove();
  }
}

beforeEach(() => {
  observerCallback = null;
  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
});

afterEach(() => {
  cleanup();
  cleanupSectionElements();
  vi.unstubAllGlobals();
});

test("exposes a closed, accessible trigger by default", () => {
  render(<SectionNavigation />);

  const trigger = screen.getByRole("button", { name: "Buka navigasi bagian undangan" });
  expect(trigger).toBeVisible();
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(screen.queryByRole("navigation", { name: "Navigasi bagian undangan" })).not.toBeInTheDocument();
});

test("opens the panel with a link for every section and moves focus into it", () => {
  render(<SectionNavigation />);

  fireEvent.click(screen.getByRole("button", { name: "Buka navigasi bagian undangan" }));

  const nav = screen.getByRole("navigation", { name: "Navigasi bagian undangan" });
  expect(nav).toBeVisible();

  for (const item of invitation.menu) {
    const link = screen.getByRole("link", { name: item.label });
    expect(link).toHaveAttribute("href", `#${item.id}`);
  }

  expect(screen.getByRole("link", { name: invitation.menu[0].label })).toHaveFocus();
  expect(screen.getByRole("button", { name: "Tutup navigasi bagian undangan" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
});

test("closes on Escape and restores focus to the trigger", () => {
  render(<SectionNavigation />);

  const trigger = screen.getByRole("button", { name: "Buka navigasi bagian undangan" });
  fireEvent.click(trigger);
  expect(screen.getByRole("navigation", { name: "Navigasi bagian undangan" })).toBeVisible();

  fireEvent.keyDown(document, { key: "Escape" });

  expect(screen.queryByRole("navigation", { name: "Navigasi bagian undangan" })).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
});

test("closes and restores focus after selecting a section link", () => {
  render(<SectionNavigation />);

  const trigger = screen.getByRole("button", { name: "Buka navigasi bagian undangan" });
  fireEvent.click(trigger);

  fireEvent.click(screen.getByRole("link", { name: invitation.menu[1].label }));

  expect(screen.queryByRole("navigation", { name: "Navigasi bagian undangan" })).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
});

test("does not show the Selanjutnya button until a section becomes active", () => {
  mountSectionElements();
  render(<SectionNavigation />);

  expect(screen.queryByRole("button", { name: "Selanjutnya" })).not.toBeInTheDocument();
});

test("shows Selanjutnya and advances to the next section once one becomes active", () => {
  mountSectionElements();
  const salam = document.getElementById("salam") as HTMLElement;
  const quote = document.getElementById("quote") as HTMLElement;
  const scrollIntoView = vi.fn();
  quote.scrollIntoView = scrollIntoView;
  const heading = document.createElement("h2");
  heading.id = "quote-title";
  quote.appendChild(heading);

  render(<SectionNavigation />);

  act(() => {
    observerCallback?.([{ isIntersecting: true, intersectionRatio: 1, target: salam }]);
  });

  const nextButton = screen.getByRole("button", { name: "Selanjutnya" });
  expect(nextButton).toBeVisible();

  fireEvent.click(nextButton);

  expect(scrollIntoView).toHaveBeenCalledWith(expect.objectContaining({ block: "start" }));
  expect(heading).toHaveFocus();
});

test("hides the Selanjutnya button once the last section is active", () => {
  mountSectionElements();
  const closing = document.getElementById("terima-kasih") as HTMLElement;

  render(<SectionNavigation />);

  act(() => {
    observerCallback?.([{ isIntersecting: true, intersectionRatio: 1, target: closing }]);
  });

  expect(screen.queryByRole("button", { name: "Selanjutnya" })).not.toBeInTheDocument();
});
