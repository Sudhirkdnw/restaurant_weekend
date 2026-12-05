import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import ReservationSection from "../components/ReservationSection";
import LocationSection from "../components/LocationSection";

export default function ReservePage() {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <motion.main
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="pt-[68px]"
    >
      <div className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-[#D4AF37] hover:underline"
        >
          <ArrowLeft size={14} />
          <span>Back to Full Experience</span>
        </Link>
      </div>
      <ReservationSection />
      <LocationSection />
    </motion.main>
  );
}
