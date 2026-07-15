import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { RsvpForm } from "@/src/components/rsvp/RsvpForm";

afterEach(cleanup);

test("validates required RSVP fields before transport", async () => {
  const submit = vi.fn();
  render(<RsvpForm endpoint="https://example.test/rsvp" submit={submit} />);

  fireEvent.click(screen.getByRole("button", { name: "Kirim konfirmasi" }));

  expect(await screen.findByText("Nama minimal 2 karakter.")).toBeVisible();
  expect(submit).not.toHaveBeenCalled();
});

test("submits normalized RSVP and announces pending moderation", async () => {
  const submit = vi.fn().mockResolvedValue({ ok: true });
  render(<RsvpForm endpoint="https://example.test/rsvp" submit={submit} />);

  fireEvent.change(screen.getByLabelText("Nama tamu"), { target: { value: "Keluarga Arif" } });
  fireEvent.click(screen.getByRole("radio", { name: "Hadir" }));
  fireEvent.change(screen.getByLabelText("Ucapan dan doa"), { target: { value: "Semoga berkah selalu" } });
  fireEvent.click(screen.getByLabelText("Izinkan ucapan ditampilkan setelah disetujui"));
  fireEvent.click(screen.getByRole("button", { name: "Kirim konfirmasi" }));

  await waitFor(() => expect(submit).toHaveBeenCalledTimes(1));
  expect(await screen.findByText(/menunggu persetujuan keluarga/i)).toBeVisible();
});

test("keeps the form usable when the Sheet endpoint is not configured", async () => {
  render(<RsvpForm endpoint="" />);
  expect(screen.getByText(/belum terhubung ke Google Sheet/i)).toBeVisible();
  expect(screen.getByRole("button", { name: "Kirim konfirmasi" })).toBeDisabled();
});

test("auto-scrolls to the gift section shortly after a successful submission", async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });

  const gift = document.createElement("section");
  gift.id = "gift";
  const scrollIntoView = vi.fn();
  gift.scrollIntoView = scrollIntoView;
  document.body.appendChild(gift);

  const submit = vi.fn().mockResolvedValue({ ok: true });
  render(<RsvpForm endpoint="https://example.test/rsvp" submit={submit} />);

  fireEvent.change(screen.getByLabelText("Nama tamu"), { target: { value: "Keluarga Arif" } });
  fireEvent.click(screen.getByRole("radio", { name: "Hadir" }));
  fireEvent.change(screen.getByLabelText("Ucapan dan doa"), { target: { value: "Semoga berkah selalu" } });
  fireEvent.click(screen.getByRole("button", { name: "Kirim konfirmasi" }));

  await screen.findByText(/menunggu persetujuan keluarga/i);
  expect(scrollIntoView).not.toHaveBeenCalled();

  await vi.advanceTimersByTimeAsync(2000);

  expect(scrollIntoView).toHaveBeenCalledWith(expect.objectContaining({ block: "start" }));

  gift.remove();
  vi.useRealTimers();
});
