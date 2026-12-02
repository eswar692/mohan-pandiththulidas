
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Sparkles,
  Star,
  Compass,
} from "lucide-react";
import { Link } from "react-router-dom";

import {
  business_name,
  person_name,
  phone_number,
} from "./secret";

const slides = [
  {
    id: 1,
    img: "https://i.pinimg.com/1200x/54/ce/0d/54ce0db4b6c2e31a68f4cb4d1154bfa3.jpg",
    category: "Traditional Astrology",
    number: "01",
    subtitle: "Discover Your Path",
    description:
      "Explore traditional astrological guidance for life's important decisions. Find clarity in relationships, career, marriage and your personal journey.",
    tag: "Ancient Wisdom",
  },
  {
    id: 2,
    img: "https://i.pinimg.com/736x/ec/0e/05/ec0e0594d7c0cb2d2a4be8776ef10845.jpg",
    category: "Love & Relationship",
    number: "02",
    subtitle: "Understand Your Bond",
    description:
      "Navigate relationship challenges with thoughtful traditional guidance. Explore compatibility, communication and ways to build stronger connections.",
    tag: "Relationship Guidance",
  },
  {
    id: 3,
    img: "https://i.pinimg.com/1200x/72/a1/b3/72a1b34326bba20f3f732f027c28063a.jpg",
    category: "Spiritual Guidance",
    number: "03",
    subtitle: "Reconnect With Yourself",
    description:
      "Explore spiritual traditions and timeless wisdom to bring greater perspective, balance and purpose to your everyday life.",
    tag: "Spiritual Wisdom",
  },
  {
    id: 4,
    img: "https://i.pinimg.com/736x/da/32/9e/da329e26dd331eef92029fc329d036a6.jpg",
    category: "Legal Matters",
    number: "04",
    subtitle: "Guidance During Challenges",
    description:
      "Receive traditional spiritual guidance while navigating difficult situations and important personal decisions.",
    tag: "Personal Guidance",
  },
  {
    id: 5,
    img: "https://i.pinimg.com/1200x/c1/6a/09/c16a0989d62667ef75e3c1a65d42953f.jpg",
    category: "Family Harmony",
    number: "05",
    subtitle: "Bring Understanding Closer",
    description:
      "Explore traditional guidance for family disagreements, personal relationships and the challenges of everyday family life.",
    tag: "Family Guidance",
  },
  {
    id: 6,
    img: "https://i.pinimg.com/736x/38/96/c9/3896c979e0cc42b4f73c0d44570781b2.jpg",
    category: "Past Relationships",
    number: "06",
    subtitle: "Find Emotional Clarity",
    description:
      "Understand relationship concerns and explore a thoughtful approach to emotional well-being and personal growth.",
    tag: "Emotional Guidance",
  },
  {
    id: 7,
    img: "https://i.pinimg.com/1200x/fa/67/7f/fa677fb036bc9c22b696224c3fb0ea40.jpg",
    category: "Marriage Guidance",
    number: "07",
    subtitle: "A New Chapter Begins",
    description:
      "Explore traditional astrological perspectives on marriage, compatibility and important relationship decisions.",
    tag: "Marriage Guidance",
  },
];

