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
import { GTranslateDropdown } from "react-gtranslate";
import { createPortal } from 'react-dom';
import "flag-icons/css/flag-icons.min.css";

/*
  THEME COLOURS (only colours/appearance changed, structure is same as before)
  Deep maroon  #3A0B14 / #4A0F1A
  Kumkum       #7A1F2B / #8E2A38
  Turmeric     #E8A317 / #F4C45A / #FFD98A
  Ivory        #FBF5E9
*/

const logo =
  "https://i.pinimg.com/736x/ab/3e/f5/ab3ef57a43e0415268e9b50b0e36be49.jpg";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const fontCss = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Mukta:wght@400;500;600&display=swap');
.hdr-display { font-family: 'Cormorant Garamond', Georgia, serif; }
.hdr-body { font-family: 'Mukta', system-ui, sans-serif; }
`;

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="hdr-body sticky top-0 z-50 w-full text-white shadow-[0_10px_30px_rgba(58,11,20,0.45)]">
      <style>{fontCss}</style>

      {/* Announcement bar */}
      <div className="relative overflow-hidden border-b border-[#E8A317]/25 bg-gradient-to-r from-[#3A0B14] via-[#5A1220] to-[#3A0B14]">
        <div className="pointer-events-none absolute -right-10 -top-16 h-36 w-56 rounded-full bg-[#E8A317]/15 blur-3xl" />
        <div className="relative mx-auto flex max-w-[1450px] items-center justify-between gap-3 px-4 py-2.5 pr-[185px] md:px-8 md:pr-[215px]">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E8A317]/40 bg-[#E8A317]/10">
              <Sparkles className="h-3.5 w-3.5 text-[#F4C45A]" />
            </span>
            <p className="truncate text-xs font-normal tracking-wide text-[#FBF5E9] sm:text-sm">
              Welcome to <span className="font-semibold text-[#F4C45A]">{business_name}</span>
              <span className="hidden sm:inline text-[#FBF5E9]/75">{" "}· Traditional Spiritual Guidance</span>
            </p>
          </div>
          <a
            href={`tel:${phone_number}`}
            className="group flex shrink-0 items-center gap-2 rounded-full border border-[#FBF5E9]/70 bg-[#FBF5E9] px-4 py-2 text-sm font-semibold text-[#7A1F2B] shadow-[0_4px_14px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-0.5 hover:bg-white md:px-5 md:text-base"
          >
            <Phone className="h-3.5 w-3.5" />
            Call Now
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <div className="relative overflow-hidden border-b-2 border-[#E8A317] bg-gradient-to-r from-[#5A1220] via-[#7A1F2B] to-[#5A1220]">
        <div className="pointer-events-none absolute -left-24 top-0 h-40 w-72 rounded-full bg-[#E8A317]/10 blur-3xl" />
        <div className="pointer-events-none absolute right-[22%] -top-24 h-44 w-64 rounded-full bg-[#FFD98A]/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1450px] px-4 md:px-8">
          <div className="flex min-h-[82px] items-center justify-between gap-4 md:min-h-[102px]">
            {/* Brand */}
            <Link
              to="/"
              onClick={closeMenu}
              className="group flex min-w-0 items-center gap-3 md:gap-4"
            >
              <div className="relative shrink-0">
                <div className="absolute -inset-[3px] rounded-[20px] bg-gradient-to-br from-[#FFD98A] via-[#E8A317] to-[#B87408]" />
                <div className="relative rounded-[17px] border border-[#FBF5E9]/40 bg-[#FBF5E9] p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
                  <img
                    src={logo}
                    alt={`${business_name} Logo`}
                    className="h-11 w-11 rounded-xl object-cover md:h-[62px] md:w-[62px]"
                  />
                </div>
              </div>
              <div className="min-w-0">
                <h1 className="hdr-display truncate text-[20px] font-bold leading-tight tracking-[0.01em] text-[#FBF5E9] drop-shadow-sm sm:text-2xl md:text-[28px] lg:text-[32px]">
                  {business_name}
                </h1>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#FFD98A] to-[#E8A317]" />
                  <p className="truncate text-[11px] font-medium uppercase tracking-[0.12em] text-[#F4C45A] sm:text-xs md:text-[13px]">
                    Traditional Wisdom &amp; Guidance
                  </p>
                </div>
                <p className="mt-1 hidden text-xs font-normal text-[#FBF5E9]/85 sm:block md:text-sm">
                  Guided by <span className="font-semibold text-[#FFD98A]">{person_name}</span>
                </p>
              </div>
            </Link>

            {/* Desktop navigation */}
            <nav className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="group relative rounded-xl px-4 py-3 text-[15px] font-medium text-[#FBF5E9] transition-all duration-300 hover:bg-[#FBF5E9]/10 hover:text-[#FFD98A] xl:text-base"
                >
                  {item.name}
                  <span className="absolute bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#FFD98A] to-[#E8A317] transition-all duration-300 group-hover:w-1/2" />
                </Link>
              ))}
              <a
                href={`tel:${phone_number}`}
                className="ml-3 flex items-center gap-2 rounded-full border border-[#FFE09A]/70 bg-gradient-to-r from-[#F4C45A] via-[#E8A317] to-[#D18B0C] px-5 py-3 text-sm font-semibold text-[#2B1A14] shadow-[0_8px_22px_rgba(232,163,23,0.35)] transition duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_10px_28px_rgba(232,163,23,0.5)]"
              >
                <Phone className="h-4 w-4" />
                Book Consultation
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </nav>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E8A317]/60 bg-[#4A0F1A] text-[#FFD98A] shadow-lg transition hover:border-[#E8A317] hover:bg-[#3A0B14] lg:hidden"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="absolute left-0 top-full z-[100] w-full border-b-2 border-[#E8A317] bg-gradient-to-br from-[#3A0B14] via-[#5A1220] to-[#7A1F2B] shadow-[0_20px_40px_rgba(0,0,0,0.5)] lg:hidden">
          <div className="mx-auto max-w-[1450px] px-5 py-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F4C45A]">Discover</p>
                <h2 className="hdr-display mt-1 text-2xl font-bold text-[#FBF5E9]">Explore Our Website</h2>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8A317]/50 bg-[#E8A317]/10">
                <Compass className="h-6 w-6 text-[#FFD98A]" />
              </span>
            </div>
            <nav className="space-y-2">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={closeMenu}
                  className="flex items-center justify-between rounded-xl border border-[#FBF5E9]/15 bg-[#FBF5E9]/[0.07] px-4 py-4 transition hover:border-[#E8A317]/70 hover:bg-[#E8A317]/10"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8A317]/40 bg-[#E8A317]/15 text-sm font-semibold text-[#FFD98A]">
                      0{index + 1}
                    </span>
                    <span className="text-base font-medium text-[#FBF5E9]">{item.name}</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#F4C45A]" />
                </Link>
              ))}
            </nav>
            <a
              href={`tel:${phone_number}`}
              className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl border border-[#FFE09A]/70 bg-gradient-to-r from-[#F4C45A] via-[#E8A317] to-[#D18B0C] py-4 text-base font-semibold text-[#2B1A14] shadow-lg transition hover:brightness-110"
            >
              <Phone className="h-5 w-5" />
              Call For Consultation
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#E8A317]/30 bg-[#2E0810]/60 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8A317]/20">
                <Sun className="h-5 w-5 text-[#FFD98A]" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-base font-medium text-[#FBF5E9]">{person_name}</p>
                <p className="text-sm font-normal text-[#FBF5E9]/70">Traditional Spiritual Guidance</p>
              </div>
            </div>
          </div>
        </div>
      )}

     
      
      
      
    </header>
  );
};

export default Header;


export const BodyTranslate = () => {
  return createPortal(
    <div
      style={{
        position: 'fixed',
        top: '16px',
        right: '24px',
        zIndex: 99999,
      }}
    >
      <GTranslateDropdown
        align="end"
        enableSearch={false}
        showGoogleDisclaimer={false}
        showGenerousBranding={false}
        
        // 1. Customize Flag & Text Format in Menu
        flagShape="circle"       // 'rounded' | 'circle' | 'square' | 'none'
        flagSize="sm"            // 'sm' | 'md' | 'lg'
        labelFormat="%n (%N)"    // %n = English name, %N = Native name, %f = Flag

        // 2. Customize Dropdown Menu Box Container
        menuProps={{
          style: {
            backgroundColor: '#FBF5E9',
            border: '1px solid #EBDDC3',
            borderRadius: '14px',
            boxShadow: '0 10px 25px -5px rgba(58, 11, 20, 0.35)',
            padding: '6px',
            minWidth: '180px',
            maxHeight: '260px',
            marginTop: '8px',
          },
        }}

        // 3. Customize Each Language Item inside the Menu
        itemProps={{
          style: {
            borderRadius: '8px',
            padding: '8px 12px',
            fontSize: '14px',
            fontWeight: 500,
            color: '#2B1A14',
          },
        }}

        trigger={(current) => {
    {console.log('Current language:', current)}
    
     
    function flags  (){
      if(current.code==="en"){
        return <span className="fi fi-us"></span>
      }else if(current.code==="fr"){
        return <span className="fi fi-fr"></span>
      }else if(current.code==="nl"){
        return <span className="fi fi-nl"></span>
      }else if(current.code==="es"){
        return <span className="fi fi-es"></span>
      }else if(current.code==="hi"){
        return <span className="fi fi-in"></span>
      } 


    }
      

         return (
  <button
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 14px',
      backgroundColor: '#FBF5E9',
      border: '1px solid #E8A317',
      borderRadius: '9999px',
      boxShadow: '0 4px 10px rgba(58, 11, 20, 0.3)',
      cursor: 'pointer',
      fontWeight: 600,
      fontSize: '14px',
      color: '#4A0F1A',
    }}
  >
    {flags()}
      
     
     
     
     
    
    
    <span>{current.nativeName || current.name}</span>
    
  </button>
)}}

      />
    </div>,
    document.body
  );
};