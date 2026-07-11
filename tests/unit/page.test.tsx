import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import HomePage from "@/app/page";

test("renders Yushfi and Winda as the page heading", async () => {
  const page = await HomePage({
    searchParams: Promise.resolve({}),
  });

  render(page);

  expect(
    screen.getByRole("heading", { level: 1, name: "Yushfi & Winda" }),
  ).toBeInTheDocument();
});
