import type { Metadata } from "next";
import BookTrialButton from "@/components/BookTrialButton";

const OLD = "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/27/2025/02";
const HERO_IMG = `${OLD}/Juniors.webp`;
const BADGE_IMG = `${OLD}/KKA-Logo-Trans-background.png`;

export const metadata: Metadata = {
  title: "Sumner Park Dojo | Kansai Karate Academy — Brisbane HQ",
  description: "Kansai Karate Academy's headquarters at Sumner Park. Full-time dojo with classes Monday to Saturday for Cubs, Little Lions, Juniors, Teens and Adults.",
};

const sumnerParkTimetable = [
  { class: "Cubs (3–4 yrs)", mon: "—", tue: "4:00–4:30pm", wed: "—", thu: "—", fri: "Extra Programs", sat: "8:15–8:45am" },
  { class: "Little Lions (5–7 yrs)", mon: "4:00–4:45pm", tue: "—", wed: "4:00–4:45pm", thu: "4:00–4:45pm", fri: "Extra Programs", sat: "9:00–9:45am" },
  { class: "Junior Beg/Nov (White–Orange)", mon: "5:00–5:45pm", tue: "4:45–5:30pm", wed: "5:00–5:45pm", thu: "4:45–5:30pm", fri: "Extra Programs", sat: "10:00–10:45am" },
  { class: "Junior Intermediate (Green–Blue)", mon: "6:00–6:45pm", tue: "5:30–6:15pm", wed: "5:00–5:45pm", thu: "5:30–6:15pm", fri: "Extra Programs", sat: "11:00–11:45am" },
  { class: "Junior Advanced (Purple–Black)", mon: "6:00–6:45pm", tue: "5:30–6:15pm", wed: "5:00–5:45pm", thu: "5:30–6:15pm", fri: "Extra Programs", sat: "11:00–11:45am" },
  { class: "Adults Beg/Nov–Int (White–Blue)", mon: "7:00–7:45pm", tue: "6:30–7:15pm", wed: "7:00–7:45pm", thu: "6:30–7:15pm", fri: "Extra Programs", sat: "11:45am–12:30pm" },
  { class: "Advanced Adults", mon: "7:00–7:45pm", tue: "7:15–8:15pm", wed: "7:00–7:45pm", thu: "7:15–8:15pm", fri: "Extra Programs", sat: "11:45am–12:30pm" },
  { class: "Extra Programs", mon: "—", tue: "—", wed: "6:00–6:45pm Kata (Adult, Junior Int/Adv)", thu: "—", fri: "Sport Karate, Private Lessons, Personal Training", sat: "11:00am Fitness/HIIT Kickboxing" },
];

export default function SumnerParkPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative text-white py-20 px-4"
        style={{
          backgroundImage: `url(${HERO_IMG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "60vh",
        }}
      >
        <div className="absolute inset-0" style={{ background: "rgba(10,30,80,0.70)" }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center justify-center min-h-[40vh]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BADGE_IMG} alt="Kansai Karate Academy" className="w-24 md:w-32 mb-6" />
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Sumner Park Dojo</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-2">
            Kansai Karate Academy Headquarters
          </p>
          <p className="text-white/70 mb-8">Unit 5, 71 Jijaws Street, Sumner Park QLD 4074</p>
          <p className="text-white/70 mb-8">
            <a href="tel:0732790655" className="hover:text-[#FFB800] transition-colors">07 3279 0655</a>
            {" · "}
            <a href="mailto:admin@kansaikarate.com.au" className="hover:text-[#FFB800] transition-colors">admin@kansaikarate.com.au</a>
          </p>
          <BookTrialButton className="inline-block bg-[#FFB800] text-white font-bold text-lg px-10 py-4 rounded-lg hover:bg-[#E6A500] transition-colors uppercase tracking-widest">
            Book Free Trial at Sumner Park
          </BookTrialButton>
        </div>
      </section>

      {/* Programs offered */}
      <section className="bg-[#5B7DB1] text-white py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Programs at This Location</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {["Cubs (Ages 3–4)", "Little Lions (Ages 5–7)", "Juniors (Ages 8–12)", "Teens (Ages 13+)", "Adult Karate"].map((p) => (
              <span key={p} className="bg-white/10 border border-white/20 rounded-full px-5 py-2 text-sm font-medium">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Timetable */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#003087] mb-6">Sumner Park Weekly Timetable</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#003087] text-white">
                  <th className="p-3 text-left min-w-[180px]">Class</th>
                  <th className="p-3 text-left">Monday</th>
                  <th className="p-3 text-left">Tuesday</th>
                  <th className="p-3 text-left">Wednesday</th>
                  <th className="p-3 text-left">Thursday</th>
                  <th className="p-3 text-left">Friday</th>
                  <th className="p-3 text-left">Saturday</th>
                </tr>
              </thead>
              <tbody>
                {sumnerParkTimetable.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="p-3 font-medium text-[#003087]">{row.class}</td>
                    <td className="p-3 text-gray-600">{row.mon}</td>
                    <td className="p-3 text-gray-600">{row.tue}</td>
                    <td className="p-3 text-gray-600">{row.wed}</td>
                    <td className="p-3 text-gray-600">{row.thu}</td>
                    <td className="p-3 text-gray-600">{row.fri}</td>
                    <td className="p-3 text-gray-600">{row.sat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-gray-500">* Timetable subject to change. Contact us for holiday schedules.</p>
        </div>
      </section>

      {/* Booking calendar */}
      <section className="py-16 px-4" style={{ background: "#5B7DB1" }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-2">Book Your First Class at Sumner Park</h2>
          <p className="text-white/70 text-sm mb-6">
            Select a day and time that suits you, then fill in your details to complete your booking.
          </p>
          <div className="rounded-xl overflow-hidden border border-white/20">
            <iframe
              src="KIHON_SUMNERPARK_CALENDAR_URL"
              width="100%"
              height="700"
              frameBorder="0"
              title="Book your first class at Kansai Karate Academy — Sumner Park"
              style={{ display: "block" }}
            />
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[#003087] mb-6">Find Us</h2>
          <p className="text-gray-600 mb-4">Unit 5, 71 Jijaws Street, Sumner Park QLD 4074</p>
          <div className="rounded-xl overflow-hidden border border-gray-200 h-80">
            <iframe
              src="GOOGLE_MAPS_SUMNERPARK_EMBED"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kansai Karate Academy — Sumner Park location"
            />
          </div>
        </div>
      </section>

      {/* Part of KKA family */}
      <section className="py-16 px-4" style={{ background: "#5B7DB1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Part of the Kansai Karate Academy Family
          </h2>
          <p className="text-white/80 leading-relaxed mb-8">
            Sumner Park is the home dojo of Kansai Karate Academy — founded here by Shihan Stephen Kelly in 1993. As the Academy headquarters, this location runs the full range of programs and Extra Programs including Sport Karate, private lessons and Fitness/HIIT Kickboxing. Join us and become part of a tradition over 30 years in the making.
          </p>
          <BookTrialButton className="inline-block border-2 border-white text-white font-bold px-10 py-4 hover:bg-white hover:text-[#5B7DB1] transition-colors uppercase tracking-widest text-sm">
            Book a Free Trial
          </BookTrialButton>
        </div>
      </section>
    </>
  );
}
