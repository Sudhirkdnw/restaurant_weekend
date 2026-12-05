import { motion, useReducedMotion } from "framer-motion";
import { Music2, Mic2, Sparkles } from "lucide-react";
import { Eyebrow, RevealBlock, ImageRevealFrame } from "./RevealText";
import MagneticButton from "./MagneticButton";

const SOUND_BARS = [0.45, 0.9, 0.65, 1, 0.55, 0.85, 0.4, 0.75];

const ACOUSTIC_PILLARS = [
  {
    title: "Unplugged Guitar & Vocals",
    detail:
      "Intimate live acoustic sets woven into the evening ambiance — warm enough to converse over, rich enough to anchor the night.",
  },
  {
    title: "Open-Air Rooftop Resonance",
    detail:
      "Sound calibrated for our Sector 101 rooftop and outdoor courtyard so music drifts naturally across candlelit tables.",
  },
  {
    title: "Illustrative Vibe Preview",
    detail:
      "Concept highlight representing the restaurant's signature live music feature. Exact artist lineups and timings are confirmed via desk inquiry.",
  },
];

export default function LiveMusicSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="live-music"
      className="relative overflow-hidden border-t border-[#D4AF37]/15 bg-[#0D0C10] py-24 lg:py-32"
    >
      {/* Subtle warm candlelit amber radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[480px] w-[480px] rounded-full bg-[#D97724]/10 blur-[150px]"
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Photo + Animated Soundwave Overlay */}
          <div className="lg:col-span-6">
            <div className="relative border border-[#D4AF37]/30 bg-[#121116] p-3 sm:p-4">
              <ImageRevealFrame
                src="/images/live-music.jpg"
                alt="Live acoustic guitar performance under warm amber stage light on the rooftop terrace"
                className="aspect-[4/3] w-full"
              />

              {/* Subtle floating acoustic bar badge */}
              <div className="mt-4 flex items-center justify-between border-t border-[#D4AF37]/15 pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center border border-[#D4AF37]/40 text-[#D4AF37]">
                    <Music2 size={16} />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#E8CF87]">
                      Live Acoustic Sessions
                    </p>
                    <p className="text-[12px] text-[#A89F91]">
                      Signature Feature · Rooftop &amp; Patio
                    </p>
                  </div>
                </div>

                {/* Ambient equalizer animation */}
                <div
                  aria-hidden="true"
                  className="flex h-7 items-end gap-1 px-2"
                >
                  {SOUND_BARS.map((peak, i) => (
                    <motion.span
                      key={i}
                      animate={
                        shouldReduceMotion
                          ? { scaleY: peak }
                          : {
                              scaleY: [0.3, peak, 0.4, peak * 0.85, 0.3],
                            }
                      }
                      transition={{
                        duration: 1.6 + (i % 3) * 0.35,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.12,
                      }}
                      style={{ transformOrigin: "bottom" }}
                      className="h-6 w-[2.5px] bg-[#D4AF37]/80"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative & Concept Highlights */}
          <div className="lg:col-span-6">
            <RevealBlock>
              <Eyebrow>Live Music &amp; Evenings</Eyebrow>
              <h2 className="font-editorial mt-4 text-[44px] sm:text-[60px] lg:text-[72px] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5EFE6]">
                WARM CHORDS,{" "}
                <span className="italic font-normal text-[#E8CF87]">
                  UNHURRIED CONVERSATION
                </span>
              </h2>
              <p className="mt-6 max-w-[540px] text-[15px] leading-[1.65] text-[#A89F91]">
                Beyond the table and glass, live music gives The Weekend its
                heartbeat. Acoustic melodies drift across the terrace as warm
                amber lights settle over Sector 101.
              </p>
            </RevealBlock>

            <div className="mt-9 space-y-5">
              {ACOUSTIC_PILLARS.map((pillar, idx) => (
                <RevealBlock key={pillar.title} delay={0.08 * (idx + 1)}>
                  <div className="border-l-2 border-[#D4AF37]/50 bg-[#121116]/70 px-5 py-4 transition-colors duration-300 hover:border-[#D4AF37]">
                    <div className="flex items-center gap-2.5">
                      {idx === 0 ? (
                        <Mic2 size={14} className="text-[#D4AF37]" />
                      ) : (
                        <Sparkles size={14} className="text-[#D4AF37]" />
                      )}
                      <h3 className="font-editorial text-[22px] font-semibold text-[#F5EFE6]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#A89F91]">
                      {pillar.detail}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>

            <RevealBlock delay={0.28} className="mt-9">
              <MagneticButton
                variant="gold"
                onClick={() => {
                  const el = document.getElementById("reserve");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Inquire About Evening Seating
              </MagneticButton>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
