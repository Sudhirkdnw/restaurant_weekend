import { Link, useLocation, useNavigate } from "react-router-dom";
import { Phone, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantData";
import MagneticButton from "./MagneticButton";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLink = (sectionId, route = "/") => {
    if (route !== "/" && location.pathname !== route) {
      navigate(route);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 360);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#D4AF37]/25 bg-[#09090B]">
      {/* Bottom Pre-Footer Full-Bleed CTA Banner (House of Brew blueprint) */}
      <div className="relative flex min-h-[460px] items-center justify-center overflow-hidden border-b border-[#D4AF37]/20 px-4 py-20 text-center sm:px-8">
        <img
          src="/images/hero-rooftop.jpg"
          alt="Evening ambiance at The Weekend Wine & More"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover brightness-[0.3]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/55 to-[#09090B]"
        />

        <div className="relative z-10 mx-auto max-w-[780px]">
          <span className="font-editorial text-[20px] italic text-[#E8CF87]">
            Save Your Seat
          </span>
          <h2 className="font-editorial mt-3 text-[44px] sm:text-[64px] lg:text-[78px] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5EFE6]">
            EVENINGS MADE TO{" "}
            <span className="italic font-normal text-[#E8CF87]">LINGER</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[460px] text-[15px] leading-[1.6] text-[#F5EFE6]/80">
            Rooftop seating, outdoor lounge tables, and acoustic nights in
            Sector 101, Noida.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              variant="gold"
              onClick={() => handleLink("reserve", "/reserve")}
            >
              Reserve Your Table
            </MagneticButton>
            <MagneticButton variant="ivory" href={RESTAURANT_INFO.phoneHref}>
              Call {RESTAURANT_INFO.phoneDisplay}
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Main Monumental Footer */}
      <div className="bg-[#110E0C] pt-14 pb-10">
        {/* Row 1: 4 Evenly Spaced Navigation Links */}
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-4 px-4 pb-12 text-center sm:grid-cols-4 sm:px-8 lg:px-12">
          {[
            { label: "Home", id: "hero", route: "/" },
            { label: "Menu", id: "menu", route: "/menu" },
            { label: "Gallery", id: "our-gallery", route: "/" },
            { label: "Reserve", id: "reserve", route: "/reserve" },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLink(item.id, item.route)}
              className="font-editorial cursor-pointer text-[20px] sm:text-[24px] uppercase tracking-[0.14em] text-[#F5EFE6]/85 transition-colors hover:text-[#D4AF37]"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Row 2: Full-Bleed Infinite Outline Wordmark Ticker */}
        <div className="w-full overflow-hidden border-y border-[#D4AF37]/15 py-5">
          <div className="animate-marquee items-center whitespace-nowrap">
            {[0, 1, 2, 3].map((n) => (
              <span
                key={n}
                className="text-outline-gold-strong mx-6 font-sans text-[52px] font-bold uppercase leading-[0.95] tracking-[-0.03em] sm:text-[88px] lg:text-[118px]"
              >
                THE WEEKEND WINE &amp; MORE · BYOB ·
              </span>
            ))}
          </div>
        </div>

        {/* Row 3: Address, Credit + Disclaimer, Contact */}
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 pt-12 pb-10 sm:px-8 md:grid-cols-3 lg:px-12">
          <div>
            <p className="font-editorial text-[19px] italic text-[#D4AF37]">
              Address
            </p>
            <p className="mt-2 max-w-[340px] text-[13px] leading-[1.65] text-[#A89F91]">
              {RESTAURANT_INFO.address}
            </p>
            <a
              href={RESTAURANT_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.16em] text-[#E8CF87] hover:underline"
            >
              <MapPin size={13} />
              <span>Open Google Maps</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="md:text-center">
            <p className="font-editorial text-[20px] italic text-[#E8CF87]">
              Concept website by RS OrangeTech Private Limited.
            </p>
            <p className="mx-auto mt-2.5 max-w-[380px] text-[12px] leading-[1.6] text-[#A89F91]">
              This is a concept demonstration and is not an officially
              affiliated restaurant website. Menu dishes, guest perspectives, and
              reservation controls are illustrative only.
            </p>
          </div>

          <div className="md:text-right">
            <p className="font-editorial text-[19px] italic text-[#D4AF37]">
              Contact &amp; Inquiries
            </p>
            <div className="mt-2 flex flex-col gap-2 text-[13.5px] text-[#F5EFE6] md:items-end">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-2 hover:text-[#D4AF37]"
              >
                <Phone size={14} className="text-[#D4AF37]" />
                <span>{RESTAURANT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={RESTAURANT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#A89F91] hover:text-emerald-300"
              >
                <MessageCircle size={14} className="text-emerald-400" />
                <span>WhatsApp Desk</span>
              </a>
              <p className="text-[12px] text-[#A89F91]">
                Google Rating: {RESTAURANT_INFO.googleRating}/5 ({RESTAURANT_INFO.reviewCount} reviews) · {RESTAURANT_INFO.spendingRange}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Divider & Legal */}
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 border-t border-[#F5EFE6]/15 px-4 pt-6 text-[12px] text-[#A89F91] sm:flex-row sm:px-8 lg:px-12">
          <div className="flex items-center gap-4">
            <Link to="/" className="hover:text-[#D4AF37]">
              Overview
            </Link>
            <span className="text-[#D4AF37]/30">/</span>
            <Link to="/menu" className="hover:text-[#D4AF37]">
              Showcase Menu
            </Link>
            <span className="text-[#D4AF37]/30">/</span>
            <Link to="/reserve" className="hover:text-[#D4AF37]">
              Demo Reservation
            </Link>
          </div>
          <p className="text-center sm:text-right">
            © {CURRENT_YEAR} The Weekend Wine &amp; More | BYOB — Concept Demonstration.
          </p>
        </div>
      </div>
    </footer>
  );
}
