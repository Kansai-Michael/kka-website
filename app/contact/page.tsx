"use client";

import { useContactModal } from "@/components/ContactModal";
import { Suspense } from "react";

function ContactContent() {
  const { openModal } = useContactModal();
  return (
    <>
      {/* Hero */}
      <section className="bg-[#5B7DB1] text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 uppercase">
            Book a Free Trial Class
          </h1>
          <p className="text-lg text-white/80">
            Choose your location and program, then book a time that suits you — no commitment required.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <button
            onClick={() => openModal()}
            className="inline-block bg-[#FFB800] text-white font-bold text-lg px-10 py-4 rounded-lg hover:bg-[#E6A500] transition-colors uppercase tracking-widest mb-8"
          >
            Book a Free Trial
          </button>

          {/* Contact details */}
          <div className="mt-8 pt-8 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center text-sm text-gray-600">
            <div>
              <p className="font-semibold text-[#5B7DB1] mb-1">Phone</p>
              <a href="tel:0732790655" className="hover:underline">07 3279 0655</a>
            </div>
            <div>
              <p className="font-semibold text-[#5B7DB1] mb-1">Email</p>
              <a href="mailto:admin@kansaikarate.com.au" className="hover:underline break-all">admin@kansaikarate.com.au</a>
            </div>
            <div>
              <p className="font-semibold text-[#5B7DB1] mb-1">HQ Location</p>
              <p>Unit 5, 71 Jijaws Street<br />Sumner Park QLD 4074</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense>
      <ContactContent />
    </Suspense>
  );
}
