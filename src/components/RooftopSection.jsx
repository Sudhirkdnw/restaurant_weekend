import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Flame, Wine, Trees } from "lucide-react";
import { Eyebrow, RevealBlock, ImageRevealFrame } from "./RevealText";
import MagneticButton from "./MagneticButton";

const SPACES = [
  {
    number: "01",
    title: "Rooftop Seating",
    subtitle: "Elevated Canopy & Lantern Glow",
    description:
      "Open-sky tables framed by warm Edison garlands, charcoal lounge seating, and an intimate atmosphere built for unhurried weekend evenings.",
    image: "/images/rooftop-terrace.jpg",
    alt: "Rooftop seating terrace with warm lanterns and plush dark charcoal chairs",
    icon: Flame,
  },
  {
    number: "02",
    title: "Outdoor Courtyard",
    subtitle: "Breezy Open-Air BYOB Lounge",
    description:
      "Lush greenery, flickering tabletop candlelight, and spacious outdoor seating where your own vintage sits chilled beside sizzling kitchen platters.",
    image: "/images/outdoor-patio.jpg",
    alt: "Outdoor patio dining tables with chilled wine bucket and candlelight",
    icon: Trees,
  },
];

export default function RooftopSection() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxOffset = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      id="rooftop"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#D4AF37]/15 bg-[#0D0C10] py-24 lg:py-32"
    >
      {/* Warm amber ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-[#D97724]/10 blur-[140px]"
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Editorial Split Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#D4AF37]/15 pb-12 lg:flex-row lg:items-end">
          <RevealBlock>
            <Eyebrow>Rooftop &amp; Outdoor Experience</Eyebrow>
            <h2 className="font-editorial mt-4 max-w-[780px] text-[44px] sm:text-[60px] lg:text-[76px] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5EFE6]">
              DESIGNED FOR LONG NIGHTS{" "}
              <span className="italic font-normal text-[#E8CF87]">
                UNDER AMBER LIGHT
              </span>
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.12} className="max-w-[380px]">
            <p className="text-[15px] leading-[1.65] text-[#A89F91]">
              Choose between breezy rooftop seating above the Sector 101 glow or
              intimate outdoor patio tables tailored for groups, dates, and
              relaxed BYOB pours.
            </p>
            <div className="mt-5 flex items-center gap-3 text-[12px] uppercase tracking-[0.18em] text-[#D4AF37]">
              <Wine size={15} />
              <span>Bring Your Own Bottle · Elevated Kitchen Pairings</span>
            </div>
          </RevealBlock>
        </div>

        {/* Asymmetric Dual Architectural Showcase */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {SPACES.map((space, idx) => {
            const Icon = space.icon;
            const isFirst = idx === 0;
            return (
              <div
                key={space.number}
                className={
                  isFirst
                    ? "lg:col-span-6"
                    : "lg:col-span-6 lg:mt-16"
                }
              >
                <motion.div
                  style={
                    !shouldReduceMotion && !isFirst
                      ? { y: parallaxOffset }
                      : undefined
                  }
                  className="group border border-[#D4AF37]/25 bg-[#121116] p-3 sm:p-4 transition-colors duration-500 hover:border-[#D4AF37]/60"
                >
                  <ImageRevealFrame
                    src={space.image}
                    alt={space.alt}
                    delay={idx * 0.12}
                    className="aspect-[4/3] sm:aspect-[16/11] w-full"
                  />

                  <div className="mt-6 flex items-start justify-between gap-4 px-1 pb-2">
                    <div>
                      <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#D4AF37]">
                        <span>{space.number}</span>
                        <span className="h-px w-5 bg-[#D4AF37]/50" />
                        <span>{space.subtitle}</span>
                      </div>
                      <h3 className="font-editorial mt-2 text-[32px] sm:text-[38px] font-semibold uppercase leading-[1.0] text-[#F5EFE6]">
                        {space.title}
                      </h3>
                      <p className="mt-3 max-w-[460px] text-[14px] leading-[1.6] text-[#A89F91]">
                        {space.description}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4AF37]/35 text-[#D4AF37] transition-colors duration-300 group-hover:bg-[#D4AF37] group-hover:text-[#09090B]">
                      <Icon size={18} strokeWidth={1.6} />
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA row */}
        <RevealBlock delay={0.15} className="mt-14 flex flex-wrap items-center justify-between gap-6 border border-[#D4AF37]/20 bg-[#111114]/80 px-6 py-6 sm:px-8">
          <div>
            <p className="font-editorial text-[24px] sm:text-[28px] italic text-[#E8CF87]">
              Prefer Rooftop or Outdoor Patio Seating?
            </p>
            <p className="mt-1 text-[13px] text-[#A89F91]">
              Select your preferred atmosphere in our reservation preview below or call {`093113 94889`}.
            </p>
          </div>
          <MagneticButton
            variant="gold"
            onClick={() => {
              const el = document.getElementById("reserve");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Request Seating
          </MagneticButton>
        </RevealBlock>
      </div>
    </section>
  );
}
