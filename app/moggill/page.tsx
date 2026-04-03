import type { Metadata } from "next";
import BookTrialButton from "@/components/BookTrialButton";

const OLD = "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/27/2025/02";
const HERO_IMG = `${OLD}/adultgoogle6.webp`;
const BADGE_IMG = `${OLD}/KKA-Logo-Trans-background.png`;

export const metadata: Metadata = {
  title: "Moggill Dojo | Kansai Karate Academy — Mon & Wed Evenings",
  description: "Kansai Karate Academy at Moggill — classes Monday and Wednesday evenings at St Mark's Church, 3407 Moggill Road. Little Lions, Juniors, Teens and Adults.",
};

const moggillTimetable = [
  { class: "Little Lions (5–7 yrs)", mon: "4:30–5:15pm", wed: "5:00–5:45pm" },
  { class: "Juniors (White–Blue+2)", mon: "5:15–6:00pm", wed: "5:45–6:30pm" },
  { class: "Junior (Purple and above)", mon: "6:00–6:45pm", wed: "6:30–7:15pm" },
  { class: "Adults", mon: "6:00–6:45pm", wed: "7:15–8:00pm" },
  { class: "Adult Advanced (Monthly Term 1&3 / Fortnightly Term 2&4)", mon: "—", wed: "8:00–8:30pm" },
];

export default function MoggillPage() {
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
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Moggill Dojo</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-2">
            Monday &amp; Wednesday evenings at St Mark's Church
          </p>
          <p className="text-white/70 mb-8">3407 Moggill Road, Moggill QLD 4070</p>
          <p className="text-white/70 mb-8">
            <a href="tel:0732790655" className="hover:text-[#FFB800] transition-colors">07 3279 0655</a>
            {" · "}
            <a href="mailto:admin@kansaikarate.com.au" className="hover:text-[#FFB800] transition-colors">admin@kansaikarate.com.au</a>
          </p>
          <BookTrialButton className="inline-block bg-[#FFB800] text-white font-bold text-lg px-10 py-4 rounded-lg hover:bg-[#E6A500] transition-colors uppercase tracking-widest">
            Book Free Trial at Moggill
          </BookTrialButton>
        </div>
      </section>

      {/* Programs offered */}
      <section className="bg-[#5B7DB1] text-white py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Programs at This Location</h2>
          <div className="flex flex-wrap justify-center gap-3 mb-4">
            {["Little Lions (Ages 5–7)", "Juniors (Ages 8–12)", "Teens (Ages 13+)", "Adult Karate"].map((p) => (
              <span key={p} className="bg-white/10 border border-white/20 rounded-full px-5 py-2 text-sm font-medium">
                {p}
              </span>
            ))}
          </div>
          <p className="text-white/70 text-sm">Note: Cubs classes are not offered at this location. For Cubs, please see our Sumner Park or Springfield dojos.</p>
        </div>
      </section>

      {/* Timetable */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#003087] mb-2">Moggill Weekly Timetable</h2>
          <p className="text-gray-500 text-sm mb-6">Classes run Monday and Wednesday evenings only.</p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#003087] text-white">
                  <th className="p-3 text-left min-w-[240px]">Class</th>
                  <th className="p-3 text-left">Monday</th>
                  <th className="p-3 text-left">Wednesday</th>
                </tr>
              </thead>
              <tbody>
                {moggillTimetable.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="p-3 font-medium text-[#003087]">{row.class}</td>
                    <td className="p-3 text-gray-600">{row.mon}</td>
                    <td className="p-3 text-gray-600">{row.wed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-gray-500">* Timetable subject to change. Contact us for holiday schedules and term dates.</p>
        </div>
      </section>

      {/* Booking calendar */}
      <section className="py-16 px-4" style={{ background: "#5B7DB1" }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-2">Book Your First Class at Moggill</h2>
          <p className="text-white/70 text-sm mb-6">
            Select a day and time that suits you, then fill in your details to complete your booking.
          </p>
          <div className="rounded-xl overflow-hidden border border-white/20">
            <iframe
              src="KIHON_MOGGILL_CALENDAR_URL"
              width="100%"
              height="700"
              frameBorder="0"
              title="Book your first class at Kansai Karate Academy — Moggill"
              style={{ display: "block" }}
            />
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[#003087] mb-6">Find Us</h2>
          <p className="text-gray-600 mb-1">3407 Moggill Road, Moggill QLD 4070</p>
          <p className="text-gray-500 text-sm mb-4">Located at St Mark's Church — please follow signage on arrival.</p>
          <div className="rounded-xl overflow-hidden border border-gray-200 h-80">
            <iframe
              src="GOOGLE_MAPS_MOGGILL_EMBED"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kansai Karate Academy — Moggill location"
            />
          </div>
        </div>
      </section>

      {/* Part of KKA family */}
      <section className="py-16 px-4" style={{ background: "#5B7DB1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Over 10 Years Serving the Moggill Community
          </h2>
          <p className="text-white/80 leading-relaxed mb-8">
            The Moggill dojo has been part of the Kansai Karate Academy family for over 10 years, serving families in Moggill, Bellbowrie, Anstead, Karana Downs and surrounding areas. Classes run Monday and Wednesday evenings at St Mark's Church — a convenient, welcoming space for our community. While we offer a smaller schedule than our full-time dojos, the teaching is identical: traditional Shitoryu Shukokai karate delivered with the same care and expertise as Sumner Park and Springfield.
          </p>
          <BookTrialButton className="inline-block border-2 border-white text-white font-bold px-10 py-4 hover:bg-white hover:text-[#5B7DB1] transition-colors uppercase tracking-widest text-sm">
            Book a Free Trial
          </BookTrialButton>
        </div>
      </section>
    </>
  );
}
