
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Globe2,
  Package,
  Ship,
} from "lucide-react";

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-[#101820]">
      {/* HERO SECTION */}
      <section className="relative min-h-[580px] overflow-hidden lg:min-h-[620px]">

        {/* BACKGROUND IMAGE */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/herobanner.jpeg')",
          }}
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/70" />

        {/* HERO CONTENT */}
        <div className="relative mx-auto grid min-h-[580px] max-w-[1440px] items-center px-6 py-12 lg:min-h-[620px] lg:grid-cols-[0.85fr_1.15fr] lg:px-12 lg:py-12">

          {/* LEFT CONTENT */}
          <motion.div
            className="relative z-20 max-w-[560px] text-white"
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#FFD600]" />

              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
                Your trusted 3PL logistics partner in Australia
              </span>
            </div>

            <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[68px]">
              Wherever your
              <br />
              cargo needs
              <br />

              <span className="relative inline-block text-[#17B1E7]">
                to go.
                <span className="absolute -bottom-2 left-0 h-[5px] w-full rounded-full bg-[#FFD600]" />
              </span>
            </h1>

            <p className="mt-8 max-w-[460px] text-base leading-8 text-white/75 sm:text-lg">
              From freight forwarding to complete logistics solutions, we
              deliver smarter, safer and more reliable supply chain services to
              keep your business moving.
            </p>

            {/* BUTTONS */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FDD003] px-7 py-4 text-sm font-bold text-black transition-all duration-300 hover:bg-[#20B0E7] hover:text-black"
              >
                Get a Quote

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/services"
                className="group inline-flex items-center gap-3 rounded-xl border border-white/30 px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-[#FFD600] hover:text-[#FFD600]"
              >
                Explore Services

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>

            {/* TRUST POINTS */}
            <div className="mt-12 flex flex-wrap gap-8 border-t border-white/20 pt-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#17B1E7]/15 text-[#17B1E7]">
                  <Globe2 size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    Global Reach
                  </p>
                  <p className="mt-1 text-xs text-white/55">
                    Connected worldwide
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFD600]/15 text-[#FFD600]">
                  <Package size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    End-to-End
                  </p>
                  <p className="mt-1 text-xs text-white/55">
                    Complete logistics
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE - ANIMATED CONTAINER */}
          <div className="relative mt-10 flex min-h-[340px] items-center justify-center sm:min-h-[430px] lg:mt-0 lg:min-h-[540px]">

            {/* DECORATIVE YELLOW RING */}
            <motion.div
              className="absolute right-[8%] top-[12%] h-[280px] w-[280px] rounded-full border border-[#FFD600]/30 sm:h-[380px] sm:w-[380px] lg:h-[460px] lg:w-[460px]"
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* DECORATIVE DOTS */}
            <div className="absolute right-[12%] top-[18%] h-3 w-3 rounded-full bg-[#FFD600] shadow-[0_0_20px_#FFD600]" />

            <div className="absolute bottom-[15%] left-[12%] h-2 w-2 rounded-full bg-[#17B1E7] shadow-[0_0_20px_#17B1E7]" />

            {/* GLOBAL NETWORK CARD */}
            <motion.div
              className="absolute left-[2%] top-[10%] z-20 hidden rounded-xl border border-white/20 bg-white/10 p-4 text-white shadow-xl backdrop-blur-xl sm:block"
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.8, duration: 0.7 }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#17B1E7]">
                  <Globe2 size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold">Global Network</p>
                  <p className="text-xs text-white/60">
                    Connecting businesses
                  </p>
                </div>
              </div>
            </motion.div>

            {/* CARGO SECURED CARD */}
            <motion.div
              className="absolute bottom-[8%] right-[2%] z-20 hidden rounded-xl border border-white/20 bg-white/10 p-4 text-white shadow-xl backdrop-blur-xl sm:block"
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 2, duration: 0.7 }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD600] text-black">
                  <Ship size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold">Cargo Secured</p>
                  <p className="text-xs text-white/60">
                    Safe. Smart. Reliable.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* CONTAINER - DROP ANIMATION */}
            <motion.div
              className="relative z-10 -mt-16 w-[118%] max-w-[880px] sm:-mt-20 sm:w-[110%] lg:-mt-39 lg:w-[120%]"
              initial={{
                y: -900,
                opacity: 0,
                rotate: -5,
              }}
              animate={{
                y: 0,
                opacity: 1,
                rotate: 0,
              }}
              transition={{
                y: {
                  type: "spring",
                  stiffness: 45,
                  damping: 11,
                  mass: 1.2,
                  delay: 0.2,
                },
                opacity: {
                  duration: 0.5,
                  delay: 0.2,
                },
                rotate: {
                  duration: 2,
                  ease: "easeOut",
                  delay: 0.2,
                },
              }}
              style={{
                transformOrigin: "50% 8%",
                willChange: "transform",
              }}
            >
              {/* CONTINUOUS FLOATING ANIMATION */}
              <motion.div
                animate={{
                  y: [0, -12, 0, 12, 0],
                  rotate: [0, 0.5, 0, -0.5, 0],
                }}
                transition={{
                  y: {
                    duration: 5,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                  },
                  rotate: {
                    duration: 5,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                  },
                }}
                style={{
                  willChange: "transform",
                }}
              >
                <Image
                  src="/images/pat-suspended-containers.png"
                  alt="Blue shipping container suspended from a crane"
                  width={1672}
                  height={941}
                  priority
                  unoptimized
                  sizes="(max-width: 768px) 110vw, 65vw"
                  className="h-auto w-170 object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.35)]"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

    </main>
  );
}
