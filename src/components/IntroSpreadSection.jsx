import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { RESTAURANT_INFO } from "../data/restaurantData";
import { Eyebrow, RevealBlock } from "./RevealText";
import MagneticButton from "./MagneticButton";

const SPREAD_CARDS = [
  {
    src: "/images/rooftop-terrace.jpg",
    alt: "Open-air candlelit rooftop seating",
    caption: "Rooftop Seating",
    initialRotate: -7,
    targetX: -480,
    targetY: -150,
    targetRotate: -5,
  },
  {
    src: "/images/wine-pour.jpg",
    alt: "Red wine poured into crystal glass",
    caption: "BYOB Ritual",
    initialRotate: 6,
    targetX: 480,
    targetY: -145,
    targetRotate: 5,
  },
  {
    src: "/images/outdoor-patio.jpg",
    alt: "Outdoor patio dining tables under warm Edison lights",
    caption: "Outdoor Lounge",
    initialRotate: 8,
    targetX: -470,
    targetY: 165,
    targetRotate: 4,
  },
  {
    src: "/images/tandoor-platter.jpg",
    alt: "Charcoal-fired tandoor skewers on dark slate",
    caption: "Charcoal Plates",
    initialRotate: -5,
    targetX: 470,
    targetY: 160,
    targetRotate: -4,
  },
];

function DesktopSpreadStage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Delay copy appearance until cards have moved clear of center
  const textScale = useTransform(scrollYProgress, [0.35, 0.78], [0.88, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.32, 0.7], [0, 1]);

  return (
    <div ref={containerRef} className="relative hidden h-[215vh] w-full lg:block">
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-12 pt-[68px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_54%)]"
        />

        {/* 4 Tilted Photos that spread cleanly into outer corners */}
        {SPREAD_CARDS.map((card, idx) => (
          <SpreadCard
            key={card.caption}
            card={card}
            index={idx}
            scrollYProgress={scrollYProgress}
          />
        ))}

        {/* Centered Editorial Copy Unveiled After Cards Spread Outward */}
        <motion.div
          style={{ scale: textScale, opacity: textOpacity }}
          className="relative z-20 mx-auto max-w-[500px] text-center"
        >
          <Eyebrow className="justify-center">About The Weekend</Eyebrow>
          <h2 className="font-editorial mt-3 text-[54px] xl:text-[62px] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5EFE6]">
            A LITTLE RITUAL BEHIND{" "}
            <span className="italic font-normal text-[#E8CF87]">EVERY POUR</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[430px] text-[15px] leading-[1.6] text-[#A89F91]">
            Tucked into Sector 101, Noida, The Weekend Wine &amp; More pairs the
            unhurried freedom of BYOB hospitality with elevated rooftop and
            outdoor seating, freshly charred kitchen plates, and live acoustic
            evenings.
          </p>

          <div className="mx-auto mt-6 flex max-w-[400px] flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.16em] text-[#D4AF37]">
            <span>{RESTAURANT_INFO.googleRating}★ Rated</span>
            <span className="text-[#D4AF37]/40">·</span>
            <span>{RESTAURANT_INFO.reviewCount} Reviews</span>
            <span className="text-[#D4AF37]/40">·</span>
            <span>{RESTAURANT_INFO.spendingRange}</span>
          </div>

          <div className="mt-7">
            <MagneticButton
              variant="gold"
              onClick={() => {
                const el = document.getElementById("rooftop");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Discover The Space
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function SpreadCard({ card, index, scrollYProgress }) {
  const x = useTransform(scrollYProgress, [0, 0.72], [0, card.targetX]);
  const y = useTransform(scrollYProgress, [0, 0.72], [0, card.targetY]);
  const rotate = useTransform(
    scrollYProgress,
    [0, 0.72],
    [card.initialRotate, card.targetRotate]
  );
  const cardScale = useTransform(scrollYProgress, [0, 0.72], [1, 0.92]);

  return (
    <motion.figure
      style={{ x, y, rotate, scale: cardScale, zIndex: 10 + index }}
      className="pointer-events-none absolute w-[215px] xl:w-[250px] bg-[#121116] p-1.5 shadow-[0_25px_70px_rgba(0,0,0,0.8)]"
    >
      <div className="relative h-[240px] xl:h-[285px] w-full overflow-hidden">
        <img
          src={card.src}
          alt={card.alt}
          loading="lazy"
          className="h-full w-full object-cover brightness-[0.88]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/75 via-transparent to-transparent" />
        <figcaption className="absolute bottom-2.5 left-3 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#E8CF87]">
          {card.caption}
        </figcaption>
      </div>
    </motion.figure>
  );
}

export default function IntroSpreadSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative bg-[#09090B] border-t border-[#F5EFE6]/10"
    >
      {!shouldReduceMotion && <DesktopSpreadStage />}

      {/* Mobile / Tablet / Reduced-motion Layout */}
      <div
        className={`${
          shouldReduceMotion ? "block" : "block lg:hidden"
        } mx-auto max-w-[1440px] px-4 py-20 sm:px-8`}
      >
        <RevealBlock className="mx-auto max-w-[600px] text-center">
          <Eyebrow className="justify-center">About The Weekend</Eyebrow>
          <h2 className="font-editorial mt-4 text-[44px] sm:text-[56px] font-semibold uppercase leading-[0.92] tracking-[-0.02em] text-[#F5EFE6]">
            A LITTLE RITUAL BEHIND{" "}
            <span className="italic font-normal text-[#E8CF87]">EVERY POUR</span>
          </h2>
          <p className="mt-5 text-[15px] leading-[1.65] text-[#A89F91]">
            Tucked into Sector 101, Noida, The Weekend Wine &amp; More pairs the
            unhurried freedom of BYOB hospitality with elevated rooftop and
            outdoor seating, freshly charred kitchen plates, and live acoustic
            evenings.
          </p>
        </RevealBlock>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6">
          {SPREAD_CARDS.map((card, i) => (
            <RevealBlock key={card.caption} delay={i * 0.06}>
              <div className="bg-[#121116] p-1.5">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={card.src}
                    alt={card.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-2.5 text-[10px] uppercase tracking-[0.18em] text-[#E8CF87]">
                    {card.caption}
                  </span>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
