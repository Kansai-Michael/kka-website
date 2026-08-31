"use client";

import { useEffect } from "react";

interface BookingCalendarProps {
  /** Kihon booking URL — build it with bookingUrl() from @/lib/kihon */
  url: string;
  title: string;
  height?: number;
  /** Styling for the fallback link, so it reads correctly on light or dark sections */
  fallbackClassName?: string;
}

/**
 * Embedded Kihon booking calendar.
 *
 * Kihon recommends linking rather than embedding, because iOS Safari's
 * cross-site tracking prevention can interfere with a booking form inside a
 * frame. We keep the embed so parents don't leave the site, and cover that risk
 * two ways: an escape handler for Kihon's post-booking redirect, and a plain
 * link underneath for anyone the frame fails.
 */
export default function BookingCalendar({
  url,
  title,
  height = 700,
  fallbackClassName = "text-white/70 hover:text-white",
}: BookingCalendarProps) {
  useEffect(() => {
    // After booking, Kihon posts up to break out of the frame so the parent
    // lands on our thank-you page in the full window rather than inside the
    // iframe. Requires frame-ancestors on /thank-you — see next.config.ts.
    const handler = (e: MessageEvent) => {
      if (e.origin !== "https://app.kihonsoft.au") return;
      if (e.data?.type === "iframe-escape" && typeof e.data.url === "string") {
        window.location.href = e.data.url;
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  return (
    <>
      <div className="rounded-xl overflow-hidden border border-white/20">
        <iframe
          src={url}
          width="100%"
          height={height}
          frameBorder="0"
          title={title}
          style={{ display: "block", minHeight: `${height}px` }}
        />
      </div>
      <p className="mt-3 text-sm text-center">
        <span className={fallbackClassName}>Trouble loading the calendar? </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={`underline font-medium ${fallbackClassName}`}
        >
          Open the booking page in a new tab
        </a>
      </p>
    </>
  );
}
