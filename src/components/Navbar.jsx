import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { RESTAURANT_INFO } from "../data/restaurantData";
import MagneticButton from "./MagneticButton";

const NAV_LINKS = [
  { label: "Home", sectionId: "hero", route: "/" },
  { label: "Introduction", sectionId: "about", route: "/" },
  { label: "Rooftop", sectionId: "rooftop", route: "/" },
  { label: "Menu", sectionId: "menu", route: "/menu" },
  { label: "Live Music", sectionId: "live-music", route: "/" },
  { label: "Gallery", sectionId: "our-gallery", route: "/" },
  { label: "Reserve", sectionId: "reserve", route: "/reserve" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 48);
  });

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (item) => {
    setMenuOpen(false);
    if (item.route !== "/" && location.pathname !== item.route && (item.route === "/menu" || item.route === "/reserve")) {
      // Allow smooth anchor jump on home if currently on home, or route navigation from subpages
      if (location.pathname === "/") {
        const target = document.getElementById(item.sectionId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          return;
        }
      }
      navigate(item.route);
      return;
    }

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(item.sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 360);
      return;
    }

    const el = document.getElementById(item.sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[68px] transition-all duration-500 ${
          scrolled || location.pathname !== "/"
            ? "bg-[#09090B]/92 backdrop-blur-md border-b border-[#D4AF37]/20 shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-b from-[#09090B]/75 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* Left Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick({ sectionId: "hero", route: "/" })}
            className="group flex items-baseline gap-2.5 text-left focus:outline-none cursor-pointer"
          >
            <span className="font-editorial text-[22px] sm:text-[24px] font-semibold tracking-[0.04em] text-[#F5EFE6] transition-colors group-hover:text-[#D4AF37]">
              THE WEEKEND
            </span>
            <span className="hidden sm:inline-block border border-[#D4AF37]/50 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#D4AF37]">
              BYOB
            </span>
          </button>

          {/* Right Metadata + Compact Links + Menu Trigger (inspired by reference 68px bar) */}
          <div className="flex items-center gap-6 lg:gap-10">
            <div className="hidden xl:flex items-center gap-8 text-[12px] tracking-[0.12em] uppercase text-[#A89F91]">
              <a
                href={RESTAURANT_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-[#D4AF37]"
              >
                <MapPin size={13} className="text-[#D4AF37]" />
                <span>Sector 101, Noida</span>
              </a>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="flex items-center gap-2 transition-colors hover:text-[#D4AF37]"
              >
                <Phone size={13} className="text-[#D4AF37]" />
                <span>{RESTAURANT_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Quick desktop navigation pills */}
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
              {[
                { label: "Menu", to: "/menu", sectionId: "menu" },
                { label: "Gallery", to: "/", sectionId: "our-gallery" },
                { label: "Reserve", to: "/reserve", sectionId: "reserve" },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick({ sectionId: link.sectionId, route: link.to })}
                  className="relative cursor-pointer text-[12px] font-medium uppercase tracking-[0.18em] text-[#F5EFE6]/85 transition-colors hover:text-[#D4AF37]"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* 36x36 Hamburger Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#D4AF37]/45 bg-[#09090B]/40 text-[#F5EFE6] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#09090B]"
            >
              <Menu size={18} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Nav Overlay (House of Brew inspired, nocturnal luxury palette) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#09090B] px-5 py-6 sm:px-10 lg:px-12"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
          >
            {/* Subtle ambient gold glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.10),transparent_60%)]"
            />

            {/* Top bar inside overlay */}
            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between">
              <div className="flex items-baseline gap-2.5">
                <span className="font-editorial text-[22px] sm:text-[24px] font-semibold tracking-[0.04em] text-[#F5EFE6]">
                  THE WEEKEND
                </span>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                  Wine &amp; More · BYOB
                </span>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D4AF37]/50 text-[#F5EFE6] transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#09090B]"
              >
                <X size={20} strokeWidth={1.6} />
              </button>
            </div>

            {/* Centerpiece: Flanking tilted sharp-cornered photos + Giant Rolling Links */}
            <div className="relative z-10 mx-auto my-3 flex w-full max-w-[1440px] items-center justify-center gap-10">
              {/* Left Tilted Photo */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: -40, rotate: -10 }}
                animate={{ opacity: 1, x: 0, rotate: -6 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.6, delay: 0.12 }}
                className="hidden lg:block w-[205px] xl:w-[225px] shrink-0 bg-[#111114] p-1.5"
              >
                <img
                  src="/images/wine-pour.jpg"
                  alt="Red wine pour at The Weekend"
                  className="h-[245px] xl:h-[280px] w-full object-cover"
                />
              </motion.div>

              {/* Center Vertical Nav Stack with duplicate-node rolling hover effect */}
              <nav className="flex flex-col items-center gap-0.5 sm:gap-1">
                {NAV_LINKS.map((item, idx) => (
                  <motion.button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.04 + idx * 0.04 }}
                    className="group relative h-[44px] sm:h-[54px] lg:h-[clamp(44px,6.8vh,66px)] cursor-pointer overflow-hidden px-4 focus:outline-none"
                  >
                    <span className="font-editorial block text-[38px] sm:text-[48px] lg:text-[clamp(40px,6.2vh,62px)] font-semibold uppercase leading-[1.08] tracking-[-0.02em] text-[#F5EFE6] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-editorial block text-[38px] sm:text-[48px] lg:text-[clamp(40px,6.2vh,62px)] font-semibold italic uppercase leading-[1.08] tracking-[-0.02em] text-[#D4AF37] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                    >
                      {item.label}
                    </span>
                  </motion.button>
                ))}
              </nav>

              {/* Right Tilted Photo */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: 40, rotate: 10 }}
                animate={{ opacity: 1, x: 0, rotate: 6 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="hidden lg:block w-[205px] xl:w-[225px] shrink-0 bg-[#111114] p-1.5"
              >
                <img
                  src="/images/rooftop-terrace.jpg"
                  alt="Candlelit rooftop seating at Sector 101 Noida"
                  className="h-[245px] xl:h-[280px] w-full object-cover"
                />
              </motion.div>
            </div>

            {/* Bottom Utility Bar */}
            <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-4 border-t border-[#D4AF37]/20 pt-4 md:grid-cols-3 md:items-center">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#D4AF37]">
                  Location
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-[#A89F91]">
                  {RESTAURANT_INFO.address}
                </p>
              </div>

              <div className="flex md:justify-center">
                <MagneticButton
                  variant="gold"
                  onClick={() => handleNavClick({ sectionId: "reserve", route: "/reserve" })}
                >
                  Reserve Your Table
                </MagneticButton>
              </div>

              <div className="md:text-right">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#D4AF37]">
                  Direct Desk &amp; Rating
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#F5EFE6] md:justify-end">
                  <a href={RESTAURANT_INFO.phoneHref} className="hover:text-[#D4AF37]">
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                  <span className="text-[#A89F91]">·</span>
                  <span className="text-[#A89F91]">
                    {RESTAURANT_INFO.googleRating} ★ ({RESTAURANT_INFO.reviewCount} Reviews)
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
