// Single source of truth for all class timetables.
// Transcribed from the official 2025 Student Timetable sheets for each dojo.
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
    { class: "Cubs (3–4 yrs)", mon: "—", tue: "4:00–4:30pm", wed: "—", thu: "—", fri: "Extra Programs", sat: "8:15–8:45am" },
    { class: "Little Lions (5–7 yrs)", mon: "4:00–4:45pm", tue: "—", wed: "4:00–4:45pm", thu: "4:00–4:45pm", fri: "Extra Programs", sat: "9:00–9:45am" },
    { class: "Junior Beg/Nov (White–Orange)", mon: "5:00–5:45pm", tue: "4:45–5:30pm", wed: "5:00–5:45pm", thu: "4:45–5:30pm", fri: "Extra Programs", sat: "10:00–10:45am" },
    { class: "Junior Intermediate (Green–Blue)", mon: "6:00–6:45pm", tue: "5:30–6:15pm", wed: "5:00–5:45pm", thu: "5:30–6:15pm", fri: "Extra Programs", sat: "11:00–11:45am" },
    { class: "Junior Advanced (Purple–Black)", mon: "6:00–6:45pm", tue: "5:30–6:15pm", wed: "5:00–5:45pm", thu: "5:30–6:15pm", fri: "Extra Programs", sat: "11:00–11:45am" },
    { class: "Adults Beg/Nov–Int (White–Blue)", mon: "7:00–7:45pm", tue: "6:30–7:15pm", wed: "7:00–7:45pm", thu: "6:30–7:15pm", fri: "Extra Programs", sat: "11:45am–12:30pm" },
    { class: "Advanced Adults", mon: "7:00–7:45pm", tue: "7:15–8:15pm", wed: "7:00–7:45pm", thu: "7:15–8:15pm", fri: "Extra Programs", sat: "11:45am–12:30pm" },
    { class: "Extra Programs", mon: "—", tue: "—", wed: "6:00–6:45pm Kata (Adult, Junior Int/Adv)", thu: "—", fri: "Sport Karate, Private Lessons, Personal Training", sat: "11:00am Fitness/HIIT Kickboxing" },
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
    { class: "Cubs (3–4 yrs)", mon: "—", tue: "4:30–5:00pm", wed: "—", thu: "—", sat: "8:00–8:30am" },
    { class: "Little Lions (5–7 yrs)", mon: "4:30–5:15pm", tue: "—", wed: "4:30–5:15pm", thu: "4:30–5:15pm", sat: "8:45–9:30am" },
    { class: "Junior Beg/Nov (White–Orange)", mon: "5:30–6:15pm", tue: "5:15–6:00pm", wed: "5:30–6:15pm", thu: "5:30–6:15pm", sat: "9:45–10:30am" },
    { class: "Junior Intermediate (Green–Blue)", mon: "6:30–7:15pm", tue: "5:15–6:00pm", wed: "6:30–7:15pm", thu: "6:30–7:15pm", sat: "9:45–10:30am" },
    { class: "Junior Advanced (Purple–Black)", mon: "6:30–7:15pm", tue: "6:00–6:45pm", wed: "6:30–7:15pm", thu: "6:30–7:15pm", sat: "10:45–11:30am (Kata, Purple & above)" },
    { class: "Adults (White–Blue)", mon: "7:15–8:00pm", tue: "—", wed: "7:15–8:00pm", thu: "—", sat: "10:45–11:30am (Kata, Purple & above)" },
    { class: "Adults (Purple–Black)", mon: "7:15–8:00pm", tue: "—", wed: "7:15–8:00pm", thu: "6:30–7:15pm", sat: "10:45–11:30am (Kata, Purple & above)" },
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
    { monClass: "Little Lions (5–7 yrs)", mon: "4:30–5:15pm", wedClass: "Little Lions (5–7 yrs)", wed: "5:00–5:45pm" },
    { monClass: "Juniors (White–Blue+2)", mon: "5:15–6:00pm", wedClass: "Juniors (White–Orange)", wed: "5:45–6:30pm" },
    { monClass: "Junior (Purple and above)", mon: "6:00–6:45pm", wedClass: "Juniors (Orange+2 and above)", wed: "6:30–7:15pm" },
    { monClass: "Adults", mon: "6:00–6:45pm", wedClass: "Adults (All belts)", wed: "7:15–8:00pm" },
    { monClass: "—", mon: "—", wedClass: "Adult Advanced — additional training. Monthly Term 1 & 3, fortnightly Term 2 & 4.", wed: "8:00–8:30pm" },
  ],
};
