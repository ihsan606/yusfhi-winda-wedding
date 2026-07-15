"use client";

import { useState } from "react";

import { invitation } from "@/src/content/invitation";

export function GiftDetails() {
  const [isOpen, setIsOpen] = useState(false);
  const [feedback, setFeedback] = useState("");

  const copyAccount = async (accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setFeedback("Nomor rekening tersalin.");
    } catch {
      setFeedback("Salin manual nomor rekening yang terlihat.");
    }
  };

  if (!isOpen) {
    return (
      <button className="gift-disclosure" type="button" onClick={() => setIsOpen(true)}>
        Lihat Tanda Kasih
      </button>
    );
  }

  return (
    <div className="gift-details">
      <div className="gift-stack">
        {invitation.gifts.accounts.map((account) => (
          <article key={account.accountNumber} className="gift-account">
            <p>{account.bank}</p>
            <strong>{account.accountNumber}</strong>
            <span>a.n. {account.accountName}</span>
            <button
              type="button"
              aria-label={`Salin rekening ${account.accountName}`}
              onClick={() => copyAccount(account.accountNumber)}
            >
              Salin
            </button>
          </article>
        ))}
      </div>
      <p className="shipping-address">
        <strong>Alamat pengiriman kado</strong>
        <span className="shipping-address-text">{invitation.gifts.shippingAddress}</span>
      </p>
      <p className="form-status" aria-live="polite">{feedback}</p>
    </div>
  );
}
