"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Ship,
  Warehouse,
  Boxes,
  Container,
  Truck,
  Pause,
  Play,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Freight Forwarding",
    subtitle: "Moving your business forward",
    description:
      "Reliable freight forwarding solutions connecting your business with markets across Australia and beyond.",
    image: "/images/service1.webp",
    href: "/services/freight-forwarding-company",
    icon: Ship,
  },
  {
    number: "02",
    title: "Third Party Logistics",
    subtitle: "Simplifying your supply chain",
    description:
      "Flexible third-party logistics, warehousing and distribution solutions designed around your operations.",
    image: "/images/service2.webp",
    href: "/services/third-party-logistics-company",
    icon: Warehouse,
  },
  {
    number: "03",
    title: "Project Logistics Management",
    subtitle: "Complex projects. Simplified.",
    description:
      "Carefully coordinated logistics solutions for specialised cargo, complex movements and project requirements.",
    image: "/images/service3.jpg",
    href: "/services/project-logistics-management-company",
    icon: Boxes,
  },
  {
    number: "04",
    title: "Container Unpacking",
    subtitle: "Efficient cargo handling",
    description:
      "Professional container unpacking and cargo handling services that keep your goods moving efficiently.",
    image: "/images/service4.webp",
    href: "/services/container-unpacking-company",
    icon: Container,
  },
  {
    number: "05",
    title: "Commercial Furniture Installation",
    subtitle: "From delivery to installation",
    description:
      "Coordinated commercial furniture delivery and installation services for workplaces and business environments.",
    image: "/images/service5.webp",
    href: "/services/commercial-furniture-installations-company",
    icon: Truck,
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeService = services[activeIndex];
  const ActiveIcon = activeService.icon;

  // NEXT SLIDE
  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % services.length);
  };

  // PREVIOUS SLIDE
  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  // CALCULATE 3D CARD POSITION
  const getOffset = (index: number) => {
    let offset = index - activeIndex;

    if (offset > services.length / 2) offset -= services.length;
    if (offset < -services.length / 2) offset += services.length;

    return offset;
  };

  // AUTOMATIC SLIDE - EVERY 4 SECONDS
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, 7000);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="services"
      className="relative overflow-hidden px-5 py-24 sm:px-6 lg:py-32 bg-[#F7FAFC]"
    >
      {/* BACKGROUND EFFECTS */}

      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#17B1E7]/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#FFD600]/10 blur-[130px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: "radial-gradient(#101820 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* SECTION HEADER */}

        <div className="mb-12 grid items-end gap-8 md:grid-cols-2 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-black uppercase tracking-[0.24em] text-[#17B1E7]">
                WHAT WE DO
              </span>
            </div>

            <h2 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-[#101820] sm:text-5xl lg:text-6xl">
              Logistics That
              <span className="block text-[#17B1E7]">Keep You Moving.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="md:ml-auto md:max-w-md"
          >
            <p className="text-sm leading-8 text-slate-500">
              Every business has different logistics needs. Explore our services
              and discover practical solutions that help your operations move
              further, faster and smarter.
            </p>
          </motion.div>
        </div>

        {/* 3D CAROUSEL */}

        <div className="relative">
          <div
            className="relative mx-auto flex h-[490px] items-center justify-center overflow-hidden sm:h-[570px] lg:h-[620px]"
            style={{ perspective: "1800px" }}
          >
            {/* CIRCULAR BACKGROUND */}

            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#17B1E7]/10 sm:h-[450px] sm:w-[450px]" />

            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[370px] w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#17B1E7]/10 sm:h-[530px] sm:w-[530px]" />

            {/* SERVICE CARDS */}

            {services.map((service, index) => {
              const offset = getOffset(index);
              const isActive = offset === 0;
              const isSide = Math.abs(offset) === 1;
              const isVisible = Math.abs(offset) <= 2;

              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  initial={false}
                  animate={{
                    x: `${offset * 76}%`,
                    scale: isActive ? 1 : isSide ? 0.84 : 0.7,
                    rotateY: offset * -19,
                    rotateZ: offset === 0 ? 0 : offset * 1.5,
                    opacity: isVisible
                      ? isActive
                        ? 1
                        : isSide
                          ? 0.72
                          : 0.55
                      : 0,
                    zIndex: 20 - Math.abs(offset),
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 90,
                    damping: 19,
                    mass: 0.85,
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  onClick={() => {
                    if (!isActive) setActiveIndex(index);
                  }}
                  className={`absolute left-1/2 top-1/2 h-[405px] w-[83%] max-w-[440px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[26px] border border-white/70 bg-[#101820] shadow-[0_35px_80px_rgba(15,23,42,0.25)] sm:h-[470px] ${
                    isActive ? "cursor-default" : "cursor-pointer"
                  }`}
                >
                  {/* SERVICE IMAGE */}

                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
                    style={{
                      backgroundImage: `url("${service.image}")`,
                      transform: isActive ? "scale(1.02)" : "scale(1.1)",
                    }}
                  />

                  {/* IMAGE OVERLAY */}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070C] via-[#05070C]/65 to-[#05070C]/10" />

                  <div className="absolute inset-0 bg-gradient-to-br from-[#17B1E7]/10 via-transparent to-transparent" />

                  {/* TOP CONTENT */}

                  <div className="absolute left-6 right-6 top-6 flex items-center justify-between sm:left-7 sm:right-7 sm:top-7">
                    <motion.div
                      animate={{
                        rotate: isActive ? [0, -5, 5, 0] : 0,
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        repeatDelay: 3,
                      }}
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-[#FFD600] shadow-lg backdrop-blur-xl"
                    >
                      <Icon size={24} />
                    </motion.div>

                    <div className="rounded-full border border-white/20 bg-black/30 px-4 py-2 text-[10px] font-black tracking-[0.2em] text-white backdrop-blur-xl">
                      SERVICE {service.number}
                    </div>
                  </div>

                  {/* FEATURED LABEL */}

                  {isActive && (
                    <div className="absolute right-7 top-24 flex items-center gap-2 rounded-full bg-[#17B1E7] px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-[#101820]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#101820]" />
                      Featured Service
                    </div>
                  )}

                  {/* CARD CONTENT */}

                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <div className="mb-4 h-[3px] w-12 rounded-full bg-[#FFD600]" />

                    <p className="mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#17B1E7]">
                      {service.subtitle}
                    </p>

                    <h3 className="max-w-sm text-2xl font-black leading-tight text-white sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 line-clamp-3 text-xs leading-7 text-white/65 sm:text-sm">
                      {service.description}
                    </p>

                    <Link
                      href={service.href}
                      onClick={(e) => e.stopPropagation()}
                      tabIndex={isActive ? 0 : -1}
                      aria-hidden={!isActive}
                      className="group mt-6 inline-flex items-center gap-3 text-sm font-black text-[#FFD600] transition-colors hover:text-white"
                    >
                      Discover More
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FFD600]/50 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#FFD600] group-hover:text-[#101820]">
                        <ArrowUpRight size={18} />
                      </span>
                    </Link>
                  </div>

                  {/* LARGE BACKGROUND NUMBER */}

                  <div className="pointer-events-none absolute bottom-7 right-7 text-6xl font-black text-white/[0.07]">
                    {service.number}
                  </div>

                  {/* CARD BORDER */}

                  <div
                    className={`pointer-events-none absolute inset-0 rounded-[26px] border ${
                      isActive ? "border-[#17B1E7]/70" : "border-white/20"
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>

          {/* BOTTOM NAVIGATION */}

          <div className="relative z-30 mx-auto mt-4 flex max-w-[650px] flex-col items-center justify-between gap-5 rounded-[22px] border border-white bg-white/90 p-4 shadow-[0_20px_60px_rgba(15,23,42,0.10)] backdrop-blur-2xl sm:flex-row sm:rounded-full sm:px-6">
            {/* ACTIVE SERVICE */}

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.25 }}
                className="flex min-w-0 items-center gap-3"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#17B1E7]/10 text-[#17B1E7]">
                  <ActiveIcon size={22} />
                </div>

                <div className="min-w-0">
                  <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#17B1E7]">
                    CURRENTLY EXPLORING
                  </p>

                  <p className="mt-1 truncate text-sm font-black text-[#101820]">
                    {activeService.title}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* CONTROLS */}

            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous service"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-[#101820] transition-all duration-300 hover:bg-[#17B1E7] hover:text-white"
              >
                <ArrowLeft size={18} />
              </button>

              <div className="min-w-[58px] text-center">
                <span className="text-sm font-black tabular-nums text-[#101820]">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>

                <span className="mx-1 text-xs text-slate-300">/</span>

                <span className="text-xs font-bold text-slate-400">05</span>
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next service"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFD600] text-[#101820] transition-all duration-300 hover:bg-[#17B1E7] hover:text-white"
              >
                <ArrowRight size={18} />
              </button>

              <div className="mx-1 hidden h-8 w-px bg-slate-200 sm:block" />

              {/* PAUSE / PLAY */}

              <button
                type="button"
                onClick={() => setIsPaused(!isPaused)}
                aria-label={isPaused ? "Resume autoplay" : "Pause autoplay"}
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all hover:border-[#17B1E7] hover:text-[#17B1E7] sm:flex"
              >
                {isPaused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            </div>
          </div>

          {/* PROGRESS INDICATORS */}

          <div className="mx-auto mt-8 flex max-w-[420px] items-center gap-2">
            {services.map((service, index) => (
              <button
                key={service.number}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${service.title}`}
                className="group relative h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200"
              >
                <motion.span
                  className="absolute inset-y-0 left-0 rounded-full bg-[#17B1E7]"
                  initial={false}
                  animate={{
                    width: activeIndex === index ? "100%" : "0%",
                  }}
                  transition={{ duration: 0.35 }}
                />
              </button>
            ))}
          </div>

          <p className="mt-4 text-center text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
            {isPaused ? "Autoplay paused" : "Explore · Discover · Move Forward"}
          </p>
        </div>
      </div>
    </section>
  );
}
