import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { GALLERY_PHOTOS } from "../data/restaurantData";
import { Eyebrow, RevealBlock } from "./RevealText";

const SCATTER_LAYOUT = [
  { photo: GALLERY_PHOTOS[0], align: "self-start", width: "md:w-[36%] lg:w-[29%]", aspect: "aspect-[16/11]" },
  { photo: GALLERY_PHOTOS[1], align: "self-end", width: "md:w-[32%] lg:w-[25%]", aspect: "aspect-[4/5]" },
  { photo: GALLERY_PHOTOS[4], align: "self-start", width: "md:w-[34%] lg:w-[28%]", aspect: "aspect-[4/3]" },
  { photo: GALLERY_PHOTOS[5], align: "self-end", width: "md:w-[36%] lg:w-[30%]", aspect: "aspect-[16/11]" },
];

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);
  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <section
      id="our-gallery"
      className="relative border-t border-[#D4AF37]/15 bg-[#09090B] pt-24 pb-20 lg:pt-32 lg:pb-28"
    >
      {/* Part A: Sticky Editorial Scatter (House of Brew #our-gallery blueprint) */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="relative">
          {/* Sticky Centered Headline */}
          <div className="pointer-events-none lg:sticky lg:top-28 z-30 mx-auto max-w-[640px] bg-[radial-gradient(ellipse_at_center,rgba(9,9,11,0.88)_38%,transparent_75%)] py-10 text-center">
            <Eyebrow className="justify-center">Inside The Weekend</Eyebrow>
            <h2 className="font-editorial mt-4 text-[42px] sm:text-[58px] lg:text-[68px] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5EFE6]">
              THE KIND OF PLACE YOU{" "}
              <span className="italic font-normal text-[#E8CF87]">
                STAY A LITTLE LONGER
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-[420px] text-[14px] text-[#A89F91]">
              Click any photograph below or in the rolling filmstrip to open the
              full-screen gallery lightbox.
            </p>
          </div>

          {/* Alternating Left/Right Tracks */}
          <div className="relative z-20 mt-8 lg:mt-16 flex flex-col gap-12 lg:gap-20">
            {SCATTER_LAYOUT.map((entry, idx) => {
              const globalIdx = GALLERY_PHOTOS.findIndex((p) => p.id === entry.photo.id);
              return (
                <RevealBlock
                  key={entry.photo.id}
                  delay={0.05}
                  className={`w-full ${entry.width} ${entry.align}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(globalIdx)}
                    aria-label={`Open ${entry.photo.title} in lightbox`}
                    className="group relative block w-full cursor-pointer overflow-hidden border border-[#D4AF37]/25 bg-[#111114] p-2 text-left transition-colors duration-300 hover:border-[#D4AF37]/70 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
                  >
                    <div className={`relative w-full overflow-hidden ${entry.aspect}`}>
                      <img
                        src={entry.photo.src}
                        alt={entry.photo.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent" />
                      <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-[#D4AF37]/40 bg-[#09090B]/70 text-[#E8CF87] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                        <Expand size={15} />
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
                            0{idx + 1} · {entry.photo.category}
                          </span>
                          <span className="font-editorial mt-1 block text-[22px] text-[#F5EFE6]">
                            {entry.photo.title}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </div>

      {/* Part B: Alternating-Height Infinite Horizontal Ticker Strip */}
      <div className="animate-marquee-pause mt-24 w-full overflow-hidden border-y border-[#D4AF37]/15 bg-[#0D0C10] py-10">
        <ul className="animate-marquee items-end gap-6 px-3">
          {[...GALLERY_PHOTOS, ...GALLERY_PHOTOS].map((photo, index) => {
            const realIndex = index % GALLERY_PHOTOS.length;
            const isTall = index % 2 === 0;
            return (
              <li
                key={`${photo.id}-${index}`}
                className="shrink-0 list-none"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(realIndex)}
                  aria-label={`Inspect ${photo.title} in gallery`}
                  className={`group relative block w-[270px] sm:w-[340px] cursor-pointer overflow-hidden border border-[#D4AF37]/25 bg-[#121116] p-1.5 text-left transition-colors hover:border-[#D4AF37] ${
                    isTall ? "h-[350px] sm:h-[430px]" : "h-[260px] sm:h-[320px]"
                  }`}
                >
                  <div className="relative h-full w-full overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#E8CF87]">
                        {photo.category}
                      </span>
                      <Expand
                        size={14}
                        className="text-[#F5EFE6]/70 transition-colors group-hover:text-[#D4AF37]"
                      />
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Interactive Gallery Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.3 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[1040px] flex-col border border-[#D4AF37]/35 bg-[#111114] p-3 sm:p-5"
            >
              {/* Top Lightbox Header */}
              <div className="mb-3 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                    {activePhoto.category} · {lightboxIndex + 1} / {GALLERY_PHOTOS.length}
                  </span>
                  <h3 className="font-editorial text-[24px] sm:text-[28px] text-[#F5EFE6]">
                    {activePhoto.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery lightbox"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#D4AF37]/40 text-[#F5EFE6] transition-colors hover:bg-[#D4AF37] hover:text-[#09090B]"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Main Frame */}
              <div className="relative flex max-h-[70vh] w-full items-center justify-center overflow-hidden bg-[#09090B]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.title}
                    initial={shouldReduceMotion ? false : { opacity: 0.35, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0.35 }}
                    transition={{ duration: 0.35 }}
                    className="max-h-[68vh] w-auto object-contain"
                  />
                </AnimatePresence>
              </div>

              {/* Prev / Next Controls */}
              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex cursor-pointer items-center gap-2 border border-[#D4AF37]/35 px-4 py-2 text-[12px] uppercase tracking-[0.18em] text-[#F5EFE6] transition-colors hover:bg-[#D4AF37] hover:text-[#09090B]"
                >
                  <ChevronLeft size={16} />
                  <span>Previous</span>
                </button>
                <span className="hidden sm:inline text-[12px] text-[#A89F91]">
                  Use arrow keys ← → or Esc to close
                </span>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex cursor-pointer items-center gap-2 border border-[#D4AF37]/35 px-4 py-2 text-[12px] uppercase tracking-[0.18em] text-[#F5EFE6] transition-colors hover:bg-[#D4AF37] hover:text-[#09090B]"
                >
                  <span>Next</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
