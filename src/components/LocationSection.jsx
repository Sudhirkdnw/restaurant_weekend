import { useState } from "react";
import { MapPin, Phone, MessageCircle, Navigation } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantData";
import { Eyebrow, RevealBlock, ImageRevealFrame } from "./RevealText";
import MagneticButton from "./MagneticButton";

export default function LocationSection() {
  const [showMap, setShowMap] = useState(false);

  return (
    <section
      id="visit"
      className="relative border-t border-[#D4AF37]/15 bg-[#0D0C10] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Centered Header (matching House of Brew #visit composition) */}
        <RevealBlock className="mx-auto max-w-[840px] text-center">
          <Eyebrow className="justify-center">Come Visit Us</Eyebrow>
          <h2 className="font-editorial mt-4 text-[44px] sm:text-[64px] lg:text-[78px] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5EFE6]">
            STEP INTO SECTOR 101.{" "}
            <span className="italic font-normal text-[#E8CF87]">
              STAY FOR THE NIGHT.
            </span>
          </h2>
        </RevealBlock>

        {/* Asymmetric 3-Column Bento Grid inspired by House of Brew */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Col 1: Full-Height Portrait Photo */}
          <div className="lg:col-span-4">
            <div className="h-full border border-[#D4AF37]/25 bg-[#121116] p-2">
              <ImageRevealFrame
                src="/images/wine-pour.jpg"
                alt="Red wine poured into crystal glass at The Weekend Wine & More"
                className="h-[380px] lg:h-full min-h-[420px] w-full"
              />
            </div>
          </div>

          {/* Col 2-3 */}
          <div className="flex flex-col gap-5 lg:col-span-8">
            {/* Row 1: Wide Outdoor Photo + Hairline Direct Desk Card */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              <div className="md:col-span-7 border border-[#D4AF37]/25 bg-[#121116] p-2">
                <ImageRevealFrame
                  src="/images/outdoor-patio.jpg"
                  alt="Outdoor courtyard seating at Sector 101 Noida"
                  className="h-[260px] md:h-[290px] w-full"
                />
              </div>

              {/* Hairline Bordered Contact Card */}
              <div className="md:col-span-5 flex flex-col justify-between border border-[#D4AF37]/35 bg-[#111114] p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-editorial text-[20px] italic text-[#D4AF37]">
                      Hospitality Desk
                    </span>
                    <h3 className="font-editorial mt-1 text-[28px] font-semibold uppercase leading-none text-[#F5EFE6]">
                      Direct Line
                    </h3>
                  </div>
                  {/* Custom Minimalist Champagne-Gold Wine Glass SVG */}
                  <svg
                    width="36"
                    height="36"
                    viewBox="0 0 36 36"
                    fill="none"
                    aria-hidden="true"
                    className="text-[#D4AF37]/80"
                  >
                    <path
                      d="M11 6H25L23.2 15.2C22.6 18.2 20.5 20.3 18 20.3C15.5 20.3 13.4 18.2 12.8 15.2L11 6Z"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    />
                    <path
                      d="M18 20.3V30M13 30H23"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    />
                    <path
                      d="M12.5 13.5H23.5"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                  </svg>
                </div>

                <div className="my-5 space-y-3 text-[13.5px] text-[#A89F91]">
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="flex items-center gap-2.5 text-[#F5EFE6] transition-colors hover:text-[#D4AF37]"
                  >
                    <Phone size={15} className="text-[#D4AF37]" />
                    <span className="font-medium tracking-wide">
                      {RESTAURANT_INFO.phoneDisplay}
                    </span>
                  </a>
                  <a
                    href={RESTAURANT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 transition-colors hover:text-emerald-300"
                  >
                    <MessageCircle size={15} className="text-emerald-400" />
                    <span>Message on WhatsApp</span>
                  </a>
                  <p className="pt-1 text-[12px] leading-relaxed text-[#A89F91]">
                    Call ahead to confirm daily operating timings, live music
                    evenings, and rooftop table availability.
                  </p>
                </div>

                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">
                  <span>Rooftop · Outdoor · BYOB</span>
                </div>
              </div>
            </div>

            {/* Row 2: Solid Champagne-Gold Accent Address Card + Cozy Dish/Cocktail Photo */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              {/* Solid Champagne Gold Card (paralleling Reference #722f37 Find Us Here card) */}
              <div className="md:col-span-8 flex flex-col justify-between bg-[#D4AF37] p-6 sm:p-7 text-[#09090B]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-editorial text-[20px] italic font-semibold text-[#09090B]/80">
                      Find Us Here
                    </span>
                    <h3 className="font-editorial mt-1 text-[28px] sm:text-[32px] font-bold uppercase leading-[1.0] text-[#09090B]">
                      Sector 101, Noida
                    </h3>
                  </div>

                  {/* Minimalist Architectural Map Pin SVG */}
                  <svg
                    width="58"
                    height="58"
                    viewBox="0 0 64 64"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 text-[#09090B]/35"
                  >
                    <path
                      d="M8 18L24 12L40 18L56 12V46L40 52L24 46L8 52V18Z"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M24 12V46M40 18V52"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <circle cx="32" cy="28" r="4" fill="#09090B" />
                  </svg>
                </div>

                <p className="mt-4 max-w-[480px] text-[14.5px] font-medium leading-[1.55] text-[#09090B]/90">
                  {RESTAURANT_INFO.address}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    variant="dark"
                    href={RESTAURANT_INFO.mapsHref}
                    external
                  >
                    Get Directions
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => setShowMap((v) => !v)}
                    className="inline-flex h-[44px] cursor-pointer items-center gap-2 border border-[#09090B]/40 px-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#09090B] transition-colors hover:bg-[#09090B] hover:text-[#F5EFE6]"
                  >
                    <Navigation size={14} />
                    <span>{showMap ? "Hide Map" : "Interactive Map"}</span>
                  </button>
                </div>
              </div>

              <div className="md:col-span-4 border border-[#D4AF37]/25 bg-[#121116] p-2">
                <ImageRevealFrame
                  src="/images/cocktail-mixers.jpg"
                  alt="Artisanal amber mixers on black marble counter"
                  className="h-[240px] md:h-full min-h-[240px] w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Google Maps Embed */}
        {showMap && (
          <div className="mt-6 border border-[#D4AF37]/35 bg-[#111114] p-2">
            <div className="flex items-center justify-between px-3 py-2 text-[12px] text-[#A89F91]">
              <span className="flex items-center gap-2 text-[#E8CF87]">
                <MapPin size={14} className="text-[#D4AF37]" />
                <span>Sector 101, Noida, Uttar Pradesh 201304</span>
              </span>
              <a
                href={RESTAURANT_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#D4AF37]"
              >
                Open in Google Maps
              </a>
            </div>
            <iframe
              title="The Weekend Wine & More Sector 101 Noida Map"
              src={RESTAURANT_INFO.mapsEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0 grayscale invert-[0.9] contrast-[1.08]"
            />
          </div>
        )}
      </div>
    </section>
  );
}
