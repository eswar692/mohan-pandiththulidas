
import { useState } from "react";
import {
  Plus,
  Minus,
  MessageCircle,
  Phone,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import {
  person_name,
  phone_number,
  whatsapp_number,
} from "./secret";

const faqs = [
  {
    question: `Can We Meet Astrologer ${person_name}?`,
    answer: `Yes, personal meetings are available with prior appointment. You can contact us on WhatsApp to check availability and arrange a suitable time.`,
    type: "appointment",
  },
  {
    question: "Is Telephonic Consultation Available?",
    answer: `Yes. Telephonic consultations are available, allowing you to connect from anywhere. You can call us directly to discuss consultation availability.`,
    type: "phone",
  },
  {
    question: "What Kind Of Astrology Services Are Available?",
    answer:
      "We provide traditional guidance relating to Vastu, horoscope reading, career, marriage, relationships, family and business matters.",
    type: "service",
  },
  {
    question: "What Kind Of Products Are Available?",
    answer:
      "Depending on your requirements, astrological and spiritual products such as gemstones, yantras and related traditional items may be available.",
    type: "products",
  },
  {
    question: "Do You Offer Astrology Courses?",
    answer:
      "Yes. Astrology learning courses may be available for people interested in learning traditional astrology at different levels.",
    type: "course",
  },
  {
    question: "What Is Covered In The Astrology Course?",
    answer:
      "Course topics can include horoscope reading, fundamentals of astrology, palmistry basics and traditional predictive methods.",
    type: "course",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) =>
      current === index ? null : index
    );
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#100A14] py-16 md:py-24 px-5 text-[#FFF1D2]">

      {/* PREMIUM BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#100A14] via-[#21101D] to-[#100A14]" />

      {/* BURGUNDY GLOW */}
      <div className="absolute -top-40 -right-40 -z-10 w-[550px] h-[550px] rounded-full bg-[#642442]/35 blur-[120px]" />

      {/* GOLD GLOW */}
      <div className="absolute -bottom-40 -left-40 -z-10 w-[550px] h-[550px] rounded-full bg-[#D09A39]/15 blur-[120px]" />

      {/* PLUM GLOW */}
      <div className="absolute top-[35%] left-[35%] -z-10 w-[450px] h-[450px] rounded-full bg-[#54263C]/20 blur-[120px]" />

      {/* GRID TEXTURE */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#E8BD68 1px, transparent 1px), linear-gradient(90deg, #E8BD68 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      {/* DECORATIVE CIRCLE */}
      <div className="absolute top-24 left-[5%] hidden lg:block w-24 h-24 rounded-full border border-[#D09A39]/20" />

      <div className="relative z-10 max-w-[1200px] mx-auto">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12">

          <div className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full border border-[#D09A39]/35 bg-gradient-to-r from-[#54263C]/70 to-[#38202D]/80 mb-5">

            <Sparkles className="w-4 h-4 text-[#E8BD68]" />

            <span className="text-xs md:text-sm font-bold tracking-[0.22em] text-[#E8BD68]">
              NEED TO KNOW
            </span>

            <Sparkles className="w-4 h-4 text-[#E8BD68]" />

          </div>

          <h2 className="montserrat text-3xl md:text-5xl font-extrabold text-[#FFF1D2] leading-tight">

            Frequently Asked

            <span className="block mt-2 bg-gradient-to-r from-[#D09A39] via-[#F3D58B] to-[#C58A3A] bg-clip-text text-transparent">
              Questions
            </span>

          </h2>

          <div className="flex items-center justify-center gap-3 my-6">

            <span className="w-16 h-[2px] bg-gradient-to-r from-transparent to-[#D09A39]" />

            <span className="w-2 h-2 rotate-45 bg-[#D09A39] shadow-[0_0_12px_#D09A39]" />

            <span className="w-16 h-[2px] bg-gradient-to-l from-transparent to-[#D09A39]" />

          </div>

          <p className="open-sans text-sm md:text-lg leading-7 text-[#C1B3A4]">
            Find quick answers about consultations, services, courses
            and appointments.
          </p>

        </div>

        {/* MAIN FAQ LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.6fr] gap-8 lg:gap-12 items-start">

          {/* LEFT INFO PANEL */}
          <div className="lg:sticky lg:top-8">

            <div className="relative overflow-hidden rounded-3xl border border-[#D09A39]/25 bg-gradient-to-br from-[#38202D] via-[#241522] to-[#160D16] p-7 md:p-8 shadow-[0_20px_55px_rgba(0,0,0,0.4)]">

              {/* PANEL GLOW */}
              <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#D09A39]/15 blur-[90px]" />

              <div className="absolute -bottom-24 -left-20 w-56 h-56 rounded-full bg-[#642442]/30 blur-[90px]" />

              <div className="relative">

                {/* ICON */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D09A39]/25 to-[#A96A32]/10 border border-[#D09A39]/40 flex items-center justify-center">

                  <HelpCircle className="w-7 h-7 text-[#E8BD68]" />

                </div>

                <h3 className="montserrat mt-6 text-2xl font-extrabold text-[#FFF1D2]">
                  Still Have Questions?
                </h3>

                <p className="open-sans mt-3 text-sm leading-6 text-[#C1B3A4]">
                  If you cannot find the information you're looking for,
                  speak with us directly about your consultation.
                </p>

                {/* APPOINTMENT */}
                <div className="mt-7 pt-6 border-t border-[#D09A39]/20">

                  <p className="text-[10px] tracking-[0.18em] font-bold text-[#D09A39]">
                    PERSONAL CONSULTATION
                  </p>

                  <p className="montserrat mt-2 text-lg font-bold text-[#FFF1D2]">
                    {person_name}
                  </p>

                </div>

                {/* BUTTONS */}
                <div className="mt-6 space-y-3">

                  <a
                    href={`tel:${phone_number}`}
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-[#A96A32] via-[#E8BD68] to-[#C58A3A] text-[#24131B] text-sm font-extrabold hover:brightness-110 hover:-translate-y-1 shadow-lg transition-all duration-300"
                  >

                    <Phone className="w-4 h-4" />

                    Call Us

                  </a>

                  <a
                    href={`https://wa.me/${whatsapp_number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl border border-[#D09A39]/45 bg-[#D09A39]/5 text-[#E8BD68] text-sm font-bold hover:bg-[#D09A39]/15 hover:border-[#E8BD68] transition-all duration-300"
                  >

                    <MessageCircle className="w-4 h-4" />

                    WhatsApp Us

                  </a>

                </div>

              </div>

              {/* BOTTOM GOLD LINE */}
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#D09A39] to-transparent opacity-70" />

            </div>

          </div>

          {/* FAQ ACCORDION */}
          <div className="space-y-3">

            {faqs.map((faq, index) => {

              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "bg-gradient-to-br from-[#38202D] via-[#291827] to-[#1B101C] border-[#D09A39]/50 shadow-[0_12px_35px_rgba(0,0,0,0.3)]"
                      : "bg-gradient-to-br from-[#2C1928] to-[#1B111D] border-[#D09A39]/20 hover:border-[#D09A39]/45"
                  }`}
                >

                  {/* QUESTION */}
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center gap-4 px-5 md:px-6 py-5 text-left"
                  >

                    {/* NUMBER */}
                    <span
                      className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        isOpen
                          ? "bg-gradient-to-br from-[#E8BD68] to-[#A96A32] text-[#24131B]"
                          : "bg-[#D09A39]/10 border border-[#D09A39]/25 text-[#D09A39]"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* QUESTION TEXT */}
                    <span
                      className={`flex-1 montserrat text-sm md:text-base font-bold transition-colors ${
                        isOpen
                          ? "text-[#E8BD68]"
                          : "text-[#FFF1D2]"
                      }`}
                    >
                      {faq.question}
                    </span>

                    {/* TOGGLE ICON */}
                    <span
                      className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                        isOpen
                          ? "bg-gradient-to-br from-[#E8BD68] to-[#A96A32] text-[#24131B]"
                          : "bg-[#D09A39]/10 border border-[#D09A39]/20 text-[#D09A39]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>

                  </button>

                  {/* ANSWER */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr]"
                        : "grid-rows-[0fr]"
                    }`}
                  >

                    <div className="overflow-hidden">

                      <div className="px-5 md:px-6 pb-5 md:pl-[76px] md:pr-16">

                        <div className="h-px bg-[#D09A39]/20 mb-4" />

                        <p className="open-sans text-sm md:text-[15px] leading-7 text-[#C1B3A4]">
                          {faq.answer}
                        </p>

                        {/* APPOINTMENT ACTION */}
                        {faq.type === "appointment" && (
                          <a
                            href={`https://wa.me/${whatsapp_number}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 mt-4 text-sm font-bold text-[#D09A39] hover:text-[#FFF1D2] transition-colors"
                          >

                            <MessageCircle className="w-4 h-4" />

                            Ask About Appointments

                          </a>
                        )}

                        {/* PHONE ACTION */}
                        {faq.type === "phone" && (
                          <a
                            href={`tel:${phone_number}`}
                            className="inline-flex items-center gap-2 mt-4 text-sm font-bold text-[#D09A39] hover:text-[#FFF1D2] transition-colors"
                          >

                            <Phone className="w-4 h-4" />

                            Call for Consultation

                          </a>
                        )}

                      </div>

                    </div>

                  </div>

                  {/* ACTIVE CARD ACCENT */}
                  <div
                    className={`absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#D09A39] to-transparent transition-opacity duration-300 ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  />

                </div>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}
