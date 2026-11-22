
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  ArrowUpRight,
} from "lucide-react";

import {
  phone_number,
  whatsapp_number,
  business_name,
} from "../Genaral/secret";

const services = [
  {
    name: "Love Problems",
    short: "Love & Relationships",
    desc: "Guidance for lost love, misunderstandings, emotional concerns, and building healthier relationships.",
    img: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=85",
    number: "01",
  },
  {
    name: "Marriage Issues",
    short: "Marriage Guidance",
    desc: "Traditional guidance for compatibility, communication, married-life concerns, and relationship harmony.",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
    number: "02",
  },
  {
    name: "Court Cases",
    short: "Legal Matters",
    desc: "Traditional astrological guidance for people navigating legal concerns, disputes, and difficult situations.",
    img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=85",
    number: "03",
  },
  {
    name: "Finance Problems",
    short: "Financial Guidance",
    desc: "Guidance for financial decisions, business concerns, investments, and working toward greater stability.",
    img: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=900&q=85",
    number: "04",
  },
  {
    name: "Education Guidance",
    short: "Education & Studies",
    desc: "Personalized guidance for students seeking better focus, confidence, educational direction, and higher studies.",
    img: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=85",
    number: "05",
  },
  {
    name: "Career Growth",
    short: "Career Guidance",
    desc: "Guidance for career decisions, job opportunities, professional growth, workplace challenges, and new directions.",
    img: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85",
    number: "06",
  },
  {
    name: "Future Predictions",
    short: "Horoscope Reading",
    desc: "Personalized horoscope readings offering traditional insights into important areas and future possibilities.",
    img: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=900&q=85",
    number: "07",
  },
];

