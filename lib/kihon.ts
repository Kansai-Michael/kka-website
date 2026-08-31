// Kihon booking + lead-capture configuration.
// Source: dojo-crm/app/docs/integrations/kka-website-integration.md
//
// Two separate things live here:
//   1. Booking pages — public, no key needed. One page per dojo, with an
//      optional ?type=<uuid> deep link that jumps straight to one program.
//   2. Lead sources — the `source` strings Kihon matches to follow-up
//      sequences. These must match Kihon exactly, character for character.
//
// The lead API keys are NOT here and must never be. One key per dojo, held
// server-side only — see app/api/contact/route.ts.

const BOOKING_BASE = "https://app.kihonsoft.au/book";

export type LocationKey = "sumner-park" | "springfield" | "moggill";
export type ProgramKey = "cubs" | "little-lions" | "juniors" | "teens" | "adults";

interface KihonLocation {
  label: string;
  /** Kihon calendar-group slug. Free text in Kihon — never guess these. */
  slug: string;
  /** calendar_types UUID per program. Absent = not offered at this dojo. */
  types: Partial<Record<ProgramKey, string>>;
}

// Kihon only lists beginner classes — juniors and adults are belt-streamed, so a
// first-timer can't book into Intermediate, Advanced or Kata. There is no Teens
// calendar; Teens (13+) books through Adults, matching the Teens & Adults program.
export const KIHON_LOCATIONS: Record<LocationKey, KihonLocation> = {
  "sumner-park": {
    label: "Sumner Park",
    slug: "kka-sumner-first-lesson",
    types: {
      cubs: "71737ff5-d4bd-44fc-a300-1327a1a03cbf",
      "little-lions": "e58444c4-f120-47aa-8498-92bb77958405",
      juniors: "53701fe3-60b8-4256-a28d-ad9ed866787f",
      teens: "c28a916a-a0c9-4090-8fd4-73877df42727", // -> Adults
      adults: "c28a916a-a0c9-4090-8fd4-73877df42727",
    },
  },
  springfield: {
    label: "Springfield",
    slug: "kka-springfield-first-lesson",
    types: {
      cubs: "b23cc612-be6a-4716-89c9-063be2d8676b",
      "little-lions": "2597252d-7025-467d-888f-6dba7462493a",
      juniors: "240a7ffd-3761-48f5-a921-47ba27b24be1",
      teens: "f3041cac-1f1f-4168-8833-fc0bdef5090f", // -> Adults
      adults: "f3041cac-1f1f-4168-8833-fc0bdef5090f",
    },
  },
  moggill: {
    // No Cubs class at Moggill.
    label: "Moggill",
    slug: "kka-moggill-first-lesson",
    types: {
      "little-lions": "249a984e-ace5-4d81-a5ce-9f64103dbcc9",
      juniors: "415c621b-0253-41a8-92de-773c85c66086",
      teens: "bda2c5e0-5a98-4eb4-b117-86cd7ef69db7", // -> Adults
      adults: "bda2c5e0-5a98-4eb4-b117-86cd7ef69db7",
    },
  },
};

/**
 * Booking page URL for a dojo. Pass a program to deep-link straight to its
 * class times; omit it and the parent gets the normal program picker.
 *
 * A type belonging to another dojo is ignored by Kihon rather than showing the
 * wrong times, so an unknown program falls back safely to the picker.
 */
export function bookingUrl(location: LocationKey, program?: ProgramKey): string {
  const dojo = KIHON_LOCATIONS[location];
  const type = program ? dojo.types[program] : undefined;
  return type
    ? `${BOOKING_BASE}/${dojo.slug}?type=${type}`
    : `${BOOKING_BASE}/${dojo.slug}`;
}

/** Programs actually bookable at a dojo, in display order. */
export function programsAt(location: LocationKey): ProgramKey[] {
  const order: ProgramKey[] = ["cubs", "little-lions", "juniors", "teens", "adults"];
  return order.filter((p) => KIHON_LOCATIONS[location].types[p]);
}

export const PROGRAM_LABELS: Record<ProgramKey, string> = {
  cubs: "Cubs (Ages 3–4)",
  "little-lions": "Little Lions (Ages 5–6)",
  juniors: "Juniors (Ages 7–12)",
  teens: "Teens Karate (Ages 13+)",
  adults: "Adult Karate",
};

// Lead `source` values configured in Kihon. Must match exactly — an unrecognised
// value still creates the lead, it just won't trigger the right follow-up.
// Note KKA uses "website-adults" (not KKGC's "website-teens-adults").
export const LEAD_SOURCES: Record<string, string> = {
  cubs: "website-cubs",
  "little-lions": "website-little-lions",
  juniors: "website-juniors",
  teens: "website-adults",
  adults: "website-adults",
  general: "website-general",
};
