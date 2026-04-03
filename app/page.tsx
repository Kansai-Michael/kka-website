import Link from "next/link";
import BookTrialButton from "@/components/BookTrialButton";

const OLD = "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/27/2025/02";
const OLD_43 = "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/43/2025/09";

const HERO_IMG = `${OLD_43}/Michael-Hunt-In__subject_1___remove_the_parents_sitting_on_the_right_side_of_the_image_and_the_boxes_in_the_top_r.webp`;
const BADGE_IMG = `${OLD}/KKA-Logo-Trans-background.png`;
const DOJO_INTERIOR = `${OLD_43}/Michael-Hunt-Change_the_walls_in__subject_1__to_be_painted_white__Make_sure_to_keep_the_decorations_on_the_wall__-1.webp`;
const KIDS_PHOTO = `${OLD}/Lillions2.webp`;
const ADULTS_PHOTO = `${OLD}/adultgoogle6.webp`;

const locations = [
  {
    name: "Sumner Park (HQ)",
    address: "Unit 5, 71 Jijaws Street, Sumner Park QLD 4074",
    days: "Mon – Sat",
    href: "/sumner-park",
  },
  {
    name: "Springfield",
    address: "Unit 13, 21 Technology Drive, Augustine Heights QLD 4300",
    days: "Mon – Sat",
    href: "/springfield",
  },
  {
    name: "Moggill",
    address: "3407 Moggill Road, Moggill QLD 4070",
    days: "Mon & Wed evenings",
    href: "/moggill",
  },
];

const programs = [
  {
    name: "Cubs",
    age: "Ages 3–4",
    href: "/programs/cubs",
    img: `${OLD}/cub1.webp`,
    description:
      "From listening skills to taking turns, our Cubs program teaches way more than physical skills. Your child will learn how to interact in a social setting, plus build valuable life lessons that will help them as they grow.",
  },
  {
    name: "Little Lions",
    age: "Ages 5–7",
    href: "/programs/little-lions",
    img: `${OLD}/Lillionsgoogle.webp`,
    description:
      "There's nothing more satisfying than watching your 5–7 year old gain physical and social skills that you know will benefit them for life. Your little one will learn focus, self-confidence and discipline, while getting a full body work out.",
  },
  {
    name: "Juniors",
    age: "Ages 8–12",
    href: "/programs/juniors",
    img: `${OLD}/Juniors.webp`,
    description:
      "Martial Arts is one of the best possible activities for children. They'll build the mental and emotional skill sets necessary to conquer challenges like high school, university, and becoming a healthy, balanced adult.",
  },
  {
    name: "Teen Karate",
    age: "Ages 13+",
    href: "/programs/teens",
    img: `${OLD}/Teengoogle-1.webp`,
    description:
      "Martial Arts is the perfect activity for teenagers — an outlet for their unique energy in a structured class designed and taught just for them. Build fitness, focus, and real self-defence skills.",
  },
  {
    name: "Adult Karate",
    age: "",
    href: "/programs/adults",
    img: `${OLD}/adultsgoogle4.webp`,
    description:
      "Whether it's losing weight, building muscle, learning to defend yourself, or just having a blast, our Adult Martial Arts classes have exactly what you need — and a community you'll love.",
  },
];

const whyFeatures = [
  {
    icon: "🥋",
    title: "Traditional Lineage Since 1993",
    body: "Kansai Karate Academy was founded by Shihan Stephen Kelly in 1993. Over 30 years of teaching traditional Shitoryu Shukokai karate across Brisbane.",
  },
  {
    icon: "🏅",
    title: "QKA & AKF Affiliated",
    body: "Fully affiliated with the Queensland Karate Association (QKA) and the Australian Karate Federation (AKF), giving students access to grading, competition and national pathways.",
  },
  {
    icon: "👶",
    title: "Age-Specific Classes",
    body: "Every program is designed for a specific age group and ability level. No one is lumped in with the wrong class. From Cubs to Advanced Adults, the curriculum fits.",
  },
  {
    icon: "⭐",
    title: "Professional Instructors",
    body: "Our instructors are trained, qualified, and deeply passionate about bringing out the best in every student — whether they're 3 years old or 53.",
  },
];

