"use client";

import { motion } from "framer-motion";
import { Truck, Package } from "lucide-react";
import Image from "next/image"; // Adjust this import to your actual HomeImage location.

const benefits = [
  {
    number: "01",
    title: "Reliable Logistics",
    description:
      "Dependable logistics support designed to keep your business moving.",
  },
  {
    number: "02",
    title: "Flexible Storage",
    description:
      "Practical warehouse and inventory solutions for changing business needs.",
  },
  {
    number: "03",
    title: "Freight Solutions",
    description:
      "Freight forwarding and transport coordination for your supply chain.",
  },
  {
    number: "04",
    title: "Efficient Handling",
    description:
      "Container unpacking, distribution and careful goods handling.",
  },
  {
    number: "05",
    title: "Business Focus",
    description:
      "A service-focused approach that supports your business as it grows.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-pat"
      className="relative overflow-hidden bg-white px-5 pb-24 pt-10 text-[#101820] sm:px-6 lg:pb-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* SECTION INTRO */}
        <div className="grid items-end gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-black uppercase tracking-[0.22em] text-[#17B1E7]">
              WHY CHOOSE PAT EXPRESS
            </span>

            <h2 className="mt-4 max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Moving Your Business
              <span className="block text-[#17B1E7]">Forward, Together.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-lg text-sm leading-8 text-slate-500 md:ml-auto"
          >
            From the warehouse to the final destination, PAT Express delivers
            practical logistics support that helps your business stay connected,
            organised and ready to grow.
          </motion.p>
        </div>

        {/* CONTAINER ANIMATION AREA */}
        <div className="relative mt-10 min-h-[390px] sm:mt-12 sm:min-h-[490px] lg:min-h-[540px]">
          {/* SOFT BLUE GLOW */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute left-1/2 top-[48%] h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#17B1E7]/10 blur-[90px] sm:h-[450px] sm:w-[450px]"
          />

          {/* CRANE HOOK */}
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="absolute left-1/2 top-0 z-30 flex -translate-x-1/2 flex-col items-center"
          >
            <div className="h-3 w-3 rounded-full bg-[#101820]" />
            <div className="h-8 w-[2px] bg-[#687985]" />
            <div className="h-5 w-5 rounded-full border-[4px] border-[#17B1E7] bg-white" />
          </motion.div>

          {/* SUSPENSION CABLES */}
          <svg
            className="pointer-events-none absolute left-1/2 top-4 z-10 h-[165px] w-[90%] -translate-x-1/2 sm:h-[205px] lg:h-[225px]"
            viewBox="0 0 900 250"
            fill="none"
            preserveAspectRatio="none"
          >
            {["M450 0 L100 220", "M450 0 L800 220"].map((path, index) => (
              <motion.path
                key={path}
                d={path}
                stroke="#687985"
                strokeWidth={1.7}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.3,
                  delay: index * 0.12,
                  ease: "easeOut",
                }}
              />
            ))}
          </svg>

          {/* SHIPPING CONTAINER */}
          <motion.div
            initial={{
              y: -180,
              opacity: 0,
              rotate: -3,
            }}
            whileInView={{
              y: 0,
              opacity: 1,
              rotate: 0,
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 1.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-1/2 top-[65px] z-20 w-[108%] max-w-[900px] -translate-x-1/2 sm:top-[85px] sm:w-full lg:top-[70px]"
          >
            <motion.div
              animate={{
                y: [0, -8, 0, 6, 0],
                rotate: [0, 0.3, 0, -0.3, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.7,
              }}
            >
              <Image
                src="/images/pat-suspended-container.png"
                alt="Shipping container suspended by crane"
                width={1200}
                height={600}
                priority
                className="h-auto w-full object-contain drop-shadow-[0_25px_30px_rgba(0,0,0,0.18)]"
              />
            </motion.div>
          </motion.div>

          {/* LEFT FLOATING INFORMATION */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.5 }}
            animate={{ y: [0, -7, 0] }}
            className="absolute left-0 top-[48%] z-30 hidden rounded-xl border border-slate-100 bg-white p-4 shadow-lg md:block"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#17B1E7]/10 text-[#17B1E7]">
                <Truck size={21} />
              </div>
              <div>
                <p className="text-xs font-black">Freight Solutions</p>
                <p className="mt-1 text-[10px] text-slate-400">
                  Moving with confidence
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT FLOATING INFORMATION */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.65 }}
            animate={{ y: [0, 7, 0] }}
            className="absolute right-0 top-[48%] z-30 hidden rounded-xl border border-slate-100 bg-white p-4 shadow-lg md:block"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD600]/20 text-black">
                <Package size={21} />
              </div>
              <div>
                <p className="text-xs font-black">Smart Warehousing</p>
                <p className="mt-1 text-[10px] text-slate-400">
                  Organised operations
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* NUMBERED INFORMATION POINTS */}
        <div className="relative mt-5 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              className="group"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="text-3xl font-black text-[#17B1E7]/30 transition-colors duration-300 group-hover:text-[#17B1E7]">
                  {item.number}
                </span>
                <div className="h-[2px] flex-1 bg-slate-100 transition-colors duration-300 group-hover:bg-[#17B1E7]/40" />
              </div>

              <h3 className="text-lg font-black text-[#101820] transition-colors duration-300 group-hover:text-[#17B1E7]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
