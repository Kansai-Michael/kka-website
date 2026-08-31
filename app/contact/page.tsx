"use client";

import { useContactModal } from "@/components/ContactModal";
import EnquiryForm from "@/components/EnquiryForm";
import { Suspense } from "react";

function ContactContent() {
  const { openModal } = useContactModal();
  return (
    <>
      {/* Hero */}
      <section className="bg-[#5B7DB1] text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 uppercase">
            Get In Touch
          </h1>
          <p className="text-lg text-white/80">
            Book a free trial straight away, or send us a message and we&rsquo;ll come back to you.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          {/* Fast path: book a class time now */}
          <p className="text-gray-600 mb-4">Ready to pick a class time?</p>
          <button
            onClick={() => openModal()}
            className="inline-block bg-[#FFB800] text-white font-bold text-lg px-10 py-4 rounded-lg hover:bg-[#E6A500] transition-colors uppercase tracking-widest"
          >
            Book a Free Trial
          </button>

          {/* Slower path: for parents who want to ask first */}
          <div className="flex items-center gap-4 my-10">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-gray-400 text-sm uppercase tracking-widest">or send a message</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <EnquiryForm />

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