export default function Services() {
  return (
    <main className="relative overflow-hidden bg-[#fffdfb]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden px-5 pb-16 pt-20 md:px-8 md:pb-24 md:pt-28">

        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#eee2f4]/70 blur-[110px]" />

        <div className="pointer-events-none absolute -bottom-48 -left-40 h-[450px] w-[450px] rounded-full bg-[#f9e6df]/70 blur-[110px]" />

        <div className="relative z-10 mx-auto grid max-w-[1250px] items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Hero Content */}
          <div className="text-center lg:text-left">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e9dced] bg-[#f8f1fa] px-5 py-2.5">
              <Sparkles className="h-4 w-4 text-[#a47aaf]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9870a6]">
                Our Services
              </span>
            </div>

            <h1 className="montserrat text-4xl font-extrabold leading-[1.2] tracking-tight text-[#302536] sm:text-5xl md:text-6xl">
              Traditional
              <span className="mt-2 block bg-gradient-to-r from-[#9870a6] to-[#c69a75] bg-clip-text text-transparent">
                Guidance For Life
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#796d7c] md:text-base lg:mx-0">
              Explore personalized astrology and spiritual guidance for
              relationships, marriage, career, family, business and
              important life decisions.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">

              <a
                href={`https://wa.me/${whatsapp_number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#9870a6] to-[#b58dbd] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#9870a6]/20 transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <MessageCircle className="h-4 w-4" />
                Get Consultation
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={`tel:${phone_number}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#dfcfe3] bg-white px-7 py-3.5 text-sm font-bold text-[#755781] transition-all hover:border-[#b58dbd] hover:bg-[#faf5fb]"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>

            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 text-[10px] font-semibold uppercase tracking-wider text-[#8b7b8e] lg:justify-start">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#a47aaf]" />
                Personal Guidance
              </span>
              <span className="hidden h-4 w-px bg-[#e4d8e6] sm:block" />
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#a47aaf]" />
                Private Consultation
              </span>
            </div>

          </div>

          {/* Hero Image */}
          <div className="relative mx-auto w-full max-w-[520px]">

            <div className="absolute -right-5 -top-5 h-36 w-36 rounded-full bg-[#eee1f2] blur-3xl" />

            <div className="relative overflow-hidden rounded-[35px] border-[7px] border-white shadow-[0_25px_70px_rgba(83,54,91,0.15)]">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=85"
                alt="Peaceful spiritual guidance"
                className="h-[340px] w-full object-cover sm:h-[440px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#302536]/65 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 right-7">
                <div className="mb-2 flex items-center gap-2 text-[#f5dfc3]">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                    {business_name}
                  </span>
                </div>

                <h2 className="montserrat text-2xl font-bold text-white sm:text-3xl">
                  Find Clarity In Your Journey
                </h2>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-7 left-4 flex items-center gap-3 rounded-2xl border border-[#eee3ef] bg-white p-4 shadow-xl sm:-left-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5edf7]">
                <Star className="h-5 w-5 fill-[#c69a75] text-[#c69a75]" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#302536]">
                  Personal Attention
                </p>
                <p className="mt-1 text-[10px] text-[#887b8a]">
                  Guidance For Your Concerns
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="relative px-5 py-20 md:px-8 md:py-28">

        <div className="mx-auto max-w-[1250px]">

          {/* Heading */}
          <div className="mx-auto mb-14 max-w-2xl text-center">

            <div className="mb-4 inline-flex items-center gap-2 text-[#a47aaf]">
              <span className="h-px w-8 bg-[#cdb4d3]" />
              <Sparkles className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em]">
                Areas Of Guidance
              </span>
              <Sparkles className="h-4 w-4" />
              <span className="h-px w-8 bg-[#cdb4d3]" />
            </div>

            <h2 className="montserrat text-3xl font-extrabold text-[#302536] md:text-4xl">
              How Can We Help You?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#827584]">
              Discover our range of traditional astrology and spiritual
              guidance services for different aspects of life.
            </p>

          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service) => (
              <article
                key={service.name}
                className="group relative overflow-hidden rounded-[26px] border border-[#eee4ef] bg-white shadow-[0_10px_35px_rgba(75,48,78,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-[#d8c2df] hover:shadow-[0_22px_50px_rgba(91,61,99,0.13)]"
              >

                {/* Image */}
                <div className="relative h-[245px] overflow-hidden">

                  <img
                    src={service.img}
                    alt={service.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#302536]/75 via-[#302536]/10 to-transparent" />

                  {/* Number */}
                  <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/40 bg-white/90 shadow-lg backdrop-blur-sm">
                    <span className="text-xs font-extrabold text-[#9870a6]">
                      {service.number}
                    </span>
                  </div>

                  {/* Image Title */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">

                    <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#f0d9f0]">
                      {service.short}
                    </p>

                    <h3 className="montserrat text-2xl font-extrabold text-white">
                      {service.name}
                    </h3>

                  </div>

                  {/* Hover Icon */}
                  <div className="absolute right-5 top-5 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white/90 text-[#9870a6] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>

                </div>

                {/* Card Content */}
                <div className="p-6">

                  <p className="min-h-[84px] text-[13px] leading-7 text-[#786d7d]">
                    {service.desc}
                  </p>

                  <div className="my-5 h-px bg-[#f0e8f0]" />

                  <div className="mb-5 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#a47aaf]" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8c7a90]">
                      Personalized Consultation
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="grid grid-cols-2 gap-3">

                    <a
                      href={`tel:${phone_number}`}
                      className="flex items-center justify-center gap-2 rounded-xl bg-[#9870a6] py-3.5 text-xs font-bold text-white transition-all hover:bg-[#80588f] hover:shadow-lg"
                    >
                      <Phone className="h-4 w-4" />
                      Call Now
                    </a>

                    <a
                      href={`https://wa.me/${whatsapp_number}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl border border-[#e3d3e7] bg-[#f9f4fa] py-3.5 text-xs font-bold text-[#9870a6] transition-all hover:border-[#b58dbd] hover:bg-[#f1e7f4]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>

                  </div>

                </div>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="relative overflow-hidden px-5 py-20 md:px-8 md:py-24">

        <div className="absolute inset-0 bg-gradient-to-br from-[#f7eff9] via-[#fffdfb] to-[#f9ece6]" />

        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#e8d7ed]/60 blur-[90px]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#e6d5e9] bg-white shadow-lg shadow-[#9870a6]/10">
            <Sparkles className="h-7 w-7 text-[#a47aaf]" />
          </div>

          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.25em] text-[#a47aaf]">
            {business_name}
          </p>

          <h2 className="montserrat mt-3 text-3xl font-extrabold leading-tight text-[#302536] md:text-4xl">
            Let's Talk About Your Concerns
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#827584]">
            Connect with us for a private consultation and personalized
            traditional guidance.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

            <a
              href={`tel:${phone_number}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9870a6] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#9870a6]/20 transition-all hover:-translate-y-1 hover:bg-[#80588f]"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>

            <a
              href={`https://wa.me/${whatsapp_number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d9c5df] bg-white px-8 py-4 text-sm font-bold text-[#9870a6] transition-all hover:-translate-y-1 hover:bg-[#f8f1fa]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>

          </div>

        </div>
      </section>

    </main>
  );
}
