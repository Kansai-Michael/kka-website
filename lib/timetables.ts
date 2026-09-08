// Single source of truth for all class timetables.
// Transcribed from the official 2026 Student Timetable sheets for each dojo.
// Update here only — the location pages and /timetable both read from this file.

export interface TimetableColumn {
  key: string;
  label: string;
  /** Class-name columns — rendered bold navy instead of grey. */
  emphasis?: boolean;
  minWidth?: string;
}

export type TimetableRow = Record<string, string>;

export interface LocationTimetable {
  name: string;
  address: string;
  daySummary: string;
  columns: TimetableColumn[];
  rows: TimetableRow[];
  /** Eligibility notes rendered beneath the table (e.g. Black Belt Club is invitation only). */
  notes?: string[];
}

export const sumnerPark: LocationTimetable = {
  name: "Sumner Park (HQ)",
  address: "Unit 5, 71 Jijaws Street, Sumner Park QLD 4074",
  daySummary: "Mon to Sat",
  columns: [
    { key: "class", label: "Class", emphasis: true, minWidth: "180px" },
    { key: "mon", label: "Monday" },
    { key: "tue", label: "Tuesday" },
    { key: "wed", label: "Wednesday" },
    { key: "thu", label: "Thursday" },
    { key: "fri", label: "Friday" },
    { key: "sat", label: "Saturday" },
  ],
  rows: [
    { class: "Cubs (3–4 yrs)", mon: "—", tue: "4:00–4:30pm", wed: "—", thu: "4:00–4:30pm", fri: "—", sat: "8:15–8:45am" },
    { class: "Little Lions (5–6 yrs)", mon: "4:00–4:45pm", tue: "4:45–5:30pm", wed: "4:00–4:45pm", thu: "4:45–5:30pm", fri: "4:00–4:45pm", sat: "8:45–9:30am" },
    { class: "Junior Beginners", mon: "4:45–5:30pm", tue: "5:30–6:15pm", wed: "4:45–5:30pm", thu: "5:30–6:15pm", fri: "4:45–5:30pm", sat: "9:30–10:15am" },
    { class: "Junior Advanced", mon: "5:30–6:15pm", tue: "5:30–6:15pm", wed: "4:45–5:30pm", thu: "5:30–6:15pm", fri: "4:45–5:30pm", sat: "9:30–10:15am" },
    { class: "Kumite Skills", mon: "6:15–7:00pm", tue: "—", wed: "—", thu: "—", fri: "—", sat: "—" },
    { class: "Kata Skills", mon: "—", tue: "—", wed: "6:15–7:00pm", thu: "—", fri: "—", sat: "—" },
    { class: "All Ages", mon: "—", tue: "6:15–7:00pm", wed: "—", thu: "6:15–7:00pm", fri: "—", sat: "—" },
    { class: "Black Belt Club", mon: "—", tue: "—", wed: "5:30–6:15pm", thu: "—", fri: "—", sat: "10:15–11:00am" },
    { class: "Fitness", mon: "—", tue: "—", wed: "—", thu: "—", fri: "—", sat: "10:15–11:00am" },
    { class: "Adult Beginners", mon: "7:00–7:45pm", tue: "6:15–7:00pm", wed: "7:00–7:45pm", thu: "6:15–7:00pm", fri: "—", sat: "11:00–11:45am" },
    { class: "Adult Advanced", mon: "7:00–7:45pm", tue: "7:00–7:45pm", wed: "7:00–7:45pm", thu: "7:00–7:45pm", fri: "—", sat: "11:00–11:45am" },
  ],
  notes: [
    "Kumite Skills: all equipment required (leg pads, hand mitts & mouth guard). Available to all Adult students and Junior Purple Belt & above.",
    "Kata Skills: available to all Adult students and Junior Purple Belt & above.",
    "All Ages: available to all Adult students and all Junior students.",
    "Black Belt Club: exclusive class — invitation only.",
    "Fitness: available to Adult students only.",
  ],
};

