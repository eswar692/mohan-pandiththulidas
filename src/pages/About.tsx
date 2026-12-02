
import {
  Award,
  BookOpen,
  Heart,
  Sparkles,
  Star,
  ShieldCheck,
  ArrowDown,
} from "lucide-react";

import { motion , type Variants } from "framer-motion";

import {
  business_name,
  person_name,
} from "../Genaral/secret";

const viewportSettings = {
  once: true,
  amount: 0.15,
};

// const fadeUp:Variants = {
//   hidden: { opacity: 0, y: 40 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.75, ease: "easeOut" },
//   },
// };

const fadeLeft:Variants = {
  hidden: { opacity: 0, x: -55 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: "easeOut" },
  },
};

const fadeRight:Variants = {
  hidden: { opacity: 0, x: 55 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: "easeOut" },
  },
};

const fadeDown:Variants = {
  hidden: { opacity: 0, y: -35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function About() {
  return (
    <main className="relative overflow-hidden bg-[#100A14] text-[#FFF1D2]">

      {/* BACKGROUND */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#D09A39 1px, transparent 1px), linear-gradient(90deg, #D09A39 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#642442]/25 blur-[130px]" />

      <div className="pointer-events-none absolute -left-40 top-[650px] h-[450px] w-[450px] rounded-full bg-[#8B493D]/15 blur-[120px]" />

      <div className="pointer-events-none absolute right-1/3 top-[1100px] h-72 w-72 rounded-full bg-[#D09A39]/10 blur-[100px]" />

      {/* HERO */}
      <section className="relative px-5 pb-20 pt-20 md:px-8 md:pb-28 md:pt-28">

        <div className="mx-auto max-w-[1250px]">

          {/* INTRO */}
          <motion.div
            variants={fadeDown}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            className="mx-auto mb-16 max-w-3xl text-center md:mb-20"
          >

            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#D09A39]" />

              <Sparkles className="h-4 w-4 text-[#E8BD68]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8BD68]">
                About Us
              </span>

              <Sparkles className="h-4 w-4 text-[#E8BD68]" />

              <span className="h-px w-10 bg-[#D09A39]" />
            </div>

            <h1 className="montserrat text-3xl font-extrabold leading-[1.2] tracking-tight text-[#FFF1D2] sm:text-4xl md:text-5xl lg:text-6xl">
              Tradition, Experience
              <span className="mt-2 block bg-gradient-to-r from-[#E8BD68] via-[#D09A39] to-[#A96A32] bg-clip-text text-transparent">
                & Spiritual Guidance
              </span>
            </h1>

            <div className="my-7 flex items-center justify-center gap-3">
              <span className="h-px w-14 bg-[#D09A39]/60 md:w-20" />
              <span className="h-2 w-2 rotate-45 bg-[#E8BD68]" />
              <span className="h-px w-14 bg-[#D09A39]/60 md:w-20" />
            </div>

            <p className="open-sans text-sm leading-8 text-[#D3C1B5] md:text-base">
              Learn more about{" "}
              <span className="font-bold text-[#E8BD68]">
                {person_name}
              </span>{" "}
              and the traditional approach behind{" "}
              <span className="font-bold text-[#E8BD68]">
                {business_name}
              </span>.
            </p>

          </motion.div>

          {/* MAIN CONTENT */}
          <div className="grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr]">

            {/* PROFILE CARD */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              className="group relative overflow-hidden rounded-[32px] border border-[#D09A39]/25 bg-gradient-to-br from-[#38202D] via-[#241522] to-[#130D16] p-5 shadow-[0_25px_70px_rgba(0,0,0,0.35)] sm:p-7"
            >

              <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#D09A39]/10 blur-[80px]" />

              <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-[#8B493D]/15 blur-[80px]" />

              <div className="relative">

                {/* PROFILE HEADER */}
                <div className="mb-7 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#E8BD68]">
                      The Guide
                    </p>
                    <div className="mt-2 h-px w-9 bg-[#D09A39]" />
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D09A39]/30 bg-[#D09A39]/10">
                    <Sparkles className="h-4 w-4 text-[#E8BD68]" />
                  </div>
                </div>

                {/* PROFILE IMAGE */}
                <div className="relative mx-auto max-w-[420px]">

                  <div className="absolute -inset-2 rounded-[30px] border border-[#D09A39]/30" />
                  <div className="absolute -inset-5 rounded-[36px] border border-[#D09A39]/10" />

                  <motion.div
                    whileHover={{ scale: 1.025 }}
                    transition={{ duration: 0.5 }}
                    className="relative overflow-hidden rounded-[26px] border border-[#D09A39]/25"
                  >
                    <img
                      src="https://i.pinimg.com/736x/a3/5c/03/a35c032154b6c4b476049fdda73ee6a8.jpg"
                      alt={person_name}
                      className="h-[380px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] sm:h-[440px]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#100A14] via-[#100A14]/15 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                      <div className="mb-3 flex items-center gap-2">
                        <span className="h-px w-7 bg-[#E8BD68]" />

                        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#E8BD68]">
                          Astrology & Spiritual Guidance
                        </p>
                      </div>

                      <h2 className="montserrat text-2xl font-extrabold text-[#FFF1D2] sm:text-3xl">
                        {person_name}
                      </h2>
                    </div>
                  </motion.div>
                </div>

                {/* PROFILE STATS */}
                <div className="mt-9 grid grid-cols-2 gap-4">

                  <motion.div
                    whileHover={{ y: -5 }}
                    className="rounded-2xl border border-[#D09A39]/20 bg-[#100A14]/50 p-4 text-center transition-colors hover:border-[#D09A39]/50"
                  >
                    <Award className="mx-auto h-5 w-5 text-[#E8BD68]" />

                    <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#B9A38A]">
                      Experience
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#FFF1D2]">
                      Traditional
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -5 }}
                    className="rounded-2xl border border-[#D09A39]/20 bg-[#100A14]/50 p-4 text-center transition-colors hover:border-[#D09A39]/50"
                  >
                    <Heart className="mx-auto h-5 w-5 text-[#E8BD68]" />

                    <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#B9A38A]">
                      Approach
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#FFF1D2]">
                      Personal
                    </p>
                  </motion.div>

                </div>

                {/* TRUST LINE */}
                <div className="mt-6 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.15em] text-[#B9A38A]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#E8BD68]" />
                  Private • Personal • Traditional
                </div>

              </div>
            </motion.div>

            {/* STORY CARD */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              className="relative overflow-hidden rounded-[32px] border border-[#D09A39]/25 bg-gradient-to-br from-[#38202D] via-[#241522] to-[#160D16] p-7 shadow-[0_20px_60px_rgba(0,0,0,0.3)] md:p-10 lg:p-12"
            >

              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#D09A39]/10 blur-[70px]" />

              <div className="relative">

                {/* LABEL */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D09A39]/30 bg-[#D09A39]/10 px-4 py-2">
                  <BookOpen className="h-3.5 w-3.5 text-[#E8BD68]" />

                  <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#E8BD68]">
                    Our Story
                  </span>
                </div>

                {/* HEADING */}
                <h2 className="montserrat mt-7 text-3xl font-extrabold leading-tight text-[#FFF1D2] md:text-4xl">
                  About{" "}
                  <span className="bg-gradient-to-r from-[#E8BD68] to-[#D09A39] bg-clip-text text-transparent">
                    {person_name}
                  </span>
                </h2>

                <div className="mt-6 flex items-center gap-2">
                  <span className="h-[2px] w-12 bg-[#D09A39]" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#E8BD68]" />
                </div>

                {/* STORY */}
                <div className="mt-8 space-y-5 open-sans text-sm leading-8 text-[#D3C1B5] md:text-[15px]">

                  <p>
                    Astrologer{" "}
                    <span className="font-bold text-[#E8BD68]">
                      {person_name}
                    </span>{" "}
                    is a spiritual guide offering traditional astrology and
                    personalized guidance for people seeking greater clarity
                    in important areas of life.
                  </p>

                  <p>
                    Through years of learning and experience,{" "}
                    <span className="font-semibold text-[#E8BD68]">
                      {person_name}
                    </span>{" "}
                    works with individuals to understand their concerns and
                    provide guidance based on traditional astrological and
                    spiritual practices.
                  </p>

                  <p>
                    Consultations may cover areas such as relationships,
                    marriage, family matters, career, business, Vastu and
                    other personal concerns.
                  </p>

                  <p>
                    The focus is on listening carefully to each person's
                    situation and providing thoughtful, personalized guidance
                    in a respectful and supportive environment.
                  </p>

                </div>

                {/* HIGHLIGHTS */}
                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">

                  {[
                    {
                      title: "Traditional",
                      desc: "Astrological approach",
                      icon: <Star className="h-4 w-4 text-[#E8BD68]" />,
                    },
                    {
                      title: "Personal",
                      desc: "Individual attention",
                      icon: <Heart className="h-4 w-4 text-[#E8BD68]" />,
                    },
                    {
                      title: "Supportive",
                      desc: "Guidance with care",
                      icon: <Sparkles className="h-4 w-4 text-[#E8BD68]" />,
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={viewportSettings}
                      transition={{
                        duration: 0.6,
                        delay: index * 0.12,
                        ease: "easeOut",
                      }}
                      whileHover={{ y: -5 }}
                      className="rounded-2xl border border-[#D09A39]/20 bg-[#100A14]/40 p-4 transition-colors hover:border-[#D09A39]/50"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D09A39]/20 bg-[#D09A39]/10">
                        {item.icon}
                      </div>

                      <p className="mt-4 text-xs font-bold text-[#FFF1D2]">
                        {item.title}
                      </p>

                      <p className="mt-1 text-[11px] leading-5 text-[#B9A38A]">
                        {item.desc}
                      </p>
                    </motion.div>
                  ))}

                </div>

                {/* BOTTOM QUOTE */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportSettings}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="mt-10 border-t border-[#D09A39]/20 pt-7"
                >
                  <div className="flex items-start gap-3">
                    <Sparkles className="mt-1 h-4 w-4 shrink-0 text-[#E8BD68]" />

                    <p className="text-xs italic leading-7 text-[#CDB9A7]">
                      A thoughtful approach rooted in traditional wisdom,
                      personal attention and respectful guidance.
                    </p>
                  </div>
                </motion.div>

              </div>
            </motion.div>

          </div>

          {/* SCROLL INDICATOR */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.7 }}
            className="mt-16 flex flex-col items-center gap-3 text-[#B9A38A]"
          >
            <span className="text-[9px] font-semibold uppercase tracking-[0.25em]">
              Discover More
            </span>

            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowDown className="h-4 w-4 text-[#E8BD68]" />
            </motion.div>
          </motion.div>

        </div>
      </section>

    </main>
  );
}
