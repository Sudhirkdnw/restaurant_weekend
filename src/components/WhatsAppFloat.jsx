import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantData";

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const docHeight = document.documentElement.scrollHeight;
    const viewHeight = window.innerHeight;
    const distanceFromBottom = docHeight - (latest + viewHeight);

    // Avoid overlapping the Hero bottom bar, Footer legal row, or mobile Reserve CTA
    let overlapsMobileReserve = false;
    if (window.innerWidth < 640) {
      const reserveEl = document.getElementById("reserve");
      if (reserveEl) {
        const rect = reserveEl.getBoundingClientRect();
        overlapsMobileReserve = rect.top < viewHeight - 40 && rect.bottom > viewHeight - 120;
      }
    }

    setVisible(latest > 360 && distanceFromBottom > 340 && !overlapsMobileReserve);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={RESTAURANT_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with The Weekend Wine & More"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          className="fixed left-4 bottom-4 z-40 inline-flex items-center gap-2 border border-[#D4AF37]/50 bg-[#111114]/95 px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5EFE6] shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur-md transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#09090B] sm:left-6 sm:bottom-6"
        >
          <MessageCircle size={15} className="text-emerald-400" />
          <span className="hidden sm:inline">WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
