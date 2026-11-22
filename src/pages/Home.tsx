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
      className="flex flex-col w-full h-full 
     bg-gradient-to-tr from-purple-700 via-violet-800 to-fuchsia-900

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

  return (
    <section className="relative overflow-hidden bg-[#f5f6fc] py-20 md:py-28 px-5">

      {/* BACKGROUND DECORATION */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-violet-200/40 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-200/40 rounded-full blur-[120px]" />

      <motion.div
        className="relative z-10 max-w-[1250px] mx-auto"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
      >

        {/* SECTION HEADING */}
        <div className="max-w-3xl mx-auto text-center mb-14 md:mb-16">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-violet-100 shadow-sm mb-6">
            <Sparkles className="w-4 h-4 text-violet-600" />
            <span className="text-[11px] md:text-xs font-bold tracking-[0.2em] text-violet-700">
              YOUR JOURNEY TOWARDS CLARITY
            </span>
          </div>

          <h2 className="montserrat text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#17213e] leading-tight">
            Every Question Deserves
            <span className="block text-violet-600 mt-2">
              The Right Guidance
            </span>
          </h2>

          <p className="open-sans mt-6 text-sm md:text-base leading-8 text-slate-500 max-w-2xl mx-auto">
            Life brings many questions about love, marriage and the future.
            {` ${person_name} `}offers personalized traditional astrology
            consultations to help you explore your concerns.
          </p>

        </div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

          {problems.map((problem, index) => {
            const Icon = problem.icon;

            return (
              <motion.article
                key={problem.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -9 }}
                className="group bg-white rounded-[28px] overflow-hidden border border-slate-200/80 shadow-[0_15px_45px_rgba(31,41,85,0.06)] hover:shadow-[0_25px_60px_rgba(91,70,180,0.15)] transition-shadow duration-500"
              >

                {/* IMAGE */}
                <div className="relative h-[250px] overflow-hidden">

                  <img
                    src={problem.img}
                    alt={problem.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101a38]/65 via-transparent to-transparent" />

                  {/* NUMBER */}
                  <div className="absolute top-5 left-5 px-4 py-2 rounded-xl bg-white/90 backdrop-blur-md">
                    <span className="text-sm font-extrabold text-[#17213e]">
                      {problem.number}
                    </span>
                  </div>

                  {/* CATEGORY */}
                  <div className="absolute bottom-5 left-5">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-white bg-violet-600/90 px-4 py-2 rounded-full">
                      {problem.category}
                    </span>
                  </div>

                  {/* ICON */}
                  <div className="absolute bottom-5 right-5 w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-lg">
                    <Icon className="w-6 h-6 text-violet-600" />
                  </div>

                </div>

                {/* CONTENT */}
                <div className="p-7">

                  <h3 className="montserrat text-xl md:text-2xl font-extrabold text-[#17213e] group-hover:text-violet-700 transition-colors">
                    {problem.title}
                  </h3>

                  <p className="open-sans mt-4 text-sm leading-7 text-slate-500 min-h-[84px]">
                    {problem.desc}
                  </p>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">

                    <Link
                      to="/services"
                      className="inline-flex items-center gap-2 text-sm font-bold text-violet-700 hover:text-[#17213e] transition-colors"
                    >
                      Discover More
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Link>

                    <a
                      href={`https://wa.me/91${whatsapp_number}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Chat about ${problem.title}`}
                      className="w-11 h-11 rounded-full bg-[#f0edff] flex items-center justify-center text-violet-700 hover:bg-violet-600 hover:text-white transition-all duration-300"
                    >
                      <MessageCircle className="w-5 h-5" />
                    </a>

                  </div>

                </div>

              </motion.article>
            );
          })}

        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 relative overflow-hidden rounded-[30px] bg-[#17213e] px-7 py-10 md:px-12 md:py-12 text-center"
        >

          <div className="absolute -top-24 -right-20 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />

          <div className="relative z-10">

            <h3 className="montserrat text-2xl md:text-3xl font-extrabold text-white">
              Looking For Personal Guidance?
            </h3>

            <p className="open-sans mt-3 text-sm md:text-base text-slate-300">
              Connect with us and discuss your concerns through a personal consultation.
            </p>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 mt-7 px-7 py-4 rounded-xl bg-violet-500 text-white montserrat text-sm font-bold shadow-lg hover:bg-violet-400 hover:-translate-y-1 transition-all duration-300"
            >
              Explore Our Services
              <ArrowUpRight className="w-5 h-5" />
            </Link>

          </div>

        </motion.div>

        {/* BRAND */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <span className="w-12 h-px bg-violet-200" />
          <span className="text-xs font-semibold tracking-[0.18em] text-slate-400">
            {business_name}
          </span>
          <span className="w-12 h-px bg-violet-200" />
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
    <section className="relative overflow-hidden bg-[#f5f6fc] py-20 md:py-28 px-5">

      {/* BACKGROUND */}
      <div className="absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-violet-200/40 blur-[120px]" />
      <div className="absolute -bottom-40 -right-40 w-[450px] h-[450px] rounded-full bg-blue-200/40 blur-[120px]" />

      <div className="relative z-10 max-w-[1250px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

        {/* IMAGE SECTION */}
        <motion.div
          className="relative order-2 lg:order-1 flex justify-center"
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          {/* DECORATIVE CIRCLE */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] md:w-[490px] md:h-[490px] rounded-full border border-violet-200" />

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[290px] h-[290px] md:w-[430px] md:h-[430px] rounded-full border border-blue-200/70" />

          {/* MAIN IMAGE */}
          <div className="relative w-[290px] sm:w-[350px] md:w-[420px] h-[390px] sm:h-[450px] md:h-[520px]">

            <div className="absolute -inset-2 rounded-[32px] bg-gradient-to-br from-violet-400 to-blue-400 opacity-40 blur-sm" />

            <div className="relative h-full w-full rounded-[28px] overflow-hidden bg-white shadow-[0_25px_70px_rgba(31,41,85,0.16)]">

              <img
                src="https://i.pinimg.com/736x/25/00/d8/2500d8dc143adc3f30479519937c81de.jpg"
                alt={`${person_name} - Astrologer`}
                loading="lazy"
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#111a37]/75 via-transparent to-transparent" />

              {/* IMAGE BOTTOM TEXT */}
              <div className="absolute bottom-8 left-7 right-7">

                <span className="inline-flex items-center gap-2 text-xs tracking-[0.18em] font-bold text-violet-200">
                  <Sparkles className="w-4 h-4" />
                  TRADITIONAL ASTROLOGY
                </span>

                <h3 className="montserrat mt-3 text-2xl md:text-3xl font-extrabold text-white">
                  {person_name}
                </h3>

                <p className="mt-2 text-sm text-slate-200">
                  {business_name}
                </p>

              </div>

            </div>

            {/* EXPERIENCE BADGE */}
            <div className="absolute -right-5 md:-right-10 top-10 z-20 w-24 h-24 md:w-28 md:h-28 rounded-full bg-white shadow-xl border border-violet-100 flex items-center justify-center">

              <div className="text-center">

                <Award className="w-6 h-6 mx-auto text-violet-600 mb-1" />

                <p className="montserrat text-xl md:text-2xl font-extrabold text-[#17213e]">
                  1956
                </p>

                <p className="text-[8px] tracking-[0.13em] font-bold text-slate-500">
                  TRADITION
                </p>

              </div>

            </div>

            {/* FLOATING EXPERIENCE CARD */}
            <div className="absolute -left-4 md:-left-10 bottom-16 z-20 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 flex items-center gap-3">

              <div className="w-11 h-11 rounded-xl bg-violet-100 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-violet-700" />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Consultation
                </p>

                <p className="text-sm font-extrabold text-[#17213e]">
                  Personal Guidance
                </p>
              </div>

            </div>

          </div>

        </motion.div>

        {/* CONTENT SECTION */}
        <motion.div
          className="order-1 lg:order-2 text-center lg:text-left"
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          {/* LABEL */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-violet-100 shadow-sm mb-6">

            <Sparkles className="w-4 h-4 text-violet-600" />

            <span className="open-sans text-[11px] md:text-xs font-bold tracking-[0.18em] text-violet-700">
              GET TO KNOW YOUR ASTROLOGER
            </span>

          </div>

          {/* HEADING */}
          <h2 className="montserrat text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#17213e] leading-[1.15]">

            Wisdom That Guides.
            <span className="block text-violet-600 mt-2">
              Guidance That Matters.
            </span>

          </h2>

          <p className="open-sans mt-6 text-sm md:text-base leading-8 text-slate-500">
            Every person's journey is different. Understanding individual
            concerns and providing meaningful guidance is at the heart
            of a personal astrology consultation.
          </p>

          {/* ASTROLOGER NAME */}
          <div className="mt-7">

            <h3 className="montserrat text-2xl md:text-3xl font-extrabold text-[#17213e]">
              {person_name}
            </h3>

            <p className="mt-2 text-sm font-semibold text-violet-600 tracking-wide">
              {business_name}
            </p>

          </div>

          {/* DIVIDER */}
          <div className="flex items-center justify-center lg:justify-start gap-3 mt-6 mb-6">

            <span className="w-16 h-[2px] bg-violet-500" />
            <span className="w-2 h-2 rotate-45 bg-violet-500" />
            <span className="w-8 h-[2px] bg-blue-200" />

          </div>

          {/* DESCRIPTION */}
          <p className="open-sans text-sm md:text-base leading-8 text-slate-600">
            {person_name} follows traditional astrology practices and
            spiritual knowledge to offer personalized consultations.
            Each consultation begins by understanding the person's
            questions, circumstances and expectations.
          </p>

          <p className="open-sans mt-4 text-sm md:text-base leading-8 text-slate-600">
            Whether you have questions about relationships, marriage,
            family or important life decisions, you can discuss your
            concerns in a private and comfortable consultation.
          </p>

          {/* HIGHLIGHT CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">

            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">

              <div className="w-11 h-11 shrink-0 rounded-xl bg-violet-100 flex items-center justify-center">
                <CalendarDays className="w-5 h-5 text-violet-700" />
              </div>

              <div className="text-left">
                <p className="text-xs text-slate-500">
                  Established Tradition
                </p>

                <p className="text-sm font-extrabold text-[#17213e]">
                  Since 1956
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">

              <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-100 flex items-center justify-center">
                <Star className="w-5 h-5 text-blue-700" />
              </div>

              <div className="text-left">
                <p className="text-xs text-slate-500">
                  Consultation Style
                </p>

                <p className="text-sm font-extrabold text-[#17213e]">
                  Personalized
                </p>
              </div>

            </div>

          </div>

          {/* TRUST POINTS */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">

            {trustPoints.map((item) => (
              <div
                key={item}
                className="flex items-center justify-center lg:justify-start gap-2 text-sm text-slate-600"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 text-violet-600" />
                <span>{item}</span>
              </div>
            ))}

          </div>

          {/* CTA BUTTONS */}
          <div className="mt-9 flex flex-col sm:flex-row justify-center lg:justify-start gap-3">

            <a
              href={`tel:${phone_number}`}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#17213e] text-white montserrat text-sm font-bold shadow-lg hover:bg-violet-700 hover:-translate-y-1 transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              Contact Astrologer
            </a>

            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white border border-violet-200 text-violet-700 montserrat text-sm font-bold hover:bg-violet-50 hover:-translate-y-1 transition-all duration-300"
            >
              Discover More
              <ArrowUpRight className="w-5 h-5" />
            </Link>

          </div>

        </motion.div>

      </div>

      {/* BOTTOM BRAND */}
      <div className="relative z-10 max-w-[1250px] mx-auto mt-20">

        <div className="flex items-center justify-center gap-4">

          <span className="w-14 h-px bg-violet-200" />

          <div className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-slate-400">
            <Heart className="w-4 h-4 text-violet-500" />
            {business_name}
          </div>

          <span className="w-14 h-px bg-violet-200" />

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
    },
    {
      number: "02",
      title: "Relationship Disputes",
      desc: "Guidance for communication, misunderstandings, emotional concerns and relationship harmony.",
      img: "https://i.pinimg.com/736x/a9/63/0d/a9630de48cbdf2fe602f0707e7e5a490.jpg",
    },
    {
      number: "03",
      title: "Love Guidance",
      desc: "Traditional spiritual guidance for love, emotional connection and relationship concerns.",
      img: "https://i.pinimg.com/736x/04/f5/8b/04f58b8fa673e305280ffbefc464ed74.jpg",
    },
    {
      number: "04",
      title: "Family Harmony",
      desc: "Guidance for family relationships, communication, misunderstandings and a peaceful home.",
      img: "https://i.pinimg.com/1200x/65/90/34/6590344e50ed6a28c5baf17159f702fd.jpg",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#faf8f3] py-16 md:py-24 px-5">

      {/* ======================================== */}
      {/* BACKGROUND */}
      {/* ======================================== */}

      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#c9a45b]/10 blur-3xl" />

      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#8b1e1e]/5 blur-3xl" />

      <div className="absolute top-24 left-[5%] hidden lg:block w-20 h-20 rounded-full border border-[#c9a45b]/20" />

      <div className="absolute bottom-24 right-[5%] hidden lg:block w-28 h-28 rounded-full border border-[#c9a45b]/15" />

      <div className="relative z-10 max-w-[1400px] mx-auto">

        {/* ======================================== */}
        {/* HEADING */}
        {/* ======================================== */}

        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-14">

          <div className="flex items-center justify-center gap-2 mb-4">

            <Sparkles className="w-4 h-4 text-[#b28535]" />

            <span className="open-sans text-xs md:text-sm font-bold tracking-[0.22em] text-[#96702f]">
              FEATURED GUIDANCE
            </span>

            <Sparkles className="w-4 h-4 text-[#b28535]" />

          </div>

          <h2 className="montserrat text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#291911] leading-tight">

            Explore Our
            <span className="block text-[#8b1e1e]">
              Astrology Services
            </span>

          </h2>

          <div className="flex items-center justify-center gap-3 my-5">

            <span className="w-16 h-[2px] bg-[#c9a45b]" />

            <span className="w-2 h-2 rotate-45 bg-[#c9a45b]" />

            <span className="w-16 h-[2px] bg-[#c9a45b]" />

          </div>

          <p className="open-sans text-base md:text-lg leading-7 text-[#6d5e52]">
            Traditional guidance for relationships, love, marriage, family
            and important personal concerns.
          </p>

        </div>

        {/* ======================================== */}
        {/* SERVICE GRID */}
        {/* ======================================== */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">

          {services.map((service) => (
            <article
              key={service.number}
              className="group relative bg-white rounded-3xl overflow-hidden border border-[#e4d8c7] shadow-[0_10px_35px_rgba(52,35,22,0.08)] hover:shadow-[0_18px_50px_rgba(52,35,22,0.15)] hover:-translate-y-1.5 transition-all duration-500"
            >

              {/* ================================= */}
              {/* IMAGE */}
              {/* ================================= */}

              <div className="relative h-56 overflow-hidden">

                <img
                  src={service.img}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#20120d]/75 via-transparent to-transparent" />

                {/* Number */}
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#20120d]/80 backdrop-blur-md border border-[#dfbd6b]/50 flex items-center justify-center">

                  <span className="text-xs font-bold text-[#f0d48b]">
                    {service.number}
                  </span>

                </div>

                {/* Image title */}
                <div className="absolute bottom-4 left-5 right-5">

                  <h3 className="montserrat text-xl font-extrabold text-white drop-shadow-lg">
                    {service.title}
                  </h3>

                </div>

              </div>

              {/* ================================= */}
              {/* CONTENT */}
              {/* ================================= */}

              <div className="p-5 md:p-6">

                <div className="flex items-center gap-2 mb-3">

                  <span className="w-7 h-px bg-[#c9a45b]" />

                  <span className="text-[10px] tracking-[0.18em] font-bold text-[#a27a32]">
                    PERSONAL GUIDANCE
                  </span>

                </div>

                <p className="open-sans text-sm leading-6 text-[#6e6055] min-h-[84px]">
                  {service.desc}
                </p>

                {/* CTA */}
                <a
                  href={`tel:${phone_number}`}
                  className="mt-5 flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-[#8b1e1e] text-white montserrat text-sm font-bold shadow-md hover:bg-[#a22727] hover:-translate-y-0.5 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  Call for Consultation
                </a>

              </div>

            </article>
          ))}

        </div>

        {/* ======================================== */}
        {/* VIEW ALL */}
        {/* ======================================== */}

        <div className="mt-10 text-center">

          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#c9a45b] text-[#76531e] montserrat font-bold hover:bg-[#f3eadb] transition-all"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Link>

        </div>

        {/* ======================================== */}
        {/* BOTTOM NOTE */}
        {/* ======================================== */}

        <div className="mt-9 flex items-center justify-center gap-3">

          <span className="w-10 h-px bg-[#c9a45b]/40" />

          <p className="text-xs md:text-sm text-[#827367] text-center">
            Personal attention • Traditional approach • Online consultation
          </p>

          <span className="w-10 h-px bg-[#c9a45b]/40" />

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
    <section className="relative overflow-hidden bg-[#faf8f3] py-16 md:py-24 px-5">

      {/* Background */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#c9a45b]/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#8b1e1e]/5 blur-3xl" />

      <div className="relative z-10 max-w-[1400px] mx-auto">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">

          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-[#b28535]" />

            <span className="text-xs md:text-sm font-bold tracking-[0.22em] text-[#96702f]">
              FEATURED GUIDANCE
            </span>

            <Sparkles className="w-4 h-4 text-[#b28535]" />
          </div>

          <h2 className="montserrat text-3xl md:text-5xl font-extrabold text-[#291911]">
            Astrology Guidance For
            <span className="block text-[#8b1e1e]">
              What Matters Most
            </span>
          </h2>

          <div className="flex items-center justify-center gap-3 my-5">
            <span className="w-16 h-[2px] bg-[#c9a45b]" />
            <span className="w-2 h-2 rotate-45 bg-[#c9a45b]" />
            <span className="w-16 h-[2px] bg-[#c9a45b]" />
          </div>

          <p className="open-sans text-base md:text-lg leading-7 text-[#6d5e52]">
            Explore personalized traditional guidance for love, relationships,
            marriage and family concerns.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">

          {services.map((service) => (
            <article
              key={service.number}
              className="group bg-white rounded-3xl overflow-hidden border border-[#e4d8c7] shadow-[0_10px_35px_rgba(52,35,22,0.08)] hover:shadow-[0_20px_50px_rgba(52,35,22,0.15)] hover:-translate-y-2 transition-all duration-500"
            >

              {/* Image */}
              <div className="relative h-56 overflow-hidden">

                <img
                  src={service.img}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#20120d]/80 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 w-9 h-9 rounded-full bg-[#20120d]/80 backdrop-blur-md border border-[#e0bd68]/50 flex items-center justify-center">
                  <span className="text-[11px] font-bold text-[#f1d58b]">
                    {service.number}
                  </span>
                </div>

                <h3 className="absolute bottom-4 left-5 right-5 montserrat text-xl font-extrabold text-white drop-shadow-lg">
                  {service.title}
                </h3>
              </div>

              {/* Content */}
              <div className="p-5">

                <p className="open-sans text-sm leading-6 text-[#6e6055] min-h-[72px]">
                  {service.desc}
                </p>

                <a
                  href={`tel:${phone_number}`}
                  className="mt-5 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#8b1e1e] text-white text-sm font-bold hover:bg-[#a22727] transition-all"
                >
                  <Phone className="w-4 h-4" />
                  Call for Consultation
                </a>

              </div>
            </article>
          ))}

        </div>

        <div className="mt-10 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#c9a45b] text-[#76531e] font-bold hover:bg-[#f3eadb] transition-all"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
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
    <section className="relative overflow-hidden bg-[#fffdfb] py-20 md:py-28 px-5">

      {/* Background decorations */}
      <div className="absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-[#eadcfb]/50 blur-[120px]" />
      <div className="absolute -bottom-40 -right-40 w-[450px] h-[450px] rounded-full bg-[#f9e5df]/60 blur-[120px]" />

      <div className="relative z-10 max-w-[1250px] mx-auto">

        {/* Section heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#ddc7e8] bg-[#f7f0fa] mb-6">
            <Sparkles className="w-4 h-4 text-[#a47aaf]" />

            <span className="text-xs font-bold tracking-[0.2em] text-[#886394]">
              AREAS OF GUIDANCE
            </span>
          </div>

          <h2 className="montserrat text-3xl md:text-5xl font-extrabold text-[#302536] leading-tight">
            Guidance For Every
            <span className="block mt-2 bg-gradient-to-r from-[#9c70aa] via-[#bd91b9] to-[#c69a75] bg-clip-text text-transparent">
              Important Life Matter
            </span>
          </h2>

          <div className="flex items-center justify-center gap-3 my-6">
            <span className="w-14 h-px bg-[#d4b68d]" />
            <span className="w-2 h-2 rotate-45 bg-[#c69a75]" />
            <span className="w-14 h-px bg-[#d4b68d]" />
          </div>

          <p className="text-sm md:text-base leading-7 text-[#817482] max-w-2xl mx-auto">
            Explore traditional astrology guidance for relationships,
            family matters, career decisions and different challenges in life.
          </p>

        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group relative overflow-hidden rounded-2xl border border-[#eee5ef] bg-white p-7 shadow-[0_8px_30px_rgba(100,70,110,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-[#c9a6d4] hover:shadow-[0_20px_45px_rgba(150,110,165,0.13)]"
              >

                {/* Decorative hover circle */}
                <div className="absolute -right-16 -top-16 w-40 h-40 rounded-full bg-[#eadcfb]/0 blur-3xl transition-all duration-500 group-hover:bg-[#eadcfb]/80" />

                <div className="relative z-10">

                  {/* Icon and number */}
                  <div className="flex items-center justify-between">

                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-[#f4eafa] to-[#fdf0ed] border border-[#eadcf0] transition-all duration-500 group-hover:from-[#a47aaf] group-hover:to-[#c49aaf]">
                      <Icon className="w-7 h-7 text-[#9870a4] transition-colors duration-500 group-hover:text-white" />
                    </div>

                    <span className="text-4xl font-extrabold text-[#eee6ef] montserrat group-hover:text-[#d9c5df] transition-colors">
                      0{index + 1}
                    </span>

                  </div>

                  {/* Tag */}
                  <div className="mt-7">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-[0.16em] text-[#9873a2] bg-[#f8f1fa] border border-[#eadcf0] px-3 py-1.5 rounded-full">
                      {service.tag}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="mt-4 montserrat text-xl font-bold text-[#352b39] group-hover:text-[#956da0] transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#827886] min-h-[84px]">
                    {service.desc}
                  </p>

                  {/* Bottom link */}
                  <div className="mt-6 pt-5 border-t border-[#f0e8f0]">
                    <a
                      href={`tel:${phone_number}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#9870a4] hover:text-[#bd916f] transition-colors"
                    >
                      Talk to Us
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                    </a>
                  </div>

                </div>

              </article>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">

          <p className="text-[#827886] text-sm mb-5">
            Looking for personal guidance? Connect with us today.
          </p>

          <a
            href={`tel:${phone_number}`}
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#9870a6] to-[#b58dbd] text-white font-bold text-sm shadow-lg shadow-[#a17aab]/20 hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <Phone className="w-4 h-4" />
            Contact Astrologer
            <ArrowUpRight className="w-4 h-4" />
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
    <section className="relative overflow-hidden bg-[#fffdfb] py-20 md:py-28 px-5">

      {/* Soft background decorations */}
      <div className="absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-[#eadcfb]/50 blur-[120px]" />
      <div className="absolute -bottom-40 -right-40 w-[450px] h-[450px] rounded-full bg-[#f9e5df]/60 blur-[120px]" />

      <div className="relative z-10 max-w-[1250px] mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* LEFT IMAGE */}
          <div className="flex justify-center">

            <div className="relative">

              {/* Decorative circles */}
              <div className="absolute -inset-7 rounded-full border border-[#c6a2d9]/40" />
              <div className="absolute -inset-12 rounded-full border border-[#d8b68b]/30" />
              <div className="absolute -inset-16 rounded-full bg-[#eadcfb]/30 blur-3xl" />

              {/* Image frame */}
              <div className="relative p-2 rounded-full bg-gradient-to-br from-[#d9b77e] via-[#f6e5c8] to-[#b995cf] shadow-[0_25px_70px_rgba(130,95,145,0.18)]">

                <img
                  src="https://i.pinimg.com/736x/00/1d/bb/001dbb9f0f876f5b467b2c74d8fcf23b.jpg"
                  alt={person_name}
                  className="w-64 h-64 sm:w-72 sm:h-72 md:w-[360px] md:h-[360px] rounded-full object-cover border-4 border-white"
                />

              </div>

              {/* Experience badge */}
              <div className="absolute -bottom-5 right-0 md:-right-8">

                <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-[#fffaf0] to-[#f3e8f8] border border-[#d8bb91] shadow-xl flex flex-col items-center justify-center rotate-6">

                  <Sparkles className="w-4 h-4 text-[#a47aaf] mb-1" />

                  <p className="text-[9px] tracking-[0.15em] font-bold text-[#9b7c65]">
                    TRUSTED
                  </p>

                  <p className="montserrat text-2xl font-extrabold text-[#76517e]">
                    1956
                  </p>

                  <p className="text-[9px] tracking-[0.12em] text-[#a58b72]">
                    ONWARDS
                  </p>

                </div>

              </div>

              {/* Floating label */}
              <div className="absolute top-8 -left-8 hidden sm:flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-[#eee2f1] shadow-lg">

                <div className="w-2 h-2 rounded-full bg-[#a47aaf]" />

                <span className="text-xs font-semibold text-[#755b7e]">
                  Personal Consultation
                </span>

              </div>

            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="text-center lg:text-left">

            {/* Label */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#ddc7e8] bg-[#f7f0fa] mb-6">

              <Sparkles className="w-4 h-4 text-[#a47aaf]" />

              <span className="text-xs font-bold tracking-[0.18em] text-[#886394]">
                PERSONAL CONSULTATION
              </span>

            </div>

            {/* Heading */}
            <h2 className="montserrat text-3xl md:text-5xl font-extrabold text-[#302536] leading-tight">

              Find Clarity.
              <span className="block mt-2 bg-gradient-to-r from-[#9c70aa] via-[#bd91b9] to-[#c69a75] bg-clip-text text-transparent">
                Move Forward With Confidence.
              </span>

            </h2>

            {/* Divider */}
            <div className="flex items-center justify-center lg:justify-start gap-3 my-7">

              <span className="w-16 h-px bg-[#d4b68d]" />
              <span className="w-2 h-2 rotate-45 bg-[#c69a75]" />
              <span className="w-16 h-px bg-[#d4b68d]" />

            </div>

            {/* Description */}
            <p className="open-sans text-base md:text-lg leading-8 text-[#746a75]">

              Connect with{" "}
              <span className="font-bold text-[#93689e]">
                {person_name}
              </span>{" "}
              for traditional astrology and spiritual guidance relating to
              love, marriage, relationships, family matters, career and
              important personal decisions.

            </p>

            {/* Features */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">

              {[
                "Personal Attention",
                "Traditional Approach",
                "Online Consultation",
                "Confidential Discussion",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#eee5ef] shadow-[0_4px_15px_rgba(100,70,110,0.04)]"
                >

                  <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#f4eaf7]">
                    <ShieldCheck className="w-4 h-4 text-[#a078ac]" />
                  </div>

                  <span className="text-sm font-medium text-[#665b6b]">
                    {item}
                  </span>

                </div>

              ))}

            </div>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">

              <a
                href={`tel:${phone_number}`}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-[#9870a6] to-[#b58dbd] text-white montserrat font-bold shadow-lg shadow-[#a17aab]/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
                Call Now
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={`https://wa.me/91${String(whatsapp_number).replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-[#c6a2d0] bg-white text-[#896393] montserrat font-bold hover:bg-[#f8f0fa] hover:-translate-y-1 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>

            </div>

            {/* Business name */}
            <div className="mt-9 pt-6 border-t border-[#eee4ed]">

              <p className="text-xs md:text-sm tracking-[0.16em] font-semibold text-[#a18b9e] uppercase">
                {business_name}
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