export const springfield: LocationTimetable = {
  name: "Springfield / Augustine Heights",
  address: "Unit 13, 21 Technology Drive, Augustine Heights QLD 4300",
  daySummary: "Mon to Thu & Sat (no Friday)",
  columns: [
    { key: "class", label: "Class", emphasis: true, minWidth: "200px" },
    { key: "mon", label: "Monday" },
    { key: "tue", label: "Tuesday" },
    { key: "wed", label: "Wednesday" },
    { key: "thu", label: "Thursday" },
    { key: "sat", label: "Saturday" },
  ],
  rows: [
    { class: "Cubs (3–4 yrs)", mon: "—", tue: "4:30–5:00pm", wed: "—", thu: "4:30–5:00pm", sat: "8:00–8:30am" },
    { class: "Little Lions (5–6 yrs)", mon: "4:30–5:15pm", tue: "5:00–5:45pm", wed: "4:30–5:15pm", thu: "5:00–5:45pm", sat: "8:45–9:30am" },
    { class: "Junior Beginners", mon: "5:15–6:00pm", tue: "5:45–6:30pm", wed: "5:15–6:00pm", thu: "5:45–6:30pm", sat: "9:45–10:30am" },
    { class: "Junior Advanced", mon: "6:00–6:45pm", tue: "5:45–6:30pm", wed: "5:15–6:00pm", thu: "5:45–6:30pm", sat: "9:45–10:30am" },
    { class: "Kumite / Kata Skills", mon: "—", tue: "—", wed: "—", thu: "—", sat: "9:45–10:30am" },
    { class: "All Ages", mon: "—", tue: "—", wed: "—", thu: "—", sat: "10:30–11:15am" },
    { class: "Black Belt Club", mon: "—", tue: "—", wed: "6:00–6:45pm", thu: "—", sat: "11:15am–12:00pm" },
    { class: "Adults", mon: "6:45–7:30pm", tue: "—", wed: "6:45–7:30pm", thu: "6:30–7:15pm", sat: "10:30–11:15am (All Ages)" },
  ],
  notes: [
    "Kumite / Kata Skills: all equipment required for kumite (leg pads, hand mitts & mouth guard). Available to all Adult students and Junior Purple Belt & above.",
    "All Ages: available to all Adult students and all Junior students.",
    "Black Belt Club: exclusive class — invitation only.",
  ],
};

// Moggill groups belts differently on each night, so Monday and Wednesday each
// get their own class-name column — mirroring the printed timetable.
export const moggill: LocationTimetable = {
  name: "Moggill",
  address: "3407 Moggill Road, Moggill QLD 4070 (at St Mark's Church)",
  daySummary: "Mon & Wed evenings only. No Cubs at this location.",
  columns: [
    { key: "monClass", label: "Monday Class", emphasis: true, minWidth: "200px" },
    { key: "mon", label: "Time", minWidth: "110px" },
    { key: "wedClass", label: "Wednesday Class", emphasis: true, minWidth: "200px" },
    { key: "wed", label: "Time", minWidth: "110px" },
  ],
  rows: [
    { monClass: "Little Lions (5–6 yrs)", mon: "4:30–5:15pm", wedClass: "Little Lions (5–6 yrs)", wed: "5:00–5:45pm" },
    { monClass: "Juniors (White–Blue+2)", mon: "5:15–6:00pm", wedClass: "Juniors (White–Orange)", wed: "5:45–6:30pm" },
    { monClass: "Junior (Purple and above)", mon: "6:00–6:45pm", wedClass: "Juniors (Orange+2 and above)", wed: "6:30–7:15pm" },
    { monClass: "Adults", mon: "6:00–6:45pm", wedClass: "Adults (All belts)", wed: "7:15–8:00pm" },
    { monClass: "—", mon: "—", wedClass: "Adult Advanced — additional training. Monthly Term 1 & 3, fortnightly Term 2 & 4.", wed: "8:00–8:30pm" },
  ],
};
