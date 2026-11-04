"use client";

import { useState } from "react";
import { getAttribution } from "@/lib/attribution";
import {
  KIHON_LOCATIONS,
  PROGRAM_LABELS,
  programsAt,
  type LocationKey,
} from "@/lib/kihon";

const locationKeys = Object.keys(KIHON_LOCATIONS) as LocationKey[];

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 " +
  "focus:outline-none focus:ring-2 focus:ring-[#5B7DB1] focus:border-transparent";

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [location, setLocation] = useState<LocationKey | "">("");

  // Programs depend on the dojo — Moggill runs no Cubs class.
  const programs = location ? programsAt(location) : [];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const data = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, attribution: getAttribution() ?? undefined }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
        <h3 className="text-2xl font-bold text-[#003087] mb-3">Thanks — we&rsquo;ve got it.</h3>
        <p className="text-gray-600 mb-6">
          One of our instructors will be in touch shortly. If you&rsquo;d rather lock in a class
          time right now, you can book a free trial online.
        </p>
        <p className="text-gray-500 text-sm">
          In a hurry? Call{" "}
          <a href="tel:0732790655" className="text-[#5B7DB1] font-semibold hover:underline">
            07 3279 0655
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="firstName" className="block text-sm font-semibold text-[#003087] mb-1">
            First name <span className="text-red-600">*</span>
          </label>
          <input id="firstName" name="firstName" type="text" required autoComplete="given-name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-semibold text-[#003087] mb-1">
            Last name
          </label>
          <input id="lastName" name="lastName" type="text" autoComplete="family-name" className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#003087] mb-1">
            Email <span className="text-red-600">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-[#003087] mb-1">
            Phone <span className="text-red-600">*</span>
          </label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label htmlFor="location" className="block text-sm font-semibold text-[#003087] mb-1">
            Which dojo? <span className="text-red-600">*</span>
          </label>
          <select
            id="location"
            name="location"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value as LocationKey | "")}
            className={inputClass}
          >
            <option value="">Choose a location…</option>
            {locationKeys.map((key) => (
              <option key={key} value={key}>
                {KIHON_LOCATIONS[key].label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="program" className="block text-sm font-semibold text-[#003087] mb-1">
            Program of interest
          </label>
          <select id="program" name="program" defaultValue="general" disabled={!location} className={inputClass}>
            <option value="general">Not sure yet</option>
            {programs.map((p) => (
              <option key={p} value={p}>
                {PROGRAM_LABELS[p]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {status === "error" && (
        <p className="mb-4 text-sm text-red-600">
          Sorry — something went wrong sending that. Please try again, or call us on{" "}
          <a href="tel:0732790655" className="font-semibold underline">07 3279 0655</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-[#FFB800] text-white font-bold text-lg px-10 py-4 rounded-lg hover:bg-[#E6A500] transition-colors uppercase tracking-widest disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Sending…" : "Send Enquiry"}
      </button>

      <p className="mt-4 text-xs text-gray-500 text-center">
        We will never sell or share your information for any reason, ever.
      </p>
    </form>
  );
}
