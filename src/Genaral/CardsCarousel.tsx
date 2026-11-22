
"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import {
  ChevronLeft,
  ChevronRight,
  Phone,
  MessageCircle,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { phone_number, whatsapp_number } from "./secret";

const CardCarousel = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      skipSnaps: false,
    },
    [
      Autoplay({
        delay: 5000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const cards = [
    {
      number: "01",
      title: "Love & Relationship Guidance",
      shortTitle: "Love & Relationships",
      desc: "Thoughtful guidance for relationship concerns, misunderstandings, emotional connection and harmony in your love life.",
      img: "https://i.pinimg.com/736x/c0/cc/9d/c0cc9d9911a295868803214a0a7f887a.jpg",
      color: "bg-[#fce8df]",
      accent: "text-[#df7959]",
    },
    {
      number: "02",
      title: "Spiritual Reading",
      shortTitle: "Spiritual Reading",
      desc: "Explore traditional spiritual insights for love, marriage, career, finances and important life decisions.",
      img: "https://i.pinimg.com/736x/c0/cc/9d/c0cc9d9911a295868803214a0a7f887a.jpg",
      color: "bg-[#e9e7fb]",
      accent: "text-[#7771bb]",
    },
    {
      number: "03",
      title: "Business Guidance",
      shortTitle: "Business & Career",
      desc: "Guidance for business challenges, career decisions, growth opportunities and creating a positive direction.",
      img: "https://i.pinimg.com/736x/0a/51/03/0a51033f2bba92f3b24fb5a7108415a4.jpg",
      color: "bg-[#e2eee9]",
      accent: "text-[#548b76]",
    },
  ];

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi]
  );

  // Track active slide
  const handleSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  // Register Embla selection events
  useState(() => {
    if (!emblaApi) return;

    emblaApi.on("select", handleSelect);
    emblaApi.on("reInit", handleSelect);

    return () => {
      emblaApi.off("select", handleSelect);
      emblaApi.off("reInit", handleSelect);
    };
  });

  return (
    <section className="relative overflow-hidden bg-[#f7f6f2] px-5 py-20 md:py-28">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-[#e7e3ff]/70 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#ffe4d9]/70 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1450px]">

        {/* SECTION HEADING */}
        <div className="mb-14 grid items-end gap-7 lg:grid-cols-[1fr_0.75fr]">

          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e8ddd5] bg-white px-4 py-2">
              <Sparkles className="h-4 w-4 text-[#e17b58]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#e17b58]">
                Personalized Guidance
              </span>
            </div>

            <h2 className="montserrat max-w-3xl text-4xl font-black leading-[1.12] tracking-tight text-[#202c48] sm:text-5xl lg:text-6xl">
              Guidance For Your
              <span className="mt-2 block text-[#e17b58]">
                Important Life Decisions.
              </span>
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="open-sans max-w-xl text-sm leading-8 text-[#747c8b] md:text-base">
              Explore traditional astrology and spiritual guidance for
              relationships, personal growth, career and important areas
              of life.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <span className="h-[3px] w-12 rounded-full bg-[#e17b58]" />
              <span className="text-xs font-bold text-[#202c48]">
                Traditional Wisdom · Personal Attention
              </span>
            </div>
          </div>
        </div>

        {/* CAROUSEL */}
        <div className="relative">

          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex items-stretch">

              {cards.map((card) => (
                <div
                  key={card.number}
                  className="min-w-0 flex-[0_0_94%] px-2 sm:flex-[0_0_75%] md:flex-[0_0_65%] lg:flex-[0_0_55%] xl:flex-[0_0_48%] md:px-4"
                >

                  <article className="group relative grid h-full overflow-hidden rounded-[28px] border border-[#e8e4dc] bg-white shadow-[0_12px_40px_rgba(32,44,72,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_65px_rgba(32,44,72,0.12)] md:grid-cols-[0.9fr_1.1fr]">

                    {/* IMAGE SECTION */}
                    <div className="relative min-h-[260px] overflow-hidden md:min-h-[430px]">

                      <img
                        src={card.img}
                        alt={card.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#17243a]/65 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#17243a]/10" />

                      {/* NUMBER */}
                      <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/50 bg-white/90 text-sm font-black text-[#202c48] shadow-lg backdrop-blur-md">
                        {card.number}
                      </div>

                      {/* IMAGE CATEGORY */}
                      <div className="absolute bottom-5 left-5 right-5">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#202c48]/65 px-4 py-2 text-[10px] font-bold text-white backdrop-blur-md">
                          <Sparkles className="h-3.5 w-3.5 text-[#ffb69c]" />
                          {card.shortTitle}
                        </span>
                      </div>

                    </div>

                    {/* CONTENT SECTION */}
                    <div className="relative flex flex-col justify-center p-6 sm:p-8 md:p-9">

                      {/* DECORATIVE SHAPE */}
                      <div className={`absolute -right-12 -top-12 h-40 w-40 rounded-full ${card.color} opacity-50 blur-2xl`} />

                      <div className="relative">

                        {/* LABEL */}
                        <div className="mb-5 flex items-center gap-2">
                          <span className="h-[2px] w-7 rounded-full bg-[#e17b58]" />

                          <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#e17b58]">
                            Traditional Guidance
                          </span>
                        </div>

                        {/* TITLE */}
                        <h3 className="montserrat text-2xl font-black leading-tight text-[#202c48] transition-colors duration-300 group-hover:text-[#e17b58] sm:text-3xl">
                          {card.title}
                        </h3>

                        {/* DESCRIPTION */}
                        <p className="open-sans mt-5 text-sm leading-7 text-[#7a8290] md:text-[15px]">
                          {card.desc}
                        </p>

                        {/* FEATURE */}
                        <div className="mt-7 flex items-center gap-3 rounded-xl bg-[#f7f6f2] p-3.5">
                          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.color}`}>
                            <ShieldCheck className={`h-5 w-5 ${card.accent}`} />
                          </div>

                          <div>
                            <p className="text-xs font-extrabold text-[#202c48]">
                              Personal Consultation
                            </p>
                            <p className="mt-1 text-[10px] text-[#969ba5]">
                              Discuss your concerns directly
                            </p>
                          </div>
                        </div>

                        {/* BUTTONS */}
                        <div className="mt-7 flex flex-wrap items-center gap-3">

                          <Link
                            to="/services"
                            className="group/link inline-flex items-center gap-2 rounded-xl bg-[#202c48] px-5 py-3.5 text-xs font-bold text-white transition-all duration-300 hover:bg-[#344568]"
                          >
                            Learn More

                            <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                          </Link>

                          <a
                            href={`tel:${phone_number}`}
                            aria-label="Call for consultation"
                            className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#e5e1d9] bg-white text-[#202c48] transition-all duration-300 hover:border-[#e17b58] hover:bg-[#e17b58] hover:text-white"
                          >
                            <Phone className="h-4 w-4" />
                          </a>

                        </div>

                        {/* INDEX */}
                        <div className="mt-8 flex items-center gap-3">
                          <span className="text-xs font-black text-[#e17b58]">
                            {card.number}
                          </span>

                          <div className="h-px w-12 bg-[#dedbd4]" />

                          <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#a2a5ad]">
                            Guidance Category
                          </span>
                        </div>

                      </div>
                    </div>

                  </article>
                </div>
              ))}

            </div>
          </div>

          {/* NAVIGATION ARROWS */}
          <button
            onClick={scrollPrev}
            aria-label="Previous slide"
            className="absolute -left-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#e5e1d9] bg-white text-[#202c48] shadow-lg transition-all hover:bg-[#202c48] hover:text-white sm:-left-3 md:-left-5 md:h-12 md:w-12"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            onClick={scrollNext}
            aria-label="Next slide"
            className="absolute -right-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#e17b58] text-white shadow-lg transition-all hover:bg-[#ce6746] sm:-right-3 md:-right-5 md:h-12 md:w-12"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

        </div>

        {/* CAROUSEL CONTROLS */}
        <div className="mt-9 flex items-center justify-between border-t border-[#e3dfd7] pt-6">

          {/* PAGINATION */}
          <div className="flex items-center gap-2">
            {cards.map((card, index) => (
              <button
                key={card.number}
                onClick={() => scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-500 ${
                  selectedIndex === index
                    ? "w-10 bg-[#e17b58]"
                    : "w-2 bg-[#d2cfc7] hover:bg-[#e17b58]"
                }`}
              />
            ))}
          </div>

          {/* COUNTER */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-black text-[#e17b58]">
              {String(selectedIndex + 1).padStart(2, "0")}
            </span>

            <span className="h-px w-8 bg-[#d2cfc7]" />

            <span className="text-sm font-bold text-[#a2a5ad]">
              {String(cards.length).padStart(2, "0")}
            </span>
          </div>

          <p className="hidden text-[10px] font-bold uppercase tracking-[0.16em] text-[#969ba5] sm:block">
            Explore Our Guidance
          </p>

        </div>

        {/* BOTTOM CTA */}
        <div className="relative mt-16 overflow-hidden rounded-[28px] bg-[#202c48] px-6 py-9 shadow-[0_20px_60px_rgba(32,44,72,0.14)] md:px-10 md:py-11">

          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -right-5 -top-16 h-64 w-64 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#e17b58]/20 blur-[90px]" />

          <div className="relative flex flex-col items-center justify-between gap-7 lg:flex-row">

            <div className="max-w-2xl text-center lg:text-left">

              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">
                <ShieldCheck className="h-4 w-4 text-[#ffb69c]" />

                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#ffb69c]">
                  Personal Consultation
                </span>
              </div>

              <h3 className="montserrat text-2xl font-black text-white md:text-3xl lg:text-4xl">
                Looking For Personal Guidance?
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/65">
                Connect with us to discuss your concerns and learn about
                available consultation services.
              </p>

            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

              <a
                href={`tel:${phone_number}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#e17b58] px-7 py-4 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#ce6746]"
              >
                <Phone className="h-4 w-4" />
                Call Now
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={`https://wa.me/91${whatsapp_number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>

            </div>
          </div>
        </div>

        {/* FOOTER DECORATION */}
        <div className="mt-9 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#e17b58]/40" />

          <Sparkles className="h-3.5 w-3.5 text-[#e17b58]" />

          <span className="text-center text-[9px] font-bold uppercase tracking-[0.18em] text-[#969ba5]">
            Tradition · Guidance · Personal Attention
          </span>

          <Sparkles className="h-3.5 w-3.5 text-[#e17b58]" />

          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#e17b58]/40" />
        </div>

      </div>
    </section>
  );
};

export default CardCarousel;
