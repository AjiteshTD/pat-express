
"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  MessageCircle,
  ClipboardList,
  Truck,
  PackageCheck,
} from "lucide-react";

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We start by understanding your business, freight requirements and delivery expectations.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We develop a practical logistics plan tailored to your timelines and business needs.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Coordinate",
    description:
      "Our team coordinates freight, warehousing and transportation to keep everything moving.",
    icon: Truck,
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We work towards a smooth final delivery, keeping your supply chain connected.",
    icon: PackageCheck,
  },
];

export default function HowWeWork() {
  const journeyRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start 65%", "end 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    mass: 0.5,
  });

  const truckPosition = useTransform(
    smoothProgress,
    [0, 1],
    ["2%", "94%"]
  );

  return (
    <section className="relative overflow-hidden bg-white px-5 py-24 text-[#101820] sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">

        {/* HEADING */}
        <div className="mb-20 grid gap-8 lg:grid-cols-2 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-black uppercase tracking-[0.22em] text-[#17B1E7]">
              How We Work
            </span>

            <h2 className="mt-6 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[54px]">
              A better way to move
              <span className="block whitespace-nowrap text-[#17B1E7]">
                business forward.
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-lg text-sm leading-8 text-[#687780] lg:justify-self-end lg:pb-2 sm:text-base"
          >
            From the first conversation to the final delivery, we bring
            planning, coordination and practical logistics support together
            in one streamlined process.
          </motion.p>
        </div>

        {/* JOURNEY */}
        <div ref={journeyRef} className="relative">

          {/* ROUTE LINE */}
          <div className="absolute left-0 right-0 top-[43px] hidden h-[3px] rounded-full bg-[#DCE5EA] lg:block">
            <motion.div
              style={{ scaleX: smoothProgress }}
              className="h-full origin-left rounded-full bg-[#17B1E7]"
            />
          </div>

          {/* MOVING TRUCK */}
          <motion.div
            style={{ left: truckPosition }}
            className="pointer-events-none absolute top-[-20px] z-0 hidden -translate-x-1/2 lg:block"
          >
            <Image
              src="/images/trucks.png"
              alt="PAT Express logistics truck"
              width={225}
              height={65}
              priority
              className="h-[65px] w-[225px] object-contain drop-shadow-[0_8px_8px_rgba(0,0,0,0.15)]"
            />
          </motion.div>

          {/* PROCESS CARDS */}
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {process.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.15,
                  }}
                  className="group relative"
                >
                  {/* STEP MARKER */}
                  <div className="relative z-10 mb-10 flex h-[86px] w-[86px] items-center justify-center rounded-full border border-[#DCE5EA] bg-white shadow-[0_5px_20px_rgba(16,24,32,0.05)] transition-all duration-500 group-hover:border-[#17B1E7] group-hover:bg-[#17B1E7] group-hover:shadow-[0_10px_30px_rgba(23,177,231,0.2)]">
                    <Icon
                      size={30}
                      strokeWidth={1.5}
                      className="text-[#17B1E7] transition-colors duration-300 group-hover:text-black"
                    />

                    <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#FDD003] text-[10px] font-black text-black">
                      {item.number}
                    </span>
                  </div>

                  {/* CONTENT */}
                  <div className="relative border-l border-[#DCE5EA] pb-2 pl-6 transition-colors duration-500 group-hover:border-[#17B1E7]">
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
                      0{index + 1} / THE PROCESS
                    </span>

                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#101820] transition-colors duration-300 group-hover:text-[#17B1E7]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#687780]">
                      {item.description}
                    </p>

                    <div className="mt-7 h-[2px] w-10 bg-[#FDD003] transition-all duration-500 group-hover:w-20 group-hover:bg-[#17B1E7]" />
                  </div>

                  {/* BACKGROUND NUMBER */}
                  <span className="pointer-events-none absolute -bottom-8 right-0 select-none text-8xl font-black leading-none text-[#101820]/[0.035]">
                    {item.number}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM STATEMENT */}
        <div className="mt-20 flex flex-col gap-5 border-t border-[#E5EBEF] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-[#687780]">
            One connected process. Practical logistics support.
          </p>

          <span className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#101820]">
            PLAN
            <span className="h-px w-8 bg-[#17B1E7]" />
            COORDINATE
            <span className="h-px w-8 bg-[#17B1E7]" />
            DELIVER
          </span>
        </div>

      </div>
    </section>
  );
}
