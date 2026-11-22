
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
    <main className="relative overflow-hidden bg-[#fffdfb]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden px-5 py-20 md:px-8 md:py-28">

        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#eee2f4]/70 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[450px] w-[450px] rounded-full bg-[#f9e6df]/70 blur-[110px]" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e9dced] bg-[#f8f1fa] px-5 py-2.5">
            <Sparkles className="h-4 w-4 text-[#a47aaf]" />
            <span className="text-[10px] font-bold tracking-[0.22em] text-[#9870a6]">
              PERSONAL CONSULTATION
            </span>
            <Sparkles className="h-4 w-4 text-[#a47aaf]" />
          </div>

          <h1 className="montserrat text-4xl font-extrabold leading-[1.2] tracking-tight text-[#302536] sm:text-5xl md:text-6xl">
            Let's Talk About
            <span className="mt-2 block bg-gradient-to-r from-[#9870a6] via-[#b58dbd] to-[#c69a75] bg-clip-text text-transparent">
              What Matters To You
            </span>
          </h1>

          <div className="my-7 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-[#d9c4dd]" />
            <span className="h-2.5 w-2.5 rotate-45 bg-[#c69a75]" />
            <span className="h-px w-14 bg-[#d9c4dd]" />
          </div>

          <p className="open-sans mx-auto max-w-2xl text-sm leading-8 text-[#796d7c] md:text-base">
            Connect with{" "}
            <span className="font-bold text-[#9870a6]">
              {person_name}
            </span>{" "}
            for a private consultation and traditional guidance for your
            personal concerns.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

            <a
              href={`https://wa.me/${whatsapp_number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9870a6] to-[#b58dbd] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#9870a6]/20 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={`tel:${phone_number}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#dfcfe3] bg-white px-7 py-4 text-sm font-bold text-[#755781] transition-all hover:-translate-y-1 hover:border-[#b58dbd] hover:bg-[#faf5fb]"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>

          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[10px] font-semibold uppercase tracking-wider text-[#8b7b8e]">

            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#a47aaf]" />
              Private Consultation
            </span>

            <span className="flex items-center gap-2">
              <Heart className="h-4 w-4 text-[#c69a75]" />
              Personal Attention
            </span>

            <span className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-[#a47aaf]" />
              Appointment Based
            </span>

          </div>

        </div>
      </section>

      {/* CONTACT + FORM SECTION */}
      <section className="relative px-5 py-16 md:px-8 md:py-24">

        <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-[#f4eafa]/60 blur-[100px]" />

        <div className="relative z-10 mx-auto grid max-w-[1180px] grid-cols-1 items-stretch gap-7 lg:grid-cols-[0.85fr_1.15fr]">

          {/* CONTACT INFORMATION */}
          <div className="relative overflow-hidden rounded-[30px] border border-[#eaddec] bg-gradient-to-br from-[#f8f1fa] via-white to-[#fdf3ef] p-7 shadow-[0_15px_50px_rgba(91,61,99,0.07)] md:p-9">

            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#e9d9ef]/60 blur-[80px]" />

            <div className="relative z-10">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#e7d6eb] bg-white shadow-sm">
                <Phone className="h-6 w-6 text-[#9870a6]" />
              </div>

              <p className="mt-7 text-[10px] font-bold tracking-[0.22em] text-[#a47aaf]">
                GET IN TOUCH
              </p>

              <h2 className="montserrat mt-3 text-2xl font-extrabold leading-snug text-[#302536] md:text-3xl">
                We're Here To Listen
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#796d7c]">
                Tell us what you're looking for and connect with us for
                personal and traditional guidance.
              </p>

              {/* CONTACT CARDS */}
              <div className="mt-9 space-y-4">

                {/* Phone */}
                <a
                  href={`tel:${phone_number}`}
                  className="group flex items-center gap-4 rounded-2xl border border-[#eee4ef] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#d7bce0] hover:shadow-md"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f3eaf6] transition-colors group-hover:bg-[#eadcf0]">
                    <Phone className="h-5 w-5 text-[#9870a6]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-bold tracking-[0.18em] text-[#a47aaf]">
                      PHONE NUMBER
                    </p>
                    <p className="mt-1 break-all text-sm font-bold text-[#302536]">
                      {phone_number}
                    </p>
                  </div>

                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#b58dbd] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />

                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${whatsapp_number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-[#eee4ef] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#d7bce0] hover:shadow-md"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#edf5ed] transition-colors group-hover:bg-[#e0efe0]">
                    <MessageCircle className="h-5 w-5 text-[#568c61]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-bold tracking-[0.18em] text-[#a47aaf]">
                      WHATSAPP
                    </p>
                    <p className="mt-1 break-all text-sm font-bold text-[#302536]">
                      {whatsapp_number}
                    </p>
                  </div>

                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#b58dbd] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />

                </a>

              </div>

              {/* TRUST POINTS */}
              <div className="mt-9 border-t border-[#e9ddec] pt-7">

                <p className="mb-5 text-[10px] font-bold tracking-[0.18em] text-[#9870a6]">
                  WHY CONNECT WITH US
                </p>

                <div className="space-y-5">

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm">
                      <ShieldCheck className="h-4 w-4 text-[#9870a6]" />
                    </div>
                    <span className="text-sm font-medium text-[#665a6b]">
                      Personal and respectful consultation
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm">
                      <UserRound className="h-4 w-4 text-[#9870a6]" />
                    </div>
                    <span className="text-sm font-medium text-[#665a6b]">
                      Guidance tailored to your concerns
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm">
                      <Clock3 className="h-4 w-4 text-[#c69a75]" />
                    </div>
                    <span className="text-sm font-medium text-[#665a6b]">
                      Appointment-based consultations
                    </span>
                  </div>

                </div>

              </div>

            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="relative rounded-[30px] border border-[#eee4ef] bg-white p-6 shadow-[0_15px_50px_rgba(91,61,99,0.07)] md:p-9 lg:p-10">

            <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-[#f5eafa]/60 blur-[70px]" />

            <div className="relative z-10">

              <div className="mb-8 text-center">

                <div className="inline-flex items-center gap-2 rounded-full border border-[#eaddec] bg-[#f8f1fa] px-4 py-2">
                  <Sparkles className="h-4 w-4 text-[#a47aaf]" />
                  <span className="text-[10px] font-bold tracking-[0.16em] text-[#9870a6]">
                    BOOK A CONSULTATION
                  </span>
                </div>

                <h2 className="montserrat mt-5 text-2xl font-extrabold text-[#302536] md:text-3xl">
                  Tell Us How We Can Help
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#887b8a]">
                  Fill in your details and we'll get back to you.
                </p>

                <div className="mx-auto mt-5 flex items-center justify-center gap-2">
                  <span className="h-px w-10 bg-[#e1cfe5]" />
                  <span className="h-2 w-2 rotate-45 bg-[#c69a75]" />
                  <span className="h-px w-10 bg-[#e1cfe5]" />
                </div>

              </div>

              {/* Existing Form */}
              <div className="contact-form">
                <Form />
              </div>

              <div className="mt-6 flex items-start gap-2 rounded-xl bg-[#f8f3f9] p-4">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9870a6]" />
                <p className="text-xs leading-6 text-[#827584]">
                  Your submitted details are intended for consultation
                  purposes. Please avoid sharing passwords or sensitive
                  financial information.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* GUIDANCE AREAS */}
      <section className="relative overflow-hidden border-y border-[#eee2ef] bg-[#faf5fb] px-5 py-16 md:px-8 md:py-20">

        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#eadcf0]/70 blur-[90px]" />

        <div className="relative z-10 mx-auto max-w-[1100px] text-center">

          <div className="mb-4 inline-flex items-center gap-2 text-[#a47aaf]">
            <Sparkles className="h-4 w-4" />
            <span className="text-[10px] font-bold tracking-[0.22em]">
              AREAS OF GUIDANCE
            </span>
            <Sparkles className="h-4 w-4" />
          </div>

          <h2 className="montserrat text-2xl font-extrabold text-[#302536] md:text-4xl">
            Guidance For Important Areas Of Life
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#827584]">
            Explore different areas where traditional and personalized
            guidance may help you gain clarity.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">

            {guidanceAreas.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-[#e7d9e9] bg-white px-5 py-3 text-xs font-semibold text-[#68566f] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c9add1] hover:bg-[#f8f1fa]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#b58dbd]" />
                {item}
              </span>
            ))}

          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-5 py-20 md:px-8 md:py-24">

        <div className="absolute inset-0 bg-gradient-to-br from-[#f8f1fa] via-[#fffdfb] to-[#faeee8]" />

        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#eadcf0]/60 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#f3dfd5]/70 blur-[90px]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#e6d5e9] bg-white shadow-lg shadow-[#9870a6]/10">
            <MessageCircle className="h-7 w-7 text-[#9870a6]" />
          </div>

          <p className="mt-6 text-[10px] font-bold tracking-[0.25em] text-[#a47aaf]">
            {business_name}
          </p>

          <h2 className="montserrat mt-4 text-3xl font-extrabold leading-tight text-[#302536] md:text-4xl">
            Ready To Start A Conversation?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#827584]">
            Reach out directly by phone or WhatsApp to discuss your
            concerns and consultation requirements.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

            <a
              href={`tel:${phone_number}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9870a6] to-[#b58dbd] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#9870a6]/20 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <Phone className="h-4 w-4" />
              Call Now
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={`https://wa.me/${whatsapp_number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ddc9e2] bg-white px-8 py-4 text-sm font-bold text-[#9870a6] transition-all hover:-translate-y-1 hover:border-[#b58dbd] hover:bg-[#f8f1fa]"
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
