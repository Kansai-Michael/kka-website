import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    // frame-src is what allows the Kihon booking calendar to load in an iframe.
    const cspBase = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://www.gstatic.com",
      "frame-src https://app.kihonsoft.au https://maps.google.com https://www.google.com",
      "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://region1.google-analytics.com",
      "font-src 'self' data:",
      "media-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ];

    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Content-Security-Policy", value: cspBase.join("; ") },
        ],
      },
      {
        // Must come after /(.*) — CSP frame-ancestors overrides X-Frame-Options per
        // spec, letting Kihon redirect its booking iframe to our thank-you page.
        // Matches /thank-you and /thank-you/ (Kihon uses a trailing slash).
        source: "/thank-you{/}?",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [...cspBase, "frame-ancestors 'self' https://app.kihonsoft.au"].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
