import {
  Heart,
  Phone,
  Scale,
  Users,
  MessageCircle,
  Sparkles,
  ArrowRight,
  CalendarDays,
  Award,
  CheckCircle2,
  BriefcaseBusiness,
  HeartHandshake,
  Gem,
  Compass,
  ArrowUpRight,
  ShieldCheck,
  Star,
} from "lucide-react";
import Carousel from "../Genaral/Carousel";
import { motion } from "framer-motion";
import Testimonials from "../Genaral/Testimonial";
import FAQ from "../Genaral/FAQ";
import CardCarousel from "../Genaral/CardsCarousel";
import { business_name, person_name, phone_number, whatsapp_number } from "../Genaral/secret";
import ProblemGrid from "../Genaral/ProblemGrid";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div
  className="
    relative flex flex-col w-full min-h-screen overflow-hidden
    bg-gradient-to-br
    from-[#160B35]
    via-[#35105C]
    to-[#641C50]
  "
>
      <Carousel />
      {/* <KannadaAstrologer/> */}
      {/* <GurujiVideo/> */}
      
      <ProblemGrid/>
      
        {/* <GoogleMapSection/> */}
      <CardCarousel />
      <Problems />
      <AboutAstrologer />
      <AstrologyServices />
      <AstrologyServicesModern />
      <AllServicesModern />
    
      <HomeLastDesign />
      <Testimonials />
      <FAQ />
    </div>
  );
};

export default Home;








const Problems = () => {
  const problems = [
    {
      number: "01",
      category: "LOVE & EMOTIONS",
      title: "Love Life Clarity",
      desc: "Understand your relationship journey with personalized traditional astrology guidance for love, emotions and compatibility.",
      img: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=900&q=85",
      icon: HeartHandshake,
    },
    {
      number: "02",
      category: "MARRIAGE & FAMILY",
      title: "Marriage Solutions",
      desc: "Get traditional guidance for marriage delays, compatibility, family misunderstandings and a peaceful married life.",
      img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=85",
      icon: Gem,
    },
    {
      number: "03",
      category: "LIFE & DESTINY",
      title: "Personal Life Guidance",
      desc: "Explore your life's important questions and find direction through personalized spiritual and astrological consultation.",
      img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=900&q=85",
      icon: Compass,
    },
  ];

  const cleanWhatsApp = String(whatsapp_number).replace(/\D/g, "");
  const whatsappLink = `https://wa.me/${
    cleanWhatsApp.startsWith("91")
      ? cleanWhatsApp
      : `91${cleanWhatsApp}`
  }`;

  return (
    <section className="relative isolate overflow-hidden bg-[#100A14] px-5 py-20 text-[#FFF1D2] md:py-28">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 -top-20 h-[500px] w-[500px] rounded-full bg-[#642442]/25 blur-[150px]" />

      <div className="pointer-events-none absolute -bottom-20 -left-40 h-[500px] w-[500px] rounded-full bg-[#D09A39]/15 blur-[150px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <motion.div
        className="relative z-10 mx-auto max-w-[1350px]"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
      >

        {/* SECTION HEADING */}
        <div className="mx-auto mb-14 max-w-4xl text-center md:mb-16">

          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D09A39]/40 bg-[#D09A39]/10 px-5 py-2.5">
            <Sparkles className="h-4 w-4 text-[#E8BD68]" />

            <span className="text-[10px] font-extrabold tracking-[0.22em] text-[#E8BD68] md:text-xs">
              YOUR JOURNEY TOWARDS CLARITY
            </span>
          </div>

          <h2 className="montserrat text-3xl font-extrabold leading-[1.2] tracking-tight text-[#FFF1D2] sm:text-4xl md:text-5xl lg:text-6xl">
            Every Question Deserves

            <span className="mt-2 block bg-gradient-to-r from-[#E8BD68] via-[#D09A39] to-[#A96A32] bg-clip-text text-transparent">
              The Right Guidance
            </span>
          </h2>

          <p className="open-sans mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#C1B3A4] md:text-base">
            Life brings many questions about love, marriage and the future.
            {` ${person_name} `}offers personalized traditional astrology
            consultations to help you explore your concerns.
          </p>

          <div className="mt-7 flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 rounded-full bg-gradient-to-r from-transparent to-[#D09A39]" />

            <Sparkles className="h-4 w-4 text-[#E8BD68]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C6A77B]">
              Traditional Wisdom · Personal Attention
            </span>

            <Sparkles className="h-4 w-4 text-[#E8BD68]" />

            <span className="h-[2px] w-10 rounded-full bg-gradient-to-l from-transparent to-[#D09A39]" />
          </div>

        </div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">

          {problems.map((problem, index) => {
            const Icon = problem.icon;

            return (
              <motion.article
                key={problem.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-[28px] border border-[#D09A39]/25 bg-gradient-to-br from-[#281522] via-[#1D121D] to-[#130D16] shadow-[0_20px_60px_rgba(0,0,0,0.3)] transition-all duration-500 hover:border-[#D09A39]/70 hover:shadow-[0_25px_65px_rgba(208,154,57,0.12)]"
              >

                {/* IMAGE SECTION */}
                <div className="relative h-[260px] overflow-hidden">

                  <img
                    src={problem.img}
                    alt={problem.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#100A14] via-[#100A14]/15 to-transparent" />

                  <div className="absolute inset-0 border-[8px] border-transparent">
                    <div className="h-full w-full rounded-[20px] border border-[#D09A39]/20" />
                  </div>

                  {/* NUMBER */}
                  <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E8BD68]/50 bg-[#100A14]/85 text-sm font-black text-[#E8BD68] shadow-xl backdrop-blur-md">
                    {problem.number}
                  </div>

                  {/* CATEGORY */}
                  <div className="absolute bottom-5 left-5 right-20">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#E8BD68]/35 bg-[#100A14]/80 px-4 py-2.5 text-[9px] font-extrabold tracking-[0.16em] text-[#FFF1D2] backdrop-blur-md">
                      <Sparkles className="h-3.5 w-3.5 text-[#E8BD68]" />
                      {problem.category}
                    </span>
                  </div>

                  {/* ICON */}
                  <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E8BD68]/50 bg-gradient-to-br from-[#E8BD68] to-[#A96A32] shadow-xl shadow-black/20">
                    <Icon className="h-6 w-6 text-[#160E13]" />
                  </div>

                </div>

                {/* CONTENT */}
                <div className="relative p-7">

                  <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#8B493D]/15 blur-[65px]" />

                  <div className="relative">

                    <div className="mb-4 flex items-center gap-3">
                      <span className="h-[2px] w-8 rounded-full bg-[#D09A39]" />

                      <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#E8BD68]">
                        Personal Guidance
                      </span>
                    </div>

                    <h3 className="montserrat text-xl font-extrabold leading-tight text-[#FFF1D2] transition-colors duration-300 group-hover:text-[#E8BD68] md:text-2xl">
                      {problem.title}
                    </h3>

                    <p className="open-sans mt-4 min-h-[84px] text-sm leading-8 text-[#BFAF9F]">
                      {problem.desc}
                    </p>

                    {/* FEATURE */}
                    <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#D09A39]/20 bg-[#D09A39]/[0.07] p-3.5">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D09A39]/30 bg-[#D09A39]/10">
                        <ShieldCheck className="h-5 w-5 text-[#E8BD68]" />
                      </div>

                      <div>
                        <p className="text-xs font-extrabold text-[#FFF1D2]">
                          Personal Consultation
                        </p>

                        <p className="mt-1 text-[10px] text-[#A99889]">
                          Discuss your concerns directly
                        </p>
                      </div>

                    </div>

                    {/* BOTTOM ACTIONS */}
                    <div className="mt-6 flex items-center justify-between border-t border-[#D09A39]/20 pt-5">

                      <Link
                        to="/services"
                        className="inline-flex items-center gap-2 text-sm font-extrabold text-[#E8BD68] transition-colors hover:text-[#FFF1D2]"
                      >
                        Discover More

                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </Link>

                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Chat about ${problem.title}`}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D09A39]/40 bg-[#D09A39]/10 text-[#E8BD68] transition-all duration-300 hover:border-[#D09A39] hover:bg-[#D09A39] hover:text-[#160E13]"
                      >
                        <MessageCircle className="h-5 w-5" />
                      </a>

                    </div>

                  </div>
                </div>

              </motion.article>
            );
          })}

        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-16 overflow-hidden rounded-[30px] border border-[#D09A39]/40 bg-gradient-to-br from-[#482034] via-[#281522] to-[#160E18] px-7 py-11 text-center shadow-[0_20px_70px_rgba(0,0,0,0.35)] md:px-12 md:py-14"
        >

          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#E8BD68]/15" />

          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#D09A39]/15 blur-[90px]" />

          <div className="relative z-10">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8BD68]/30 bg-[#E8BD68]/10 px-4 py-2">
              <ShieldCheck className="h-4 w-4 text-[#E8BD68]" />

              <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#E8BD68]">
                Personal Consultation
              </span>
            </div>

            <h3 className="montserrat text-2xl font-extrabold text-[#FFF1D2] md:text-3xl lg:text-4xl">
              Looking For Personal Guidance?
            </h3>

            <p className="open-sans mx-auto mt-4 max-w-2xl text-sm leading-8 text-[#C8B5A5] md:text-base">
              Connect with us and discuss your concerns through a personal consultation.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E8BD68] to-[#C68A35] px-7 py-4 text-sm font-extrabold text-[#160E13] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:brightness-110"
              >
                Explore Our Services

                <ArrowUpRight className="h-5 w-5" />
              </Link>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8BD68]/40 bg-[#E8BD68]/10 px-7 py-4 text-sm font-extrabold text-[#FFF1D2] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8BD68]/20"
              >
                <MessageCircle className="h-5 w-5 text-[#E8BD68]" />

                WhatsApp Consultation

                <ArrowUpRight className="h-4 w-4" />
              </a>

            </div>

          </div>

        </motion.div>

        {/* BRAND */}
        <div className="mt-10 flex items-center justify-center gap-4">

          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D09A39]/50" />

          <Sparkles className="h-3.5 w-3.5 text-[#E8BD68]" />

          <span className="text-center text-[10px] font-bold uppercase tracking-[0.18em] text-[#A99889]">
            {business_name}
          </span>

          <Sparkles className="h-3.5 w-3.5 text-[#E8BD68]" />

          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D09A39]/50" />

        </div>

      </motion.div>
    </section>
  );
};










const AboutAstrologer = () => {
  const trustPoints = [
    "Individual Attention",
    "Confidential Consultation",
    "Online Consultation",
    "Traditional Knowledge",
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#100A14] px-5 py-20 text-[#FFF1D2] md:py-28">

      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 -top-20 h-[500px] w-[500px] rounded-full bg-[#642442]/25 blur-[150px]" />

      <div className="pointer-events-none absolute -bottom-20 -right-40 h-[500px] w-[500px] rounded-full bg-[#D09A39]/15 blur-[150px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1350px] grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-20">

        {/* IMAGE SECTION */}
        <motion.div
          className="relative order-2 flex justify-center lg:order-1"
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          {/* DECORATIVE CIRCLES */}
          <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D09A39]/35 md:h-[490px] md:w-[490px]" />

          <div className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E8BD68]/20 md:h-[430px] md:w-[430px]" />

          <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#642442]/15 blur-[70px] md:h-[380px] md:w-[380px]" />

          {/* MAIN IMAGE */}
          <div className="relative h-[390px] w-[290px] sm:h-[450px] sm:w-[350px] md:h-[520px] md:w-[420px]">

            <div className="absolute -inset-2 rounded-[32px] bg-gradient-to-br from-[#E8BD68] via-[#8B493D] to-[#54263C] opacity-60 blur-sm" />

            <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-[#D09A39]/50 bg-[#1D121D] shadow-[0_25px_80px_rgba(0,0,0,0.5)]">

              <img
                src="https://i.pinimg.com/736x/25/00/d8/2500d8dc143adc3f30479519937c81de.jpg"
                alt={`${person_name} - Astrologer`}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#100A14] via-[#100A14]/15 to-transparent" />

              <div className="absolute inset-0 border-[8px] border-transparent">
                <div className="h-full w-full rounded-[20px] border border-[#D09A39]/20" />
              </div>

              {/* IMAGE BOTTOM TEXT */}
              <div className="absolute bottom-8 left-7 right-7">

                <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#E8BD68]">
                  <Sparkles className="h-4 w-4" />
                  TRADITIONAL ASTROLOGY
                </span>

                <h3 className="montserrat mt-3 text-2xl font-extrabold text-[#FFF1D2] md:text-3xl">
                  {person_name}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#D5C0A8]">
                  {business_name}
                </p>

                <div className="mt-4 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#E8BD68] to-transparent" />

              </div>

            </div>

            {/* EXPERIENCE BADGE */}
            <div className="absolute -right-5 top-10 z-20 flex h-24 w-24 items-center justify-center rounded-full border border-[#D09A39]/60 bg-gradient-to-br from-[#E8BD68] to-[#A96A32] shadow-[0_12px_35px_rgba(0,0,0,0.4)] md:-right-10 md:h-28 md:w-28">

              <div className="text-center">

                <Award className="mx-auto mb-1 h-6 w-6 text-[#24121A]" />

                <p className="montserrat text-xl font-extrabold text-[#24121A] md:text-2xl">
                  1956
                </p>

                <p className="text-[8px] font-extrabold tracking-[0.13em] text-[#482034]">
                  TRADITION
                </p>

              </div>

            </div>

            {/* FLOATING EXPERIENCE CARD */}
            <div className="absolute -left-4 bottom-16 z-20 flex items-center gap-3 rounded-2xl border border-[#D09A39]/40 bg-[#211522]/95 p-4 shadow-[0_15px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl md:-left-10">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D09A39]/30 bg-[#D09A39]/10">
                <ShieldCheck className="h-6 w-6 text-[#E8BD68]" />
              </div>

              <div>
                <p className="text-xs text-[#B9A99A]">
                  Consultation
                </p>

                <p className="text-sm font-extrabold text-[#FFF1D2]">
                  Personal Guidance
                </p>
              </div>

            </div>

          </div>

        </motion.div>

        {/* CONTENT SECTION */}
        <motion.div
          className="order-1 text-center lg:order-2 lg:text-left"
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          {/* LABEL */}
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D09A39]/40 bg-[#D09A39]/10 px-5 py-2.5">

            <Sparkles className="h-4 w-4 text-[#E8BD68]" />

            <span className="open-sans text-[10px] font-extrabold tracking-[0.2em] text-[#E8BD68] md:text-xs">
              GET TO KNOW YOUR ASTROLOGER
            </span>

          </div>

          {/* HEADING */}
          <h2 className="montserrat text-3xl font-extrabold leading-[1.2] tracking-tight text-[#FFF1D2] sm:text-4xl md:text-5xl">

            Wisdom That Guides.

            <span className="mt-2 block bg-gradient-to-r from-[#E8BD68] via-[#D09A39] to-[#A96A32] bg-clip-text text-transparent">
              Guidance That Matters.
            </span>

          </h2>

          <p className="open-sans mt-6 text-sm leading-8 text-[#C1B3A4] md:text-base">
            Every person's journey is different. Understanding individual
            concerns and providing meaningful guidance is at the heart
            of a personal astrology consultation.
          </p>

          {/* ASTROLOGER NAME */}
          <div className="mt-7">

            <h3 className="montserrat text-2xl font-extrabold text-[#FFF1D2] md:text-3xl">
              {person_name}
            </h3>

            <p className="mt-2 text-sm font-bold tracking-wide text-[#E8BD68]">
              {business_name}
            </p>

          </div>

          {/* DIVIDER */}
          <div className="mb-6 mt-7 flex items-center justify-center gap-3 lg:justify-start">

            <span className="h-[2px] w-16 rounded-full bg-gradient-to-r from-[#D09A39] to-[#8B493D]" />

            <span className="h-2 w-2 rotate-45 bg-[#E8BD68]" />

            <span className="h-[2px] w-8 bg-[#D09A39]/30" />

          </div>

          {/* DESCRIPTION */}
          <p className="open-sans text-sm leading-8 text-[#C1B3A4] md:text-base">
            {person_name} follows traditional astrology practices and
            spiritual knowledge to offer personalized consultations.
            Each consultation begins by understanding the person's
            questions, circumstances and expectations.
          </p>

          <p className="open-sans mt-4 text-sm leading-8 text-[#C1B3A4] md:text-base">
            Whether you have questions about relationships, marriage,
            family or important life decisions, you can discuss your
            concerns in a private and comfortable consultation.
          </p>

          {/* HIGHLIGHT CARDS */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div className="flex items-center gap-3 rounded-2xl border border-[#D09A39]/25 bg-[#D09A39]/[0.07] p-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D09A39]/30 bg-[#D09A39]/10">
                <CalendarDays className="h-5 w-5 text-[#E8BD68]" />
              </div>

              <div className="text-left">
                <p className="text-xs text-[#B9A99A]">
                  Established Tradition
                </p>

                <p className="text-sm font-extrabold text-[#FFF1D2]">
                  Since 1956
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#D09A39]/25 bg-[#D09A39]/[0.07] p-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D09A39]/30 bg-[#D09A39]/10">
                <Star className="h-5 w-5 text-[#E8BD68]" />
              </div>

              <div className="text-left">
                <p className="text-xs text-[#B9A99A]">
                  Consultation Style
                </p>

                <p className="text-sm font-extrabold text-[#FFF1D2]">
                  Personalized
                </p>
              </div>

            </div>

          </div>

          {/* TRUST POINTS */}
          <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">

            {trustPoints.map((item) => (
              <div
                key={item}
                className="flex items-center justify-center gap-3 text-sm text-[#C1B3A4] lg:justify-start"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E8BD68]" />

                <span>{item}</span>
              </div>
            ))}

          </div>

          {/* CTA BUTTONS */}
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">

            <a
              href={`tel:${phone_number}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E8BD68] to-[#C68A35] px-7 py-4 text-sm font-extrabold text-[#160E13] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:brightness-110"
            >
              <Phone className="h-5 w-5" />

              Contact Astrologer

              <ArrowUpRight className="h-4 w-4" />
            </a>

            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D09A39]/40 bg-[#D09A39]/10 px-7 py-4 text-sm font-extrabold text-[#FFF1D2] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D09A39]/20"
            >
              Discover More

              <ArrowUpRight className="h-5 w-5 text-[#E8BD68]" />
            </Link>

          </div>

        </motion.div>

      </div>

      {/* BOTTOM BRAND */}
      <div className="relative z-10 mx-auto mt-20 max-w-[1350px]">

        <div className="flex items-center justify-center gap-4">

          <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#D09A39]/50" />

          <Sparkles className="h-3.5 w-3.5 text-[#E8BD68]" />

          <div className="flex items-center gap-2 text-center text-[10px] font-bold tracking-[0.18em] text-[#A99889]">
            <Heart className="h-4 w-4 text-[#E8BD68]" />

            {business_name}
          </div>

          <Sparkles className="h-3.5 w-3.5 text-[#E8BD68]" />

          <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#D09A39]/50" />

        </div>

      </div>

    </section>
  );
};











const AstrologyServices = () => {
  const services = [
    {
      number: "01",
      title: "Breakup Support",
      desc: "Personalized spiritual guidance for navigating separation, emotions and relationship challenges.",
      img: "https://i.pinimg.com/736x/1c/77/2c/1c772cd72354da24308771d64fc70d02.jpg",
      tag: "EMOTIONAL HEALING",
    },
    {
      number: "02",
      title: "Relationship Disputes",
      desc: "Guidance for communication, misunderstandings, emotional concerns and relationship harmony.",
      img: "https://i.pinimg.com/736x/a9/63/0d/a9630de48cbdf2fe602f0707e7e5a490.jpg",
      tag: "RELATIONSHIP GUIDANCE",
    },
    {
      number: "03",
      title: "Love Guidance",
      desc: "Traditional spiritual guidance for love, emotional connection and relationship concerns.",
      img: "https://i.pinimg.com/736x/04/f5/8b/04f58b8fa673e305280ffbefc464ed74.jpg",
      tag: "LOVE & CONNECTION",
    },
    {
      number: "04",
      title: "Family Harmony",
      desc: "Guidance for family relationships, communication, misunderstandings and a peaceful home.",
      img: "https://i.pinimg.com/1200x/65/90/34/6590344e50ed6a28c5baf17159f702fd.jpg",
      tag: "FAMILY WELLNESS",
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#100A14] px-5 py-20 text-[#FFF1D2] md:py-28">

      {/* ================================= */}
      {/* BACKGROUND - COPIED FROM FIRST FILE */}
      {/* ================================= */}

      <div className="pointer-events-none absolute -left-40 -top-20 w-[600px] h-[600px] rounded-full bg-[#642442]/40 blur-[150px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 w-[650px] h-[650px] rounded-full bg-[#D09A39]/25 blur-[150px]" />

      <div className="pointer-events-none absolute top-[35%] right-[20%] w-[450px] h-[450px] rounded-full bg-[#8B493D]/20 blur-[130px]" />

      <div className="pointer-events-none absolute bottom-[10%] left-[15%] w-[450px] h-[450px] rounded-full bg-[#54263C]/30 blur-[130px]" />

      {/* GRID TEXTURE - FIRST FILE STYLE */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      {/* DECORATIVE RINGS */}
      <div className="absolute top-24 left-[4%] hidden lg:block w-32 h-32 rounded-full border border-[#D09A39]/25" />

      <div className="absolute bottom-24 right-[4%] hidden lg:block w-40 h-40 rounded-full border border-[#E8BD68]/20" />

      <div className="relative z-10 max-w-[1400px] mx-auto">

        {/* ================================= */}
        {/* HEADING */}
        {/* ================================= */}

        <div className="max-w-3xl mx-auto text-center mb-14 md:mb-20">

          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#D09A39]/40 bg-[#D09A39]/10 mb-7">

            <Sparkles className="w-5 h-5 text-[#E8BD68]" />

            <span className="open-sans text-xs md:text-sm font-extrabold tracking-[0.22em] text-[#E8BD68]">
              OUR SPECIALITIES
            </span>

            <Sparkles className="w-5 h-5 text-[#E8BD68]" />

          </div>

          <h2 className="montserrat text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#FFF1D2] leading-[1.2]">

            Guidance For

            <span className="block mt-3 bg-gradient-to-r from-[#E8BD68] via-[#F3D38C] to-[#A96A32] bg-clip-text text-transparent">
              Life's Challenges
            </span>

          </h2>

          <div className="flex items-center justify-center gap-4 my-7">

            <span className="w-20 h-[2px] bg-gradient-to-r from-transparent to-[#D09A39]" />

            <span className="w-3 h-3 rotate-45 bg-[#E8BD68] shadow-[0_0_15px_rgba(232,189,104,0.5)]" />

            <span className="w-20 h-[2px] bg-gradient-to-l from-transparent to-[#D09A39]" />

          </div>

          <p className="open-sans text-base md:text-lg text-[#C1B3A4] leading-8 max-w-2xl mx-auto">
            Explore traditional spiritual guidance for love, relationships,
            marriage, family harmony and important personal concerns.
          </p>

        </div>

        {/* ================================= */}
        {/* SERVICE GRID */}
        {/* ================================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((service) => (
            <article
              key={service.number}
              className="group relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#38202D] via-[#241522] to-[#160D16] border border-[#D09A39]/30 hover:border-[#E8BD68]/70 shadow-[0_20px_55px_rgba(0,0,0,0.4)] hover:shadow-[0_25px_65px_rgba(208,154,57,0.15)] hover:-translate-y-2 transition-all duration-500"
            >

              {/* CARD GLOW */}
              <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-[#642442]/0 blur-[90px] transition-all duration-700 group-hover:bg-[#642442]/50" />

              {/* IMAGE */}
              <div className="relative h-[270px] overflow-hidden">

                <img
                  src={service.img}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#100A14] via-[#100A14]/20 to-transparent" />

                <div className="absolute inset-0 bg-gradient-to-br from-[#54263C]/20 via-transparent to-[#D09A39]/10" />

                {/* NUMBER */}
                <div className="absolute top-5 left-5 w-11 h-11 rounded-full flex items-center justify-center bg-gradient-to-br from-[#E8BD68] to-[#A96A32] border border-[#F7D99B]/70 shadow-lg">

                  <span className="montserrat text-sm font-extrabold text-[#24121A]">
                    {service.number}
                  </span>

                </div>

                {/* SPARKLE */}
                <div className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-full bg-[#100A14]/80 backdrop-blur-md border border-[#D09A39]/50">

                  <Sparkles className="w-5 h-5 text-[#E8BD68]" />

                </div>

                {/* IMAGE TITLE */}
                <div className="absolute bottom-6 left-6 right-5">

                  <span className="block text-[10px] font-extrabold tracking-[0.2em] text-[#E8BD68] mb-2">
                    {service.tag}
                  </span>

                  <h3 className="montserrat text-xl md:text-2xl font-extrabold text-[#FFF1D2] leading-tight drop-shadow-lg">
                    {service.title}
                  </h3>

                  <div className="mt-3 w-14 h-[2px] rounded-full bg-gradient-to-r from-[#E8BD68] to-transparent" />

                </div>

              </div>

              {/* CONTENT */}
              <div className="relative p-6 bg-gradient-to-br from-[#30202B] via-[#211522] to-[#160D16]">

                {/* CONTENT LABEL */}
                <div className="flex items-center gap-2 mb-5">

                  <span className="w-8 h-[2px] bg-gradient-to-r from-[#E8BD68] to-[#A96A32]" />

                  <span className="text-[10px] font-extrabold tracking-[0.18em] text-[#E8BD68]">
                    PERSONAL GUIDANCE
                  </span>

                </div>

                {/* DESCRIPTION */}
                <p className="open-sans text-sm leading-7 text-[#C1B3A4] min-h-[112px]">
                  {service.desc}
                </p>

                {/* CALL BUTTON */}
                <a
                  href={`tel:${phone_number}`}
                  className="mt-5 group/btn flex items-center justify-center gap-2 w-full py-4 px-3 rounded-xl bg-gradient-to-r from-[#E8BD68] via-[#D09A39] to-[#A96A32] text-[#160E13] montserrat text-sm font-extrabold shadow-[0_8px_25px_rgba(0,0,0,0.3)] hover:-translate-y-1 hover:brightness-110 transition-all duration-300"
                >

                  <Phone className="w-4 h-4" />

                  Call for Consultation

                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />

                </a>

              </div>

              {/* GOLD BOTTOM ACCENT */}
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#D09A39] to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

            </article>
          ))}

        </div>

        {/* ================================= */}
        {/* VIEW ALL SERVICES */}
        {/* ================================= */}

        <div className="mt-14 text-center">

          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl border border-[#D09A39]/50 bg-gradient-to-r from-[#54263C] via-[#38202D] to-[#241522] text-[#E8BD68] montserrat text-sm font-extrabold shadow-lg hover:from-[#E8BD68] hover:via-[#D09A39] hover:to-[#A96A32] hover:text-[#160E13] hover:border-[#F3D38C] hover:-translate-y-1 transition-all duration-300"
          >

            Explore All Services

            <ArrowRight className="w-5 h-5" />

          </Link>

        </div>

        {/* ================================= */}
        {/* BOTTOM BRAND NOTE */}
        {/* ================================= */}

        <div className="mt-12 flex items-center justify-center gap-4">

          <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#D09A39]/50" />

          <Sparkles className="w-4 h-4 text-[#E8BD68]" />

          <p className="text-center text-[10px] md:text-xs font-bold tracking-[0.16em] text-[#A99889]">
            PERSONAL ATTENTION
            <span className="text-[#E8BD68] mx-2">✦</span>
            TRADITIONAL APPROACH
            <span className="text-[#E8BD68] mx-2">✦</span>
            ONLINE CONSULTATION
          </p>

          <Sparkles className="w-4 h-4 text-[#E8BD68]" />

          <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#D09A39]/50" />

        </div>

      </div>
    </section>
  );
};




/* ================================================= */
/* FEATURED ASTROLOGY SERVICES */
/* ================================================= */


export const AstrologyServicesModern = () => {
  const services = [
    {
      number: "01",
      title: "Special Puja Services",
      img: "https://i.pinimg.com/1200x/4c/4a/43/4c4a43499945c9f5c1ccd9dc0e15a971.jpg",
      desc: "Traditional puja services performed with spiritual practices for peace, positivity, family wellbeing and personal intentions.",
    },
    {
      number: "02",
      title: "Puja for Relationship Harmony",
      img: "https://i.pinimg.com/736x/96/f1/9f/96f19fa6d9440b424e8fc70a8037f2ae.jpg",
      desc: "Traditional spiritual rituals focused on harmony, understanding and positive energy within relationships and families.",
    },
    {
      number: "03",
      title: "Marriage Puja & Guidance",
      img: "https://i.pinimg.com/736x/c8/13/09/c81309cd0a21428927aba1d0dedd38a0.jpg",
      desc: "Spiritual guidance and traditional puja practices for marriage-related concerns, compatibility and family harmony.",
    },
    {
      number: "04",
      title: "Negative Energy Remedies",
      img: "https://i.pinimg.com/736x/98/73/8c/98738cc8a4f4028d0ceda31dd72cd0cc.jpg",
      desc: "Traditional spiritual practices, mantras and puja rituals intended to promote positivity, peace and a balanced environment.",
    },
    {
      number: "05",
      title: "Vastu Puja",
      img: "https://i.pinimg.com/736x/00/69/2d/00692db76616a2674a0592ce54b4e467.jpg",
      desc: "Traditional Vastu-based guidance and puja practices for creating a peaceful and balanced home or workspace.",
    },
    {
      number: "06",
      title: "Mantra & Spiritual Practices",
      img: "https://i.pinimg.com/736x/72/11/32/72113244762784cc052a2719b21f4d84.jpg",
      desc: "Traditional mantra practices and spiritual guidance personalized around your concerns, intentions and daily wellbeing.",
    },
    {
      number: "07",
      title: "Family Peace Puja",
      img: "https://i.pinimg.com/1200x/97/dd/c2/97ddc2ac19acfe096937bf64bed547fe.jpg",
      desc: "Traditional puja and spiritual practices for promoting peace, understanding and a positive atmosphere within the family.",
    },
    {
      number: "08",
      title: "Prosperity & Business Puja",
      img: "https://i.pinimg.com/736x/84/dd/e6/84dde6e4a1641f19a2f53577ec4b9f4c.jpg",
      desc: "Traditional spiritual practices for business, prosperity, new beginnings and creating a positive direction.",
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#100A14] px-5 py-20 md:py-28">

      {/* ================================= */}
      {/* PREMIUM BACKGROUND */}
      {/* ================================= */}

      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#21101A] via-[#100A14] to-[#25101D]" />

      {/* Burgundy Glow */}
      <div className="pointer-events-none absolute -left-40 -top-20 -z-10 h-[600px] w-[600px] rounded-full bg-[#642442]/40 blur-[150px]" />

      {/* Golden Glow */}
      <div className="pointer-events-none absolute -bottom-40 -right-40 -z-10 h-[650px] w-[650px] rounded-full bg-[#D09A39]/25 blur-[150px]" />

      {/* Copper Glow */}
      <div className="pointer-events-none absolute top-[30%] right-[15%] -z-10 h-[500px] w-[500px] rounded-full bg-[#A65E32]/25 blur-[140px]" />

      {/* Plum Glow */}
      <div className="pointer-events-none absolute bottom-[10%] left-[10%] -z-10 h-[450px] w-[450px] rounded-full bg-[#54263C]/30 blur-[130px]" />

      {/* Grid Texture */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      {/* Decorative Circles */}
      <div className="absolute left-[4%] top-24 hidden h-32 w-32 rounded-full border border-[#D09A39]/25 lg:block" />

      <div className="absolute bottom-24 right-[4%] hidden h-40 w-40 rounded-full border border-[#E8BD68]/20 lg:block" />

      <div className="relative z-10 mx-auto max-w-[1400px]">

        {/* ================================= */}
        {/* HEADING */}
        {/* ================================= */}

        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-20">

          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#D09A39]/40 bg-[#D09A39]/10 px-5 py-2.5">

            <Sparkles className="h-5 w-5 text-[#E8BD68]" />

            <span className="open-sans text-xs font-extrabold tracking-[0.22em] text-[#E8BD68] md:text-sm">
              FEATURED GUIDANCE
            </span>

            <Sparkles className="h-5 w-5 text-[#E8BD68]" />

          </div>

          <h2 className="montserrat text-4xl font-extrabold leading-[1.2] text-[#FFF1D2] sm:text-5xl md:text-6xl">

            Astrology Guidance For

            <span className="mt-3 block bg-gradient-to-r from-[#E8BD68] via-[#F3D38C] to-[#A96A32] bg-clip-text text-transparent">
              What Matters Most
            </span>

          </h2>

          <div className="my-7 flex items-center justify-center gap-4">

            <span className="h-[2px] w-20 bg-gradient-to-r from-transparent to-[#D09A39]" />

            <span className="h-3 w-3 rotate-45 bg-[#E8BD68] shadow-[0_0_15px_rgba(232,189,104,0.5)]" />

            <span className="h-[2px] w-20 bg-gradient-to-l from-transparent to-[#D09A39]" />

          </div>

          <p className="open-sans mx-auto max-w-2xl text-base leading-8 text-[#C1B3A4] md:text-lg">
            Explore personalized traditional guidance for love, relationships,
            marriage, spiritual practices and family concerns.
          </p>

        </div>

        {/* ================================= */}
        {/* SERVICE CARDS */}
        {/* ================================= */}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => (
            <article
              key={service.number}
              className="group relative overflow-hidden rounded-[26px] border border-[#D09A39]/30 bg-gradient-to-br from-[#38202D] via-[#241522] to-[#160D16] shadow-[0_20px_55px_rgba(0,0,0,0.4)] transition-all duration-500 hover:-translate-y-2 hover:border-[#E8BD68]/70 hover:shadow-[0_25px_65px_rgba(208,154,57,0.15)]"
            >

              {/* Card Glow */}
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#642442]/0 blur-[90px] transition-all duration-700 group-hover:bg-[#642442]/50" />

              {/* IMAGE */}
              <div className="relative h-[260px] overflow-hidden">

                <img
                  src={service.img}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#100A14] via-[#100A14]/20 to-transparent" />

                <div className="absolute inset-0 bg-gradient-to-br from-[#54263C]/20 via-transparent to-[#D09A39]/10" />

                {/* NUMBER */}
                <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#F7D99B]/70 bg-gradient-to-br from-[#E8BD68] to-[#A96A32] shadow-lg">

                  <span className="montserrat text-sm font-extrabold text-[#24121A]">
                    {service.number}
                  </span>

                </div>

                {/* SPARKLE */}
                <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#D09A39]/50 bg-[#100A14]/80 backdrop-blur-md">

                  <Sparkles className="h-5 w-5 text-[#E8BD68]" />

                </div>

                {/* TITLE */}
                <div className="absolute bottom-6 left-6 right-5">

                  <span className="mb-2 block text-[10px] font-extrabold tracking-[0.2em] text-[#E8BD68]">
                    TRADITIONAL PUJA
                  </span>

                  <h3 className="montserrat text-xl font-extrabold leading-tight text-[#FFF1D2] drop-shadow-lg">
                    {service.title}
                  </h3>

                  <div className="mt-3 h-[2px] w-14 rounded-full bg-gradient-to-r from-[#E8BD68] to-transparent" />

                </div>

              </div>

              {/* CONTENT */}
              <div className="relative bg-gradient-to-br from-[#30202B] via-[#211522] to-[#160D16] p-5 md:p-6">

                <div className="mb-5 flex items-center gap-2">

                  <span className="h-[2px] w-8 bg-gradient-to-r from-[#E8BD68] to-[#A96A32]" />

                  <span className="text-[10px] font-extrabold tracking-[0.18em] text-[#E8BD68]">
                    PERSONAL GUIDANCE
                  </span>

                </div>

                <p className="open-sans min-h-[112px] text-sm leading-7 text-[#C1B3A4]">
                  {service.desc}
                </p>

                {/* CALL BUTTON */}
                <a
                  href={`tel:${phone_number}`}
                  className="group/btn mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E8BD68] via-[#D09A39] to-[#A96A32] px-3 py-4 text-sm font-extrabold text-[#160E13] shadow-[0_8px_25px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1 hover:brightness-110"
                >

                  <Phone className="h-4 w-4" />

                  Call for Consultation

                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />

                </a>

              </div>

              {/* GOLD BOTTOM ACCENT */}
              <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-transparent via-[#D09A39] to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-100" />

            </article>
          ))}

        </div>

        {/* ================================= */}
        {/* VIEW ALL */}
        {/* ================================= */}

        <div className="mt-14 text-center">

          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#D09A39]/50 bg-gradient-to-r from-[#54263C] via-[#38202D] to-[#241522] px-9 py-4 text-sm font-extrabold text-[#E8BD68] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#F3D38C] hover:bg-gradient-to-r hover:from-[#E8BD68] hover:via-[#D09A39] hover:to-[#A96A32] hover:text-[#160E13]"
          >

            View All Services

            <ArrowRight className="h-5 w-5" />

          </Link>

        </div>

        {/* BOTTOM BRAND */}
        <div className="mt-12 flex items-center justify-center gap-4">

          <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#D09A39]/50" />

          <Sparkles className="h-4 w-4 text-[#E8BD68]" />

          <p className="text-center text-[10px] font-bold tracking-[0.16em] text-[#A99889] md:text-xs">
            TRADITIONAL PUJA
            <span className="mx-2 text-[#E8BD68]">✦</span>
            SPIRITUAL PRACTICES
            <span className="mx-2 text-[#E8BD68]">✦</span>
            PERSONAL GUIDANCE
          </p>

          <Sparkles className="h-4 w-4 text-[#E8BD68]" />

          <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#D09A39]/50" />

        </div>

      </div>
    </section>
  );
};



/* ================================================= */
/* ALL SERVICES */
/* ================================================= */





export const AllServicesModern = () => {
  const services = [
    {
      title: "Love & Relationship",
      icon: Heart,
      desc: "Personal guidance for love, marriage, relationship challenges and emotional concerns.",
      tag: "Personal Life",
    },
    {
      title: "Legal Matters",
      icon: Scale,
      desc: "Traditional spiritual guidance for court cases, legal concerns and difficult situations.",
      tag: "Life Challenges",
    },
    {
      title: "Family Harmony",
      icon: Users,
      desc: "Guidance for family misunderstandings, relationship concerns and peaceful living.",
      tag: "Family Care",
    },
    {
      title: "Business Guidance",
      icon: BriefcaseBusiness,
      desc: "Traditional guidance for career decisions, business challenges and future opportunities.",
      tag: "Career & Growth",
    },
    {
      title: "Couples & Family",
      icon: Users,
      desc: "Personalized guidance for couples and families facing important life decisions.",
      tag: "Relationships",
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#100A14] py-20 md:py-28 px-5 text-[#FFF1D2]">

      {/* PREMIUM DARK PLUM BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#100A14] via-[#21101D] to-[#100A14]" />

      {/* BURGUNDY GLOW */}
      <div className="absolute -top-48 -left-40 -z-10 w-[650px] h-[650px] rounded-full bg-[#642442]/35 blur-[120px]" />

      {/* GOLD GLOW */}
      <div className="absolute top-[10%] -right-48 -z-10 w-[650px] h-[650px] rounded-full bg-[#D09A39]/20 blur-[130px]" />

      {/* BOTTOM BURGUNDY GLOW */}
      <div className="absolute -bottom-64 left-[15%] -z-10 w-[700px] h-[700px] rounded-full bg-[#8B493D]/20 blur-[130px]" />

      {/* CENTER PLUM GLOW */}
      <div className="absolute top-[45%] right-[25%] -z-10 w-[450px] h-[450px] rounded-full bg-[#54263C]/20 blur-[120px]" />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#100A14]/20 via-transparent to-[#100A14]/80" />

      {/* GRID TEXTURE */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#E8BD68 1px, transparent 1px), linear-gradient(90deg, #E8BD68 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="relative z-10 max-w-[1250px] mx-auto">

        {/* SECTION HEADING */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">

          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#D09A39]/40 bg-gradient-to-r from-[#54263C]/80 via-[#38202D]/90 to-[#54263C]/80 shadow-[0_8px_30px_rgba(0,0,0,0.25)] mb-7">

            <Sparkles className="w-5 h-5 text-[#E8BD68]" />

            <span className="text-xs md:text-sm font-bold tracking-[0.22em] text-[#E8BD68]">
              AREAS OF GUIDANCE
            </span>

            <Sparkles className="w-5 h-5 text-[#E8BD68]" />

          </div>

          <h2 className="montserrat text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#FFF1D2] leading-[1.2]">

            Guidance For Every

            <span className="block mt-3 bg-gradient-to-r from-[#D09A39] via-[#F3D58B] to-[#C58A3A] bg-clip-text text-transparent">
              Important Life Matter
            </span>

          </h2>

          <div className="flex items-center justify-center gap-4 my-7">

            <span className="w-16 md:w-20 h-[2px] bg-gradient-to-r from-transparent to-[#D09A39]" />

            <span className="w-3 h-3 rotate-45 bg-[#D09A39] shadow-[0_0_15px_#D09A39]" />

            <span className="w-16 md:w-20 h-[2px] bg-gradient-to-l from-transparent to-[#D09A39]" />

          </div>

          <p className="text-sm md:text-base leading-8 text-[#CFC0B0] max-w-2xl mx-auto">
            Explore traditional astrology guidance for relationships,
            family matters, career decisions and different challenges in life.
          </p>

        </div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group relative overflow-hidden rounded-[26px] border border-[#D09A39]/25 bg-gradient-to-br from-[#38202D] via-[#241522] to-[#160D16] p-7 shadow-[0_18px_50px_rgba(0,0,0,0.35)] transition-all duration-500 hover:-translate-y-2 hover:border-[#D09A39]/70 hover:shadow-[0_22px_55px_rgba(208,154,57,0.13)]"
              >

                {/* CARD GLOW */}
                <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-[#D09A39]/0 blur-[90px] transition-all duration-700 group-hover:bg-[#D09A39]/15" />

                <div className="absolute -bottom-24 -left-20 w-56 h-56 rounded-full bg-[#642442]/0 blur-[90px] transition-all duration-700 group-hover:bg-[#642442]/35" />

                <div className="relative z-10">

                  {/* ICON AND NUMBER */}
                  <div className="flex items-center justify-between">

                    <div className="w-[70px] h-[70px] rounded-[20px] flex items-center justify-center bg-gradient-to-br from-[#F0D18A] via-[#D09A39] to-[#A96A32] border border-[#F3D58B]/60 shadow-[0_8px_25px_rgba(0,0,0,0.3)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">

                      <Icon className="w-8 h-8 text-[#24131B]" />

                    </div>

                    <span className="text-5xl font-extrabold text-[#D09A39]/15 montserrat transition-colors duration-500 group-hover:text-[#D09A39]/40">
                      0{index + 1}
                    </span>

                  </div>

                  {/* TAG */}
                  <div className="mt-8">

                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#E8BD68] bg-[#D09A39]/10 border border-[#D09A39]/25 px-4 py-2 rounded-full">
                      {service.tag}
                    </span>

                  </div>

                  {/* CONTENT */}
                  <h3 className="mt-5 montserrat text-xl md:text-2xl font-bold text-[#FFF1D2] group-hover:text-[#E8BD68] transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#C1B3A4] min-h-[84px]">
                    {service.desc}
                  </p>

                  {/* BOTTOM LINK */}
                  <div className="mt-7 pt-5 border-t border-[#D09A39]/15">

                    <a
                      href={`tel:${phone_number}`}
                      className="inline-flex items-center gap-3 text-sm font-bold text-[#D09A39] hover:text-[#FFF1D2] transition-colors duration-300"
                    >
                      Talk to Us

                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />

                    </a>

                  </div>

                </div>

                {/* CARD BOTTOM GOLD LINE */}
                <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#D09A39] to-transparent opacity-30 group-hover:opacity-100 transition-opacity duration-500" />

              </article>
            );
          })}

        </div>

        {/* BOTTOM CTA */}
        <div className="mt-16 text-center">

          <p className="text-[#CFC0B0] text-sm md:text-base mb-6">
            Looking for personal guidance? Connect with us today.
          </p>

          <a
            href={`tel:${phone_number}`}
            className="inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full bg-gradient-to-r from-[#A96A32] via-[#E8BD68] to-[#C58A3A] text-[#24131B] font-extrabold text-sm shadow-[0_12px_35px_rgba(0,0,0,0.35)] hover:brightness-110 hover:scale-105 transition-all duration-300"
          >

            <Phone className="w-5 h-5" />

            Contact Astrologer

            <ArrowUpRight className="w-5 h-5" />

          </a>

        </div>

      </div>

    </section>
  );
};


/* ================================================= */
/* FINAL HOME CTA */
/* ================================================= */




export function HomeLastDesign() {
  return (
    <section className="relative isolate overflow-hidden bg-[#100A14] py-20 md:py-28 px-5 text-[#FFF1D2]">

      {/* PREMIUM DARK PLUM BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#100A14] via-[#21101D] to-[#100A14]" />

      {/* BURGUNDY GLOW */}
      <div className="absolute -top-48 -left-40 -z-10 w-[650px] h-[650px] rounded-full bg-[#642442]/35 blur-[120px]" />

      {/* GOLD GLOW */}
      <div className="absolute top-[10%] -right-48 -z-10 w-[650px] h-[650px] rounded-full bg-[#D09A39]/20 blur-[130px]" />

      {/* BOTTOM BURGUNDY GLOW */}
      <div className="absolute -bottom-64 left-[15%] -z-10 w-[700px] h-[700px] rounded-full bg-[#8B493D]/20 blur-[130px]" />

      {/* CENTER PLUM GLOW */}
      <div className="absolute top-[45%] right-[25%] -z-10 w-[450px] h-[450px] rounded-full bg-[#54263C]/20 blur-[120px]" />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#100A14]/20 via-transparent to-[#100A14]/80" />

      {/* GRID TEXTURE */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#E8BD68 1px, transparent 1px), linear-gradient(90deg, #E8BD68 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="relative z-10 max-w-[1250px] mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* LEFT IMAGE */}
          <div className="flex justify-center">

            <div className="relative">

              {/* DECORATIVE CIRCLES */}
              <div className="absolute -inset-7 rounded-full border border-[#D09A39]/30" />

              <div className="absolute -inset-12 rounded-full border border-[#8B493D]/30" />

              <div className="absolute -inset-16 rounded-full bg-[#D09A39]/10 blur-3xl" />

              {/* IMAGE FRAME */}
              <div className="relative p-2 rounded-full bg-gradient-to-br from-[#A96A32] via-[#F0D18A] to-[#8B493D] shadow-[0_25px_70px_rgba(0,0,0,0.45)]">

                <img
                  src="https://i.pinimg.com/736x/00/1d/bb/001dbb9f0f876f5b467b2c74d8fcf23b.jpg"
                  alt={person_name}
                  className="w-64 h-64 sm:w-72 sm:h-72 md:w-[360px] md:h-[360px] rounded-full object-cover border-4 border-[#241522]"
                />

              </div>

              {/* EXPERIENCE BADGE */}
              <div className="absolute -bottom-5 right-0 md:-right-8">

                <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-[#38202D] via-[#241522] to-[#160D16] border border-[#D09A39]/60 shadow-[0_15px_40px_rgba(0,0,0,0.45)] flex flex-col items-center justify-center rotate-6">

                  <Sparkles className="w-4 h-4 text-[#E8BD68] mb-1" />

                  <p className="text-[9px] tracking-[0.15em] font-bold text-[#D09A39]">
                    TRUSTED
                  </p>

                  <p className="montserrat text-2xl font-extrabold text-[#F3D58B]">
                    1956
                  </p>

                  <p className="text-[9px] tracking-[0.12em] text-[#C1B3A4]">
                    ONWARDS
                  </p>

                </div>

              </div>

              {/* FLOATING LABEL */}
              <div className="absolute top-8 -left-8 hidden sm:flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#38202D] to-[#241522] border border-[#D09A39]/40 shadow-xl">

                <div className="w-2 h-2 rounded-full bg-[#D09A39] shadow-[0_0_10px_#D09A39]" />

                <span className="text-xs font-semibold text-[#E8BD68]">
                  Personal Consultation
                </span>

              </div>

            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="text-center lg:text-left">

            {/* LABEL */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#D09A39]/35 bg-gradient-to-r from-[#54263C]/70 to-[#38202D]/80 mb-6">

              <Sparkles className="w-4 h-4 text-[#E8BD68]" />

              <span className="text-xs font-bold tracking-[0.18em] text-[#E8BD68]">
                PERSONAL CONSULTATION
              </span>

            </div>

            {/* HEADING */}
            <h2 className="montserrat text-3xl md:text-5xl font-extrabold text-[#FFF1D2] leading-tight">

              Find Clarity.

              <span className="block mt-2 bg-gradient-to-r from-[#D09A39] via-[#F3D58B] to-[#C58A3A] bg-clip-text text-transparent">
                Move Forward With Confidence.
              </span>

            </h2>

            {/* DIVIDER */}
            <div className="flex items-center justify-center lg:justify-start gap-3 my-7">

              <span className="w-16 h-[2px] bg-gradient-to-r from-transparent to-[#D09A39]" />

              <span className="w-2 h-2 rotate-45 bg-[#D09A39] shadow-[0_0_12px_#D09A39]" />

              <span className="w-16 h-[2px] bg-gradient-to-l from-transparent to-[#D09A39]" />

            </div>

            {/* DESCRIPTION */}
            <p className="open-sans text-base md:text-lg leading-8 text-[#C1B3A4]">

              Connect with{" "}
              <span className="font-bold text-[#E8BD68]">
                {person_name}
              </span>{" "}
              for traditional astrology and spiritual guidance relating to
              love, marriage, relationships, family matters, career and
              important personal decisions.

            </p>

            {/* FEATURES */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">

              {[
                "Personal Attention",
                "Traditional Approach",
                "Online Consultation",
                "Confidential Discussion",
              ].map((item) => (

                <div
                  key={item}
                  className="group flex items-center gap-3 p-3.5 rounded-xl bg-gradient-to-br from-[#38202D] to-[#211421] border border-[#D09A39]/20 shadow-[0_8px_25px_rgba(0,0,0,0.2)] hover:border-[#D09A39]/55 hover:-translate-y-1 transition-all duration-300"
                >

                  <div className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-lg bg-gradient-to-br from-[#D09A39]/25 to-[#A96A32]/10 border border-[#D09A39]/25">

                    <ShieldCheck className="w-4 h-4 text-[#E8BD68]" />

                  </div>

                  <span className="text-sm font-medium text-[#E5D5C2] group-hover:text-[#F3D58B] transition-colors">
                    {item}
                  </span>

                </div>

              ))}

            </div>

            {/* CTA BUTTONS */}
            <div className="mt-9 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">

              <a
                href={`tel:${phone_number}`}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-[#A96A32] via-[#E8BD68] to-[#C58A3A] text-[#24131B] montserrat font-bold shadow-[0_10px_30px_rgba(208,154,57,0.2)] hover:shadow-[0_12px_35px_rgba(208,154,57,0.35)] hover:-translate-y-1 hover:brightness-110 transition-all duration-300"
              >
                <Phone className="w-5 h-5" />

                Call Now

                <ArrowUpRight className="w-4 h-4" />

              </a>

              <a
                href={`https://wa.me/91${String(whatsapp_number).replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-[#D09A39]/50 bg-gradient-to-br from-[#38202D] to-[#211421] text-[#E8BD68] montserrat font-bold hover:bg-[#54263C] hover:border-[#E8BD68] hover:-translate-y-1 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />

                WhatsApp

              </a>

            </div>

            {/* BUSINESS NAME */}
            <div className="mt-9 pt-6 border-t border-[#D09A39]/20">

              <p className="text-xs md:text-sm tracking-[0.16em] font-semibold text-[#D09A39] uppercase">
                {business_name}
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