export default function Carousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    skipSnaps: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  // AUTOPLAY
  useEffect(() => {
    if (!emblaApi) return;

    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, 5500);

    return () => clearInterval(autoplay);
  }, [emblaApi]);

  // ACTIVE SLIDE
  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    onSelect();

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  // NAVIGATION
  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);


  return (
    <section className="relative isolate overflow-hidden bg-[#100A14] text-[#FFF4DE]">

      {/* BACKGROUND LIGHT EFFECTS */}
      <div className="pointer-events-none absolute -left-52 top-0 h-[600px] w-[600px] rounded-full bg-[#6C1538]/25 blur-[150px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[550px] w-[550px] rounded-full bg-[#A66B18]/15 blur-[150px]" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(#E5B85C 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* TOP HEADER */}
      <header className="relative z-20 mx-auto flex max-w-[1500px] items-center justify-between px-5 py-6 sm:px-8 lg:px-14 lg:py-9">

        <div className="flex min-w-0 items-center gap-3 sm:gap-4">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#C89B49]/40 bg-gradient-to-br from-[#6B2442] to-[#28101F] text-[#F5C96D] shadow-lg sm:h-14 sm:w-14">
            <Sparkles size={23} />
          </div>

          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#D4A94F] sm:text-[10px]">
              Welcome To
            </p>

            <p className="mt-1 truncate text-sm font-extrabold tracking-wide text-[#FFF0D1] sm:text-base">
              {business_name}
            </p>
          </div>

        </div>

        <div className="hidden items-center gap-3 rounded-full border border-[#A77A3C]/30 bg-[#241421]/80 px-5 py-3 sm:flex">

          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D6A94F] opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E4B653]" />
          </span>

          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#E9D4A9]">
            Personal Consultations
          </span>

        </div>

      </header>

      {/* TOP DECORATIVE LINE */}
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <div className="h-px bg-gradient-to-r from-transparent via-[#A77A3C]/50 to-transparent" />
      </div>

      {/* MAIN CAROUSEL */}
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 pb-10 pt-7 sm:px-8 sm:pt-10 lg:px-14 lg:pb-14">

        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">

            {slides.map((slide, index) => (

              <div
                key={slide.id}
                className="min-w-0 flex-[0_0_100%]"
              >

                <div className="grid items-center gap-9 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 xl:gap-20">

                  {/* LEFT CONTENT */}
                  <div className="order-2 flex flex-col justify-center py-3 lg:order-1 lg:py-10">

                    {/* EYEBROW */}
                    <div className="mb-6 flex items-center gap-3">

                      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C79A4C]/40 bg-[#42202D] text-[#E7B95B]">
                        <Star size={14} />
                      </div>

                      <span className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#E2B85F] sm:text-xs">
                        {slide.category}
                      </span>

                      <span className="h-px w-10 bg-[#A77A3C]/70" />

                    </div>

                    {/* MAIN HEADING */}
                    {index === 0 ? (
                      <h1 className="max-w-2xl break-words text-4xl font-black leading-[1.12] tracking-tight text-[#FFF1D2] sm:text-5xl md:text-6xl lg:text-5xl xl:text-7xl">
                        {business_name}
                      </h1>
                    ) : (
                      <h2 className="max-w-2xl text-4xl font-black leading-[1.12] tracking-tight text-[#FFF1D2] sm:text-5xl md:text-6xl lg:text-5xl xl:text-7xl">
                        {slide.category}
                      </h2>
                    )}

                    {/* GOLD DECORATION */}
                    <div className="my-6 flex items-center gap-2">
                      <div className="h-[3px] w-16 rounded-full bg-gradient-to-r from-[#E6C36F] to-[#A66A26]" />
                      <div className="h-[3px] w-8 rounded-full bg-[#A44A45]" />
                      <div className="h-[3px] w-3 rounded-full bg-[#A77A3C]/50" />
                    </div>

                    {/* SUBTITLE */}
                    <p className="mb-2 text-sm font-semibold tracking-wide text-[#D4A94F] sm:text-base">
                      {slide.subtitle}
                    </p>

                    {/* PERSON NAME */}
                    <h3 className="text-2xl font-extrabold leading-snug text-[#FFF0D2] sm:text-3xl lg:text-4xl">
                      {person_name}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="mt-6 max-w-xl text-sm leading-8 text-[#C5B5C0] sm:text-base sm:leading-9">
                      {slide.description}
                    </p>

                    {/* SERVICE TAGS */}
                    <div className="mt-7 flex flex-wrap gap-2">

                      {[
                        "Marriage",
                        "Relationships",
                        "Family",
                        "Spirituality",
                      ].map((item) => (

                        <span
                          key={item}
                          className="rounded-full border border-[#88643D]/40 bg-[#281621] px-4 py-2 text-[10px] font-semibold tracking-wide text-[#EAD6B5] transition-all duration-300 hover:border-[#E1B458] hover:bg-[#472334] sm:text-xs"
                        >
                          {item}
                        </span>

                      ))}

                    </div>

                    {/* CTA BUTTONS */}
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">

                      <a
                        href={`tel:${phone_number}`}
                        className="group inline-flex items-center justify-center gap-3 rounded-xl border border-[#F2C96B]/60 bg-gradient-to-r from-[#A36A22] via-[#D09A39] to-[#A86B25] px-7 py-4 text-sm font-extrabold text-[#1C1110] shadow-[0_10px_35px_rgba(191,133,43,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(191,133,43,0.3)]"
                      >
                        <Phone size={18} />
                        Book A Consultation

                        <ArrowUpRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </a>

                      <Link
                        to="/services"
                        className="group inline-flex items-center justify-center gap-3 rounded-xl border border-[#A77A3C]/50 bg-[#251522] px-7 py-4 text-sm font-bold text-[#F4D9A6] transition-all duration-300 hover:-translate-y-1 hover:border-[#E5B85C] hover:bg-[#422133]"
                      >
                        Discover Services

                        <ArrowUpRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </Link>

                    </div>

                    {/* BOTTOM BRAND TEXT */}
                    <div className="mt-10 flex items-center gap-3">

                      <Compass size={15} className="text-[#C79748]" />

                      <p className="text-[9px] font-bold uppercase tracking-[0.23em] text-[#A998A6] sm:text-[10px]">
                        Ancient Traditions • Personal Guidance
                      </p>

                    </div>

                  </div>

                  {/* RIGHT IMAGE AREA */}
                  <div className="relative order-1 flex min-w-0 items-center justify-center lg:order-2">

                    {/* OUTER GLOW */}
                    <div className="absolute inset-8 rounded-full bg-[#8B3150]/20 blur-[80px]" />

                    {/* DECORATIVE FRAME */}
                    <div className="absolute -right-2 top-5 h-[90%] w-[85%] rounded-[35%_35%_12%_12%] border border-[#B98B49]/40 bg-gradient-to-br from-[#54263C] via-[#321625] to-[#170D19] sm:right-3" />

                    {/* IMAGE CARD */}
                    <div className="group relative z-10 h-[370px] w-full max-w-[570px] overflow-hidden rounded-[22px] border-[3px] border-[#C69B54] bg-[#241522] shadow-[0_25px_90px_rgba(0,0,0,0.55)] sm:h-[480px] sm:rounded-[30px] sm:border-[5px] lg:h-[560px] xl:h-[620px]">

                      <img
                        src={slide.img}
                        alt={`${business_name} - ${slide.category}`}
                        className="h-full w-full object-cover transition-transform duration-[8000ms] ease-out group-hover:scale-110"
                      />

                      {/* IMAGE OVERLAY */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#100912]/95 via-[#190E18]/10 to-[#190E18]/15" />

                      <div className="absolute inset-0 bg-gradient-to-r from-[#24111F]/20 to-transparent" />

                      {/* TOP IMAGE LABEL */}
                      <div className="absolute left-5 right-5 top-5 flex items-center justify-between sm:left-7 sm:right-7 sm:top-7">

                        <div className="rounded-full border border-white/25 bg-[#160E18]/60 px-4 py-2 backdrop-blur-md">
                          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#F2D6A0]">
                            {slide.tag}
                          </span>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7BE70]/50 bg-[#1A111B]/60 text-[#F3CA75] backdrop-blur-md">
                          <Sparkles size={17} />
                        </div>

                      </div>

                      {/* BOTTOM IMAGE CONTENT */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-9">

                        <div className="mb-4 h-px w-14 bg-[#D5A34D]" />

                        <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#E5BB69] sm:text-[10px]">
                          Explore The Wisdom
                        </p>

                        <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                          {slide.category}
                        </h3>

                        <p className="mt-3 max-w-md text-xs leading-7 text-white/75 sm:text-sm">
                          Traditional Knowledge & Personal Consultation
                        </p>

                      </div>

                    </div>

                    {/* FLOATING SLIDE NUMBER */}
                    <div className="absolute -left-1 top-10 z-20 flex h-[68px] w-[68px] items-center justify-center rounded-2xl border border-[#D3A552]/60 bg-gradient-to-br from-[#462033] to-[#1D111E] shadow-[0_10px_35px_rgba(0,0,0,0.4)] sm:-left-5 sm:top-14 sm:h-[90px] sm:w-[90px]">

                      <div className="text-center">
                        <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#D4B78C]">
                          Slide
                        </p>

                        <p className="mt-1 text-3xl font-black text-[#F1C46D] sm:text-4xl">
                          {slide.number}
                        </p>
                      </div>

                    </div>

                    {/* FLOATING INFO CARD */}
                    <div className="absolute -bottom-4 -right-1 z-20 flex items-center gap-3 rounded-2xl border border-[#C79B56]/50 bg-gradient-to-br from-[#3B1C2D] to-[#1C101D] px-4 py-3 shadow-2xl sm:-right-4 sm:px-6 sm:py-4">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E6B95F]/40 bg-[#8C592D]/30 text-[#F0C56B]">
                        <Sparkles size={19} />
                      </div>

                      <div>
                        <p className="text-xs font-extrabold text-[#FFE6B8] sm:text-sm">
                          Traditional Wisdom
                        </p>

                        <p className="mt-1 text-[9px] tracking-wide text-[#C6AFAF] sm:text-[10px]">
                          Guidance For Your Journey
                        </p>
                      </div>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>
        </div>

        {/* BOTTOM NAVIGATION */}
        <div className="mt-12 border-t border-[#A77A3C]/30 pt-6 sm:mt-16 sm:pt-8">

          <div className="flex items-center justify-between gap-3">

            {/* PROGRESS DOTS */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">

              {slides.map((slide, index) => (

                <button
                  key={slide.id}
                  onClick={() => emblaApi?.scrollTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={selectedIndex === index ? "true" : undefined}
                  className={`h-[5px] rounded-full transition-all duration-500 ${
                    selectedIndex === index
                      ? "w-9 bg-gradient-to-r from-[#EBC46C] to-[#A76B29] sm:w-12"
                      : "w-2 bg-[#74536A] hover:bg-[#C69B54]"
                  }`}
                />

              ))}

            </div>

            {/* SLIDE COUNTER */}
            <div className="flex shrink-0 items-center gap-3">

              <span className="text-lg font-black tabular-nums text-[#EAC16B] sm:text-xl">
                {String(selectedIndex + 1).padStart(2, "0")}
              </span>

              <div className="h-px w-7 bg-[#987244]/60 sm:w-10" />

              <span className="text-sm font-bold tabular-nums text-[#A58D9A]">
                {String(slides.length).padStart(2, "0")}
              </span>

            </div>

            {/* ARROW CONTROLS */}
            <div className="flex shrink-0 items-center gap-2">

              <button
                onClick={scrollPrev}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#A77A3C]/50 bg-[#291722] text-[#F0D5A1] transition-all duration-300 hover:border-[#E8BD69] hover:bg-[#75402F] hover:text-white sm:h-12 sm:w-12"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={scrollNext}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6AC5B] bg-gradient-to-br from-[#D5A64D] to-[#956022] text-[#1A1014] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:from-[#F0CC7A] hover:to-[#C38B35] sm:h-12 sm:w-12"
              >
                <ChevronRight size={20} />
              </button>

            </div>

          </div>

          {/* BOTTOM FOOTER */}
          <div className="mt-7 flex flex-col items-center justify-between gap-3 sm:flex-row">

            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#806D7D]">
              {business_name}
            </p>

            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#806D7D]">
              Tradition • Wisdom • Guidance
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}
