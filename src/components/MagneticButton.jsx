import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Signature Split CTA inspired by the House of Brew reference:
 * Crisp 1px border, dual-panel text + square arrow cap, sweeping fill on hover,
 * rotating ↗ -> → indicator, and subtle magnetic cursor attraction.
 */
export default function MagneticButton({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "gold", // "gold" | "dark" | "ivory"
  className = "",
  external = false,
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const styles = {
    gold: {
      wrapper:
        "border-[#D4AF37]/80 text-[#F5EFE6] hover:text-[#09090B]",
      fill: "bg-[#D4AF37]",
      divider: "border-[#D4AF37]/60",
    },
    dark: {
      wrapper:
        "border-[#09090B]/40 text-[#09090B] hover:text-[#F5EFE6]",
      fill: "bg-[#09090B]",
      divider: "border-[#09090B]/30",
    },
    ivory: {
      wrapper:
        "border-[#F5EFE6]/70 text-[#F5EFE6] hover:text-[#09090B]",
      fill: "bg-[#F5EFE6]",
      divider: "border-[#F5EFE6]/45",
    },
  }[variant];

  const inner = (
    <motion.span
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={shouldReduceMotion ? undefined : { x: springX, y: springY }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      className={`group relative inline-flex h-[44px] items-stretch overflow-hidden rounded-[2px] border text-[13px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${styles.wrapper} ${className}`}
    >
      {/* Sweeping fill background */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 ${styles.fill}`}
      />

      {/* Label slot */}
      <span className="relative z-10 flex items-center px-5 whitespace-nowrap">
        {children}
      </span>

      {/* Square arrow cap */}
      <span
        className={`relative z-10 flex w-[44px] items-center justify-center border-l transition-colors duration-300 ${styles.divider}`}
      >
        <ArrowUpRight
          size={16}
          strokeWidth={1.75}
          className="transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45"
        />
      </span>
    </motion.span>
  );

  if (to) {
    return (
      <Link to={to} className="inline-block focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]">
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="inline-block focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className="inline-block cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
    >
      {inner}
    </button>
  );
}
