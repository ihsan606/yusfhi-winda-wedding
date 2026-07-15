"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/src/components/ui/button";
import { Checkbox } from "@/src/components/ui/checkbox";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import { Textarea } from "@/src/components/ui/textarea";
import { advanceToSection } from "@/src/lib/advance-to-section";
import { submitRsvp, type RsvpResponse } from "@/src/lib/rsvp-client";
import { validateRsvp, type RsvpPayload } from "@/src/lib/rsvp-schema";
import { getNextSection } from "@/src/lib/section-order";

const AUTO_ADVANCE_DELAY_MS = 1800;

type RsvpFormProps = Readonly<{
  endpoint: string;
  submit?: (endpoint: string, payload: RsvpPayload) => Promise<RsvpResponse>;
  onSuccess?: () => void;
}>;

export function RsvpForm({ endpoint, submit = submitRsvp, onSuccess }: RsvpFormProps) {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("");
  const [wish, setWish] = useState("");
  const [publishConsent, setPublishConsent] = useState(false);
  const [anonymous, setAnonymous] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState(
    endpoint ? "" : "Form RSVP belum terhubung ke Google Sheet.",
  );
  const [errors, setErrors] = useState<Partial<Record<"name" | "attendance" | "wish", string>>>({});
  const autoAdvanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    },
    [],
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateRsvp({ name, attendance, wish, publishConsent, anonymous });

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
      setName("");
      setAttendance("");
      setWish("");
      setPublishConsent(false);
      setAnonymous(false);

      autoAdvanceRef.current = setTimeout(() => {
        onSuccess?.();
        const next = getNextSection("rsvp");
        if (next) advanceToSection(next.id);
      }, AUTO_ADVANCE_DELAY_MS);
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
    <form className="grid gap-4 text-left" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-1.5">
        <Label htmlFor="rsvp-name">Nama tamu</Label>
        <Input
          id="rsvp-name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-describedby={errors.name ? "rsvp-name-error" : undefined}
        />
        {errors.name ? (
          <small id="rsvp-name-error" className="text-destructive font-semibold">
            {errors.name}
          </small>
        ) : null}
      </div>

      <div className="grid gap-1.5">
        <Label id="rsvp-attendance-label">Kehadiran</Label>
        <RadioGroup
          aria-labelledby="rsvp-attendance-label"
          aria-describedby={errors.attendance ? "rsvp-attendance-error" : undefined}
          value={attendance}
          onValueChange={setAttendance}
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem id="rsvp-attendance-hadir" value="hadir" />
            <Label htmlFor="rsvp-attendance-hadir" className="font-normal">
              Hadir
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem id="rsvp-attendance-tidak-hadir" value="tidak_hadir" />
            <Label htmlFor="rsvp-attendance-tidak-hadir" className="font-normal">
              Tidak hadir
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem id="rsvp-attendance-ragu" value="ragu" />
            <Label htmlFor="rsvp-attendance-ragu" className="font-normal">
              Masih ragu
            </Label>
          </div>
        </RadioGroup>
        {errors.attendance ? (
          <small id="rsvp-attendance-error" className="text-destructive font-semibold">
            {errors.attendance}
          </small>
        ) : null}
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor="rsvp-wish">Ucapan dan doa</Label>
        <Textarea
          id="rsvp-wish"
          rows={5}
          maxLength={500}
          value={wish}
          onChange={(event) => setWish(event.target.value)}
          aria-describedby={errors.wish ? "rsvp-wish-error" : undefined}
        />
        {errors.wish ? (
          <small id="rsvp-wish-error" className="text-destructive font-semibold">
            {errors.wish}
          </small>
        ) : null}
      </div>

      <input className="hidden" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="flex items-start gap-2.5">
        <Checkbox
          id="rsvp-publish-consent"
          checked={publishConsent}
          onCheckedChange={(checked) => setPublishConsent(checked === true)}
        />
        <Label htmlFor="rsvp-publish-consent" className="font-normal">
          Izinkan ucapan ditampilkan setelah disetujui
        </Label>
      </div>
      <div className="flex items-start gap-2.5">
        <Checkbox
          id="rsvp-anonymous"
          checked={anonymous}
          onCheckedChange={(checked) => setAnonymous(checked === true)}
        />
        <Label htmlFor="rsvp-anonymous" className="font-normal">
          Tampilkan sebagai anonim
        </Label>
      </div>

      <Button type="submit" disabled={!endpoint || status === "sending"}>
        Kirim konfirmasi
      </Button>
      <p className="form-status min-h-[1.7em] m-0 text-center text-foreground" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
