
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
import { useCallback, useEffect, useState } from "react";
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

  const cards = [
    {
      number: "01",
      title: "Love & Relationship Guidance",
      shortTitle: "Love & Relationships",
      desc: "Thoughtful guidance for relationship concerns, misunderstandings, emotional connection and harmony in your love life.",
      img: "https://i.pinimg.com/736x/c0/cc/9d/c0cc9d9911a295868803214a0a7f887a.jpg",
    },
    {
      number: "02",
      title: "Spiritual Reading",
      shortTitle: "Spiritual Reading",
      desc: "Explore traditional spiritual insights for love, marriage, career, finances and important life decisions.",
      img: "https://i.pinimg.com/736x/c0/cc/9d/c0cc9d9911a295868803214a0a7f887a.jpg",
    },
    {
      number: "03",
      title: "Business Guidance",
      shortTitle: "Business & Career",
      desc: "Guidance for business challenges, career decisions, growth opportunities and creating a positive direction.",
      img: "https://i.pinimg.com/736x/0a/51/03/0a51033f2bba92f3b24fb5a7108415a4.jpg",
    },
  ];

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi]
  );

  const handleSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    handleSelect();

    emblaApi.on("select", handleSelect);
    emblaApi.on("reInit", handleSelect);

    return () => {
      emblaApi.off("select", handleSelect);
      emblaApi.off("reInit", handleSelect);
    };
  }, [emblaApi, handleSelect]);

  const cleanWhatsApp = String(whatsapp_number).replace(/\D/g, "");

  return (
    <section className="relative isolate overflow-hidden bg-[#100A14] px-4 py-20 text-[#FFF1D2] sm:px-6 md:py-28">

      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#642442]/25 blur-[150px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#D09A39]/15 blur-[150px]" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1450px]">

        {/* SECTION HEADING */}
        <div className="mb-14 grid items-end gap-8 lg:grid-cols-[1fr_0.75fr]">

          <div>
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D09A39]/40 bg-[#D09A39]/10 px-5 py-2.5">
              <Sparkles className="h-4 w-4 text-[#E8BD68]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#E8BD68]">
                Personalized Guidance
              </span>
            </div>

            <h2 className="montserrat max-w-4xl text-4xl font-extrabold leading-[1.15] tracking-tight text-[#FFF1D2] sm:text-5xl lg:text-6xl">
              Guidance For Your

              <span className="mt-2 block bg-gradient-to-r from-[#E8BD68] via-[#D09A39] to-[#A96A32] bg-clip-text text-transparent">
                Important Life Decisions.
              </span>
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="open-sans max-w-xl text-sm leading-8 text-[#C1B3A4] md:text-base">
              Explore traditional astrology and spiritual guidance for
              relationships, personal growth, career and important areas
              of life.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-[2px] w-12 rounded-full bg-gradient-to-r from-[#D09A39] to-[#8B493D]" />

              <span className="text-xs font-bold text-[#E8BD68]">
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
                  className="min-w-0 flex-[0_0_94%] px-2 sm:flex-[0_0_78%] md:flex-[0_0_65%] lg:flex-[0_0_55%] xl:flex-[0_0_48%] md:px-4"
                >

                  <article className="group relative grid h-full overflow-hidden rounded-[28px] border border-[#D09A39]/30 bg-gradient-to-br from-[#261522] via-[#1B101C] to-[#130D16] shadow-[0_20px_65px_rgba(0,0,0,0.35)] transition-all duration-500 hover:-translate-y-1 hover:border-[#D09A39]/70 hover:shadow-[0_25px_80px_rgba(208,154,57,0.13)] md:grid-cols-[0.9fr_1.1fr]">

                    {/* IMAGE SECTION */}
                    <div className="relative min-h-[270px] overflow-hidden border-b border-[#D09A39]/20 md:min-h-[450px] md:border-b-0 md:border-r">

                      <img
                        src={card.img}
                        alt={card.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#100A14] via-[#100A14]/15 to-[#100A14]/10 md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#1B101C]/60" />

                      <div className="absolute inset-0 border-[8px] border-transparent">
                        <div className="h-full w-full rounded-[20px] border border-[#D09A39]/20" />
                      </div>

                      {/* NUMBER */}
                      <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E8BD68]/60 bg-[#100A14]/85 text-sm font-black text-[#E8BD68] shadow-xl backdrop-blur-md">
                        {card.number}
                      </div>

                      {/* IMAGE CATEGORY */}
                      <div className="absolute bottom-6 left-5 right-5">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#E8BD68]/40 bg-[#100A14]/80 px-4 py-2.5 text-[10px] font-bold text-[#FFF1D2] backdrop-blur-md">
                          <Sparkles className="h-3.5 w-3.5 text-[#E8BD68]" />
                          {card.shortTitle}
                        </span>
                      </div>

                    </div>

                    {/* CONTENT SECTION */}
                    <div className="relative flex flex-col justify-center p-6 sm:p-8 md:p-9">

                      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#8B493D]/15 blur-[60px]" />

                      <div className="relative">

                        {/* LABEL */}
                        <div className="mb-6 flex items-center gap-3">
                          <span className="h-[2px] w-8 rounded-full bg-[#D09A39]" />

                          <span className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-[#E8BD68]">
                            Traditional Guidance
                          </span>
                        </div>

                        {/* TITLE */}
                        <h3 className="montserrat text-2xl font-extrabold leading-tight text-[#FFF1D2] transition-colors duration-300 group-hover:text-[#E8BD68] sm:text-3xl">
                          {card.title}
                        </h3>

                        {/* DESCRIPTION */}
                        <p className="open-sans mt-5 text-sm leading-8 text-[#C1B3A4] md:text-[15px]">
                          {card.desc}
                        </p>

                        {/* FEATURE */}
                        <div className="mt-7 flex items-center gap-4 rounded-2xl border border-[#D09A39]/20 bg-[#D09A39]/[0.07] p-4">

                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D09A39]/30 bg-[#D09A39]/10">
                            <ShieldCheck className="h-5 w-5 text-[#E8BD68]" />
                          </div>

                          <div>
                            <p className="text-xs font-extrabold text-[#FFF1D2]">
                              Personal Consultation
                            </p>

                            <p className="mt-1 text-[10px] text-[#B9A99A]">
                              Discuss your concerns directly
                            </p>
                          </div>

                        </div>

                        {/* BUTTONS */}
                        <div className="mt-7 flex flex-wrap items-center gap-3">

                          <Link
                            to="/services"
                            className="group/link inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D09A39] to-[#A96A32] px-5 py-3.5 text-xs font-extrabold text-[#160E13] shadow-lg shadow-[#D09A39]/10 transition-all duration-300 hover:-translate-y-1 hover:brightness-110"
                          >
                            Learn More

                            <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                          </Link>

                          <a
                            href={`tel:${phone_number}`}
                            aria-label="Call for consultation"
                            className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D09A39]/40 bg-[#D09A39]/10 text-[#E8BD68] transition-all duration-300 hover:bg-[#D09A39] hover:text-[#160E13]"
                          >
                            <Phone className="h-4 w-4" />
                          </a>

                        </div>

                        {/* INDEX */}
                        <div className="mt-8 flex items-center gap-3">
                          <span className="text-xs font-black text-[#E8BD68]">
                            {card.number}
                          </span>

                          <div className="h-px w-12 bg-[#D09A39]/40" />

                          <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#A99889]">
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
            className="absolute -left-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D09A39]/40 bg-[#211522] text-[#E8BD68] shadow-xl transition-all hover:border-[#E8BD68] hover:bg-[#D09A39] hover:text-[#160E13] sm:-left-3 md:-left-5 md:h-12 md:w-12"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            onClick={scrollNext}
            aria-label="Next slide"
            className="absolute -right-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D09A39]/40 bg-gradient-to-br from-[#D09A39] to-[#A96A32] text-[#160E13] shadow-xl transition-all hover:brightness-110 sm:-right-3 md:-right-5 md:h-12 md:w-12"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

        </div>

        {/* CAROUSEL CONTROLS */}
        <div className="mt-9 flex items-center justify-between border-t border-[#D09A39]/20 pt-6">

          {/* PAGINATION */}
          <div className="flex items-center gap-2">
            {cards.map((card, index) => (
              <button
                key={card.number}
                onClick={() => scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-500 ${
                  selectedIndex === index
                    ? "w-10 bg-[#D09A39]"
                    : "w-2 bg-[#675044] hover:bg-[#E8BD68]"
                }`}
              />
            ))}
          </div>

          {/* COUNTER */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-black text-[#E8BD68]">
              {String(selectedIndex + 1).padStart(2, "0")}
            </span>

            <span className="h-px w-8 bg-[#D09A39]/40" />

            <span className="text-sm font-bold text-[#9F8B7B]">
              {String(cards.length).padStart(2, "0")}
            </span>
          </div>

          <p className="hidden text-[10px] font-bold uppercase tracking-[0.16em] text-[#A99889] sm:block">
            Explore Our Guidance
          </p>

        </div>

        {/* BOTTOM CTA */}
        <div className="relative mt-16 overflow-hidden rounded-[28px] border border-[#D09A39]/40 bg-gradient-to-br from-[#482034] via-[#281522] to-[#160E18] px-6 py-10 shadow-[0_20px_70px_rgba(0,0,0,0.35)] md:px-10 md:py-12">

          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-[#E8BD68]/15" />

          <div className="pointer-events-none absolute -right-5 -top-16 h-64 w-64 rounded-full border border-[#E8BD68]/15" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#D09A39]/15 blur-[90px]" />

          <div className="relative flex flex-col items-center justify-between gap-8 lg:flex-row">

            <div className="max-w-2xl text-center lg:text-left">

              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8BD68]/30 bg-[#E8BD68]/10 px-4 py-2">
                <ShieldCheck className="h-4 w-4 text-[#E8BD68]" />

                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8BD68]">
                  Personal Consultation
                </span>
              </div>

              <h3 className="montserrat text-2xl font-extrabold text-[#FFF1D2] md:text-3xl lg:text-4xl">
                Looking For Personal Guidance?
              </h3>

              <p className="mt-4 text-sm leading-8 text-[#C8B5A5]">
                Connect with us to discuss your concerns and learn about
                available consultation services.
              </p>

            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

              <a
                href={`tel:${phone_number}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E8BD68] to-[#C68A35] px-7 py-4 text-sm font-extrabold text-[#160E13] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:brightness-110"
              >
                <Phone className="h-4 w-4" />
                Call Now
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={`https://wa.me/${cleanWhatsApp.startsWith("91") ? cleanWhatsApp : `91${cleanWhatsApp}`}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E8BD68]/40 bg-[#E8BD68]/10 px-7 py-4 text-sm font-extrabold text-[#FFF1D2] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8BD68]/20"
              >
                <MessageCircle className="h-4 w-4 text-[#E8BD68]" />
                WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>

            </div>
          </div>
        </div>

        {/* FOOTER DECORATION */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D09A39]/50" />

          <Sparkles className="h-3.5 w-3.5 text-[#E8BD68]" />

          <span className="text-center text-[9px] font-bold uppercase tracking-[0.18em] text-[#A99889]">
            Tradition · Guidance · Personal Attention
          </span>

          <Sparkles className="h-3.5 w-3.5 text-[#E8BD68]" />

          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D09A39]/50" />
        </div>

      </div>
    </section>
  );
};

export default CardCarousel;
