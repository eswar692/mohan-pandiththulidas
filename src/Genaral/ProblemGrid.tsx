
import {
  ArrowRight,
  MessageCircle,
  Phone,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Star,
} from "lucide-react";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  business_name,
  person_name,
  phone_number,
  whatsapp_number,
} from "./secret";

export default function ProblemGrid() {
  const items = [
    {
      title: "Relationship Problems",
      img: "https://i.pinimg.com/736x/11/5a/5f/115a5f10cdbbb9904526dbd79aa908b7.jpg",
      desc: "Traditional guidance for relationship concerns, communication and mutual understanding.",
      category: "Relationships",
    },
    {
      title: "Wife & Husband Problems",
      img: "https://i.pinimg.com/736x/27/a5/a0/27a5a0f81bfd441e0a620c5354be7df5.jpg",
      desc: "Explore guidance for trust, emotional connection and family relationships.",
      category: "Marriage",
    },
    {
      title: "Couple Relationship",
      img: "https://i.pinimg.com/1200x/23/b9/96/23b996a26d6d44fe5f09d1088a03d229.jpg",
      desc: "Traditional perspectives on compatibility, communication and harmony.",
      category: "Relationships",
    },
    {
      title: "Ex-Love Back",
      img: "https://i.pinimg.com/736x/f4/c5/7f/f4c57fbf1ed43cc1d85aeb6f1f1358d0.jpg",
      desc: "Personal guidance for past relationships and emotional concerns.",
      category: "Love & Marriage",
    },
    {
      title: "Marriage Problems",
      img: "https://i.pinimg.com/736x/5a/9c/8d/5a9c8d78489a0a5ba184847f6de51cd6.jpg",
      desc: "Guidance for marriage compatibility, communication and family harmony.",
      category: "Marriage",
    },
    {
      title: "Career Problems",
      img: "https://i.pinimg.com/736x/e1/ee/13/e1ee1362c3fec8be876c5307e464aa90.jpg",
      desc: "Traditional perspectives for career decisions and personal growth.",
      category: "Personal Growth",
    },
    {
      title: "Family Problems",
      img: "https://i.pinimg.com/736x/13/7d/15/137d15a7980d2f593f41e3337c7852d9.jpg",
      desc: "Supportive guidance for family relationships and misunderstandings.",
      category: "Family",
    },
    {
      title: "Positive Energy",
      img: "https://i.pinimg.com/1200x/5b/93/15/5b931526bb9be389ee58a703c623a00b.jpg",
      desc: "Traditional spiritual practices focused on positivity and inner peace.",
      category: "Spiritual",
    },
    {
      title: "Couples Guidance",
      img: "https://i.pinimg.com/736x/da/50/b8/da50b8e0c642ca5cbc5f46304615dd15.jpg",
      desc: "Guidance for couples seeking mutual understanding and harmony.",
      category: "Relationships",
    },
    {
      title: "Black Magic Removal",
      img: "https://i.pinimg.com/1200x/35/67/5f/35675f87b2525d2f62d41bcabc9830d5.jpg",
      desc: "Traditional spiritual practices, pujas and mantras for personal guidance.",
      category: "Spiritual",
    },
    {
      title: "Divorce & Marriage Guidance",
      img: "https://i.pinimg.com/736x/e1/ee/1d/e1ee1db8fe6292204a6e01d7a06b65c0.jpg",
      desc: "Traditional guidance for couples facing marital disagreements and separation concerns.",
      category: "Marriage",
    },
  ];

  const categories = [
    "Relationships",
    "Marriage",
    "Family",
    "Spiritual",
    "Personal Growth",
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#100A14] px-5 py-20 text-[#FFF1D2] sm:px-8 md:py-28 lg:px-14">

      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#6C1538]/25 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 top-[40%] h-[500px] w-[500px] rounded-full bg-[#A66B18]/15 blur-[140px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(#E5B85C 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1450px]">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 md:mb-16"
        >

          <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.75fr]">

            {/* LEFT HEADING */}
            <div>

              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#A77A3C]/40 bg-[#281621] px-5 py-3">

                <Sparkles size={16} className="text-[#E5B85C]" />

                <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#E5B85C]">
                  Areas Of Guidance
                </span>

              </div>

              <h2 className="montserrat max-w-3xl text-4xl font-black leading-[1.12] tracking-tight text-[#FFF1D2] sm:text-5xl lg:text-6xl">

                Guidance For

                <span className="mt-2 block bg-gradient-to-r from-[#F2D58A] via-[#D09A39] to-[#A86A2D] bg-clip-text text-transparent">
                  What Matters Most.
                </span>

              </h2>

              <div className="mt-7 flex items-center gap-2">
                <div className="h-[3px] w-16 rounded-full bg-[#E3B454]" />
                <div className="h-[3px] w-8 rounded-full bg-[#9B3D53]" />
                <div className="h-[3px] w-3 rounded-full bg-[#A77A3C]/50" />
              </div>

            </div>

            {/* RIGHT DESCRIPTION */}
            <div className="lg:pb-2">

              <p className="open-sans max-w-xl text-sm leading-8 text-[#C5B5C0] md:text-base">
                {person_name} offers traditional astrology and spiritual
                guidance for relationships, marriage, family, career
                and other important areas of life.
              </p>

              <div className="mt-6 flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A77A3C]/40 bg-[#321B2A] text-[#E7B95B]">
                  <Star size={17} />
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#B99A78]">
                    Presented By
                  </p>

                  <p className="mt-1 text-sm font-extrabold text-[#F1D6A5]">
                    {business_name}
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* CATEGORY TAGS */}
          <div className="mt-10 flex flex-wrap gap-2">

            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-[#88643D]/40 bg-[#241520] px-4 py-2.5 text-[10px] font-bold tracking-wide text-[#EAD6B5] transition-all duration-300 hover:border-[#E5B85C] hover:bg-[#482334] hover:text-[#FFE2A2] sm:text-xs"
              >
                {category}
              </span>
            ))}

          </div>

        </motion.div>

        {/* SERVICE HEADER */}
        <div className="mb-7 flex items-center justify-between border-b border-[#A77A3C]/30 pb-5">

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#D6AA5A]">
              Discover Our Expertise
            </p>

            <p className="mt-2 text-sm font-semibold text-[#EAD6B5]">
              Explore Areas Of Personal Guidance
            </p>
          </div>

          <span className="rounded-full border border-[#C79B56]/50 bg-[#321B2A] px-4 py-2.5 text-[10px] font-black tracking-wider text-[#F0C46A]">
            {String(items.length).padStart(2, "0")} SERVICES
          </span>

        </div>

        {/* SERVICE GRID */}
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.06,
              },
            },
          }}
        >

          {items.map((item, idx) => (

            <motion.article
              key={item.title}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 30,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
              }}
              className="group relative overflow-hidden rounded-[22px] border border-[#805A3D]/35 bg-gradient-to-b from-[#2D1927] to-[#170F19] shadow-[0_12px_35px_rgba(0,0,0,0.25)] transition-all duration-500 hover:-translate-y-2 hover:border-[#D3A653]/70 hover:shadow-[0_22px_55px_rgba(0,0,0,0.45)]"
            >

              {/* IMAGE */}
              <div className="relative h-56 overflow-hidden bg-[#281621]">

                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* CINEMATIC OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#100A14]/95 via-[#100A14]/15 to-[#100A14]/10" />

                <div className="absolute inset-0 bg-gradient-to-r from-[#24111F]/20 to-transparent" />

                {/* CARD NUMBER */}
                <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#F0C46A]/50 bg-[#1B101B]/80 text-xs font-black text-[#F0C46A] shadow-lg backdrop-blur-md">
                  {String(idx + 1).padStart(2, "0")}
                </div>

                {/* CATEGORY */}
                <div className="absolute right-4 top-4 rounded-full border border-[#E5B85C]/40 bg-[#1B101B]/75 px-3 py-2 backdrop-blur-md">
                  <span className="text-[9px] font-bold text-[#F1D7A6]">
                    {item.category}
                  </span>
                </div>

                {/* IMAGE TITLE */}
                <div className="absolute bottom-5 left-5 right-5">

                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#E5BB69]">
                    Traditional Guidance
                  </p>

                  <h3 className="montserrat mt-2 text-xl font-extrabold leading-snug text-white">
                    {item.title}
                  </h3>

                  <div className="mt-3 h-[2px] w-10 rounded-full bg-[#D09A39] transition-all duration-500 group-hover:w-20" />

                </div>

              </div>

              {/* CARD CONTENT */}
              <div className="p-5">

                <p className="min-h-[72px] text-sm leading-7 text-[#C2B0BC]">
                  {item.desc}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#79563D]/30 pt-4">

                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-xs font-extrabold text-[#E8BF6B] transition-colors hover:text-[#FFF0C5]"
                  >
                    Explore More

                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to="/services"
                    aria-label={`Explore ${item.title}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#A77A3C]/40 bg-[#321B2A] text-[#EAC16B] transition-all duration-300 group-hover:border-[#E5B85C] group-hover:bg-gradient-to-br group-hover:from-[#D5A64D] group-hover:to-[#956022] group-hover:text-[#1A1014]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                </div>

              </div>

            </motion.article>

          ))}

        </motion.div>

        {/* CONSULTATION BANNER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-20 overflow-hidden rounded-[28px] border border-[#C99A4B]/45 bg-gradient-to-br from-[#4A2035] via-[#301625] to-[#170E18] px-6 py-12 shadow-[0_25px_70px_rgba(0,0,0,0.4)] md:px-12 md:py-16"
        >

          {/* DECORATION */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-[#D5AD65]/20" />

          <div className="pointer-events-none absolute -right-5 -top-16 h-72 w-72 rounded-full border border-[#D5AD65]/20" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#9B3D53]/20 blur-[90px]" />

          <div className="relative flex flex-col items-center justify-between gap-9 lg:flex-row">

            {/* BANNER TEXT */}
            <div className="max-w-2xl text-center lg:text-left">

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E3B454]/35 bg-[#1B101B]/50 px-4 py-2.5">

                <ShieldCheck className="h-4 w-4 text-[#EAC16B]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EAC16B]">
                  Personal Consultation
                </span>

              </div>

              <h3 className="montserrat text-3xl font-black leading-tight text-[#FFF1D2] md:text-4xl lg:text-5xl">

                Not Sure Which Guidance

                <span className="mt-2 block bg-gradient-to-r from-[#F2D58A] via-[#D09A39] to-[#A86A2D] bg-clip-text text-transparent">
                  You Need?
                </span>

              </h3>

              <p className="mt-5 max-w-xl text-sm leading-8 text-[#C9B5C1] md:text-base">
                Speak directly with {person_name} and discuss your
                situation personally. Learn about the available
                consultation services and find the right guidance
                for your concerns.
              </p>

            </div>

            {/* CTA BUTTONS */}
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">

              <a
                href={`tel:${phone_number}`}
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#F2C96B]/60 bg-gradient-to-r from-[#A36A22] via-[#D09A39] to-[#A86B25] px-7 py-4 text-sm font-extrabold text-[#1C1110] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Phone className="h-4 w-4" />
                Call Now
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={`https://wa.me/91${whatsapp_number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#C99A4B]/45 bg-[#21131F] px-7 py-4 text-sm font-extrabold text-[#F5D9A8] transition-all duration-300 hover:-translate-y-1 hover:border-[#E5B85C] hover:bg-[#4B2635]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>

            </div>

          </div>

        </motion.div>

        {/* FOOTER BRAND */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-center">

          <Sparkles className="h-4 w-4 text-[#D09A39]" />

          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#9D8795] sm:text-[10px]">
            Traditional Wisdom · Personal Attention · {business_name}
          </p>

          <Sparkles className="h-4 w-4 text-[#D09A39]" />

        </div>

      </div>

    </section>
  );
}
