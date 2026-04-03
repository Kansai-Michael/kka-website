"use client";

import { createContext, useContext, useState, useCallback } from "react";

const locationCalendars: Record<string, { label: string; iframe: string }> = {
  "sumner-park": {
    label: "Sumner Park",
    iframe: "KIHON_SUMNERPARK_CALENDAR_URL",
  },
  springfield: {
    label: "Springfield",
    iframe: "KIHON_SPRINGFIELD_CALENDAR_URL",
  },
  moggill: {
    label: "Moggill",
    iframe: "KIHON_MOGGILL_CALENDAR_URL",
  },
};

// Cubs not available at Moggill
const programsByLocation: Record<string, { key: string; label: string }[]> = {
  "sumner-park": [
    { key: "cubs", label: "Cubs (Ages 3–4)" },
    { key: "little-lions", label: "Little Lions (Ages 5–7)" },
    { key: "juniors", label: "Juniors (Ages 8–12)" },
    { key: "teens", label: "Teens Karate (Ages 13+)" },
    { key: "adults", label: "Adult Karate" },
  ],
  springfield: [
    { key: "cubs", label: "Cubs (Ages 3–4)" },
    { key: "little-lions", label: "Little Lions (Ages 5–7)" },
    { key: "juniors", label: "Juniors (Ages 8–12)" },
    { key: "teens", label: "Teens Karate (Ages 13+)" },
    { key: "adults", label: "Adult Karate" },
  ],
  moggill: [
    { key: "little-lions", label: "Little Lions (Ages 5–7)" },
    { key: "juniors", label: "Juniors (Ages 8–12)" },
    { key: "teens", label: "Teens Karate (Ages 13+)" },
    { key: "adults", label: "Adult Karate" },
  ],
};

const locationKeys = Object.keys(locationCalendars);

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
  const showCalendar = selectedLocation && selectedProgram;
  const calendarUrl = selectedLocation ? locationCalendars[selectedLocation].iframe : "";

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
                        {locationCalendars[key].label}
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
                      Step 2: Which program are you interested in? ({locationCalendars[selectedLocation].label})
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
                      {locationCalendars[selectedLocation].label} — {availablePrograms.find(p => p.key === selectedProgram)?.label}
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
                    title={`Book a free trial at Kansai Karate Academy — ${locationCalendars[selectedLocation].label}`}
                    className="w-full flex-1 bg-[#5B7DB1]"
                    style={{ minHeight: "400px" }}
                  />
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
