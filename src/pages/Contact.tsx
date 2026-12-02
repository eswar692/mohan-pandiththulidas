
import {
  MessageCircle,
  Phone,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock3,
  UserRound,
  ArrowUpRight,
  Heart,
  CheckCircle2,
} from "lucide-react";

import Form from "../Genaral/Form";

import {
  person_name,
  business_name,
  phone_number,
  whatsapp_number,
} from "../Genaral/secret";

export default function Contact() {
  const guidanceAreas = [
    "Love & Relationships",
    "Marriage",
    "Family Harmony",
    "Career",
    "Business",
    "Vastu",
    "Personal Guidance",
  ];

  return (
    <main className="relative isolate overflow-hidden bg-[#100A14]">

      {/* GLOBAL DARK PLUM BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br from-[#100A14] via-[#21101D] to-[#100A14]" />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden px-5 py-20 md:px-8 md:py-28">

        {/* BACKGROUND GLOWS */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#642442]/35 blur-[120px]" />

        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[450px] w-[450px] rounded-full bg-[#D09A39]/15 blur-[120px]" />

        <div className="pointer-events-none absolute top-[35%] left-[35%] h-[400px] w-[400px] rounded-full bg-[#54263C]/20 blur-[120px]" />

        {/* GRID TEXTURE */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#E8BD68 1px, transparent 1px), linear-gradient(90deg, #E8BD68 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl text-center">

          {/* LABEL */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D09A39]/35 bg-gradient-to-r from-[#54263C]/70 to-[#38202D]/80 px-5 py-2.5">

            <Sparkles className="h-4 w-4 text-[#E8BD68]" />

            <span className="text-[10px] font-bold tracking-[0.22em] text-[#E8BD68]">
              PERSONAL CONSULTATION
            </span>

            <Sparkles className="h-4 w-4 text-[#E8BD68]" />

          </div>

          {/* HEADING */}
          <h1 className="montserrat text-4xl font-extrabold leading-[1.2] tracking-tight text-[#FFF1D2] sm:text-5xl md:text-6xl">

            Let's Talk About

            <span className="mt-2 block bg-gradient-to-r from-[#D09A39] via-[#F3D58B] to-[#C58A3A] bg-clip-text text-transparent">
              What Matters To You
            </span>

          </h1>

          {/* DIVIDER */}
          <div className="my-7 flex items-center justify-center gap-3">

            <span className="h-[2px] w-14 bg-gradient-to-r from-transparent to-[#D09A39]" />

            <span className="h-2.5 w-2.5 rotate-45 bg-[#D09A39] shadow-[0_0_12px_#D09A39]" />

            <span className="h-[2px] w-14 bg-gradient-to-l from-transparent to-[#D09A39]" />

          </div>

          {/* DESCRIPTION */}
          <p className="open-sans mx-auto max-w-2xl text-sm leading-8 text-[#C1B3A4] md:text-base">

            Connect with{" "}

            <span className="font-bold text-[#E8BD68]">
              {person_name}
            </span>{" "}

            for a private consultation and traditional guidance for your
            personal concerns.

          </p>

          {/* HERO BUTTONS */}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

            <a
              href={`https://wa.me/${whatsapp_number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A96A32] via-[#E8BD68] to-[#C58A3A] px-7 py-4 text-sm font-bold text-[#24131B] shadow-[0_8px_25px_rgba(208,154,57,0.2)] transition-all hover:-translate-y-1 hover:brightness-110 hover:shadow-xl"
            >

              <MessageCircle className="h-5 w-5" />

              Chat on WhatsApp

              <ArrowUpRight className="h-4 w-4" />

            </a>

            <a
              href={`tel:${phone_number}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D09A39]/45 bg-[#38202D]/70 px-7 py-4 text-sm font-bold text-[#E8BD68] transition-all hover:-translate-y-1 hover:border-[#E8BD68] hover:bg-[#54263C]"
            >

              <Phone className="h-4 w-4" />

              Call Now

            </a>

          </div>

          {/* TRUST POINTS */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[10px] font-semibold uppercase tracking-wider text-[#C1B3A4]">

            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#D09A39]" />
              Private Consultation
            </span>

            <span className="flex items-center gap-2">
              <Heart className="h-4 w-4 text-[#D09A39]" />
              Personal Attention
            </span>

            <span className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-[#D09A39]" />
              Appointment Based
            </span>

          </div>

        </div>
      </section>

      {/* CONTACT + FORM SECTION */}
      <section className="relative px-5 py-16 md:px-8 md:py-24">

        {/* BACKGROUND GLOW */}
        <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-[#642442]/20 blur-[110px]" />

        <div className="relative z-10 mx-auto grid max-w-[1180px] grid-cols-1 items-stretch gap-7 lg:grid-cols-[0.85fr_1.15fr]">

          {/* CONTACT INFORMATION */}
          <div className="group relative overflow-hidden rounded-[30px] border border-[#D09A39]/25 bg-gradient-to-br from-[#38202D] via-[#241522] to-[#160D16] p-7 shadow-[0_15px_50px_rgba(0,0,0,0.35)] md:p-9">

            {/* PANEL GLOW */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D09A39]/15 blur-[90px]" />

            <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#642442]/25 blur-[90px]" />

            <div className="relative z-10">

              {/* ICON */}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D09A39]/35 bg-[#D09A39]/10">
                <Phone className="h-6 w-6 text-[#E8BD68]" />
              </div>

              <p className="mt-7 text-[10px] font-bold tracking-[0.22em] text-[#D09A39]">
                GET IN TOUCH
              </p>

              <h2 className="montserrat mt-3 text-2xl font-extrabold leading-snug text-[#FFF1D2] md:text-3xl">
                We're Here To Listen
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#C1B3A4]">
                Tell us what you're looking for and connect with us for
                personal and traditional guidance.
              </p>

              {/* CONTACT CARDS */}
              <div className="mt-9 space-y-4">

                {/* PHONE */}
                <a
                  href={`tel:${phone_number}`}
                  className="group flex items-center gap-4 rounded-2xl border border-[#D09A39]/20 bg-gradient-to-br from-[#452638] to-[#211421] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D09A39]/55 hover:shadow-lg"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D09A39]/25 bg-[#D09A39]/10 transition-colors group-hover:bg-[#D09A39]/20">

                    <Phone className="h-5 w-5 text-[#E8BD68]" />

                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="text-[9px] font-bold tracking-[0.18em] text-[#D09A39]">
                      PHONE NUMBER
                    </p>

                    <p className="mt-1 break-all text-sm font-bold text-[#FFF1D2]">
                      {phone_number}
                    </p>

                  </div>

                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D09A39] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />

                </a>

                {/* WHATSAPP */}
                <a
                  href={`https://wa.me/${whatsapp_number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-[#D09A39]/20 bg-gradient-to-br from-[#452638] to-[#211421] p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D09A39]/55 hover:shadow-lg"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D09A39]/25 bg-[#D09A39]/10 transition-colors group-hover:bg-[#D09A39]/20">

                    <MessageCircle className="h-5 w-5 text-[#E8BD68]" />

                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="text-[9px] font-bold tracking-[0.18em] text-[#D09A39]">
                      WHATSAPP
                    </p>

                    <p className="mt-1 break-all text-sm font-bold text-[#FFF1D2]">
                      {whatsapp_number}
                    </p>

                  </div>

                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D09A39] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />

                </a>

              </div>

              {/* TRUST POINTS */}
              <div className="mt-9 border-t border-[#D09A39]/20 pt-7">

                <p className="mb-5 text-[10px] font-bold tracking-[0.18em] text-[#D09A39]">
                  WHY CONNECT WITH US
                </p>

                <div className="space-y-5">

                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D09A39]/20 bg-[#D09A39]/10">
                      <ShieldCheck className="h-4 w-4 text-[#E8BD68]" />
                    </div>

                    <span className="text-sm font-medium text-[#E5D5C2]">
                      Personal and respectful consultation
                    </span>

                  </div>

                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D09A39]/20 bg-[#D09A39]/10">
                      <UserRound className="h-4 w-4 text-[#E8BD68]" />
                    </div>

                    <span className="text-sm font-medium text-[#E5D5C2]">
                      Guidance tailored to your concerns
                    </span>

                  </div>

                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D09A39]/20 bg-[#D09A39]/10">
                      <Clock3 className="h-4 w-4 text-[#E8BD68]" />
                    </div>

                    <span className="text-sm font-medium text-[#E5D5C2]">
                      Appointment-based consultations
                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* BOTTOM ACCENT */}
            <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-transparent via-[#D09A39] to-transparent opacity-70" />

          </div>

          {/* CONTACT FORM */}
          <div className="relative overflow-hidden rounded-[30px] border border-[#D09A39]/25 bg-gradient-to-br from-[#38202D] via-[#241522] to-[#160D16] p-6 shadow-[0_15px_50px_rgba(0,0,0,0.35)] md:p-9 lg:p-10">

            {/* FORM GLOW */}
            <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-[#D09A39]/15 blur-[80px]" />

            <div className="relative z-10">

              {/* FORM HEADER */}
              <div className="mb-8 text-center">

                <div className="inline-flex items-center gap-2 rounded-full border border-[#D09A39]/30 bg-[#D09A39]/10 px-4 py-2">

                  <Sparkles className="h-4 w-4 text-[#E8BD68]" />

                  <span className="text-[10px] font-bold tracking-[0.16em] text-[#E8BD68]">
                    BOOK A CONSULTATION
                  </span>

                </div>

                <h2 className="montserrat mt-5 text-2xl font-extrabold text-[#FFF1D2] md:text-3xl">
                  Tell Us How We Can Help
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#C1B3A4]">
                  Fill in your details and we'll get back to you.
                </p>

                <div className="mx-auto mt-5 flex items-center justify-center gap-2">

                  <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#D09A39]" />

                  <span className="h-2 w-2 rotate-45 bg-[#D09A39]" />

                  <span className="h-[2px] w-10 bg-gradient-to-l from-transparent to-[#D09A39]" />

                </div>

              </div>

              {/* EXISTING FORM */}
              <div className="contact-form [&_input]:!border-[#D09A39]/25 [&_input]:!bg-[#160D16] [&_input]:!text-[#FFF1D2] [&_textarea]:!border-[#D09A39]/25 [&_textarea]:!bg-[#160D16] [&_textarea]:!text-[#FFF1D2] [&_select]:!border-[#D09A39]/25 [&_select]:!bg-[#160D16] [&_select]:!text-[#FFF1D2] [&_label]:!text-[#E5D5C2]">

                <Form />

              </div>

              {/* PRIVACY NOTE */}
              <div className="mt-6 flex items-start gap-2 rounded-xl border border-[#D09A39]/15 bg-[#D09A39]/5 p-4">

                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E8BD68]" />

                <p className="text-xs leading-6 text-[#C1B3A4]">
                  Your submitted details are intended for consultation
                  purposes. Please avoid sharing passwords or sensitive
                  financial information.
                </p>

              </div>

            </div>

            {/* BOTTOM ACCENT */}
            <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-transparent via-[#D09A39] to-transparent opacity-60" />

          </div>

        </div>

      </section>

      {/* GUIDANCE AREAS */}
      <section className="relative overflow-hidden border-y border-[#D09A39]/15 bg-gradient-to-br from-[#1C101C] via-[#241522] to-[#160D16] px-5 py-16 md:px-8 md:py-20">

        {/* GLOW */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#642442]/30 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#D09A39]/10 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-[1100px] text-center">

          <div className="mb-4 inline-flex items-center gap-2 text-[#E8BD68]">

            <Sparkles className="h-4 w-4" />

            <span className="text-[10px] font-bold tracking-[0.22em]">
              AREAS OF GUIDANCE
            </span>

            <Sparkles className="h-4 w-4" />

          </div>

          <h2 className="montserrat text-2xl font-extrabold text-[#FFF1D2] md:text-4xl">
            Guidance For Important Areas Of Life
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#C1B3A4]">
            Explore different areas where traditional and personalized
            guidance may help you gain clarity.
          </p>

          {/* GUIDANCE TAGS */}
          <div className="mt-9 flex flex-wrap justify-center gap-3">

            {guidanceAreas.map((item) => (

              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-[#D09A39]/25 bg-gradient-to-br from-[#38202D] to-[#211421] px-5 py-3 text-xs font-semibold text-[#E5D5C2] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D09A39]/60 hover:text-[#E8BD68]"
              >

                <CheckCircle2 className="h-3.5 w-3.5 text-[#D09A39]" />

                {item}

              </span>

            ))}

          </div>

        </div>

      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-5 py-20 md:px-8 md:py-24">

        {/* CTA BACKGROUND */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#100A14] via-[#21101D] to-[#160D16]" />

        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#642442]/30 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#D09A39]/15 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D09A39]/35 bg-gradient-to-br from-[#38202D] to-[#211421] shadow-[0_10px_30px_rgba(0,0,0,0.3)]">

            <MessageCircle className="h-7 w-7 text-[#E8BD68]" />

          </div>

          <p className="mt-6 text-[10px] font-bold tracking-[0.25em] text-[#D09A39]">
            {business_name}
          </p>

          <h2 className="montserrat mt-4 text-3xl font-extrabold leading-tight text-[#FFF1D2] md:text-4xl">
            Ready To Start A Conversation?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#C1B3A4]">
            Reach out directly by phone or WhatsApp to discuss your
            concerns and consultation requirements.
          </p>

          {/* FINAL CTA BUTTONS */}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

            <a
              href={`tel:${phone_number}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A96A32] via-[#E8BD68] to-[#C58A3A] px-8 py-4 text-sm font-bold text-[#24131B] shadow-[0_8px_25px_rgba(208,154,57,0.2)] transition-all hover:-translate-y-1 hover:brightness-110 hover:shadow-xl"
            >

              <Phone className="h-4 w-4" />

              Call Now

              <ArrowRight className="h-4 w-4" />

            </a>

            <a
              href={`https://wa.me/${whatsapp_number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D09A39]/45 bg-[#38202D]/70 px-8 py-4 text-sm font-bold text-[#E8BD68] transition-all hover:-translate-y-1 hover:border-[#E8BD68] hover:bg-[#54263C]"
            >

              <MessageCircle className="h-4 w-4" />

              WhatsApp

              <ArrowUpRight className="h-4 w-4" />

            </a>

          </div>

        </div>

      </section>

    </main>
  );
}
