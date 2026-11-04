import type { Metadata } from "next";
import { Oswald, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ClientLayout from "@/components/ClientLayout";
import AttributionTracker from "@/components/AttributionTracker";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kansai Karate Academy | Traditional Karate — Brisbane",
  description: "Traditional Shitoryu Shukokai karate for families across Brisbane. Locations at Sumner Park, Springfield, and Moggill. Cubs, Little Lions, Juniors, Teens and Adults classes.",
  keywords: "karate brisbane, kids karate brisbane, martial arts sumner park, karate springfield, karate moggill, shitoryu shukokai brisbane",
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  "name": "Kansai Karate Academy",
  "description": "Traditional Shitoryu Shukokai karate for families across Brisbane. Locations at Sumner Park, Springfield, and Moggill.",
  "url": "https://kansaikarate.com.au",
  "telephone": "+61732790655",
  "email": "admin@kansaikarate.com.au",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Unit 5, 71 Jijaws Street",
    "addressLocality": "Sumner Park",
    "addressRegion": "QLD",
    "postalCode": "4074",
    "addressCountry": "AU"
  },
  "founder": {
    "@type": "Person",
    "name": "Stephen Kelly",
    "honorificPrefix": "Shihan",
    "jobTitle": "Founder & Head Instructor",
    "description": "7th Dan Black Belt, Kyoshi — Founder of Kansai Karate Academy, established 1993"
  },
  "foundingDate": "1993",
  "priceRange": "$$",
  "image": "https://www.kansaikarate.com.au/images/logo.png",
  "sameAs": [
    "https://www.facebook.com/kansaikarateacademy",
    "https://www.instagram.com/kansaikarateacademy",
    "https://x.com/kansaikarate"
  ]
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Kansai Karate Academy",
  "url": "https://kansaikarate.com.au",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://kansaikarate.com.au/?s={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${sourceSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ClientLayout>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
          <AttributionTracker />
        </ClientLayout>
      </body>
    </html>
  );
}
