
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Menu,
  X,
  Phone,
  ArrowUpRight,
  Sparkles,
  Compass,
  Sun,
} from "lucide-react";

import {
  business_name,
  person_name,
  phone_number,
} from "./secret";

const logo =
  "https://i.pinimg.com/736x/ab/3e/f5/ab3ef57a43e0415268e9b50b0e36be49.jpg";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const services = [
  "Love & Relationship Guidance",
  "Marriage Guidance",
  "Family Concerns",
  "Career Guidance",
  "Horoscope Consultation",
  "Spiritual Guidance",
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#fffdf8] text-[#183b32] shadow-[0_5px_25px_rgba(32,45,35,0.07)]">

      {/* TOP ANNOUNCEMENT BAR */}

      <div className="bg-[#174b3b] text-white">
        <div className="mx-auto flex max-w-[1450px] items-center justify-between gap-3 px-4 py-2 md:px-8">

          <div className="flex min-w-0 items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#f3c66d]" />

            <p className="truncate text-[10px] font-medium tracking-wide text-white/90 md:text-xs">
              Welcome to{" "}
              <span className="font-bold text-[#f4d18c]">
                {business_name}
              </span>

              <span className="hidden sm:inline">
                {" "} | Traditional Spiritual Guidance
              </span>
            </p>
          </div>

          <a
            href={`tel:${phone_number}`}
            className="flex shrink-0 items-center gap-2 rounded-full bg-[#f1c46b] px-3 py-1.5 text-[10px] font-bold text-[#173c30] transition hover:bg-white md:px-4 md:text-xs"
          >
            <Phone className="h-3 w-3" />
            <span>Call Now</span>
          </a>

        </div>
      </div>

      {/* MAIN NAVIGATION */}

      <div className="border-b border-[#e9e2d4] bg-[#fffdf8]">

        <div className="mx-auto max-w-[1450px] px-4 md:px-8">

          <div className="flex min-h-[85px] items-center justify-between gap-4 md:min-h-[105px]">

            {/* BRAND */}

            <Link
              to="/"
              onClick={closeMenu}
              className="group flex min-w-0 items-center gap-3 md:gap-4"
            >

              <div className="relative shrink-0">

                <div className="absolute -inset-1 rounded-2xl bg-[#e5a83f]/20 blur-md transition group-hover:bg-[#e5a83f]/40" />

                <div className="relative rounded-2xl border border-[#e6d6b8] bg-white p-1 shadow-sm">

                  <img
                    src={logo}
                    alt={`${business_name} Logo`}
                    className="h-12 w-12 rounded-xl object-cover md:h-[65px] md:w-[65px]"
                  />

                </div>

              </div>

              <div className="min-w-0">

                <h1 className="truncate font-serif text-[17px] font-bold leading-tight text-[#174b3b] sm:text-xl md:text-2xl lg:text-[27px]">
                  {business_name}
                </h1>

                <div className="mt-1.5 flex items-center gap-1.5">

                  <span className="h-[2px] w-5 rounded-full bg-[#df9e36]" />

                  <p className="truncate text-[8px] font-bold uppercase tracking-[0.17em] text-[#b77b2c] sm:text-[9px] md:text-[10px]">
                    Traditional Wisdom & Guidance
                  </p>

                </div>

                <p className="mt-1 hidden text-[10px] text-[#77796d] sm:block md:text-xs">
                  Guided by {person_name}
                </p>

              </div>

            </Link>

            {/* DESKTOP NAV */}

            <nav className="hidden items-center gap-1 lg:flex">

              {navItems.map((item) => (

                <Link
                  key={item.name}
                  to={item.path}
                  className="group relative rounded-lg px-4 py-3 text-[13px] font-semibold text-[#425b4d] transition-all duration-300 hover:bg-[#edf4ee] hover:text-[#bd812e]"
                >

                  {item.name}

                  <span className="absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-[#d99a38] transition-all duration-300 group-hover:w-1/2" />

                </Link>

              ))}

              {/* CONTACT BUTTON */}

              <a
                href={`tel:${phone_number}`}
                className="ml-3 flex items-center gap-2 rounded-full bg-[#174b3b] px-5 py-3 text-xs font-bold text-white shadow-[0_5px_15px_rgba(23,75,59,0.15)] transition duration-300 hover:-translate-y-1 hover:bg-[#24644e] hover:shadow-lg"
              >

                <Phone className="h-4 w-4" />

                Book Consultation

                <ArrowUpRight className="h-3.5 w-3.5" />

              </a>

            </nav>

            {/* MOBILE MENU BUTTON */}

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e8ddc8] bg-[#f7f4eb] text-[#174b3b] transition hover:bg-[#eee8d9] lg:hidden"
            >

              {menuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}

            </button>

          </div>

        </div>

      </div>

      {/* MOBILE NAVIGATION */}

      {menuOpen && (

        <div className="absolute left-0 top-full z-[100] w-full border-t border-[#eee4d3] bg-[#fffdf8] shadow-2xl lg:hidden">

          <div className="mx-auto max-w-[1450px] px-5 py-6">

            <div className="mb-5 flex items-center justify-between">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#bd812e]">
                  Discover
                </p>

                <h2 className="mt-1 font-serif text-xl font-bold text-[#174b3b]">
                  Explore Our Website
                </h2>
              </div>

              <Compass className="h-8 w-8 text-[#dca54b]" />

            </div>

            <nav className="space-y-2">

              {navItems.map((item, index) => (

                <Link
                  key={item.name}
                  to={item.path}
                  onClick={closeMenu}
                  className="flex items-center justify-between rounded-xl border border-[#ece6d9] bg-white px-4 py-4 transition hover:border-[#d9ad65] hover:bg-[#faf6ec]"
                >

                  <div className="flex items-center gap-4">

                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf4ee] text-xs font-bold text-[#174b3b]">
                      0{index + 1}
                    </span>

                    <span className="text-sm font-semibold text-[#244b3c]">
                      {item.name}
                    </span>

                  </div>

                  <ArrowUpRight className="h-4 w-4 text-[#c48c39]" />

                </Link>

              ))}

            </nav>

            {/* MOBILE CONTACT */}

            <a
              href={`tel:${phone_number}`}
              className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-[#174b3b] py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#24644e]"
            >

              <Phone className="h-5 w-5" />

              Call For Consultation

              <ArrowUpRight className="h-4 w-4" />

            </a>

            {/* MOBILE BRAND DETAILS */}

            <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#f7f3e9] p-4">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f1e3c5]">

                <Sun className="h-5 w-5 text-[#bd812e]" />

              </div>

              <div className="min-w-0">

                <p className="truncate text-sm font-bold text-[#174b3b]">
                  {person_name}
                </p>

                <p className="text-[10px] text-[#77796d]">
                  Traditional Spiritual Guidance
                </p>

              </div>

            </div>

          </div>

        </div>

      )}

      {/* SERVICE CATEGORY STRIP */}

      <div className="border-b border-[#eee5d5] bg-[#f7f4eb]">

        <div className="mx-auto flex max-w-[1450px] items-center gap-3 overflow-x-auto px-4 py-3 scrollbar-hide md:justify-center md:px-8">

          {services.map((service, index) => (

            <div
              key={service}
              className="flex shrink-0 items-center gap-2 text-[10px] font-semibold text-[#52685b] transition hover:text-[#c18a37] md:text-[11px]"
            >

              <span className="h-1.5 w-1.5 rounded-full bg-[#dba64c]" />

              {service}

              {index !== services.length - 1 && (
                <span className="ml-2 h-3 w-px bg-[#d9cdb6]" />
              )}

            </div>

          ))}

        </div>

      </div>

    </header>
  );
};

export default Header;


/* ================================
   ANNOUNCEMENT MARQUEE
================================ */

// const ScrollingMarquee = () => {

//   const services = [
//     "Love & Relationship Guidance",
//     "Marriage Guidance",
//     "Husband & Wife Concerns",
//     "Family Guidance",
//     "Career & Business Guidance",
//     "Horoscope Consultation",
//     "Traditional Spiritual Guidance",
//   ];

//   return (

//     <div className="relative overflow-hidden border-b border-[#f0d18a]/30 bg-gradient-to-r from-[#b78332] via-[#e5bd69] to-[#b78332]">

//       <Marquee
//         speed={35}
//         gradient={false}
//         pauseOnHover
//         className="py-2.5"
//       >

//         {services.map((service) => (

//           <span
//             key={service}
//             className="mx-6 flex items-center gap-3 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.12em] text-[#28140c] md:text-xs"
//           >

//             <Star className="h-3 w-3 fill-[#6c431a] text-[#6c431a]" />

//             {service}

//           </span>

//         ))}

//       </Marquee>

//     </div>

//   );
// };
