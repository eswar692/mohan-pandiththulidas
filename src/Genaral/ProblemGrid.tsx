
import {
  ArrowRight,
  MessageCircle,
  Phone,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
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
      title: "Relationship Problems" ,
      img: "https://i.pinimg.com/736x/11/5a/5f/115a5f10cdbbb9904526dbd79aa908b7.jpg",
      desc: "Thoughtful guidance for relationship concerns, communication and harmony.",
      category: "Relationships",
    },
    {
      title: "Wife & Husband Problems",
      img: "https://i.pinimg.com/736x/27/a5/a0/27a5a0f81bfd441e0a620c5354be7df5.jpg",
      desc: "Guidance focused on understanding, trust and emotional connection.",
      category: "Relationships",
    },
    {
      title: "Couple Relationship",
      img: "https://i.pinimg.com/1200x/23/b9/96/23b996a26d6d44fe5f09d1088a03d229.jpg",
      desc: "Traditional guidance for closeness, communication and mutual understanding.",
      category: "Relationships",
    },
    {
      title: "Ex-Love Back",
      img: "https://i.pinimg.com/736x/f4/c5/7f/f4c57fbf1ed43cc1d85aeb6f1f1358d0.jpg",
      desc: "Personalized guidance for love, communication and relationship concerns.",
      category: "Love & Marriage",
    },
    {
      title: "Marriage Problems",
      img: "https://i.pinimg.com/736x/5a/9c/8d/5a9c8d78489a0a5ba184847f6de51cd6.jpg",
      desc: "Traditional guidance for marriage, communication and family harmony.",
      category: "Love & Marriage",
    },
    
    {
      title: "Career Problems",
      img: "https://i.pinimg.com/736x/e1/ee/13/e1ee1362c3fec8be876c5307e464aa90.jpg",
      desc: "Guidance for career decisions, confidence and personal growth.",
      category: "Personal Growth",
    },
    {
      title: "Family Problems ",
      img: "https://i.pinimg.com/736x/13/7d/15/137d15a7980d2f593f41e3337c7852d9.jpg",
      desc: "Supportive guidance for family relationships and misunderstandings.",
      category: "Family",
    },
    
    {
      title: "Positive Energy",
      img: "https://i.pinimg.com/1200x/5b/93/15/5b931526bb9be389ee58a703c623a00b.jpg",
      desc: "Traditional practices focused on positivity, peace and personal wellbeing.",
      category: "Spiritual",
    },
    {
      title: "Couples Guidance",
      img: "https://i.pinimg.com/736x/da/50/b8/da50b8e0c642ca5cbc5f46304615dd15.jpg",
      desc: "Guidance for couples seeking understanding, harmony and family wellbeing.",
      category: "Relationships",
    },
    {
      title: "Black Magic Removal",
      img: "https://i.pinimg.com/1200x/35/67/5f/35675f87b2525d2f62d41bcabc9830d5.jpg",
      desc: "Traditional pujas, mantras and spiritual practices for personal guidance.",
      category: "Spiritual",
    },
    
    
    {
      title: "Divorce & Marriage Guidance",
      img: "https://i.pinimg.com/736x/e1/ee/1d/e1ee1db8fe6292204a6e01d7a06b65c0.jpg ",
      desc: "Traditional guidance for couples facing serious marital disagreements, communication difficulties and separation concerns.",
      category: "Love & Marriage",
    },
  ];

  const categories = [
    "Relationships",
    "Love & Marriage",
    "Family",
    "Spiritual",
    "Personal Growth",
  ];

  return (
    <section className="relative overflow-hidden bg-[#f7f6f2] px-5 py-20 md:py-28">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#e5e1ff]/60 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 top-[40%] h-[450px] w-[450px] rounded-full bg-[#ffe5d9]/60 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1450px]">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 md:mb-16"
        >
          <div className="grid items-end gap-7 lg:grid-cols-[1fr_0.7fr]">

            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e8dcd5] bg-white px-4 py-2">
                <Sparkles className="h-4 w-4 text-[#e17b58]" />

                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#e17b58]">
                  Areas of Guidance
                </span>
              </div>

              <h2 className="montserrat max-w-3xl text-4xl font-black leading-[1.12] tracking-tight text-[#202c48] sm:text-5xl lg:text-6xl">
                Guidance For
                <span className="mt-2 block text-[#e17b58]">
                  What Matters Most.
                </span>
              </h2>
            </div>

            <div className="lg:pb-2">
              <p className="open-sans max-w-xl text-sm leading-8 text-[#747c8b] md:text-base">
                {person_name} offers traditional astrology and spiritual
                guidance for relationships, marriage, family, career and
                other important areas of life.
              </p>

              <div className="mt-5 flex items-center gap-3">
                <div className="h-[3px] w-12 rounded-full bg-[#e17b58]" />
                <span className="text-xs font-bold text-[#202c48]">
                  {business_name}
                </span>
              </div>
            </div>
          </div>

          {/* CATEGORY TAGS */}
          <div className="mt-9 flex flex-wrap gap-2">
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-[#e5e1d9] bg-white/80 px-4 py-2 text-[11px] font-bold text-[#626b7a] transition-colors hover:border-[#e17b58] hover:text-[#e17b58]"
              >
                {category}
              </span>
            ))}
          </div>
        </motion.div>

        {/* SERVICE COUNT */}
        <div className="mb-6 flex items-center justify-between border-b border-[#e2dfd8] pb-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#202c48]">
              Explore Our Services
            </p>
          </div>

          <span className="rounded-full bg-[#202c48] px-4 py-2 text-[10px] font-bold text-white">
            {String(items.length).padStart(2, "0")} Services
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
                  y: 25,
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
              className="group overflow-hidden rounded-[22px] border border-[#e9e5dd] bg-white shadow-[0_8px_30px_rgba(32,44,72,0.035)] transition-all duration-500 hover:-translate-y-2 hover:border-[#e9b7a4] hover:shadow-[0_20px_50px_rgba(32,44,72,0.10)]"
            >
              {/* IMAGE */}
              <div className="relative h-56 overflow-hidden bg-[#e9e6e0]">

                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#17243a]/70 via-transparent to-transparent opacity-80" />

                {/* CARD NUMBER */}
                <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/40 bg-white/90 text-[10px] font-black text-[#202c48] shadow-sm backdrop-blur">
                  {String(idx + 1).padStart(2, "0")}
                </div>

                {/* CATEGORY */}
                <div className="absolute right-4 top-4 rounded-full border border-white/30 bg-[#202c48]/70 px-3 py-1.5 backdrop-blur-md">
                  <span className="text-[9px] font-bold text-white">
                    {item.category}
                  </span>
                </div>

                {/* IMAGE TITLE */}
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/75">
                    Traditional Guidance
                  </p>

                  <h3 className="montserrat mt-1 text-xl font-extrabold text-white">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* CARD CONTENT */}
              <div className="p-5">

                <p className="min-h-[72px] text-sm leading-6 text-[#7b8290]">
                  {item.desc}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#eeeae3] pt-4">

                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-xs font-extrabold text-[#202c48] transition-colors hover:text-[#e17b58]"
                  >
                    Explore More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to="/services"
                    aria-label={`Explore ${item.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f6f4ef] text-[#202c48] transition-all duration-300 group-hover:bg-[#e17b58] group-hover:text-white"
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
          className="relative mt-20 overflow-hidden rounded-[30px] bg-[#202c48] px-6 py-10 shadow-[0_25px_70px_rgba(32,44,72,0.15)] md:px-12 md:py-14"
        >
          {/* DECORATIVE ELEMENTS */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-5 -top-16 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#e17b58]/20 blur-[90px]" />

          <div className="relative flex flex-col items-center justify-between gap-9 lg:flex-row">

            {/* TEXT */}
            <div className="max-w-2xl text-center lg:text-left">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">
                <ShieldCheck className="h-4 w-4 text-[#ffb69c]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#ffb69c]">
                  Personal Consultation
                </span>
              </div>

              <h3 className="montserrat text-3xl font-black leading-tight text-white md:text-4xl lg:text-5xl">
                Not Sure Which Guidance
                <span className="mt-2 block text-[#ffb69c]">
                  You Need?
                </span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-white/65 md:text-base">
                Speak directly with {person_name} and discuss your situation
                personally. Get information about the available consultation
                services.
              </p>
            </div>

            {/* BUTTONS */}
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">

              <a
                href={`tel:${phone_number}`}
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#e17b58] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#ce6746]"
              >
                <Phone className="h-4 w-4" />
                Call Now
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={`https://wa.me/91${whatsapp_number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-sm font-extrabold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* BOTTOM BRAND TEXT */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-center">
          <Sparkles className="h-4 w-4 text-[#e17b58]" />

          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#969ba5]">
            Traditional Wisdom · Personal Attention · {business_name}
          </p>

          <Sparkles className="h-4 w-4 text-[#e17b58]" />
        </div>

      </div>
    </section>
  );
}
