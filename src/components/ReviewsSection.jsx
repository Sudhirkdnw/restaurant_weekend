import { Star, Quote } from "lucide-react";
import { GUEST_PERSPECTIVES, RESTAURANT_INFO } from "../data/restaurantData";
import { Eyebrow, RevealBlock } from "./RevealText";

export default function ReviewsSection() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden border-t border-[#D4AF37]/15 bg-[#0D0C10] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Split Header with Verified Google Rating Summary */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <RevealBlock>
            <Eyebrow>Guest Reputation</Eyebrow>
            <h2 className="font-editorial mt-4 text-[44px] sm:text-[64px] lg:text-[78px] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5EFE6]">
              WORDS FROM{" "}
              <span className="italic font-normal text-[#E8CF87]">OUR GUESTS</span>
            </h2>
          </RevealBlock>

          {/* Verified Stats Pill Card */}
          <RevealBlock delay={0.1} className="shrink-0">
            <div className="grid grid-cols-1 items-center gap-5 border border-[#D4AF37]/30 bg-[#121116] px-6 py-4 sm:grid-cols-[auto_1px_auto] sm:gap-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-editorial text-[40px] font-semibold leading-none text-[#E8CF87]">
                    {RESTAURANT_INFO.googleRating}
                  </span>
                  <div className="flex items-center gap-0.5 text-[#D4AF37]">
                    {[...Array(4)].map((_, i) => (
                      <Star key={i} size={15} className="fill-[#D4AF37]" />
                    ))}
                    <Star size={15} className="fill-[#D4AF37]/40" />
                  </div>
                </div>
                <p className="mt-1 whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-[#A89F91]">
                  Google Rating · {RESTAURANT_INFO.reviewCount} Reviews
                </p>
              </div>

              <div className="hidden h-10 w-px bg-[#D4AF37]/25 sm:block" />

              <div>
                <p className="font-editorial whitespace-nowrap text-[24px] font-semibold leading-none text-[#F5EFE6]">
                  {RESTAURANT_INFO.spendingRange}
                </p>
                <p className="mt-1.5 whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-[#A89F91]">
                  Average Reported Spend
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>

        <p className="mt-6 text-[12px] uppercase tracking-[0.16em] text-[#A89F91]">
          Summary reflects {RESTAURANT_INFO.googleRating}/5 across{" "}
          {RESTAURANT_INFO.reviewCount} Google reviews · Cards below are
          illustrative demo perspectives.
        </p>
      </div>

      {/* Infinite Horizontal Marquee of Hairline-Bordered Luxury Cards */}
      <div className="animate-marquee-pause mt-12 w-full overflow-hidden">
        <ul className="animate-marquee-slow items-stretch gap-6 px-4">
          {[...GUEST_PERSPECTIVES, ...GUEST_PERSPECTIVES].map((review, idx) => (
            <li
              key={`${review.id}-${idx}`}
              className="flex w-[320px] sm:w-[440px] shrink-0 list-none flex-col justify-between border border-[#D4AF37]/30 bg-[#121116] p-7 sm:p-8 transition-colors duration-300 hover:border-[#D4AF37]/70"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#D4AF37]">
                    {[...Array(5)].map((_, s) => (
                      <Star
                        key={s}
                        size={14}
                        className={
                          s < review.rating ? "fill-[#D4AF37]" : "text-[#D4AF37]/25"
                        }
                      />
                    ))}
                  </div>
                  <Quote size={20} className="text-[#D4AF37]/40" />
                </div>

                <blockquote className="font-editorial mt-6 text-[24px] sm:text-[28px] font-medium leading-[1.2] text-[#F5EFE6]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 border-t border-[#D4AF37]/15 pt-4">
                <p className="font-editorial text-[20px] font-semibold text-[#E8CF87]">
                  {review.author}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#A89F91]">
                  {review.context}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
