
import {
  Quote,
  Star,
  MapPin,
  Sparkles,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { person_name, whatsapp_number } from "./secret";

const testimonials = [
  {
    name: "Arjun Verma",
    location: "Mumbai",
    image: "https://astrologerdeepaksharma.in/images/client-2.png",
    text: `${person_name} Ji gave me advice on business-related issues. I sought his advice when I was in the midst of a significant loss; his remedies are effective and yield results quickly.`,
  },
  {
    name: "Mala Kapoor",
    location: "Goa",
    image: "https://astrologerdeepaksharma.in/images/client-1.png",
    text: `I'm appreciative of Pandith ${person_name}. For me, his prophecies come true. The fact that he is constantly there to lead me makes me feel lucky. It was great for me.`,
  },
  {
    name: "Pratha Kumari",
    location: "Delhi",
    image: "https://astrologerdeepaksharma.in/images/client-2.png",
    text: "My kids abruptly stopped paying attention to me. I sought his advice when I started to feel concerned. He offered solutions that improved my kids’ behavior and brought peace at home.",
  },
  {
    name: "Ravi Singh",
    location: "Bangalore",
    image:
      "https://i.pinimg.com/736x/a7/99/d0/a799d0592bae082bbd34c3ce9476491b.jpg",
    text: "I was having relationship issues with my spouse. I sought his advice, and he provided me with remedies that helped me resolve my issues and brought harmony to my relationship.",
  },
  {
    name: "Sneha Nair",
    location: "Kochi",
    image:
      "https://i.pinimg.com/736x/19/c8/c7/19c8c789aec27508fee721babf82597e.jpg",
    text: `I was struggling with career growth. ${person_name} Ji gave me clear guidance and after following his remedies, I found new opportunities at work.`,
  },
  {
    name: "Karan Mehta",
    location: "Ahmedabad",
    image:
      "https://i.pinimg.com/736x/7e/46/c6/7e46c6d2798eff446b365c5246f4c9ca.jpg",
    text: `I faced unexpected financial hurdles. With ${person_name} Ji's guidance, my situation turned around and I regained stability.`,
  },
  {
    name: "Divya Sharma",
    location: "Jaipur",
    image:
      "https://i.pinimg.com/736x/ad/14/bf/ad14bf9ce76a0751060657d57e177ca4.jpg",
    text: "I felt mentally low and anxious. His positive energy and remedies gave me peace of mind and restored my confidence.",
  },
  {
    name: "Vikram Chauhan",
    location: "Chandigarh",
    image:
      "https://i.pinimg.com/1200x/0e/1b/49/0e1b4984c22ff810051677b8c7a29e7d.jpg",
    text: `Family disputes were creating stress at home. ${person_name} Ji gave me practical solutions and now harmony has returned to my family life.`,
  },
  {
    name: "Neha Reddy",
    location: "Hyderabad",
    image:
      "https://i.pinimg.com/736x/50/90/f6/5090f6123b7570102d14d6dbac939756.jpg",
    text: "My marriage was being delayed. With his remedies and pujas, within months my marriage got fixed happily.",
  },
  {
    name: "Rahul Bansal",
    location: "Lucknow",
    image:
      "https://i.pinimg.com/736x/c4/d8/f8/c4d8f8f64e1f00a5ca02253f5ecc27d0.jpg",
    text: `I had constant health issues. Following ${person_name} Ji’s guidance, my health improved steadily and I feel much stronger now.`,
  },
  {
    name: "Pooja Iyer",
    location: "Chennai",
    image:
      "https://i.pinimg.com/736x/56/2e/eb/562eeb2796c005cfb01a6cfd79094dc9.jpg",
    text: `I was worried about my job abroad visa getting rejected. ${person_name} Ji guided me with remedies, and finally my visa got approved without obstacles.`,
  },
  {
    name: "Siddharth Joshi",
    location: "Pune",
    image:
      "https://i.pinimg.com/736x/28/6b/03/286b03b2ad1c09bf52cbcc99a4dabba4.jpg",
    text: `I had constant misunderstandings with my partner. With ${person_name} Ji's support, our bond became stronger and filled with love again.`,
  },
];

export default function Testimonials() {
  return (
    <section className="relative isolate overflow-hidden bg-[#100A14] px-5 py-20 md:py-28 text-[#FFF1D2]">

      {/* PREMIUM BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#100A14] via-[#21101D] to-[#100A14]" />

      {/* BURGUNDY GLOW */}
      <div className="pointer-events-none absolute -top-40 -right-32 -z-10 h-[500px] w-[500px] rounded-full bg-[#642442]/35 blur-[120px]" />

      {/* GOLD GLOW */}
      <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[500px] w-[500px] rounded-full bg-[#D09A39]/15 blur-[120px]" />

      {/* PLUM GLOW */}
      <div className="pointer-events-none absolute top-[40%] left-[35%] -z-10 h-[450px] w-[450px] rounded-full bg-[#54263C]/20 blur-[120px]" />

      {/* GRID TEXTURE */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#E8BD68 1px, transparent 1px), linear-gradient(90deg, #E8BD68 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1350px]">

        {/* SECTION HEADER */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D09A39]/35 bg-gradient-to-r from-[#54263C]/70 to-[#38202D]/80 px-5 py-2">

            <Sparkles className="h-4 w-4 text-[#E8BD68]" />

            <span className="text-[11px] font-bold tracking-[0.2em] text-[#E8BD68]">
              CLIENT EXPERIENCES
            </span>

            <Sparkles className="h-4 w-4 text-[#E8BD68]" />

          </div>

          <h2 className="montserrat text-3xl font-extrabold leading-tight text-[#FFF1D2] sm:text-4xl md:text-5xl">

            Real Experiences,

            <span className="mt-2 block bg-gradient-to-r from-[#D09A39] via-[#F3D58B] to-[#C58A3A] bg-clip-text text-transparent">
              Personal Stories
            </span>

          </h2>

          <div className="my-7 flex items-center justify-center gap-3">

            <span className="h-[2px] w-14 bg-gradient-to-r from-transparent to-[#D09A39]" />

            <span className="h-2.5 w-2.5 rotate-45 bg-[#D09A39] shadow-[0_0_12px_#D09A39]" />

            <span className="h-[2px] w-14 bg-gradient-to-l from-transparent to-[#D09A39]" />

          </div>

          <p className="open-sans mx-auto max-w-2xl text-sm leading-7 text-[#C1B3A4] md:text-base">
            Read experiences shared by people who sought personal,
            relationship, family, career and spiritual guidance.
          </p>

        </div>

        {/* REVIEW HIGHLIGHTS */}
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-3 sm:gap-5">

          {[
            { value: "12+", label: "Experiences" },
            { value: "5.0", label: "Star Rating" },
            { value: "Personal", label: "Guidance" },
          ].map((item) => (

            <div
              key={item.label}
              className="rounded-2xl border border-[#D09A39]/20 bg-gradient-to-br from-[#38202D] to-[#1C101C] px-2 py-4 text-center shadow-[0_8px_25px_rgba(0,0,0,0.2)] sm:py-5"
            >

              <h3 className="montserrat text-lg font-extrabold text-[#E8BD68] sm:text-2xl">
                {item.value}
              </h3>

              <p className="mt-1 text-[10px] font-medium text-[#C1B3A4] sm:text-xs">
                {item.label}
              </p>

            </div>

          ))}

        </div>

        {/* TESTIMONIALS GRID */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

          {testimonials.map((testimonial, index) => (

            <article
              key={`${testimonial.name}-${index}`}
              className={`group relative flex flex-col overflow-hidden rounded-[25px] border border-[#D09A39]/20 bg-gradient-to-br from-[#38202D] via-[#241522] to-[#160D16] p-6 shadow-[0_12px_35px_rgba(0,0,0,0.3)] transition-all duration-500 hover:-translate-y-2 hover:border-[#D09A39]/60 hover:shadow-[0_20px_45px_rgba(208,154,57,0.12)] md:p-7 ${
                index === 0 ? "lg:col-span-2" : ""
              }`}
            >

              {/* CARD GLOW */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#D09A39]/0 blur-[90px] transition-all duration-700 group-hover:bg-[#D09A39]/15" />

              <div className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-[#642442]/0 blur-[90px] transition-all duration-700 group-hover:bg-[#642442]/35" />

              {/* TOP ACCENT */}
              <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-transparent via-[#D09A39] to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-100" />

              {/* DECORATIVE QUOTE */}
              <Quote className="absolute right-5 top-5 h-11 w-11 rotate-180 text-[#D09A39]/10 transition-colors duration-300 group-hover:text-[#D09A39]/30" />

              {/* PROFILE */}
              <div className="relative z-10 flex items-center gap-4">

                <div className="rounded-full bg-gradient-to-br from-[#A96A32] via-[#F0D18A] to-[#8B493D] p-[3px] shadow-[0_5px_18px_rgba(0,0,0,0.4)]">

                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    loading="lazy"
                    className="h-[58px] w-[58px] rounded-full border-2 border-[#241522] object-cover"
                  />

                </div>

                <div className="min-w-0">

                  <h3 className="montserrat text-[15px] font-extrabold text-[#FFF1D2] group-hover:text-[#E8BD68] transition-colors">
                    {testimonial.name}
                  </h3>

                  <div className="mt-1.5 flex items-center gap-1.5">

                    <MapPin className="h-3.5 w-3.5 text-[#D09A39]" />

                    <span className="text-xs font-medium text-[#C1B3A4]">
                      {testimonial.location}
                    </span>

                  </div>

                </div>

              </div>

              {/* STARS */}
              <div className="relative z-10 mt-6 flex items-center gap-1">

                {[1, 2, 3, 4, 5].map((star) => (

                  <Star
                    key={star}
                    className="h-4 w-4 fill-[#D09A39] text-[#D09A39]"
                  />

                ))}

                <span className="ml-2 text-[10px] font-semibold tracking-wide text-[#E8BD68]">
                  5.0
                </span>

              </div>

              {/* REVIEW TEXT */}
              <p
                className={`relative z-10 open-sans mt-4 flex-1 text-[13px] leading-7 text-[#C1B3A4] ${
                  index === 0 ? "lg:text-[14px] lg:leading-8" : ""
                }`}
              >
                “{testimonial.text}”
              </p>

              {/* CARD FOOTER */}
              <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[#D09A39]/15 pt-4">

                <span className="text-[9px] font-bold tracking-[0.16em] text-[#D09A39]">
                  CLIENT EXPERIENCE
                </span>

                <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D09A39]/20 bg-[#D09A39]/10 transition-colors group-hover:bg-[#D09A39]/20">

                  <Quote className="h-3.5 w-3.5 text-[#E8BD68]" />

                </div>

              </div>

              {/* BOTTOM ACCENT */}
              <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#D09A39] to-transparent opacity-20 transition-opacity group-hover:opacity-80" />

            </article>

          ))}

        </div>

        {/* BOTTOM CTA */}
        <div className="relative mt-16 overflow-hidden rounded-[30px] border border-[#D09A39]/25 bg-gradient-to-br from-[#38202D] via-[#241522] to-[#160D16] px-6 py-9 shadow-[0_15px_45px_rgba(0,0,0,0.3)] md:px-12 md:py-11">

          {/* CTA GLOW */}
          <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full bg-[#D09A39]/15 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-[#642442]/30 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">

            <div className="max-w-xl">

              <div className="mb-3 inline-flex items-center gap-2 text-[#E8BD68]">

                <Sparkles className="h-4 w-4" />

                <span className="text-[10px] font-bold tracking-[0.18em]">
                  WE ARE HERE TO HELP
                </span>

              </div>

              <h3 className="montserrat text-xl font-extrabold text-[#FFF1D2] md:text-2xl">
                Looking for Personal Guidance?
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#C1B3A4]">
                Speak with us privately about your concerns and receive
                personal guidance.
              </p>

            </div>

            <a
              href={`https://wa.me/${whatsapp_number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#A96A32] via-[#E8BD68] to-[#C58A3A] px-7 py-4 text-sm font-bold text-[#24131B] shadow-[0_8px_25px_rgba(208,154,57,0.2)] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_12px_30px_rgba(208,154,57,0.35)]"
            >

              <MessageCircle className="h-5 w-5" />

              Start a Conversation

              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />

            </a>

          </div>

        </div>

      </div>

    </section>
  );
}
