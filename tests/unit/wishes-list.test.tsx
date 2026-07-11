import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { WishesList } from "@/src/components/rsvp/WishesList";

afterEach(cleanup);

test("renders approved public wishes from the service", async () => {
  const load = vi.fn().mockResolvedValue({
    items: [
      { id: "1", displayName: "Keluarga Arif", wish: "Semoga bahagia selalu" },
      { id: "2", displayName: "Anonim", wish: "Sakinah mawaddah warahmah" },
    ],
    nextCursor: null,
  });
  render(<WishesList endpoint="https://example.test/rsvp" load={load} />);

  expect(await screen.findByText("Keluarga Arif")).toBeVisible();
  expect(screen.getByText("Semoga bahagia selalu")).toBeVisible();
  expect(screen.getByText("Anonim")).toBeVisible();
});

test("explains that public wishes need a configured endpoint", () => {
  render(<WishesList endpoint="" />);
  expect(screen.getByText(/ucapan publik akan tampil setelah Google Sheet terhubung/i)).toBeVisible();
});
