import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import HomePage from "@/app/page";

afterEach(cleanup);

async function renderPage(
  searchParams: Record<string, string | string[] | undefined>,
) {
  const page = await HomePage({
    searchParams: Promise.resolve(searchParams),
  });

  render(page);
}

test("renders Yushfi and Winda as the page heading", async () => {
  await renderPage({});

  expect(
    screen.getByRole("heading", { level: 1, name: "Yushfi & Winda" }),
  ).toBeInTheDocument();
});

test("hands the normalized guest query value to the opening placeholder", async () => {
  await renderPage({ to: "  Cafe\u0301  " });

  const opening = screen.getByRole("region", { name: "Opening" });

  expect(opening).toHaveTextContent("Caf\u00e9");
});

test("renders the fallback guest when the query value is missing", async () => {
  await renderPage({});

  const opening = screen.getByRole("region", { name: "Opening" });

  expect(opening).toHaveTextContent("Tamu Undangan");
});
