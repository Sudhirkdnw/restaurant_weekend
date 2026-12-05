import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Info, UtensilsCrossed } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS, RESTAURANT_INFO } from "../data/restaurantData";
import { Eyebrow, RevealBlock } from "./RevealText";
import MagneticButton from "./MagneticButton";

export default function MenuSection({ isFullPage = false }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const shouldReduceMotion = useReducedMotion();

  const filteredItems =
    activeCategory === "All"
      ? isFullPage
        ? MENU_ITEMS
        : MENU_ITEMS.slice(0, 6)
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="relative border-t border-[#D4AF37]/15 bg-[#09090B] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Split Header (House of Brew proportion) */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <RevealBlock>
            <Eyebrow>Curated Kitchen</Eyebrow>
            <h2 className="font-editorial mt-4 text-[44px] sm:text-[64px] lg:text-[78px] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5EFE6]">
              FROM OUR{" "}
              <span className="italic font-normal text-[#E8CF87]">KITCHEN</span>
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.1} className="max-w-[380px]">
            <p className="text-[15px] leading-[1.6] text-[#A89F91]">
              Charcoal-kissed tandoor skewers, shareable tapas, and artisanal
              mixers crafted to complement your chosen bottles. Average guest
              spending reported at{" "}
              <span className="text-[#F5EFE6]">{RESTAURANT_INFO.spendingRange}</span>.
            </p>
          </RevealBlock>
        </div>

        {/* Illustrative Demo Menu Notice */}
        <RevealBlock delay={0.12} className="mt-8">
          <div className="inline-flex items-start sm:items-center gap-3 border border-[#D4AF37]/30 bg-[#121116] px-4 py-2.5 text-[12px] text-[#E8CF87]/90">
            <Info size={15} className="mt-0.5 sm:mt-0 shrink-0 text-[#D4AF37]" />
            <span>
              <strong>Illustrative Demo Showcase:</strong> Dishes and tasting
              notes below are curated concept examples only. Official menu
              offerings and pricing are confirmed directly at the venue.
            </span>
          </div>
        </RevealBlock>

        {/* Interactive Category Filter Bar with layoutId pill */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-10 flex flex-wrap gap-2.5 border-b border-[#D4AF37]/15 pb-6"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative cursor-pointer px-4 py-2 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 focus:outline-none ${
                  isActive
                    ? "text-[#09090B]"
                    : "border border-[#D4AF37]/25 text-[#A89F91] hover:border-[#D4AF37]/60 hover:text-[#F5EFE6]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMenuCategory"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="absolute inset-0 z-0 bg-[#D4AF37]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* 3-Column Sharp-Cornered Editorial Dish Grid (Reflows cleanly on mobile) */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-row gap-4 border-b border-[#D4AF37]/15 pb-6 md:flex-col md:gap-0 md:border-b-0 md:pb-0"
              >
                {/* Dish Image (Reference aspect ~1.18:1, sharp 0px corners, hover zoom) */}
                <div className="relative h-[112px] w-[124px] shrink-0 overflow-hidden border border-[#D4AF37]/20 bg-[#141317] md:h-auto md:w-full md:aspect-[4/3]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/60 via-transparent to-transparent" />
                  <span className="hidden md:inline-block absolute top-3 left-3 border border-[#D4AF37]/40 bg-[#09090B]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#E8CF87] backdrop-blur-sm">
                    {item.tag}
                  </span>
                </div>

                {/* Title, Diet Badge, Tasting Notes */}
                <div className="flex flex-1 flex-col justify-center md:mt-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-editorial text-[22px] sm:text-[25px] font-semibold leading-[1.15] text-[#F5EFE6] transition-colors group-hover:text-[#E8CF87]">
                      {item.name}
                    </h3>
                    <span
                      className={`mt-1 shrink-0 border px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] ${
                        item.diet === "Veg"
                          ? "border-emerald-500/40 text-emerald-300"
                          : "border-[#D97724]/50 text-[#F3A661]"
                      }`}
                    >
                      {item.diet}
                    </span>
                  </div>

                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#A89F91]">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Action */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          {!isFullPage ? (
            <MagneticButton to="/menu" variant="gold">
              View All Showcase Dishes
            </MagneticButton>
          ) : (
            <MagneticButton to="/reserve" variant="gold">
              Reserve A Table
            </MagneticButton>
          )}
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex items-center gap-2 border border-[#D4AF37]/25 px-5 py-2.5 text-[12px] uppercase tracking-[0.16em] text-[#A89F91] transition-colors hover:border-[#D4AF37] hover:text-[#F5EFE6]"
          >
            <UtensilsCrossed size={14} className="text-[#D4AF37]" />
            <span>Call {RESTAURANT_INFO.phoneDisplay} for today&apos;s menu</span>
          </a>
        </div>
      </div>
    </section>
  );
}
