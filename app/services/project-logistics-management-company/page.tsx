
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  CalendarClock,
  ClipboardList,
  Compass,
  Globe2,
  MapPinned,
  Minus,
  Plus,
  Route,
  ShieldCheck,
  Target,
  TrendingDown,
  Truck,
  Warehouse,
  Phone,
  CheckCircle2,
} from "lucide-react";

import HowWeWork from "@/app/component/howwework";

/* =====================================================
   PROJECT LOGISTICS BENEFITS
===================================================== */

const benefits = [
  {
    number: "01",
    icon: Compass,
    title: "Proven Project Expertise",
    description:
      "Experienced logistics coordination for projects with complex requirements, multiple moving parts and important delivery milestones.",
  },
  {
    number: "02",
    icon: Globe2,
    title: "Strong Network & Reach",
    description:
      "A logistics network supporting local and interstate movements across Sydney, Brisbane and beyond.",
  },
  {
    number: "03",
    icon: Target,
    title: "Proactive Problem Solving",
    description:
      "Identify potential challenges early and coordinate practical solutions to help keep project operations moving.",
  },
  {
    number: "04",
    icon: TrendingDown,
    title: "Cost-Optimised Planning",
    description:
      "Thoughtful logistics planning designed to minimise unnecessary costs while maintaining service quality.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Compliance & Risk Management",
    description:
      "Consider operational requirements, safety and relevant regulations throughout the logistics process.",
  },
  {
    number: "06",
    icon: CalendarClock,
    title: "Precision & Execution",
    description:
      "Coordinate resources, transport arrangements and delivery schedules around your project requirements.",
  },
  {
    number: "07",
    icon: Boxes,
    title: "Tailored Solutions",
    description:
      "Logistics strategies shaped around your project scope, industry, delivery needs and timeline.",
  },
  {
    number: "08",
    icon: ClipboardList,
    title: "Transparent Communication",
    description:
      "Clear communication and regular updates to help you maintain visibility of project progress.",
  },
  {
    number: "09",
    icon: MapPinned,
    title: "Technology Integration",
    description:
      "Modern logistics systems support tracking, coordination and informed operational decisions.",
  },
];

/* =====================================================
   PROJECT CAPABILITIES
===================================================== */

const capabilities = [
  {
    icon: Truck,
    number: "01",
    title: "Project Transportation",
    description:
      "Coordinate the movement of project materials, equipment and resources to support planned delivery schedules.",
  },
  {
    icon: Warehouse,
    number: "02",
    title: "Warehousing & Storage",
    description:
      "Manage storage requirements and coordinate the handling of project goods as part of your logistics plan.",
  },
  {
    icon: ClipboardList,
    number: "03",
    title: "Resource Planning",
    description:
      "Plan logistics requirements, allocate resources and organise delivery schedules around project milestones.",
  },
  {
    icon: Route,
    number: "04",
    title: "Logistics Coordination",
    description:
      "Bring transport, storage and delivery arrangements together through a coordinated project approach.",
  },
];

/* =====================================================
   FAQS
===================================================== */

const faqs = [
  {
    question: "What is project logistics management?",
    answer:
      "Project logistics management involves planning, coordinating and executing the movement of materials, equipment and resources for complex projects. It brings different logistics activities together to support project timelines and operational requirements.",
  },
  {
    question: "What industries benefit from project logistics services?",
    answer:
      "Industries such as construction, mining, infrastructure and manufacturing can benefit from project logistics services, particularly when projects involve complex movements, multiple locations or time-sensitive deliveries.",
  },
  {
    question: "How do you manage time-sensitive project deliveries?",
    answer:
      "Project deliveries are supported through detailed planning, route coordination and tracking. The approach is tailored to the project schedule and delivery requirements.",
  },
  {
    question: "How can project logistics services help my business?",
    answer:
      "A coordinated logistics approach can help reduce delays, improve communication and manage the movement of project materials more efficiently, supporting better control over time and costs.",
  },
  {
    question: "Do you provide project logistics in Sydney and Brisbane?",
    answer:
      "PAT Express provides project logistics management services in Sydney and Brisbane, with a network that also supports local and interstate logistics requirements.",
  },
];

/* =====================================================
   ANIMATIONS
===================================================== */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

/* =====================================================
   PAGE
===================================================== */

