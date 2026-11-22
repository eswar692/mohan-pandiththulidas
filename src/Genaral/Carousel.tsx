
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

import {
  business_name,
  person_name,
  phone_number,
} from "./secret";

export default function Carousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    skipSnaps: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  const slides = [
    {
      id: 1,
      img: "https://i.pinimg.com/1200x/54/ce/0d/54ce0db4b6c2e31a68f4cb4d1154bfa3.jpg",
      category: "Traditional Astrology",
      number: "01",
    },
    {
      id: 2,
      img: "https://i.pinimg.com/736x/ec/0e/05/ec0e0594d7c0cb2d2a4be8776ef10845.jpg",
      category: "Relationship Problems",
      number: "02",
    },
    {
      id: 3,
      img: "https://i.pinimg.com/1200x/72/a1/b3/72a1b34326bba20f3f732f027c28063a.jpg",
      category: "Spiritual Guidance",
      number: "03",
    },
    {
      id: 4,
      img: "https://i.pinimg.com/736x/da/32/9e/da329e26dd331eef92029fc329d036a6.jpg",
      category: "Court Problems",
      number: "04",
    },
    {
      id: 5,
      img: "https://i.pinimg.com/1200x/c1/6a/09/c16a0989d62667ef75e3c1a65d42953f.jpg",
      category: "Family Problems",
      number: "05",
    },
    {
      id: 6,
      img: "https://i.pinimg.com/736x/38/96/c9/3896c979e0cc42b4f73c0d44570781b2.jpg",
      category: "Ex-Love Back",
      number: "06",
    },
    {
      id: 7,
      img: "https://i.pinimg.com/1200x/fa/67/7f/fa677fb036bc9c22b696224c3fb0ea40.jpg",
      category: "Marriage Problems",
      number: "07",
    }
  ];

  // AUTOPLAY
  useEffect(() => {
    if (!emblaApi) return;

    const autoplay = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);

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
    <section className="relative overflow-hidden bg-[#f6f4ef] text-[#17243a]">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#d9d5ff]/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#f5d9c9]/50 blur-[100px]" />

      {/* TOP LABEL */}
      <div className="relative z-10 mx-auto flex max-w-[1450px] items-center justify-between px-5 pt-7 md:px-10 md:pt-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#202c48] text-white">
            <Sparkles size={19} />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777d8c]">
              Welcome To
            </p>
            <p className="text-sm font-extrabold tracking-wide text-[#202c48]">
              {business_name}
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-[#dcd9d1] bg-white/70 px-4 py-2 sm:flex">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#626b7a]">
            Consultation Available
          </span>
        </div>
      </div>

      {/* CAROUSEL */}
      <div className="relative z-10 mx-auto mt-7 max-w-[1450px] overflow-hidden px-4 pb-8 sm:px-6 md:mt-10 md:px-10">

        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">

            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className="min-w-0 flex-[0_0_100%]"
              >

                <div className="grid min-h-[650px] items-center gap-8 md:grid-cols-2 md:gap-12 lg:min-h-[680px]">

                  {/* LEFT CONTENT */}
                  <div className="order-2 flex flex-col justify-center py-5 md:order-1 md:py-12">

                    <div className="mb-7 flex items-center gap-3">
                      <span className="h-[2px] w-10 bg-[#e17b58]" />

                      <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#e17b58]">
                        {slide.category}
                      </span>
                    </div>

                    {/* HEADING */}
                    {index === 0 ? (
                      <h1 className="montserrat max-w-2xl text-4xl font-black leading-[1.13] tracking-tight text-[#202c48] sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
                        {business_name}
                      </h1>
                    ) : (
                      <h2 className="montserrat max-w-2xl text-4xl font-black leading-[1.13] tracking-tight text-[#202c48] sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
                        {slide.category}
                      </h2>
                    )}

                    <div className="my-7 flex items-center gap-3">
                      <div className="h-1 w-16 rounded-full bg-[#e17b58]" />
                      <div className="h-1 w-5 rounded-full bg-[#e9b79f]" />
                      <div className="h-1 w-2 rounded-full bg-[#e9b79f]" />
                    </div>

                    <p className="mb-2 text-sm font-medium text-[#7c8492]">
                      Traditional Astrologer
                    </p>

                    <h3 className="montserrat text-2xl font-extrabold text-[#202c48] sm:text-3xl">
                      {person_name}
                    </h3>

                    <p className="mt-6 max-w-lg text-sm leading-8 text-[#697184] sm:text-base">
                      Get traditional guidance for relationships, marriage,
                      career, family and important life decisions. Connect
                      with us for a personal consultation.
                    </p>

                    {/* FEATURES */}
                    <div className="mt-7 flex flex-wrap gap-2">
                      {["Marriage Guidance", "Family Matters", "Spiritual Guidance"].map(
                        (item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[#e2ded6] bg-white/80 px-4 py-2 text-[10px] font-bold text-[#586176] sm:text-xs"
                          >
                            {item}
                          </span>
                        )
                      )}
                    </div>

                    {/* BUTTONS */}
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">

                      <a
                        href={`tel:${phone_number}`}
                        className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#202c48] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#202c48]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#344568]"
                      >
                        <Phone size={17} />
                        Call For Consultation
                        <ArrowUpRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </a>

                      <Link
                        to="/services"
                        className="inline-flex items-center justify-center gap-3 rounded-xl border border-[#d8d5ce] bg-white px-7 py-4 text-sm font-bold text-[#202c48] transition-all duration-300 hover:-translate-y-1 hover:border-[#e17b58] hover:text-[#e17b58]"
                      >
                        Explore Services
                        <ArrowRight size={17} />
                      </Link>

                    </div>

                    {/* BOTTOM TEXT */}
                    <div className="mt-10 flex items-center gap-3">
                      <div className="h-px w-10 bg-[#d7d3cb]" />
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#969ba5]">
                        Your Journey Towards Clarity
                      </p>
                    </div>
                  </div>

                  {/* RIGHT IMAGE */}
                  <div className="relative order-1 flex items-center justify-center md:order-2">

                    {/* IMAGE BACKGROUND SHAPE */}
                    <div className="absolute right-0 top-8 h-[85%] w-[85%] rounded-[45%_45%_30%_30%] bg-[#e8e4fa]" />

                    {/* IMAGE CARD */}
                    <div className="relative z-10 h-[390px] w-full max-w-[520px] overflow-hidden rounded-[28px] border-[7px] border-white bg-[#e8e4fa] shadow-[0_25px_80px_rgba(32,44,72,0.16)] sm:h-[480px] md:h-[530px] lg:h-[580px]">

                      <img
                        src={slide.img}
                        alt={`${business_name} - ${slide.category}`}
                        className="h-full w-full object-cover transition-transform duration-[7000ms] ease-out hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#111b30]/65 via-transparent to-transparent" />

                      {/* IMAGE LABEL */}
                      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                        <div>
                          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/70">
                            Personal Guidance
                          </p>
                          <p className="mt-2 text-xl font-extrabold text-white sm:text-2xl">
                            {slide.category}
                          </p>
                        </div>

                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#202c48]">
                          <ArrowUpRight size={21} />
                        </div>
                      </div>
                    </div>

                    {/* FLOATING NUMBER CARD */}
                    <div className="absolute -left-1 top-12 z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-white bg-white shadow-xl sm:-left-4 sm:h-20 sm:w-20">
                      <div className="text-center">
                        <p className="text-[9px] font-bold uppercase tracking-widest text-[#a0a5af]">
                          Slide
                        </p>
                        <p className="text-2xl font-black text-[#e17b58]">
                          {slide.number}
                        </p>
                      </div>
                    </div>

                    {/* FLOATING DECORATION */}
                    <div className="absolute -bottom-3 -right-1 z-20 flex items-center gap-3 rounded-2xl border border-white bg-white px-4 py-3 shadow-xl sm:-right-3 sm:px-5 sm:py-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fcece5] text-[#e17b58]">
                        <Sparkles size={19} />
                      </div>
                      <div>
                        <p className="text-xs font-extrabold text-[#202c48]">
                          Traditional Wisdom
                        </p>
                        <p className="mt-1 text-[9px] text-[#89909c]">
                          Personal Consultation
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
        <div className="mt-10 flex items-center justify-between border-t border-[#dedbd3] pt-6">

          {/* DOTS */}
          <div className="flex items-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => emblaApi?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-500 ${
                  selectedIndex === index
                    ? "w-10 bg-[#e17b58]"
                    : "w-2 bg-[#c9c7c0] hover:bg-[#e17b58]"
                }`}
              />
            ))}
          </div>

          {/* COUNTER */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-black text-[#e17b58]">
              {String(selectedIndex + 1).padStart(2, "0")}
            </span>

            <div className="h-px w-10 bg-[#c9c7c0]" />

            <span className="text-sm font-bold text-[#a2a5ad]">
              {String(slides.length).padStart(2, "0")}
            </span>
          </div>

          {/* ARROWS */}
          <div className="flex items-center gap-2">
            <button
              onClick={scrollPrev}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d9d6ce] bg-white text-[#202c48] transition-all hover:border-[#202c48] hover:bg-[#202c48] hover:text-white"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={scrollNext}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e17b58] text-white transition-all hover:bg-[#c96040]"
            >
              <ChevronRight size={20} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
