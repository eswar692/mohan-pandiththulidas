
import { motion } from "framer-motion";
import {
  ChevronRight,
  Phone,
  MessageCircle,
  Sparkles,
  ShieldCheck,
  ArrowUpRight,
  Star,
} from "lucide-react";

import useInViewOnce from "./InView";

import {
  business_name,
  person_name,
  phone_number,
  whatsapp_number,
} from "./secret";

export default function Footer() {
  const [ref, inView] = useInViewOnce(0.15);

  const cleanWhatsapp = String(whatsapp_number).replace(/\D/g, "");

  const services = [
    "Personal Spiritual Guidance",
    "Relationship Guidance",
    "Astrology Consultation",
    "Love & Relationship Guidance",
    "Love Marriage Guidance",
    "Marriage Compatibility Guidance",
  ];

  const whyChoose = [
    "Experienced Astrologer",
    "Traditional Astrology Guidance",
    "Online Consultations",
    "Personalized Guidance",
    "Private & Confidential Consultation",
  ];

  return (
    <footer className="relative isolate overflow-hidden bg-[#100A14] text-[#FFF1D2] open-sans">

      {/* PREMIUM DARK PLUM BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#100A14] via-[#21101D] to-[#100A14]" />

      {/* BURGUNDY GLOW */}
      <div className="pointer-events-none absolute -top-40 -left-40 -z-10 h-[500px] w-[500px] rounded-full bg-[#642442]/35 blur-[120px]" />

      {/* GOLD GLOW */}
      <div className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-[#D09A39]/15 blur-[120px]" />

      {/* CENTER PLUM GLOW */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#54263C]/20 blur-[120px]" />

      {/* GRID TEXTURE */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#E8BD68 1px, transparent 1px), linear-gradient(90deg, #E8BD68 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      {/* MAIN FOOTER */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={
          inView
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 30 }
        }
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-[1500px] px-5 pb-10 pt-16 md:px-8 md:pt-20"
      >

        {/* PREMIUM CTA */}
        <div className="relative mb-16 overflow-hidden rounded-[28px] border border-[#D09A39]/30 bg-gradient-to-br from-[#38202D] via-[#291827] to-[#160D16] shadow-[0_15px_45px_rgba(0,0,0,0.35)]">

          {/* CTA GLOW */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#D09A39]/20 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[#642442]/35 blur-[90px]" />

          <div className="relative flex flex-col items-center justify-between gap-8 px-6 py-9 md:flex-row md:px-10 md:py-11">

            {/* CTA CONTENT */}
            <div className="text-center md:text-left">

              <div className="mb-3 flex items-center justify-center gap-2 md:justify-start">

                <Sparkles className="h-4 w-4 text-[#E8BD68]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D09A39]">
                  Personal Guidance
                </span>

              </div>

              <h2 className="montserrat text-2xl font-extrabold tracking-tight text-[#FFF1D2] md:text-3xl">
                Looking for clarity in life?
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#C1B3A4] md:text-[15px]">
                Connect with {person_name} for traditional guidance on
                relationships, marriage, career and important life decisions.
              </p>

            </div>

            {/* CTA BUTTONS */}
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">

              <a
                href={`tel:${phone_number}`}
                className="group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A96A32] via-[#E8BD68] to-[#C58A3A] px-7 py-3.5 montserrat text-xs font-extrabold text-[#24131B] shadow-[0_8px_25px_rgba(208,154,57,0.2)] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_12px_30px_rgba(208,154,57,0.3)]"
              >

                <Phone className="h-4 w-4 transition-transform group-hover:rotate-12" />

                Call Now

              </a>

              <a
                href={`https://wa.me/91${cleanWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-[#D09A39]/45 bg-[#D09A39]/5 px-7 py-3.5 montserrat text-xs font-bold text-[#E8BD68] transition-all duration-300 hover:bg-[#D09A39]/15 hover:border-[#E8BD68]"
              >

                <MessageCircle className="h-4 w-4" />

                WhatsApp

              </a>

            </div>

          </div>

          {/* CTA BOTTOM ACCENT */}
          <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-transparent via-[#D09A39] to-transparent opacity-70" />

        </div>

        {/* FOOTER GRID */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* ABOUT */}
          <div>

            <div className="mb-6 flex items-center gap-3">

              {/* LOGO */}
              <div className="relative rounded-full bg-gradient-to-br from-[#A96A32] via-[#F0D18A] to-[#8B493D] p-[3px] shadow-[0_5px_20px_rgba(208,154,57,0.2)]">

                <img
                  src="https://i.pinimg.com/736x/3d/e1/f9/3de1f95bebee24bac17e12b23ea11248.jpg"
                  alt={`${business_name} Logo`}
                  className="relative h-14 w-14 rounded-full border-2 border-[#241522] object-cover"
                />

              </div>

              <div>

                <h2 className="montserrat text-lg font-extrabold text-[#FFF1D2] md:text-xl">
                  {business_name}
                </h2>

                <div className="mt-1 flex items-center gap-2">

                  <span className="h-px w-5 bg-[#D09A39]" />

                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D09A39]">
                    Since 1956
                  </p>

                </div>

              </div>

            </div>

            <p className="text-sm leading-7 text-[#C1B3A4]">
              Traditional guidance led by{" "}
              <span className="font-semibold text-[#E8BD68]">
                {person_name}
              </span>
              , offering personalized guidance for relationships, marriage,
              career, family and life's important decisions.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#D09A39]/25 bg-[#D09A39]/5 px-4 py-2.5 text-xs text-[#E8BD68]">

              <ShieldCheck className="h-4 w-4 text-[#D09A39]" />

              <span>Private • Personal • Traditional</span>

            </div>

          </div>

          {/* SERVICES */}
          <div>

            <div className="mb-6 flex items-center gap-2">

              <Star className="h-3.5 w-3.5 fill-[#D09A39] text-[#D09A39]" />

              <h3 className="montserrat text-sm font-bold uppercase tracking-[0.18em] text-[#E8BD68]">
                Our Services
              </h3>

            </div>

            <ul className="space-y-3">

              {services.map((service, idx) => (

                <li key={idx}>

                  <a
                    href="/services"
                    className="group flex items-start gap-2.5 text-sm text-[#C1B3A4] transition-colors hover:text-[#E8BD68]"
                  >

                    <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[#A96A32] transition-transform group-hover:translate-x-1 group-hover:text-[#E8BD68]" />

                    <span>{service}</span>

                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* WHY CHOOSE */}
          <div>

            <div className="mb-6 flex items-center gap-2">

              <Sparkles className="h-3.5 w-3.5 text-[#D09A39]" />

              <h3 className="montserrat text-sm font-bold uppercase tracking-[0.18em] text-[#E8BD68]">
                Why Choose Us
              </h3>

            </div>

            <ul className="space-y-4">

              {whyChoose.map((item, idx) => (

                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-[#C1B3A4]"
                >

                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-[#E8BD68] to-[#A96A32] shadow-[0_0_8px_rgba(208,154,57,0.25)]" />

                  <span>{item}</span>

                </li>

              ))}

            </ul>

            {/* TRUST BADGE */}
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#D09A39]/25 bg-[#D09A39]/5 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#E8BD68]">

              <Sparkles className="h-3.5 w-3.5" />

              Trusted Since 1956

            </div>

          </div>

          {/* CONTACT */}
          <div>

            <div className="mb-6 flex items-center gap-2">

              <Phone className="h-3.5 w-3.5 text-[#D09A39]" />

              <h3 className="montserrat text-sm font-bold uppercase tracking-[0.18em] text-[#E8BD68]">
                Contact
              </h3>

            </div>

            <div className="space-y-3">

              {/* PHONE */}
              <a
                href={`tel:${phone_number}`}
                className="group flex items-center gap-3 rounded-2xl border border-[#D09A39]/20 bg-gradient-to-br from-[#38202D] to-[#211421] p-3.5 shadow-[0_5px_20px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D09A39]/55 hover:shadow-lg"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D09A39]/25 bg-[#D09A39]/10">

                  <Phone className="h-4 w-4 text-[#E8BD68]" />

                </div>

                <div>

                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#A99A9F]">
                    Call
                  </p>

                  <p className="mt-1 montserrat text-sm font-semibold text-[#FFF1D2] group-hover:text-[#E8BD68]">
                    {phone_number}
                  </p>

                </div>

              </a>

              {/* WHATSAPP */}
              <a
                href={`https://wa.me/91${cleanWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-[#D09A39]/20 bg-gradient-to-br from-[#38202D] to-[#211421] p-3.5 shadow-[0_5px_20px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D09A39]/55 hover:shadow-lg"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D09A39]/25 bg-[#D09A39]/10">

                  <MessageCircle className="h-4 w-4 text-[#E8BD68]" />

                </div>

                <div>

                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#A99A9F]">
                    WhatsApp
                  </p>

                  <p className="mt-1 montserrat text-sm font-semibold text-[#FFF1D2] group-hover:text-[#E8BD68]">
                    +91 {whatsapp_number}
                  </p>

                </div>

              </a>

            </div>

            <p className="mt-5 text-xs leading-6 text-[#A99A9F]">
              Online consultations available. Reach out to discuss your
              requirements and schedule a consultation.
            </p>

          </div>

        </div>

        {/* DECORATIVE DIVIDER */}
        <div className="my-12 flex items-center gap-4">

          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D09A39]/40" />

          <Sparkles className="h-3.5 w-3.5 text-[#D09A39]" />

          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D09A39]/40" />

        </div>

        {/* LEGAL */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">

            <a
              href="/privacy-policy"
              className="text-[#B5A5AC] transition-colors hover:text-[#E8BD68]"
            >
              Privacy Policy
            </a>

            <span className="text-[#D09A39]/50">•</span>

            <a
              href="/terms"
              className="text-[#B5A5AC] transition-colors hover:text-[#E8BD68]"
            >
              Terms of Service
            </a>

          </div>

          <p className="text-center text-[11px] text-[#A99A9F] md:text-right">
            © {new Date().getFullYear()} {business_name}. All Rights Reserved.
          </p>

        </div>

      </motion.div>

      {/* DEVELOPER BAR */}
      <div className="relative z-20 border-t border-[#D09A39]/15 bg-[#0B070F]">

        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-2 px-5 py-4 sm:flex-row md:px-8">

          <p className="text-center text-[10px] text-[#A99A9F] sm:text-left md:text-xs">

            Designed & Developed by{" "}

            <a
              href="https://wa.me/918886921826?text=Hello%20Pro%20Daddy%20Agency"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#D09A39] transition-colors hover:text-[#F3D58B]"
            >
              Eswar
            </a>

          </p>

          <a
            href="https://pandiththulsidas.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1 text-[10px] text-[#A99A9F] transition-colors hover:text-[#E8BD68] md:text-xs"
          >

            pandiththulsidas.com

            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />

          </a>

        </div>

      </div>

    </footer>
  );
}
