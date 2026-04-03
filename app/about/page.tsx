import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Kansai Karate Academy | Shihan Stephen Kelly — 7th Dan Kyoshi",
  description: "Kansai Karate Academy was founded in 1993 by Shihan Stephen Kelly (7th Dan Kyoshi). Traditional Shitoryu Shukokai karate across Brisbane — Sumner Park, Springfield and Moggill.",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Stephen Kelly",
  "honorificPrefix": "Shihan",
  "jobTitle": "Founder & Head Instructor",
  "description": "7th Dan Black Belt, Kyoshi — Founder of Kansai Karate Academy, established 1993. Multiple State and National Champion. AKF National Elite Kata Coach.",
  "worksFor": {
    "@type": "SportsActivityLocation",
    "name": "Kansai Karate Academy",
    "url": "https://kansaikarate.com.au"
  }
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <section className="bg-[#003087] text-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Kansai Karate Academy</h1>
          <p className="text-xl text-white/80">
            Over 30 years of traditional Japanese karate, taught with genuine care for every student who walks through the door.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto space-y-12">

          {/* Founder */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-4">Our Founder — Shihan Stephen Kelly</h2>
            <p className="text-gray-600 mb-4">
              <strong>Shihan Stephen Kelly</strong> holds a 7th Dan Black Belt and the prestigious Kyoshi rank — one of the highest teaching qualifications in traditional Japanese karate. He founded Kansai Karate Academy in 1993 with a vision to bring authentic Shitoryu Shukokai karate to Brisbane families.
            </p>
            <p className="text-gray-600 mb-4">
              A multiple State and 4-time National Champion, Shihan Kelly has also earned World Championship medals — including 2 Gold, 3 Silver and a Bronze at the Shito-ryu Shukokai World Karate Championships. His competitive achievements are matched only by his dedication as a coach.
            </p>
            <p className="text-gray-600 mb-4">
              Shihan Kelly currently serves as the Queensland Karate Association's Head Karate Coach, AKF National Elite Kata Coach, and Oceania Chief Instructor of the Shito-ryu Shukokai Karate Union. He has spent over 30 years teaching children, teens and adults across Brisbane.
            </p>
            <p className="text-gray-600">
              His philosophy is simple: karate should be accessible to everyone, from 3-year-olds taking their first steps on the mat to adults looking for a challenge that actually means something.
            </p>
          </div>

          {/* The Style */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-4">The Style: Shitoryu Shukokai</h2>
            <p className="text-gray-600 mb-4">
              Kansai Karate Academy teaches <strong>Shitoryu Shukokai</strong> — a traditional Japanese karate style known for its technical precision, powerful strikes, and emphasis on practical application.
            </p>
            <p className="text-gray-600">
              Unlike many modern martial arts schools, we teach the complete art: kata (forms), kihon (basics), kumite (sparring), and the philosophy behind each. Students who train here are learning something real — a tradition that has been refined over generations.
            </p>
          </div>

          {/* Affiliations */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-4">Affiliations</h2>
            <div className="flex flex-wrap gap-4">
              {[
                { name: "QKA", full: "Queensland Karate Association" },
                { name: "AKF", full: "Australian Karate Federation" },
                { name: "Shito-ryu Shukokai World Karate Union", full: "International affiliation" },
              ].map((a) => (
                <div key={a.name} className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-3 text-sm">
                  <span className="font-bold text-[#003087]">{a.name}</span>
                  <span className="text-gray-500 ml-2">— {a.full}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-4">Our Dojos</h2>
            <p className="text-gray-600 mb-6">
              Kansai Karate Academy operates across three locations in Brisbane. All dojos teach the same curriculum to the same standard.
            </p>
            <div className="space-y-4">
              {[
                { name: "Sumner Park (HQ)", address: "Unit 5, 71 Jijaws Street, Sumner Park QLD 4074", days: "Mon–Sat", href: "/sumner-park" },
                { name: "Springfield", address: "Unit 13, 21 Technology Drive, Augustine Heights QLD 4300", days: "Mon–Sat", href: "/springfield" },
                { name: "Moggill", address: "3407 Moggill Road, Moggill QLD 4070 (at St Mark's Church)", days: "Mon & Wed evenings", href: "/moggill" },
              ].map((loc) => (
                <div key={loc.href} className="bg-gray-50 border border-gray-200 rounded-lg px-5 py-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-bold text-[#003087]">{loc.name}</p>
                    <p className="text-gray-500 text-sm">{loc.address}</p>
                    <p className="text-gray-500 text-sm">Classes: {loc.days}</p>
                  </div>
                  <Link
                    href={loc.href}
                    className="text-[#5B7DB1] font-semibold text-sm hover:text-[#003087] transition-colors flex-shrink-0"
                  >
                    View Timetable →
                  </Link>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-block bg-[#003087] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#001A52] transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
