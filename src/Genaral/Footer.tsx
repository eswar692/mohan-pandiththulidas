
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
    <footer className="relative overflow-hidden bg-[#fffdfb] text-[#493d4b] open-sans">

      {/* Background decorations */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#eadcfb]/50 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-[#f9e5df]/60 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f4eafa]/40 blur-[120px]" />

      {/* Main footer */}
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

        {/* Premium CTA */}
        <div className="relative mb-16 overflow-hidden rounded-[28px] border border-[#e8d9eb] bg-gradient-to-br from-[#faf5fc] via-white to-[#fff7f1] shadow-[0_12px_45px_rgba(140,100,150,0.07)]">

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#e8d7f1]/60 blur-[70px]" />
          <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[#f7e4dc]/60 blur-[70px]" />

          <div className="relative flex flex-col items-center justify-between gap-8 px-6 py-9 md:flex-row md:px-10 md:py-11">

            {/* CTA Content */}
            <div className="text-center md:text-left">

              <div className="mb-3 flex items-center justify-center gap-2 md:justify-start">
                <Sparkles className="h-4 w-4 text-[#a47aaf]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9872a3]">
                  Personal Guidance
                </span>
              </div>

              <h2 className="montserrat text-2xl font-extrabold tracking-tight text-[#382b3d] md:text-3xl">
                Looking for clarity in life?
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#817482] md:text-[15px]">
                Connect with {person_name} for traditional guidance on
                relationships, marriage, career and important life decisions.
              </p>

            </div>

            {/* CTA Buttons */}
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">

              <a
                href={`tel:${phone_number}`}
                className="group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9870a6] to-[#b58dbd] px-7 py-3.5 montserrat text-xs font-bold text-white shadow-lg shadow-[#a17aab]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Phone className="h-4 w-4 transition-transform group-hover:rotate-12" />
                Call Now
              </a>

              <a
                href={`https://wa.me/91${cleanWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-[#c6a2d0] bg-white px-7 py-3.5 montserrat text-xs font-bold text-[#896393] transition-all duration-300 hover:bg-[#f8f0fa]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>

            </div>
          </div>
        </div>

        {/* Footer grid */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* ABOUT */}
          <div>

            <div className="mb-6 flex items-center gap-3">

              <div className="relative rounded-full bg-gradient-to-br from-[#d9b77e] via-[#f4e5c8] to-[#b995cf] p-[3px] shadow-md">

                <img
                  src="https://i.pinimg.com/736x/3d/e1/f9/3de1f95bebee24bac17e12b23ea11248.jpg"
                  alt={`${business_name} Logo`}
                  className="relative h-14 w-14 rounded-full border-2 border-white object-cover"
                />

              </div>

              <div>
                <h2 className="montserrat text-lg font-extrabold text-[#423448] md:text-xl">
                  {business_name}
                </h2>

                <div className="mt-1 flex items-center gap-2">
                  <span className="h-px w-5 bg-[#c69a75]" />

                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a17e9f]">
                    Since 1956
                  </p>
                </div>
              </div>

            </div>

            <p className="text-sm leading-7 text-[#817482]">
              Traditional guidance led by{" "}
              <span className="font-semibold text-[#9870a4]">
                {person_name}
              </span>
              , offering personalized guidance for relationships, marriage,
              career, family and life's important decisions.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#eadcf0] bg-[#f9f3fb] px-4 py-2.5 text-xs text-[#896d94]">
              <ShieldCheck className="h-4 w-4 text-[#a47aaf]" />
              <span>Private • Personal • Traditional</span>
            </div>

          </div>

          {/* SERVICES */}
          <div>

            <div className="mb-6 flex items-center gap-2">
              <Star className="h-3.5 w-3.5 fill-[#c69a75] text-[#c69a75]" />

              <h3 className="montserrat text-sm font-bold uppercase tracking-[0.18em] text-[#896393]">
                Our Services
              </h3>
            </div>

            <ul className="space-y-3">

              {services.map((service, idx) => (
                <li key={idx}>
                  <a
                    href="/services"
                    className="group flex items-start gap-2.5 text-sm text-[#817482] transition-colors hover:text-[#9870a4]"
                  >
                    <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[#c49cbb] transition-transform group-hover:translate-x-1 group-hover:text-[#9870a4]" />

                    <span>{service}</span>
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* WHY CHOOSE */}
          <div>

            <div className="mb-6 flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-[#a47aaf]" />

              <h3 className="montserrat text-sm font-bold uppercase tracking-[0.18em] text-[#896393]">
                Why Choose Us
              </h3>
            </div>

            <ul className="space-y-4">

              {whyChoose.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-[#817482]"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-[#a47aaf] to-[#d2a9bb]" />

                  <span>{item}</span>
                </li>
              ))}

            </ul>

            {/* Trust badge */}
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#eadcf0] bg-[#f8f1fa] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#9870a4]">
              <Sparkles className="h-3.5 w-3.5" />
              Trusted Since 1956
            </div>

          </div>

          {/* CONTACT */}
          <div>

            <div className="mb-6 flex items-center gap-2">

              <Phone className="h-3.5 w-3.5 text-[#a47aaf]" />

              <h3 className="montserrat text-sm font-bold uppercase tracking-[0.18em] text-[#896393]">
                Contact
              </h3>

            </div>

            <div className="space-y-3">

              {/* Phone */}
              <a
                href={`tel:${phone_number}`}
                className="group flex items-center gap-3 rounded-2xl border border-[#eee5ef] bg-white p-3.5 shadow-[0_4px_15px_rgba(100,70,110,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b9dc] hover:shadow-md"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4eafa]">
                  <Phone className="h-4 w-4 text-[#9870a4]" />
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#a89baa]">
                    Call
                  </p>

                  <p className="mt-1 montserrat text-sm font-semibold text-[#514356]">
                    {phone_number}
                  </p>
                </div>

              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/91${cleanWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-[#eee5ef] bg-white p-3.5 shadow-[0_4px_15px_rgba(100,70,110,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4b9dc] hover:shadow-md"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f4eafa]">
                  <MessageCircle className="h-4 w-4 text-[#9870a4]" />
                </div>

                <div>
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#a89baa]">
                    WhatsApp
                  </p>

                  <p className="mt-1 montserrat text-sm font-semibold text-[#514356]">
                    +91 {whatsapp_number}
                  </p>
                </div>

              </a>

            </div>

            <p className="mt-5 text-xs leading-6 text-[#9a8c9b]">
              Online consultations available. Reach out to discuss your
              requirements and schedule a consultation.
            </p>

          </div>

        </div>

        {/* Divider */}
        <div className="my-12 flex items-center gap-4">

          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d8c2dd]" />

          <Sparkles className="h-3.5 w-3.5 text-[#b18aaf]" />

          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d8c2dd]" />

        </div>

        {/* Legal */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">

            <a
              href="/privacy-policy"
              className="text-[#938596] transition-colors hover:text-[#9870a4]"
            >
              Privacy Policy
            </a>

            <span className="text-[#d7c8d8]">•</span>

            <a
              href="/terms"
              className="text-[#938596] transition-colors hover:text-[#9870a4]"
            >
              Terms of Service
            </a>

          </div>

          <p className="text-center text-[11px] text-[#a397a4] md:text-right">
            © {new Date().getFullYear()} {business_name}. All Rights Reserved.
          </p>

        </div>

      </motion.div>

      {/* Developer bar */}
      <div className="relative z-20 border-t border-[#eee5ef] bg-[#faf5fb]">

        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-2 px-5 py-4 sm:flex-row md:px-8">

          <p className="text-center text-[10px] text-[#9a8c9b] sm:text-left md:text-xs">
            Designed & Developed by{" "}
            <a
              href="https://wa.me/918886921826?text=Hello%20Pro%20Daddy%20Agency"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#9870a4] transition-colors hover:text-[#bd916f]"
            >
              Eswar
            </a>
          </p>

          <a
            href="https://pandiththulsidas.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1 text-[10px] text-[#9a8c9b] transition-colors hover:text-[#9870a4] md:text-xs"
          >
          pandiththulsidas.com

            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

        </div>

      </div>

    </footer>
  );
}
