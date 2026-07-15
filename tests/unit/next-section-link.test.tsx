import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { NextSectionLink } from "@/src/components/navigation/NextSectionLink";

afterEach(cleanup);

test("scrolls to and focuses the target section heading when clicked", () => {
  const target = document.createElement("section");
  target.id = "quote";
  const scrollIntoView = vi.fn();
  target.scrollIntoView = scrollIntoView;
  const heading = document.createElement("h2");
  heading.id = "quote-title";
  target.appendChild(heading);
  document.body.appendChild(target);

  render(<NextSectionLink targetId="quote" />);

  fireEvent.click(screen.getByRole("link", { name: /Selanjutnya/ }));

  expect(scrollIntoView).toHaveBeenCalledWith(expect.objectContaining({ block: "start" }));
  expect(heading).toHaveFocus();

  target.remove();
});