const testimonials = [
  {
    text: "Kids love classes at Kansai Karate because they're unbelievably fun — but parents love them because they build benefits for life!",
  },
  {
    text: "Our positive atmosphere is contagious — you'll know without a doubt that kids will learn positive habits and adults will make meaningful friendships.",
  },
  {
    text: "All children are valued members of the class and part of the team, regardless of their skill level.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section
        className="relative flex items-center justify-center text-white"
        style={{
          minHeight: "100vh",
          backgroundImage: `url(${HERO_IMG})`,
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "rgba(10, 30, 80, 0.62)" }}
        />
        <div className="relative z-10 text-center px-4 flex flex-col items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BADGE_IMG}
            alt="Kansai Karate Academy"
            className="w-32 md:w-40 mb-8"
          />
          <h1 className="text-2xl md:text-3xl lg:text-4xl text-white max-w-3xl mx-auto leading-snug font-semibold mb-6">
            Traditional Karate for{" "}
            <span className="text-[#FFB800]">Families</span> Across Brisbane
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Founded by Shihan Stephen Kelly in 1993. Three dojos. One tradition.
            Locations at Sumner Park, Springfield and Moggill.
          </p>
          <BookTrialButton className="inline-block bg-[#FFB800] text-white font-bold text-lg px-10 py-4 rounded-lg hover:bg-[#E6A500] transition-colors uppercase tracking-widest">
            Book a Free Trial
          </BookTrialButton>
        </div>
      </section>

      {/* 3 LOCATION CARDS */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Find Your Nearest Dojo
            </h2>
            <p className="text-gray-500 text-lg">
              Three locations across Brisbane — choose the one closest to you
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {locations.map((loc) => (
              <div key={loc.href} className="border border-gray-200 rounded-xl p-6 flex flex-col">
                <h3 className="text-xl font-bold text-[#5B7DB1] mb-2">{loc.name}</h3>
                <p className="text-gray-600 text-sm mb-1">{loc.address}</p>
                <p className="text-gray-500 text-sm mb-6">Classes: {loc.days}</p>
                <Link
                  href={loc.href}
                  className="mt-auto block text-center border-2 border-[#5B7DB1] text-[#5B7DB1] font-bold py-3 rounded-lg hover:bg-[#5B7DB1] hover:text-white transition-colors uppercase tracking-widest text-sm"
                >
                  View Timetable
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS GRID */}
      <section id="programs" className="py-16 px-4" style={{ background: "#5B7DB1" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Programs for Every Age
            </h2>
            <p className="text-white/70 text-lg">
              Age-specific classes so every student gets the right program:
            </p>
          </div>

          {/* Top row — 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {programs.slice(0, 3).map((p) => (
              <div
                key={p.href + p.name}
                className="relative rounded overflow-hidden flex flex-col"
                style={{ minHeight: "380px" }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${p.img})` }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "rgba(10,20,50,0.78)" }}
                />
                <div className="relative z-10 flex flex-col h-full p-6">
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {p.name}
                    <br />
                    <span className="text-xl font-normal">({p.age})</span>
                  </h3>
                  <p className="text-white/75 text-sm mt-3 leading-relaxed flex-1">
                    {p.description}
                  </p>
                  <Link
                    href={p.href}
                    className="mt-6 block text-center border border-white text-white font-bold py-3 hover:bg-white hover:text-[#5B7DB1] transition-colors uppercase tracking-widest text-sm"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom row — 2 cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {programs.slice(3).map((p) => (
              <div
                key={p.href + p.name}
                className="relative rounded overflow-hidden flex flex-col"
                style={{ minHeight: "340px" }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${p.img})` }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "rgba(10,20,50,0.78)" }}
                />
                <div className="relative z-10 flex flex-col h-full p-6">
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {p.name}
                    {p.age && (
                      <>
                        <br />
                        <span className="text-xl font-normal">({p.age})</span>
                      </>
                    )}
                  </h3>
                  <p className="text-white/75 text-sm mt-3 leading-relaxed flex-1">
                    {p.description}
                  </p>
                  <Link
                    href={p.href}
                    className="mt-6 block text-center border border-white text-white font-bold py-3 hover:bg-white hover:text-[#5B7DB1] transition-colors uppercase tracking-widest text-sm"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY BRISBANE FAMILIES CHOOSE KKA */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          <div className="rounded-lg overflow-hidden aspect-[4/5] bg-cover bg-center"
            style={{ backgroundImage: `url(${DOJO_INTERIOR})` }}
          />
          <div className="md:col-span-2">
            <p className="text-gray-400 text-sm uppercase tracking-widest mb-3">
              Over 30 years of excellence
            </p>
            <h2 className="text-3xl font-bold text-gray-900 mb-4 leading-snug">
              Why Brisbane Families Choose Kansai Karate Academy
            </h2>
            <hr className="border-gray-300 mb-8 w-16" />
            <div className="grid grid-cols-2 gap-8">
              {whyFeatures.map((f) => (
                <div key={f.title}>
                  <div className="text-2xl mb-2">{f.icon}</div>
                  <h3 className="font-bold text-gray-800 mb-2">{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SHIHAN STEPHEN KELLY */}
      <section className="py-16 px-4" style={{ background: "#5B7DB1" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
          <div className="md:col-span-2">
            <p className="text-white/60 text-sm uppercase tracking-widest mb-3">
              Our Founder
            </p>
            <h2 className="text-3xl font-bold text-white mb-4 leading-snug">
              Shihan Stephen Kelly — 7th Dan Kyoshi
            </h2>
            <hr className="border-white/30 mb-8 w-16" />
            <p className="text-white/80 leading-relaxed mb-4">
              Shihan Stephen Kelly founded Kansai Karate Academy in 1993 with a vision to bring authentic Shitoryu Shukokai karate to Brisbane families. Holding a 7th Dan Black Belt and the prestigious Kyoshi rank, Shihan Kelly is one of Australia's most accomplished karate instructors.
            </p>
            <p className="text-white/80 leading-relaxed mb-4">
              A multiple State and 4-time National Champion, Shihan Kelly has also earned World Championship medals — including 2 Gold, 3 Silver and a Bronze at the Shito-ryu Shukokai World Karate Championships. He serves as Queensland Karate Association's Head Karate Coach, AKF National Elite Kata Coach, and Oceania Chief Instructor of the Shito-ryu Shukokai Karate Union.
            </p>
            <p className="text-white/80 leading-relaxed">
              His dedication to teaching has built a community of hundreds of students across Brisbane — and the Academy he created continues to grow.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden aspect-[4/5] bg-cover bg-center"
            style={{ backgroundImage: `url(${KIDS_PHOTO})` }}
          />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              What Families Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-6">
                <p className="text-gray-600 italic leading-relaxed text-sm">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4" style={{ background: "#5B7DB1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Try a Free Class?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Choose a location, pick your program, and book in — no commitment required.
          </p>
          <BookTrialButton className="inline-block border-2 border-white text-white font-bold text-lg px-12 py-4 hover:bg-white hover:text-[#5B7DB1] transition-colors uppercase tracking-widest">
            Book a Free Trial
          </BookTrialButton>
        </div>
      </section>
    </>
  );
}
