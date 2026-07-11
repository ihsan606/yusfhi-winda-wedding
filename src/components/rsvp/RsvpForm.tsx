"use client";

import { useState, type FormEvent } from "react";

import { submitRsvp, type RsvpResponse } from "@/src/lib/rsvp-client";
import { validateRsvp, type RsvpPayload } from "@/src/lib/rsvp-schema";

type RsvpFormProps = Readonly<{
  endpoint: string;
  submit?: (endpoint: string, payload: RsvpPayload) => Promise<RsvpResponse>;
}>;

export function RsvpForm({ endpoint, submit = submitRsvp }: RsvpFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState(
    endpoint ? "" : "Form RSVP belum terhubung ke Google Sheet.",
  );
  const [errors, setErrors] = useState<Partial<Record<"name" | "attendance" | "wish", string>>>({});

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const result = validateRsvp({
      name: String(data.get("name") ?? ""),
      attendance: String(data.get("attendance") ?? ""),
      wish: String(data.get("wish") ?? ""),
      publishConsent: data.get("publishConsent") === "on",
      anonymous: data.get("anonymous") === "on",
    });

    if (!result.ok) {
      setErrors(result.errors);
      setMessage("Periksa kembali data RSVP.");
      return;
    }

    setErrors({});
    setStatus("sending");
    setMessage("Mengirim konfirmasi...");
    const response = await submit(endpoint, result.data);
    if (response.ok) {
      setStatus("success");
      setMessage("RSVP terkirim dan menunggu persetujuan keluarga sebelum ucapan ditampilkan.");
      form.reset();
    } else {
      setStatus("error");
      setMessage(
        response.code === "RATE_LIMIT"
          ? "Terlalu banyak percobaan. Silakan tunggu beberapa menit."
          : "RSVP belum berhasil dikirim. Data Anda tetap ada, silakan coba lagi.",
      );
    }
  };

  return (
    <form className="rsvp-form" onSubmit={handleSubmit} noValidate>
      <label>
        <span>Nama tamu</span>
        <input name="name" autoComplete="name" aria-describedby={errors.name ? "rsvp-name-error" : undefined} />
        {errors.name ? <small id="rsvp-name-error">{errors.name}</small> : null}
      </label>
      <label>
        <span>Kehadiran</span>
        <select name="attendance" defaultValue="" aria-describedby={errors.attendance ? "rsvp-attendance-error" : undefined}>
          <option value="" disabled>Pilih kehadiran</option>
          <option value="hadir">Hadir</option>
          <option value="tidak_hadir">Tidak hadir</option>
          <option value="ragu">Masih ragu</option>
        </select>
        {errors.attendance ? <small id="rsvp-attendance-error">{errors.attendance}</small> : null}
      </label>
      <label>
        <span>Ucapan dan doa</span>
        <textarea name="wish" rows={5} maxLength={500} aria-describedby={errors.wish ? "rsvp-wish-error" : undefined} />
        {errors.wish ? <small id="rsvp-wish-error">{errors.wish}</small> : null}
      </label>
      <input className="rsvp-honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="rsvp-check">
        <input type="checkbox" name="publishConsent" />
        <span>Izinkan ucapan ditampilkan setelah disetujui</span>
      </label>
      <label className="rsvp-check">
        <input type="checkbox" name="anonymous" />
        <span>Tampilkan sebagai anonim</span>
      </label>
      <button type="submit" disabled={!endpoint || status === "sending"}>Kirim konfirmasi</button>
      <p className="form-status" aria-live="polite">{message}</p>
    </form>
  );
}
