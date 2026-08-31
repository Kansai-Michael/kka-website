"use client";

import { createContext, useContext, useState, useCallback } from "react";
import {
  KIHON_LOCATIONS,
  PROGRAM_LABELS,
  bookingUrl,
  programsAt,
  type LocationKey,
  type ProgramKey,
} from "@/lib/kihon";

// Which programs each dojo offers comes from the Kihon config, so the picker can
// never offer something that isn't bookable (Moggill runs no Cubs class).
const programsByLocation: Record<string, { key: ProgramKey; label: string }[]> =
  Object.fromEntries(
    (Object.keys(KIHON_LOCATIONS) as LocationKey[]).map((loc) => [
      loc,
      programsAt(loc).map((key) => ({ key, label: PROGRAM_LABELS[key] })),
    ])
  );

const locationKeys = Object.keys(KIHON_LOCATIONS) as LocationKey[];

interface ContactModalContextType {
  openModal: (program?: string) => void;
}

const ContactModalContext = createContext<ContactModalContextType>({
  openModal: () => {},
});

export function useContactModal() {
  return useContext(ContactModalContext);
}

export function ContactModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("");

  const openModal = useCallback((program?: string) => {
    setSelectedLocation("");
    setSelectedProgram(program || "");
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setSelectedLocation("");
    setSelectedProgram("");
  }, []);

  const availablePrograms = selectedLocation ? programsByLocation[selectedLocation] : [];

  // A program page can pre-select a program before a location is known. If that
  // program isn't offered at the dojo they then pick (Cubs at Moggill), fall back
  // to the program picker rather than deep-linking to something unbookable.
  const programIsAvailable = availablePrograms.some((p) => p.key === selectedProgram);
  const showCalendar = Boolean(selectedLocation && selectedProgram && programIsAvailable);

  // Deep-link to the chosen program's class times rather than the generic picker.
  const calendarUrl = showCalendar
    ? bookingUrl(selectedLocation as LocationKey, selectedProgram as ProgramKey)
    : "";

  return (
    <ContactModalContext.Provider value={{ openModal }}>
      {children}

      {/* Modal overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Modal */}
          <div className="relative z-10 w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col rounded-xl overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="bg-[#5B7DB1] text-white px-6 py-5 flex items-start justify-between flex-shrink-0">
              <div>
                <h2 className="text-xl md:text-2xl font-bold uppercase">
                  Book a Free Trial Class
                </h2>
                <p className="text-white/80 text-sm mt-2">
                  Choose your location and program, then select a time that suits you
                </p>
              </div>
              <button
                onClick={closeModal}
                className="text-white/80 hover:text-white ml-4 flex-shrink-0 text-2xl leading-none mt-1"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="bg-[#5B7DB1] flex-1 overflow-y-auto">

              {/* Step 1: Choose location */}
              {!selectedLocation && (
                <div className="px-6 pb-6">
                  <p className="text-white/80 text-sm mb-4">Step 1: Which location is closest to you?</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {locationKeys.map((key) => (
                      <button
                        key={key}
                        onClick={() => setSelectedLocation(key)}
                        className="text-left p-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors font-semibold text-white"
                      >
                        {KIHON_LOCATIONS[key].label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Choose program */}
              {selectedLocation && !showCalendar && (
                <div className="px-6 pb-6">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-white/80 text-sm">
                      Step 2: Which program are you interested in? ({KIHON_LOCATIONS[selectedLocation as LocationKey].label})
                    </p>
                    <button
                      onClick={() => setSelectedLocation("")}
                      className="text-white/60 hover:text-white text-sm underline ml-4 flex-shrink-0"
                    >
                      Change location
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {availablePrograms.map((p) => (
                      <button
                        key={p.key}
                        onClick={() => setSelectedProgram(p.key)}
                        className="text-left p-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors font-semibold text-white"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Booking calendar iframe */}
              {showCalendar && (
                <div className="flex flex-col h-full">
                  <div className="px-6 pb-3 flex items-center justify-between">
                    <p className="text-white font-semibold">
                      {KIHON_LOCATIONS[selectedLocation as LocationKey].label} — {availablePrograms.find(p => p.key === selectedProgram)?.label}
                    </p>
                    <button
                      onClick={() => setSelectedProgram("")}
                      className="text-white/60 hover:text-white text-sm underline"
                    >
                      Change program
                    </button>
                  </div>
                  <iframe
                    src={calendarUrl}
                    width="100%"
                    height="400"
                    frameBorder="0"
                    title={`Book a free trial at Kansai Karate Academy — ${KIHON_LOCATIONS[selectedLocation as LocationKey].label}`}
                    className="w-full flex-1 bg-[#5B7DB1]"
                    style={{ minHeight: "400px" }}
                  />
                  <p className="px-6 py-3 text-sm text-center text-white/70">
                    Trouble loading the calendar?{" "}
                    <a
                      href={calendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-medium hover:text-white"
                    >
                      Open it in a new tab
                    </a>
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="bg-[#4A6DA0] px-6 py-3 text-center flex-shrink-0">
              <p className="text-white/60 text-xs">
                We will never sell or share your information for any reason, ever.
              </p>
            </div>
          </div>
        </div>
      )}
    </ContactModalContext.Provider>
  );
}
