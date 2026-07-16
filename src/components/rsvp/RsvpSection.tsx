"use client";

import { useState, type ComponentProps } from "react";

import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";

import { RsvpForm } from "./RsvpForm";
import { WishesList } from "./WishesList";

type RsvpSectionProps = Readonly<{
  endpoint: string;
  submit?: ComponentProps<typeof RsvpForm>["submit"];
}>;

export function RsvpSection({ endpoint, submit }: RsvpSectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rsvp-shadcn">
      <p className="lead-copy">Kehadiran dan doa terbaik Anda akan menjadi kebahagiaan bagi kami.</p>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button className="mt-6 min-h-11 rounded-full px-6">Isi Ucapan &amp; Konfirmasi Kehadiran</Button>
        </DialogTrigger>
        <DialogContent className="rsvp-shadcn max-h-[90svh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>RSVP &amp; Ucapan</DialogTitle>
            <DialogDescription>
              Konfirmasi kehadiran dan sampaikan ucapan atau doa untuk mempelai.
            </DialogDescription>
          </DialogHeader>
          <RsvpForm endpoint={endpoint} onSuccess={() => setIsOpen(false)} submit={submit} />
        </DialogContent>
      </Dialog>
      <WishesList endpoint={endpoint} />
    </div>
  );
}
