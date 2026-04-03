import type { Metadata } from "next";
import BookTrialButton from "@/components/BookTrialButton";

export const metadata: Metadata = {
  title: "Class Timetable | Kansai Karate Academy — Sumner Park, Springfield, Moggill",
  description: "Class schedules for all three Kansai Karate Academy locations — Sumner Park, Springfield, and Moggill. Find a class time that fits your family.",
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

const springfieldTimetable = [
  { class: "Cubs (3–4 yrs)", mon: "—", tue: "4:30–5:00pm", wed: "—", thu: "—", sat: "8:00–8:30am" },
  { class: "Little Lions (5–7 yrs)", mon: "4:30–5:15pm", tue: "—", wed: "4:30–5:15pm", thu: "4:30–5:15pm", sat: "8:45–9:30am" },
  { class: "Junior Beg/Nov (White–Orange)", mon: "5:30–6:15pm", tue: "5:15–6:00pm", wed: "5:30–6:15pm", thu: "5:30–6:15pm", sat: "9:45–10:30am" },
  { class: "Junior Intermediate (Green–Blue)", mon: "6:30–7:15pm", tue: "5:15–6:00pm", wed: "6:30–7:15pm", thu: "6:30–7:15pm", sat: "9:45–10:30am" },
  { class: "Junior Advanced (Purple–Black)", mon: "6:30–7:15pm", tue: "6:00–6:45pm", wed: "6:30–7:15pm", thu: "6:30–7:15pm", sat: "10:45–11:30am (Kata, Purple & above)" },
  { class: "Adults (White–Blue)", mon: "7:15–8:00pm", tue: "—", wed: "7:15–8:00pm", thu: "—", sat: "10:45–11:30am (Kata, Purple & above)" },
  { class: "Adults (Purple–Black)", mon: "7:15–8:00pm", tue: "—", wed: "7:15–8:00pm", thu: "6:30–7:15pm", sat: "10:45–11:30am (Kata, Purple & above)" },
];

const moggillTimetable = [
  { class: "Little Lions (5–7 yrs)", mon: "4:30–5:15pm", wed: "5:00–5:45pm" },
  { class: "Juniors (White–Blue+2)", mon: "5:15–6:00pm", wed: "5:45–6:30pm" },
  { class: "Junior (Purple and above)", mon: "6:00–6:45pm", wed: "6:30–7:15pm" },
  { class: "Adults", mon: "6:00–6:45pm", wed: "7:15–8:00pm" },
  { class: "Adult Advanced (Monthly Term 1&3 / Fortnightly Term 2&4)", mon: "—", wed: "8:00–8:30pm" },
];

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

          {/* Sumner Park */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-1">Sumner Park (HQ)</h2>
            <p className="text-gray-500 text-sm mb-6">Unit 5, 71 Jijaws Street, Sumner Park QLD 4074 — Mon to Sat</p>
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
          </div>

          {/* Springfield */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-1">Springfield / Augustine Heights</h2>
            <p className="text-gray-500 text-sm mb-6">Unit 13, 21 Technology Drive, Augustine Heights QLD 4300 — Mon to Sat (no Friday)</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-[#003087] text-white">
                    <th className="p-3 text-left min-w-[200px]">Class</th>
                    <th className="p-3 text-left">Monday</th>
                    <th className="p-3 text-left">Tuesday</th>
                    <th className="p-3 text-left">Wednesday</th>
                    <th className="p-3 text-left">Thursday</th>
                    <th className="p-3 text-left">Saturday</th>
                  </tr>
                </thead>
                <tbody>
                  {springfieldTimetable.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td className="p-3 font-medium text-[#003087]">{row.class}</td>
                      <td className="p-3 text-gray-600">{row.mon}</td>
                      <td className="p-3 text-gray-600">{row.tue}</td>
                      <td className="p-3 text-gray-600">{row.wed}</td>
                      <td className="p-3 text-gray-600">{row.thu}</td>
                      <td className="p-3 text-gray-600">{row.sat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Moggill */}
          <div>
            <h2 className="text-2xl font-bold text-[#003087] mb-1">Moggill</h2>
            <p className="text-gray-500 text-sm mb-6">3407 Moggill Road, Moggill QLD 4070 (at St Mark's Church) — Mon &amp; Wed evenings only. No Cubs at this location.</p>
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
          </div>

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
