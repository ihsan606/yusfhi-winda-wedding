"use client";

import { useEffect, useState } from "react";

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
    <div className="wishes-list" aria-label="Ucapan untuk mempelai">
      {items.map((item) => (
        <article className="wish-item" key={item.id}>
          <h3>{item.displayName}</h3>
          <p>{item.wish}</p>
        </article>
      ))}
    </div>
  );
}
