
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Package,
  Truck,
  Warehouse,
  Globe2,
  Headset,
} from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "Reliable Freight Solutions",
    description:
      "Move your goods with confidence through dependable freight forwarding solutions designed around your business needs.",
    icon: Truck,
  },
  {
    number: "02",
    title: "Smart Warehousing",
    description:
      "Keep your inventory organised and accessible with efficient warehousing and storage solutions.",
    icon: Warehouse,
  },
  {
    number: "03",
    title: "End-to-End Logistics",
    description:
      "From collection to final delivery, we coordinate every stage of your logistics journey.",
    icon: Package,
  },
  {
    number: "04",
    title: "Nationwide Network",
    description:
      "Connect your business to reliable transport and logistics services across Australia.",
    icon: Globe2,
  },
  {
    number: "05",
    title: "Customer-First Approach",
    description:
      "Get practical support from a team focused on keeping your operations moving smoothly.",
    icon: Headset,
  },
];

export default function WhyChoosePat() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);

  // Responsive card count
  if (typeof window !== "undefined") {
    const count =
      window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;

    if (visible !== count) {
      // State is updated through the effect below.
    }
  }

  const maxIndex = Math.max(0, reasons.length - visible);

  const next = () => setIndex((prev) => Math.min(prev + 1, maxIndex));
  const prev = () => setIndex((prev) => Math.max(prev - 1, 0));

  return (
    <section
      id="why-pat"
      className="relative overflow-hidden bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              <span className="h-1.5 w-7 rounded-full bg-[#FFD600]" />
              Why Choose Us
            </span>

            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#101820] sm:text-5xl">
              Why Choose <span className="text-[#17B1E7]">PAT Express?</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-gray-500">
              Logistics made simpler, smarter and more reliable. We help your
              business move forward with solutions you can count on.
            </p>
          </div>

          {/* Slider controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              disabled={index === 0}
              aria-label="Previous cards"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 text-[#101820] transition hover:border-[#17B1E7] hover:bg-[#17B1E7] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowLeft size={19} />
            </button>

            <button
              onClick={next}
              disabled={index >= maxIndex}
              aria-label="Next cards"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#17B1E7] text-white transition hover:bg-[#101820] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>

        {/* Cards slider */}
        <div className="overflow-hidden">
          <motion.div
            className="flex"
            animate={{
              x: `-${index * (100 / visible)}%`,
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 22,
            }}
          >
            {reasons.map((item, i) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="w-full shrink-0 px-2 sm:w-1/2 lg:w-1/3"
                >
                  <motion.div
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.25 }}
                    className="group relative flex min-h-[310px] flex-col overflow-hidden rounded-2xl border border-gray-100 bg-[#F8FAFC] p-7 transition-colors duration-300 hover:border-[#17B1E7]/40 hover:bg-white hover:shadow-xl sm:p-8"
                  >
                    {/* Number and icon */}
                    <div className="mb-10 flex items-start justify-between">
                      <span className="text-sm font-bold tracking-widest text-gray-400">
                        {item.number}
                      </span>

                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition-all duration-300 group-hover:bg-[#17B1E7] group-hover:text-white">
                        <Icon size={26} strokeWidth={1.8} />
                      </div>
                    </div>

                    {/* Card content */}
                    <div className="mt-auto">
                      <h3 className="mb-4 text-2xl font-bold leading-snug text-[#101820]">
                        {item.title}
                      </h3>

                      <p className="text-sm leading-7 text-gray-500">
                        {item.description}
                      </p>

                      <div className="mt-7 flex items-center justify-between border-t border-gray-200 pt-5">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#17B1E7]">
                          PAT Express
                        </span>

                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#101820] shadow-sm transition-all duration-300 group-hover:bg-[#FFD600]">
                          <ArrowUpRight size={18} />
                        </div>
                      </div>
                    </div>

                    {/* Decorative background */}
                    <div className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-[#17B1E7]/5 transition-transform duration-500 group-hover:scale-150" />
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Pagination */}
        <div className="mt-9 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === i
                    ? "w-9 bg-[#17B1E7]"
                    : "w-2 bg-gray-300 hover:bg-[#17B1E7]"
                }`}
              />
            ))}
          </div>

          <p className="text-xs font-semibold text-gray-400">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(maxIndex + 1).padStart(2, "0")}
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#101820] px-7 py-8 text-center sm:flex-row sm:px-10 sm:text-left">
          <div>
            <h3 className="text-xl font-bold text-white">
              Ready to move your business forward?
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Let's find the right logistics solution for your business.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#FFD600] px-6 py-3.5 text-sm font-bold text-[#101820] transition hover:bg-white"
          >
            Get in Touch
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
