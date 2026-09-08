@AGENTS.md

# Kansai Karate Academy Website — CLAUDE.md

## Site Identity

- **Site name:** Kansai Karate Academy
- **Domain:** kansaikarate.com.au
- **Local path:** `C:\Users\micha\Claude-Projects\kka-website`
- **Stack:** Next.js 16, Tailwind CSS v4, TypeScript
- **Hosting:** Vercel (auto-deploys on `git push` to `main`)

## Academy Facts

- **Head:** Shihan Stephen Kelly (7th Dan, Kyoshi) — Founder, established 1993
- **Phone:** 07 3279 0655
- **Email:** admin@kansaikarate.com.au
- **Facebook:** https://www.facebook.com/kansaikarateacademy
- **Instagram:** https://www.instagram.com/kansaikarateacademy
- **Twitter/X:** https://x.com/kansaikarate
- **Style:** Shitoryu Shukokai — traditional Japanese karate
- **Affiliations:** QKA, AKF, Shito-ryu Shukokai World Karate Union

## 3 Locations

| Location | Address | Schedule |
|---|---|---|
| Sumner Park (HQ) | Unit 5, 71 Jijaws Street, Sumner Park QLD 4074 | Mon–Sat |
| Springfield | Unit 13, 21 Technology Drive, Augustine Heights QLD 4300 | Mon–Sat |
| Moggill | 3407 Moggill Road, Moggill QLD 4070 (St Mark's Church) | Mon & Wed only |

## Programs

- Cubs (3–4 yrs) — Sumner Park, Springfield only
- Little Lions (5–6 yrs) — all 3 locations
- Juniors (7–12 yrs) — all 3 locations (2 levels: Beginners, Advanced)
- Teens (13+) — all 3 locations
- Adults — all 3 locations (2 levels: Beginners, Advanced — single "Adults" class at Springfield)
- Specialty classes (Sumner Park & Springfield, 2026 sheet): Kumite Skills, Kata Skills, All Ages, Black Belt Club (invitation only), Fitness (adults only)

## Key Booking Placeholders (to be replaced with real Kihon URLs)

- `KIHON_SUMNERPARK_CALENDAR_URL`
- `KIHON_SPRINGFIELD_CALENDAR_URL`
- `KIHON_MOGGILL_CALENDAR_URL`
- `KIHON_CUBS_URL`
- `KIHON_LITTLE_LIONS_URL`
- `KIHON_JUNIORS_URL`
- `KIHON_TEENS_URL`
- `KIHON_ADULTS_URL`
- `GOOGLE_MAPS_SUMNERPARK_EMBED`
- `GOOGLE_MAPS_SPRINGFIELD_EMBED`
- `GOOGLE_MAPS_MOGGILL_EMBED`

## Pages Built

| Path | Description |
|---|---|
| `/` | Homepage — hero, location cards, programs grid, why KKA, Shihan bio, testimonials, CTA |
| `/sumner-park` | Sumner Park location page — timetable, booking, maps |
| `/springfield` | Springfield location page — timetable, booking, maps |
| `/moggill` | Moggill location page — timetable, booking, maps |
| `/programs/cubs` | Cubs program page |
| `/programs/little-lions` | Little Lions program page |
| `/programs/juniors` | Juniors program page |
| `/programs/teens` | Teens program page |
| `/programs/adults` | Adults program page |
| `/timetable` | All 3 location timetables stacked |
| `/about` | About Shihan Stephen Kelly |
| `/thank-you` | Post-booking confirmation |
| `/api/contact` | Form handler → n8n webhook |

## Key Components

| File | Purpose |
|---|---|
| `components/Nav.tsx` | Sticky blue nav — Locations dropdown, Programs dropdown, Book Free Trial modal |
| `components/Footer.tsx` | 4-col footer — KKA branding, 3 locations, programs, social + external Kansai sites |
| `components/ClientLayout.tsx` | Client boundary wrapper for ContactModalProvider |
| `components/ContactModal.tsx` | Two-step modal — choose location, then program, then show Kihon calendar iframe |
| `components/BookTrialButton.tsx` | Client component — triggers modal |
| `components/ProgramPage.tsx` | Reusable program page template |
| `components/TrialCTA.tsx` | Reusable CTA section block |

## Brand Colours

| Variable | Hex | Used For |
|---|---|---|
| `--kkgc-blue` | `#5B7DB1` | Nav, section backgrounds, CTAs |
| `--kkgc-blue-dark` | `#4A6DA0` | Hover states, darker panels |
| `--kkgc-yellow` | `#FFB800` | Accent, buttons, highlights |
| Table header blue | `#003087` | Timetable table headers |

## Outstanding / Next Steps

1. Add real Kihon booking calendar URLs (replace KIHON_ placeholders)
2. Add Google Maps embed URLs (replace GOOGLE_MAPS_ placeholders)
3. Add n8n webhook URL as Vercel env var (`N8N_WEBHOOK_URL`)
4. Replace placeholder testimonials with real reviews
5. Add real dojo photos when available
6. SEO audit once content is final
7. Privacy Policy & Terms — write Australian-compliant versions
8. Domain cutover — point kansaikarate.com.au DNS to Vercel
