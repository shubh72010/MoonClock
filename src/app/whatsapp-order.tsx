"use client";

import { useState } from "react";

// TODO: set to the shop's WhatsApp number in international format (digits
// only, e.g. "919876543210"). Until then orders open a chat to the number
// the customer typed in, with the order message prefilled.
const ORDER_NUMBER = "";

export function WhatsappOrder() {
  const [number, setNumber] = useState("");
  const [error, setError] = useState("");

  const order = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = number.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      setError("Enter a valid WhatsApp number.");
      return;
    }
    setError("");
    const dest =
      ORDER_NUMBER || (digits.length === 10 ? `91${digits}` : digits);
    const text = `Hi Moon Clock! I'd like to order the Moon Clock (₹2,700). Please contact me on ${number.trim()}.`;
    window.open(
      `https://wa.me/${dest}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener"
    );
  };

  return (
    <form
      onSubmit={order}
      className="mt-7 flex flex-col items-center gap-3 sm:mt-8 sm:flex-row sm:justify-center"
    >
      <div className="flex w-full max-w-[300px] flex-col items-center sm:w-auto">
        <label className="sr-only" htmlFor="wa-number">
          WhatsApp number
        </label>
        <input
          id="wa-number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="WhatsApp number"
          value={number}
          onChange={(e) => {
            setNumber(e.target.value);
            if (error) setError("");
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "wa-error" : undefined}
          className="min-h-11 w-full rounded-full border border-white/35 bg-black/45 px-5 py-3 text-center text-[15px] text-white backdrop-blur-sm transition-colors outline-none placeholder:text-white/55 focus:border-sage sm:w-[260px] sm:text-left"
        />
        {error && (
          <p
            id="wa-error"
            role="alert"
            className="mt-2 text-[12.5px] text-sage"
          >
            {error}
          </p>
        )}
      </div>
      <button
        type="submit"
        className="inline-flex min-h-11 w-full max-w-[300px] items-center justify-center gap-2 rounded-full bg-sage px-7 py-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-brass hover:text-white sm:w-auto"
      >
        <svg
          aria-hidden="true"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7.9 20A9 9 0 1 1 21 12.1a9 9 0 0 1-13.1 7.9L3 21z" />
        </svg>
        Order by WhatsApp
      </button>
    </form>
  );
}
