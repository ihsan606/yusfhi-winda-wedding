import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { RsvpSection } from "@/src/components/rsvp/RsvpSection";

afterEach(cleanup);

test("shows the wishes list and a trigger button without the form by default", () => {
  render(<RsvpSection endpoint="" />);

  expect(screen.getByRole("button", { name: "Isi Ucapan & Konfirmasi Kehadiran" })).toBeVisible();
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(screen.queryByLabelText("Nama tamu")).not.toBeInTheDocument();
});

test("opens the form in a modal when the trigger is clicked", () => {
  render(<RsvpSection endpoint="" />);

  fireEvent.click(screen.getByRole("button", { name: "Isi Ucapan & Konfirmasi Kehadiran" }));

  const dialog = screen.getByRole("dialog", { name: "RSVP & Ucapan" });
  expect(dialog).toBeVisible();
  expect(screen.getByLabelText("Nama tamu")).toBeVisible();
});

test("closes the modal and restores focus to the trigger via Escape", async () => {
  render(<RsvpSection endpoint="" />);

  const trigger = screen.getByRole("button", { name: "Isi Ucapan & Konfirmasi Kehadiran" });
  fireEvent.click(trigger);
  expect(screen.getByRole("dialog")).toBeVisible();

  fireEvent.keyDown(document, { key: "Escape" });

  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  await waitFor(() => expect(trigger).toHaveFocus());
});

test("closes the modal automatically once a submission succeeds", async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });

  const submit = vi.fn().mockResolvedValue({ ok: true });
  render(<RsvpSection endpoint="https://example.test/rsvp" submit={submit} />);

  fireEvent.click(screen.getByRole("button", { name: "Isi Ucapan & Konfirmasi Kehadiran" }));
  expect(screen.getByRole("dialog")).toBeVisible();

  fireEvent.change(screen.getByLabelText("Nama tamu"), { target: { value: "Keluarga Arif" } });
  fireEvent.click(screen.getByRole("radio", { name: "Hadir" }));
  fireEvent.change(screen.getByLabelText("Ucapan dan doa"), { target: { value: "Semoga berkah selalu" } });
  fireEvent.click(screen.getByRole("button", { name: "Kirim konfirmasi" }));

  await screen.findByText(/menunggu persetujuan keluarga/i);
  expect(screen.getByRole("dialog")).toBeInTheDocument();

  await vi.advanceTimersByTimeAsync(2000);
  vi.useRealTimers();

  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  expect(screen.getByRole("button", { name: "Isi Ucapan & Konfirmasi Kehadiran" })).toHaveFocus();
});
