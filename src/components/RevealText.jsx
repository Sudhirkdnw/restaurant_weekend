import { motion, useReducedMotion } from "framer-motion";

export function Eyebrow({ children, className = "" }) {
  return (
    <span
      className={`font-editorial inline-flex items-center gap-3 text-[18px] italic tracking-[0.04em] text-[#D4AF37] ${className}`}
    >
      <span className="h-px w-6 bg-[#D4AF37]/60" aria-hidden="true" />
      {children}
    </span>
  );
}

export function RevealBlock({
  children,
  delay = 0,
  className = "",
  y = 18,
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ImageRevealFrame({
  src,
  alt,
  className = "",
  imgClassName = "",
  delay = 0,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { clipPath: "inset(8% 0% 0% 0%)", opacity: 0 }
      }
      whileInView={
        shouldReduceMotion
          ? { opacity: 1 }
          : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
      }
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden bg-[#141317] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] ${imgClassName}`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/55 via-transparent to-transparent"
      />
    </motion.div>
  );
}
