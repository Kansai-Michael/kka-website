import type { Metadata } from "next";
import BookTrialButton from "@/components/BookTrialButton";
import TimetableTable from "@/components/TimetableTable";
import BookingCalendar from "@/components/BookingCalendar";
import { springfield } from "@/lib/timetables";
import { bookingUrl } from "@/lib/kihon";

const HERO_IMG = "/images/little-lions.jpg";
const BADGE_IMG = "/images/logo.png";

export const metadata: Metadata = {
  title: "Springfield Dojo | Kansai Karate Academy — Augustine Heights",
  description: "Kansai Karate Academy Springfield (Augustine Heights). Full-time dojo with classes Monday to Thursday plus Saturday for Cubs, Little Lions, Juniors, Teens and Adults.",
};

export default function SpringfieldPage() {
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
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Springfield Dojo</h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-2">
            Kansai Karate Academy — Springfield / Augustine Heights
          </p>
          <p className="text-white/70 mb-8">Unit 13, 21 Technology Drive, Augustine Heights QLD 4300</p>
          <p className="text-white/70 mb-8">
            <a href="tel:0732790655" className="hover:text-[#FFB800] transition-colors">07 3279 0655</a>
            {" · "}
            <a href="mailto:admin@kansaikarate.com.au" className="hover:text-[#FFB800] transition-colors">admin@kansaikarate.com.au</a>
          </p>
          <BookTrialButton className="inline-block bg-[#FFB800] text-white font-bold text-lg px-10 py-4 rounded-lg hover:bg-[#E6A500] transition-colors uppercase tracking-widest">
            Book Free Trial at Springfield
          </BookTrialButton>
        </div>
      </section>

      {/* Programs offered */}
      <section className="bg-[#5B7DB1] text-white py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Programs at This Location</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {["Cubs (Ages 3–4)", "Little Lions (Ages 5–6)", "Juniors (Ages 7–12)", "Teens (Ages 13+)", "Adult Karate"].map((p) => (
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
          <h2 className="text-3xl font-bold text-[#003087] mb-2">Springfield Weekly Timetable</h2>
          <p className="text-gray-500 text-sm mb-6">Also known as Augustine Heights. No Friday classes at this location.</p>
          <TimetableTable columns={springfield.columns} rows={springfield.rows} />
          {springfield.notes && (
            <ul className="mt-4 space-y-1 text-sm text-gray-500">
              {springfield.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}
          <p className="mt-4 text-sm text-gray-500">* Timetable subject to change. Contact us for holiday schedules.</p>
        </div>
      </section>

      {/* Booking calendar */}
      <section className="py-16 px-4" style={{ background: "#5B7DB1" }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-2">Book Your First Class at Springfield</h2>
          <p className="text-white/70 text-sm mb-6">
            Select a day and time that suits you, then fill in your details to complete your booking.
          </p>
          <BookingCalendar
            url={bookingUrl("springfield")}
            title="Book your first class at Kansai Karate Academy — Springfield"
          />
        </div>
      </section>

      {/* Google Maps */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[#003087] mb-6">Find Us</h2>
          <p className="text-gray-600 mb-4">Unit 13, 21 Technology Drive, Augustine Heights QLD 4300</p>
          <div className="rounded-xl overflow-hidden border border-gray-200 h-80">
            <iframe
              src="GOOGLE_MAPS_SPRINGFIELD_EMBED"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kansai Karate Academy — Springfield location"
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
            Our Springfield dojo serves the Augustine Heights and Springfield communities with a full-time program running Monday to Saturday. All programs are taught to the same high standard as the Sumner Park headquarters — same curriculum, same values, same tradition. Whether you live in Springfield, Brookwater, Redbank Plains or surrounding suburbs, this is your local home of traditional karate.
          </p>
          <BookTrialButton className="inline-block border-2 border-white text-white font-bold px-10 py-4 hover:bg-white hover:text-[#5B7DB1] transition-colors uppercase tracking-widest text-sm">
            Book a Free Trial
          </BookTrialButton>
        </div>
      </section>
    </>
  );
}
