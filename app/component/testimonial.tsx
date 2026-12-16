
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star, ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
  {
    name: "Client Name 01",
    company: "Company Name",
    position: "Position / Title",
    quote:
      "Add genuine customer feedback about PAT Express, highlighting reliable logistics and professional service.",
  },
  {
    name: "Client Name 02",
    company: "Company Name",
    position: "Position / Title",
    quote:
      "Replace this with approved feedback about your team's communication, flexibility and commitment.",
  },
  {
    name: "Client Name 03",
    company: "Company Name",
    position: "Position / Title",
    quote:
      "Add genuine feedback describing the value PAT Express brings to the client's logistics requirements.",
  },
  {
    name: "Client Name 04",
    company: "Company Name",
    position: "Position / Title",
    quote:
      "Add another approved customer review about their experience working with PAT Express.",
  },
  {
    name: "Client Name 05",
    company: "Company Name",
    position: "Position / Title",
    quote:
      "Include another genuine review that highlights your service quality and reliability.",
  },
];

export default function TestimonialSlider() {
  const [active, setActive] = useState(0);

  const [direction, setDirection] = useState(1);

  const visibleCount = 3;

  const maxIndex = Math.max(0, testimonials.length - visibleCount);

  const next = () => {
    setDirection(1);
    setActive((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const previous = () => {
    setDirection(-1);
    setActive((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="relative overflow-hidden bg-[#080D14] px-5 py-20 text-white md:py-28">

      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#17B1E7]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 text-center">
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#17B1E7]">
            Client Testimonials
          </span>

          <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            What Our Clients
            <span className="text-[#17B1E7]"> Say About Us.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            Strong relationships are built on trust, consistency and
            delivering on promises. Here&apos;s what our clients have to say
            about working with PAT Express.
          </p>
        </div>

        {/* Three cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

          <AnimatePresence mode="wait" initial={false}>
            {testimonials.slice(active, active + visibleCount).map((item, index) => (
              <motion.article
                key={`${active}-${item.name}`}
                initial={{ opacity: 0, x: direction * 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 25 }}
                transition={{ duration: 0.3, delay: index * 0.06 }}
                className="flex min-h-[340px] flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors hover:border-[#17B1E7]/50 hover:bg-white/[0.07] md:p-8"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex gap-1 text-[#FFD600]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={15} fill="currentColor" />
                    ))}
                  </div>

                  <Quote size={38} className="text-[#17B1E7]/50" />
                </div>

                <p className="flex-1 text-base leading-8 text-gray-300">
                  "{item.quote}"
                </p>

                <div className="mt-8 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#17B1E7]/15 font-bold text-[#17B1E7]">
                      {item.name.charAt(0)}
                    </div>

                    <div>
                      <h3 className="font-bold text-white">{item.name}</h3>
                      <p className="mt-1 text-xs text-gray-400">
                        {item.position}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#17B1E7]">
                        {item.company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>

        </div>

        {/* Controls */}
        <div className="mt-10 flex items-center justify-between">

          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index >= active ? 1 : -1);
                  setActive(index);
                }}
                aria-label={`Show testimonial group ${index + 1}`}
                className={`h-2 rounded-full transition-all ${
                  active === index
                    ? "w-9 bg-[#17B1E7]"
                    : "w-2 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={previous}
              aria-label="Previous testimonials"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition hover:border-[#17B1E7] hover:bg-[#17B1E7]"
            >
              <ArrowLeft size={19} />
            </button>

            <button
              onClick={next}
              aria-label="Next testimonials"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFD600] text-black transition hover:bg-[#17B1E7]"
            >
              <ArrowRight size={19} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
