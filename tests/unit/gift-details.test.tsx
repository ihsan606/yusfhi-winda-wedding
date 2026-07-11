import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { GiftDetails } from "@/src/components/gift/GiftDetails";
import { invitation } from "@/src/content/invitation";

afterEach(cleanup);

test("reveals gift details only after an explicit action", () => {
  render(<GiftDetails />);

  expect(screen.queryByText(invitation.gifts.accounts[0].accountNumber)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Lihat Tanda Kasih" }));
  expect(screen.getByText(invitation.gifts.accounts[0].accountNumber)).toBeVisible();
  expect(screen.getByText(invitation.gifts.shippingAddress)).toBeVisible();
});

test("copies an account number and announces feedback", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.assign(navigator, { clipboard: { writeText } });
  render(<GiftDetails />);

  fireEvent.click(screen.getByRole("button", { name: "Lihat Tanda Kasih" }));
  fireEvent.click(screen.getByRole("button", { name: `Salin rekening ${invitation.gifts.accounts[0].accountName}` }));

  await waitFor(() => expect(writeText).toHaveBeenCalledWith(invitation.gifts.accounts[0].accountNumber));
  expect(screen.getByText("Nomor rekening tersalin.")).toBeVisible();
});
