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
        <Card key={item.id} className="border-l-4 border-l-secondary py-4">
          <CardContent className="px-4">
            <h3 className="m-0 mb-1 text-secondary text-base font-semibold">{item.displayName}</h3>
            <p className="m-0 text-foreground">{item.wish}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
