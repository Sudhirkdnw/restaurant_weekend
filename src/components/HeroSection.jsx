import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Star, MapPin, ArrowDownRight } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantData";
import MagneticButton from "./MagneticButton";

export default function HeroSection() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.25]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#09090B] pt-[68px]"
    >
      {/* Parallax Cinematic Rooftop Backdrop — warm amber candlelit glow preserved */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/images/hero-rooftop.jpg"
          alt="The Weekend Wine & More BYOB rooftop lounge lit by warm amber candles and string lights"
          className="h-full w-full object-cover brightness-[0.62] saturate-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/65 via-[#09090B]/20 to-[#09090B]/92" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(217,119,36,0.18),transparent_64%)]" />
      </motion.div>

      {/* Top Subtle Metadata Line (single uncluttered hairline strip) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.12 }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 pt-5 sm:px-8 lg:px-12"
      >
        <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5EFE6]/85">
          <MapPin size={12} className="text-[#D4AF37]" />
          <span>Sector 101 · Noida · Uttar Pradesh</span>
        </span>

        <span className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] text-[#F5EFE6]/85">
          <Star size={12} className="fill-[#D4AF37] text-[#D4AF37]" />
          <strong className="font-semibold text-[#E8CF87]">
            {RESTAURANT_INFO.googleRating}/5
          </strong>
          <span className="text-[#F5EFE6]/45">·</span>
          <span>{RESTAURANT_INFO.reviewCount} Google Reviews</span>
          <span className="hidden sm:inline text-[#F5EFE6]/45">·</span>
          <span className="hidden sm:inline text-[#F5EFE6]/75">
            {RESTAURANT_INFO.spendingRange}
          </span>
        </span>
      </motion.div>

      {/* Center Monumental Typography */}
      <motion.div
        style={shouldReduceMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 mx-auto my-auto flex w-full max-w-[1440px] flex-col items-center px-4 py-8 text-center sm:px-8 lg:px-12"
      >
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16 }}
          className="font-editorial mb-3 text-[19px] sm:text-[23px] italic tracking-[0.06em] text-[#E8CF87]"
        >
          Rooftop Sanctuary &amp; Open-Air BYOB
        </motion.p>

        <h1 className="font-editorial max-w-[1200px] text-[56px] font-semibold uppercase leading-[0.88] tracking-[-0.025em] text-[#F5EFE6] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-[88px] lg:text-[118px] xl:text-[132px]">
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="block"
          >
            THE WEEKEND
          </motion.span>
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="block italic font-normal text-[#E8CF87]"
          >
            WINE &amp; MORE
          </motion.span>
        </h1>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.42 }}
          className="mt-5 flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.34em] text-[#E8CF87]/90"
        >
          <span className="h-px w-8 bg-[#D4AF37]/60" />
          <span>BYOB · ROOFTOP · LIVE MUSIC</span>
          <span className="h-px w-8 bg-[#D4AF37]/60" />
        </motion.div>
      </motion.div>

      {/* Bottom Split Row (Inspired directly by House of Brew Hero Bottom Row) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.36 }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-5 border-t border-[#F5EFE6]/12 px-4 py-6 sm:px-8 md:flex-row lg:px-12"
      >
        <p className="max-w-[360px] text-center text-[14.5px] leading-[1.55] text-[#F5EFE6]/85 md:text-left">
          Bring your preferred bottle, settle beneath warm amber lanterns, and
          let charcoal-fired plates and live acoustic music carry the night.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => scrollToSection("menu")}
            className="inline-flex cursor-pointer items-center gap-2 text-[12px] font-medium uppercase tracking-[0.2em] text-[#F5EFE6]/85 transition-colors hover:text-[#E8CF87]"
          >
            <span>Explore Menu</span>
            <ArrowDownRight size={14} className="text-[#D4AF37]" />
          </button>
          <MagneticButton variant="gold" onClick={() => scrollToSection("reserve")}>
            Reserve Your Table
          </MagneticButton>
        </div>
      </motion.div>
    </section>
  );
}