export default function ProjectLogisticsPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <main className="service-detail-page overflow-hidden bg-white text-[#101820]">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="service-page-hero relative flex items-center overflow-hidden bg-[#05070C]">

        <Image
          src="/images/services/project/banner.webp"
          alt="Project logistics management and freight transportation"
          fill
          priority
          unoptimized
          className="object-cover opacity-50"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/35" />

        {/* Decorative Shapes */}

        <motion.div
          animate={{
            y: [0, -25, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-32 top-20 h-[450px] w-[450px] rounded-full border border-[#17B1E7]/20"
        />

        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[15%] top-32 h-28 w-28 rounded-2xl border border-[#FFD600]/30 bg-[#FFD600]/5"
        />

        <div className="absolute -right-40 top-0 h-full w-[48%] skew-x-[-18deg] bg-[#17B1E7]/15" />

        <div className="absolute bottom-0 left-0 h-2 w-40 bg-[#FFD600]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-28 sm:px-8 lg:px-10">

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >

            <motion.div
              variants={fadeUp}
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#17B1E7]/40 bg-[#17B1E7]/10 px-5 py-2.5"
            >
              <span className="h-2 w-2 rounded-full bg-[#FFD600]" />

              <span className="text-sm font-semibold tracking-wide text-white">
                PROJECT LOGISTICS SOLUTIONS
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-7xl"
            >
              Project Logistics

              <span className="block text-[#17B1E7]">
                Management Company.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-base leading-8 text-white/75 sm:text-lg"
            >
              From transportation and warehousing to resource planning and
              delivery coordination, PAT Express brings your project logistics
              together with a smarter, more organised approach.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-4"
            >

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 font-bold text-[#05070C] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Discuss Your Project

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="tel:1300492798"
                className="inline-flex items-center gap-3 rounded-xl border border-white/40 px-7 py-4 font-semibold text-white transition-all duration-300 hover:border-[#17B1E7] hover:bg-[#17B1E7]/10"
              >
                <Phone size={18} />
                1300 492 798
              </a>

            </motion.div>

          </motion.div>

        </div>

        {/* Floating Logistics Icons */}

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 right-[12%] hidden rounded-2xl border border-white/10 bg-[#101820]/80 p-5 text-[#17B1E7] shadow-2xl backdrop-blur-md lg:block"
        >
          <Truck size={32} />
        </motion.div>

        <motion.div
          animate={{ y: [0, 14, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[5%] top-36 hidden rounded-2xl border border-white/10 bg-[#101820]/80 p-5 text-[#FFD600] shadow-2xl backdrop-blur-md lg:block"
        >
          <Boxes size={30} />
        </motion.div>

      </section>


      {/* =====================================================
          INTRODUCTION
      ===================================================== */}

      <section
        id="project-introduction"
        className="relative overflow-hidden bg-[#F5F8FA] px-5 py-24 sm:px-8 lg:px-10 lg:py-28"
      >

        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#17B1E7]/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT CONTENT */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >

            <motion.span
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]"
            >
              A Coordinated Approach
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-bold leading-tight text-[#101820] sm:text-4xl lg:text-5xl"
            >
              Streamline your projects with{" "}
              <span className="text-[#17B1E7]">
                expert logistics.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 text-base leading-8 text-gray-600"
            >
              At PAT Express, we provide project logistics management services
              in Sydney and Brisbane, designed to help your projects run
              smoothly from start to finish.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-8 text-gray-600"
            >
              We understand that project logistics requires precise
              coordination, timely execution and control over every moving part.
              Our team coordinates transportation, warehousing and resource
              planning around your project requirements.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-8 text-gray-600"
            >
              Whether you are managing a large infrastructure project or a
              time-sensitive delivery, our approach is tailored to help minimise
              delays, manage costs and improve efficiency.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9">

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#17B1E7] px-7 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#101820]"
              >
                Discuss Your Project

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

            </motion.div>

          </motion.div>


          {/* RIGHT IMAGE */}

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative px-3 pb-5"
          >

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-1 -left-2 h-40 w-40 rounded-2xl bg-[#FFD600] sm:h-48 sm:w-48"
            />

            <div className="relative h-[420px] overflow-hidden rounded-2xl shadow-xl sm:h-[500px]">

              <Image
                src="/images/services/project/expert.webp"
                alt="Project logistics and freight coordination"
                fill
                unoptimized
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/30 to-transparent" />

            </div>

            {/* Floating Information Card */}

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-2 top-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-xl sm:-right-6 sm:p-6"
            >

              <div className="flex items-center gap-3">

                <div className="rounded-xl bg-[#17B1E7]/10 p-3 text-[#17B1E7]">
                  <Truck size={28} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    Project Logistics
                  </p>

                  <p className="text-lg font-bold text-[#101820]">
                    PAT Express
                  </p>
                </div>

              </div>

            </motion.div>

            {/* Bottom Floating Badge */}

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-4 left-5 flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-5 py-4 shadow-xl sm:left-10"
            >

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFD600]/20 text-[#101820]">
                <ClipboardList size={21} />
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Smarter coordination
                </p>

                <p className="text-sm font-bold text-[#101820]">
                  Project support
                </p>
              </div>

            </motion.div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          OUR CAPABILITIES
      ===================================================== */}

      <section className="bg-white px-5 py-24 sm:px-8 lg:px-10 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto mb-16 max-w-3xl text-center"
          >

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              Our Capabilities
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-[#101820] sm:text-5xl">
              Logistics that work{" "}
              <span className="text-[#17B1E7]">
                together.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Every project has different requirements. We bring essential
              logistics activities together through a coordinated approach.
            </p>

          </motion.div>


          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >

            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  variants={fadeUp}
                  whileHover={{ y: -8 }}
                  className="group relative min-h-[290px] overflow-hidden rounded-xl border border-gray-200 bg-[#F8FAFC] p-8 transition-all duration-300 hover:border-[#17B1E7] hover:bg-white hover:shadow-xl"
                >

                  <div className="mb-9 flex items-center justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition-all duration-300 group-hover:bg-[#17B1E7] group-hover:text-white">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>

                    <span className="text-sm font-bold text-gray-300">
                      {item.number}
                    </span>

                  </div>

                  <h3 className="text-xl font-bold text-[#101820]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#FFD600] transition-all duration-500 group-hover:w-full" />

                </motion.div>
              );
            })}

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          WHY CHOOSE PAT EXPRESS
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#080E15] px-5 py-24 text-white sm:px-8 sm:py-28 lg:px-10 lg:py-32">

        {/* Background Glow */}

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#17B1E7]/10 blur-[100px]"
        />

        <motion.div
          animate={{
            y: [0, 30, 0],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#17B1E7]/10 blur-[100px]"
        />

        {/* Grid Background */}

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-20">

          {/* LEFT CONTENT */}

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:sticky lg:top-28"
          >

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              Why Choose PAT Express
            </span>

            <h2 className="mt-6 max-w-xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-[58px]">
              Logistics Built Around

              <span className="mt-2 block text-[#17B1E7]">
                Your Project.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-white/65">
              Every project comes with unique challenges. We bring together
              planning, coordination and logistics expertise to keep your
              operations moving with confidence.
            </p>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-[#17B1E7] px-7 py-4 text-sm font-bold text-[#080E15] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFD600]"
            >
              Discuss Your Project

              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <div className="mt-12 flex items-center gap-4 border-t border-white/10 pt-7">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#17B1E7]/30 bg-[#17B1E7]/10 text-[#17B1E7]">
                <Truck size={22} />
              </div>

              <div>
                <p className="text-sm font-bold tracking-wide text-white">
                  PAT EXPRESS
                </p>

                <p className="mt-1 text-xs tracking-wider text-white/40">
                  Logistics. Coordination. Delivery.
                </p>
              </div>

            </div>

          </motion.div>


          {/* RIGHT BENEFIT CARDS */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="space-y-4"
          >

            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  variants={fadeUp}
                  className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#17B1E7]/50 hover:bg-white/[0.075] sm:p-7"
                >

                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FFD600] transition-all duration-500 group-hover:w-full" />

                  <div className="flex items-start gap-5">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#17B1E7]/20 bg-[#17B1E7]/10 text-[#17B1E7] transition-all duration-300 group-hover:border-[#FFD600]/40 group-hover:bg-[#FFD600] group-hover:text-black">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>

                    <div className="min-w-0 flex-1">

                      <div className="mb-2 flex items-center justify-between gap-4">

                        <h3 className="text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#17B1E7] sm:text-xl">
                          {item.title}
                        </h3>

                        <span className="text-xs font-semibold tracking-widest text-white/25 transition-colors group-hover:text-[#FFD600]">
                          {item.number}
                        </span>

                      </div>

                      <p className="text-sm leading-7 text-white/55 transition-colors duration-300 group-hover:text-white/75">
                        {item.description}
                      </p>

                    </div>

                  </div>

                </motion.div>
              );
            })}

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          HOW WE WORK - REUSABLE COMPONENT
      ===================================================== */}

      <HowWeWork />


      {/* =====================================================
          LOCATIONS
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#F5F8FA] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT CONTENT */}

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              Where We Operate
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-tight text-[#101820] sm:text-5xl">
              Supporting projects across{" "}
              <span className="text-[#17B1E7]">
                key locations.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              PAT Express provides project logistics management services in
              Sydney and Brisbane. Our established network also supports local
              and interstate logistics requirements.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">

              <div className="group rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#17B1E7] hover:shadow-lg">

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition-colors group-hover:bg-[#17B1E7] group-hover:text-white">
                  <Building2 size={24} />
                </div>

                <h3 className="text-xl font-bold">
                  Sydney
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Project logistics and coordination in Sydney.
                </p>

              </div>

              <div className="group rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#17B1E7] hover:shadow-lg">

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition-colors group-hover:bg-[#17B1E7] group-hover:text-white">
                  <MapPinned size={24} />
                </div>

                <h3 className="text-xl font-bold">
                  Brisbane
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Project logistics and coordination in Brisbane.
                </p>

              </div>

            </div>

          </motion.div>


          {/* RIGHT IMAGE */}

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative px-3 pb-5"
          >

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-2 -top-2 h-32 w-32 rounded-2xl bg-[#17B1E7]"
            />

            <div className="relative h-[400px] overflow-hidden rounded-2xl shadow-xl sm:h-[520px]">

              <Image
                src="/images/services/Freight/International.jpg"
                alt="Freight containers supporting project logistics"
                fill
                unoptimized
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-8 text-white sm:p-10">

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  PAT Express
                </p>

                <h3 className="mt-3 max-w-md text-3xl font-bold sm:text-4xl">
                  Logistics that keep your business moving.
                </h3>

              </div>

            </div>

          </motion.div>

        </div>

      </section>





    </main>
  );
}
