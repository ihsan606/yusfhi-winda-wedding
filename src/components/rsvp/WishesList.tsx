"use client";

import { useEffect, useState } from "react";

import { Card, CardContent } from "@/src/components/ui/card";
import {
  loadWishes,
  type PublicWish,
  type WishesResponse,
} from "@/src/lib/rsvp-client";

type WishesListProps = Readonly<{
  endpoint: string;
  load?: (endpoint: string) => Promise<WishesResponse>;
}>;

export function WishesList({ endpoint, load = loadWishes }: WishesListProps) {
  const [items, setItems] = useState<readonly PublicWish[]>([]);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">(
    endpoint ? "loading" : "idle",
  );

  useEffect(() => {
    if (!endpoint) return;
    let active = true;
    load(endpoint)
      .then((response) => {
        if (!active) return;
        setItems(response.items);
        setState("ready");
      })
      .catch(() => {
        if (active) setState("error");
      });
    return () => {
      active = false;
    };
  }, [endpoint, load]);

  if (!endpoint) {
    return <p className="wishes-note">Ucapan publik akan tampil setelah Google Sheet terhubung.</p>;
  }
  if (state === "loading") return <p className="wishes-note">Memuat ucapan...</p>;
  if (state === "error") return <p className="wishes-note">Ucapan belum dapat dimuat.</p>;
  if (items.length === 0) return <p className="wishes-note">Belum ada ucapan yang dipublikasikan.</p>;

  return (
    <div
      className="grid gap-3 mt-8 max-h-[28rem] overflow-y-auto pr-2 text-left"
      aria-label="Ucapan untuk mempelai"
    >
      {items.map((item) => (
        <Card key={item.id} className="py-3 gap-1">
          <CardContent className="px-3.5">
            <h3 className="m-0 mb-0.5 text-secondary text-sm font-semibold">{item.displayName}</h3>
            <p className="m-0 text-sm leading-snug text-foreground">{item.wish}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
