import type { Metadata } from "next";
import BookTrialButton from "@/components/BookTrialButton";
import TimetableTable from "@/components/TimetableTable";
import { sumnerPark, springfield, moggill } from "@/lib/timetables";

export const metadata: Metadata = {
  title: "Class Timetable | Kansai Karate Academy — Sumner Park, Springfield, Moggill",
  description: "Class schedules for all three Kansai Karate Academy locations — Sumner Park, Springfield, and Moggill. Find a class time that fits your family.",
};

const locations = [sumnerPark, springfield, moggill];

export default function TimetablePage() {
  return (
    <>
      <section className="bg-[#003087] text-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Class Timetable</h1>
          <p className="text-xl text-white/80">
            Three locations across Brisbane — find a class time that fits your family.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto space-y-16">

          {locations.map((loc) => (
            <div key={loc.name}>
              <h2 className="text-2xl font-bold text-[#003087] mb-1">{loc.name}</h2>
              <p className="text-gray-500 text-sm mb-6">{loc.address} — {loc.daySummary}</p>
              <TimetableTable columns={loc.columns} rows={loc.rows} />
              {loc.notes && (
                <ul className="mt-4 space-y-1 text-sm text-gray-500">
                  {loc.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <p className="text-sm text-gray-500">* All timetables subject to change. Check with your nearest dojo for holiday schedules and term dates.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4" style={{ background: "#5B7DB1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to Book?</h2>
          <p className="text-white/70 mb-8">Your first class is free. No commitment required.</p>
          <BookTrialButton className="inline-block border-2 border-white text-white font-bold text-lg px-12 py-4 hover:bg-white hover:text-[#5B7DB1] transition-colors uppercase tracking-widest">
            Book a Free Trial
          </BookTrialButton>
        </div>
      </section>
    </>
  );
}
