import { NextRequest, NextResponse } from "next/server";
import { LEAD_SOURCES, KIHON_LOCATIONS, type LocationKey } from "@/lib/kihon";
import { sanitizeAttribution } from "@/lib/leadAttribution";

const KIHON_API_URL = "https://app.kihonsoft.au/api/leads/inbound";

// The API key is what tells Kihon which dojo a lead belongs to — there is no
// location field in the request body. One key per dojo, server-side only.
// Set these in the Vercel project settings (Production + Preview).
const KEY_BY_LOCATION: Record<LocationKey, string | undefined> = {
  "sumner-park": process.env.KIHON_KEY_SUMNER,
  springfield: process.env.KIHON_KEY_SPRINGFIELD,
  moggill: process.env.KIHON_KEY_MOGGILL,
};

export async function POST(req: NextRequest) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { firstName, lastName, email, phone, location, program, attribution } = body ?? {};
  const cleanAttribution = sanitizeAttribution(attribution);

  // Kihon rejects a submission missing either email or phone, so require both here.
  if (!firstName || !email || !phone || !location) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!(location in KIHON_LOCATIONS)) {
    return NextResponse.json({ error: "Unknown location" }, { status: 400 });
  }

  const apiKey = KEY_BY_LOCATION[location as LocationKey];
  if (!apiKey) {
    console.error(`[kihon] no API key configured for location "${location}"`);
    return NextResponse.json({ error: "Submission failed" }, { status: 500 });
  }

  try {
    const res = await fetch(KIHON_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": apiKey,
      },
      body: JSON.stringify({
        email,
        phone,
        first_name: firstName,
        last_name: lastName || "",
        source: LEAD_SOURCES[program] ?? LEAD_SOURCES.general,
        ...(cleanAttribution ? { attribution: cleanAttribution } : {}),
      }),
    });

    // 201 = new lead, 200 = known email (a repeat enquiry, which Kihon notes
    // rather than duplicating). Both are success.
    if (!res.ok) {
      console.error("[kihon] lead submit failed", res.status, await res.text());
      return NextResponse.json({ error: "Submission failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("[kihon] could not reach Kihon:", err);
    return NextResponse.json({ error: "Submission failed" }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
