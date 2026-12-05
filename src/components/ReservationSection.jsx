import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, CheckCircle2, Phone, MessageCircle, CalendarDays, Users } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantData";
import { Eyebrow, RevealBlock } from "./RevealText";
import MagneticButton from "./MagneticButton";

const SEATING_OPTIONS = [
  "Rooftop Seating",
  "Outdoor Courtyard Seating",
  "Indoor Lounge",
];

const PREFERRED_WINDOWS = [
  "Early Evening Preference (Demo)",
  "Dinner Preference (Demo)",
  "Late Evening Preference (Demo)",
];

export default function ReservationSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    guests: "4 Guests",
    seating: "Rooftop Seating",
    date: "",
    slot: PREFERRED_WINDOWS[1],
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetDemo = () => {
    setSubmitted(false);
  };

  return (
    <section
      id="reserve"
      className="relative overflow-hidden border-t border-[#D4AF37]/15 bg-[#09090B] py-24 lg:py-32"
    >
      {/* Ambient golden glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/6 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Pitch & Direct Desk */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <RevealBlock>
              <Eyebrow>Save Your Seat</Eyebrow>
              <h2 className="font-editorial mt-4 text-[44px] sm:text-[60px] lg:text-[72px] font-semibold uppercase leading-[0.9] tracking-[-0.02em] text-[#F5EFE6]">
                YOUR TABLE IS{" "}
                <span className="italic font-normal text-[#E8CF87]">WAITING</span>
              </h2>
              <p className="mt-6 max-w-[440px] text-[15px] leading-[1.65] text-[#A89F91]">
                Preview your preferred rooftop or outdoor seating arrangement
                for an evening in Sector 101, Noida.
              </p>

              {/* Mandatory Demo-Only Disclaimer Box */}
              <div className="mt-8 border border-[#D4AF37]/45 bg-[#141216] p-5">
                <div className="flex items-start gap-3">
                  <AlertCircle
                    size={18}
                    className="mt-0.5 shrink-0 text-[#D4AF37]"
                  />
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#E8CF87]">
                      Demo-Only Reservation Interface
                    </p>
                    <p className="mt-1.5 text-[13px] leading-[1.6] text-[#A89F91]">
                      This form is an illustrative UI preview only. Submissions
                      are <strong className="text-[#F5EFE6]">not</strong> sent to a live booking
                      backend or officially confirmed with the restaurant. For
                      real inquiries, please call or message directly below.
                    </p>
                  </div>
                </div>
              </div>
            </RevealBlock>

            {/* Real Direct Contact Channels */}
            <RevealBlock delay={0.14} className="mt-8 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                Direct Restaurant Inquiry
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 border border-[#D4AF37]/40 bg-[#121116] px-4 py-3 text-[13px] font-medium text-[#F5EFE6] transition-colors hover:border-[#D4AF37] hover:text-[#E8CF87]"
                >
                  <Phone size={15} className="text-[#D4AF37]" />
                  <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={RESTAURANT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 border border-emerald-500/40 bg-[#121116] px-4 py-3 text-[13px] font-medium text-[#F5EFE6] transition-colors hover:border-emerald-400 hover:text-emerald-300"
                >
                  <MessageCircle size={15} className="text-emerald-400" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </RevealBlock>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7">
            <RevealBlock delay={0.1}>
              <div className="border border-[#D4AF37]/30 bg-[#111114] p-6 sm:p-10">
                <AnimatePresence mode="wait">
                  {!submitted ? (
                    <motion.form
                      key="reservation-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                    >
                      <div className="flex items-center justify-between gap-3 border-b border-[#D4AF37]/15 pb-4">
                        <span className="font-editorial text-[24px] sm:text-[26px] text-[#F5EFE6]">
                          Table Preference Preview
                        </span>
                        <span className="shrink-0 whitespace-nowrap border border-[#D4AF37]/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">
                          Demo Form
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="res-name"
                            className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A89F91]"
                          >
                            Guest Name *
                          </label>
                          <input
                            id="res-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            value={form.name}
                            onChange={handleChange}
                            placeholder="e.g. Ananya Sharma"
                            className="mt-2 w-full border border-[#D4AF37]/25 bg-[#09090B] px-4 py-3 text-[14px] text-[#F5EFE6] placeholder-[#A89F91]/45 focus:border-[#D4AF37] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="res-phone"
                            className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A89F91]"
                          >
                            Phone Number *
                          </label>
                          <input
                            id="res-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            required
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+91 98XXX XXXXX"
                            className="mt-2 w-full border border-[#D4AF37]/25 bg-[#09090B] px-4 py-3 text-[14px] text-[#F5EFE6] placeholder-[#A89F91]/45 focus:border-[#D4AF37] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="res-guests"
                            className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A89F91]"
                          >
                            Party Size
                          </label>
                          <div className="relative mt-2">
                            <select
                              id="res-guests"
                              name="guests"
                              value={form.guests}
                              onChange={handleChange}
                              className="w-full appearance-none border border-[#D4AF37]/25 bg-[#09090B] px-4 py-3 text-[14px] text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                            >
                              {[
                                "2 Guests",
                                "4 Guests",
                                "6 Guests",
                                "8 Guests",
                                "10+ Group Table",
                              ].map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                            <Users
                              size={15}
                              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#D4AF37]"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="res-date"
                            className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A89F91]"
                          >
                            Preferred Date *
                          </label>
                          <div className="relative mt-2">
                            <input
                              id="res-date"
                              name="date"
                              type="date"
                              required
                              value={form.date}
                              onChange={handleChange}
                              className="w-full border border-[#D4AF37]/25 bg-[#09090B] px-4 py-3 text-[14px] text-[#F5EFE6] [color-scheme:dark] focus:border-[#D4AF37] focus:outline-none"
                            />
                            <CalendarDays
                              size={15}
                              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#D4AF37]/60"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Seating Preference Radio Pills */}
                      <div>
                        <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A89F91]">
                          Seating Atmosphere
                        </span>
                        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                          {SEATING_OPTIONS.map((option) => {
                            const active = form.seating === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() =>
                                  setForm((prev) => ({ ...prev, seating: option }))
                                }
                                className={`cursor-pointer border px-3 py-2.5 text-left text-[12px] tracking-[0.06em] transition-all ${
                                  active
                                    ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#E8CF87]"
                                    : "border-[#D4AF37]/20 bg-[#09090B] text-[#A89F91] hover:border-[#D4AF37]/50"
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="res-slot"
                          className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A89F91]"
                        >
                          Preferred Time Window (Illustrative)
                        </label>
                        <select
                          id="res-slot"
                          name="slot"
                          value={form.slot}
                          onChange={handleChange}
                          className="mt-2 w-full border border-[#D4AF37]/25 bg-[#09090B] px-4 py-3 text-[14px] text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                        >
                          {PREFERRED_WINDOWS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="res-notes"
                          className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A89F91]"
                        >
                          Special Notes (Optional)
                        </label>
                        <textarea
                          id="res-notes"
                          name="notes"
                          rows={3}
                          value={form.notes}
                          onChange={handleChange}
                          placeholder="Live music table view, celebration request, ice bucket setup..."
                          className="mt-2 w-full border border-[#D4AF37]/25 bg-[#09090B] px-4 py-3 text-[14px] text-[#F5EFE6] placeholder-[#A89F91]/45 focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                        <p className="text-[11.5px] text-[#A89F91]">
                          Demo UI only — no reservation is transmitted.
                        </p>
                        <MagneticButton type="submit" variant="gold">
                          Preview Reservation Request
                        </MagneticButton>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="reservation-receipt"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="py-6"
                    >
                      <div className="flex items-center gap-3 text-[#D4AF37]">
                        <CheckCircle2 size={24} />
                        <span className="text-[12px] font-semibold uppercase tracking-[0.2em]">
                          Demo Preview Prepared (Not Submitted)
                        </span>
                      </div>

                      <h3 className="font-editorial mt-4 text-[34px] text-[#F5EFE6]">
                        Thank you, {form.name || "Guest"}.
                      </h3>

                      <p className="mt-2 text-[14px] leading-[1.6] text-[#A89F91]">
                        Because this is a <strong className="text-[#E8CF87]">concept demonstration website</strong> without a live booking backend, your request has <strong className="text-[#F5EFE6]">not</strong> been submitted to The Weekend Wine &amp; More.
                      </p>

                      <div className="mt-6 grid grid-cols-2 gap-4 border border-[#D4AF37]/25 bg-[#09090B] p-5 text-[13px]">
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                            Party &amp; Seating
                          </span>
                          <span className="mt-1 block text-[#F5EFE6]">
                            {form.guests} · {form.seating}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                            Date &amp; Window
                          </span>
                          <span className="mt-1 block text-[#F5EFE6]">
                            {form.date || "Selected Date"} · {form.slot}
                          </span>
                        </div>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <MagneticButton
                          variant="gold"
                          href={RESTAURANT_INFO.phoneHref}
                        >
                          Call {RESTAURANT_INFO.phoneDisplay}
                        </MagneticButton>
                        <button
                          type="button"
                          onClick={resetDemo}
                          className="cursor-pointer border border-[#D4AF37]/30 px-4 py-2.5 text-[12px] uppercase tracking-[0.16em] text-[#A89F91] transition-colors hover:border-[#D4AF37] hover:text-[#F5EFE6]"
                        >
                          Edit Demo Request
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
