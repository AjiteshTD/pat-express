"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  BriefcaseBusiness,
  Armchair,
  LayoutGrid,
  Building2,
  Truck,
  Wrench,
  ClipboardCheck,
  PackageCheck,
  Users,
  Ruler,
  ShieldCheck,
  Clock3,
  Sparkles,
  Boxes,
  CheckCircle2,
  MapPin,
} from "lucide-react";

import Service from "@/app/component/service";
import HowWeWork from "@/app/component/howwework";

/* =========================================================
   ANIMATION SETTINGS
========================================================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: "easeOut",
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -45,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.85,
      ease: "easeOut",
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 45,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.85,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const viewportSettings = {
  once: true,
  amount: 0.15,
};

/* =========================================================
   SERVICES
========================================================= */

const services = [
  {
    icon: BriefcaseBusiness,
    title: "Office Desk Installation",
    description:
      "Professional assembly and installation of office desks, executive desks and workstations for functional work environments.",
  },
  {
    icon: LayoutGrid,
    title: "Workstation Installation",
    description:
      "Organised workstation installation designed to create comfortable and productive spaces for your employees.",
  },
  {
    icon: Building2,
    title: "Office Partition Installation",
    description:
      "Installation of office partitions and workspace dividers to help create practical and organised office layouts.",
  },
  {
    icon: Armchair,
    title: "Commercial Furniture Assembly",
    description:
      "Careful assembly and setup of commercial furniture, seating, storage units and office fixtures.",
  },
  {
    icon: Boxes,
    title: "Furniture Delivery Coordination",
    description:
      "Coordinated furniture delivery and handling to help ensure your items arrive ready for installation.",
  },
  {
    icon: Ruler,
    title: "Workspace Setup",
    description:
      "Furniture positioning and workspace setup based on your office layout and operational requirements.",
  },
];

/* =========================================================
   BENEFITS
========================================================= */

const benefits = [
  {
    icon: Users,
    title: "Experienced Installation Team",
    description:
      "Our team works with commercial furniture and workplace installations, focusing on careful assembly and professional results.",
  },
  {
    icon: Clock3,
    title: "Timely Project Completion",
    description:
      "We coordinate installation activities around your project requirements to help minimise unnecessary disruption.",
  },
  {
    icon: ShieldCheck,
    title: "Careful Furniture Handling",
    description:
      "Furniture is handled with care throughout delivery, positioning and installation.",
  },
  {
    icon: ClipboardCheck,
    title: "End-to-End Coordination",
    description:
      "From delivery coordination to final furniture setup, we help simplify the installation process.",
  },
  {
    icon: Sparkles,
    title: "Professional Finish",
    description:
      "Attention to detail helps create clean, organised and professional workspaces.",
  },
  {
    icon: LayoutGrid,
    title: "Flexible Solutions",
    description:
      "Installation solutions can be tailored to your office layout, furniture types and project requirements.",
  },
];

/* =========================================================
   PROCESS STEPS
========================================================= */

const steps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Planning & Coordination",
    description:
      "We discuss your furniture requirements, workspace layout, delivery details and installation schedule.",
  },
  {
    number: "02",
    icon: Truck,
    title: "Furniture Delivery",
    description:
      "Furniture is coordinated and handled for delivery to your commercial premises.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Assembly & Installation",
    description:
      "Our team assembles and installs desks, workstations, partitions and other commercial furniture.",
  },
  {
    number: "04",
    icon: PackageCheck,
    title: "Final Workspace Setup",
    description:
      "Furniture is positioned according to your requirements, helping prepare your workspace for use.",
  },
];

/* =========================================================
   GALLERY
========================================================= */

const gallery = [
  {
    image: "/images/services/commercial/banner.jpg",
    title: "Modern Office Workspaces",
    category: "Office Interiors",
  },
  {
    image: "/images/services/commercial/what.jpg",
    title: "Collaborative Workstations",
    category: "Workspace Setup",
  },
  {
    image: "/images/services/commercial/what3.jpg",
    title: "Professional Office Design",
    category: "Commercial Furniture",
  },
  {
    image: "/images/services/commercial/what4.jpg",
    title: "Contemporary Meeting Spaces",
    category: "Office Installation",
  },
];

/* =========================================================
   LOCATIONS
========================================================= */

const locations = [
  {
    city: "Sydney",
    image: "/images/services/commercial/banner.jpg",
    description:
      "Commercial furniture installation and workspace setup support for businesses across Sydney.",
  },
  {
    city: "Brisbane",
    image: "/images/services/commercial/what3.jpg",
    description:
      "Reliable furniture assembly, delivery coordination and installation support for Brisbane businesses.",
  },
];

/* =========================================================
   SECTION HEADING
========================================================= */

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      className="mx-auto mb-14 max-w-3xl text-center"
    >
      <motion.span
        variants={fadeUp}
        className="mb-4 inline-flex rounded-full border border-[#17B1E7]/30 bg-[#17B1E7]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]"
      >
        {eyebrow}
      </motion.span>

      <motion.h2
        variants={fadeUp}
        className={`text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-[#080E15]"
        }`}
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={fadeUp}
          className={`mx-auto mt-5 max-w-2xl text-base leading-8 ${
            light ? "text-white/65" : "text-slate-600"
          }`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function CommercialFurniturePage() {
  return (
    <main className="service-detail-page overflow-hidden bg-white text-[#080E15]">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative flex min-h-[480px] items-center overflow-hidden bg-[#05070C] sm:min-h-[540px] lg:min-h-[650px]">

        {/* Background Image */}

        <Image
          src="/images/services/commercial/banner.jpg"
          alt="Professional commercial furniture installation services"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />

        {/* Dark Gradient */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/55" />

        {/* Decorative Blue Shape */}

        <div className="absolute -right-40 top-0 hidden h-full w-[45%] skew-x-[-18deg] bg-[#17B1E7]/10 lg:block" />

        {/* Rotating Outer Orbit */}

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute right-[9%] top-1/2 hidden h-[340px] w-[340px] -translate-y-1/2 rounded-full border border-[#17B1E7]/20 xl:block"
        />

        {/* Inner Orbit */}

        <div className="absolute right-[13%] top-1/2 hidden h-[260px] w-[260px] -translate-y-1/2 rounded-full border border-white/10 xl:block" />

        {/* Main Floating Furniture Icon */}

        <motion.div
          animate={{
            y: [0, -14, 0],
            rotate: [0, 3, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[19%] top-[30%] hidden h-28 w-28 items-center justify-center rounded-full border border-[#17B1E7]/30 bg-[#17B1E7]/10 text-[#17B1E7] shadow-[0_0_70px_rgba(23,177,231,0.15)] backdrop-blur-md lg:flex"
        >
          <Armchair size={58} strokeWidth={1.2} />
        </motion.div>

        {/* Office Furniture Icon */}

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[9%] top-[20%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-[#FFD600] backdrop-blur-md lg:block"
        >
          <BriefcaseBusiness size={27} />
        </motion.div>

        {/* Workstation Icon */}

        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[20%] right-[12%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-[#17B1E7] backdrop-blur-md lg:block"
        >
          <LayoutGrid size={27} />
        </motion.div>

        {/* Installation Icon */}

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[18%] right-[34%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-white backdrop-blur-md lg:block"
        >
          <Wrench size={25} />
        </motion.div>

        {/* Quality Icon */}

        <motion.div
          animate={{
            x: [0, 10, 0],
            y: [0, -8, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[5%] top-[55%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-[#FFD600] backdrop-blur-md lg:block"
        >
          <ShieldCheck size={24} />
        </motion.div>

        {/* Decorative Dots */}

        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className="absolute right-[30%] top-[20%] hidden h-3 w-3 rounded-full bg-[#FFD600] shadow-[0_0_20px_#FFD600] lg:block"
        />

        <motion.div
          animate={{
            scale: [1, 1.7, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
          className="absolute bottom-[25%] right-[27%] hidden h-2 w-2 rounded-full bg-[#17B1E7] shadow-[0_0_20px_#17B1E7] lg:block"
        />

        {/* Bottom Yellow Line */}

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 160 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="absolute bottom-0 left-0 h-1.5 bg-[#FFD600]"
        />

        {/* Hero Content */}

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >

            {/* Label */}

            <motion.div
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#17B1E7]/40 bg-[#17B1E7]/10 px-4 py-2 sm:mb-6 sm:px-5"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#FFD600]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:text-xs sm:tracking-[0.15em]">
                Commercial Installation Solutions
              </span>
            </motion.div>

            {/* Heading */}

            <motion.h1
              variants={fadeUp}
              className="max-w-3xl text-[32px] font-bold leading-[1.13] tracking-tight text-white sm:text-[42px] sm:leading-[1.15] md:text-[48px] lg:text-[54px] xl:text-[56px]"
            >
              Professional

              <span className="block text-[#17B1E7]">
                Commercial Furniture
              </span>

              <span className="block">
                Installation Services
              </span>
            </motion.h1>

            {/* Description */}

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg"
            >
              Transform your workspace with reliable commercial furniture
              installation, workstation assembly and office setup services
              in Sydney and Brisbane.
            </motion.p>

            {/* Buttons */}

            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#FFD600] px-6 py-3.5 font-bold text-[#05070C] transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:w-auto sm:px-7 sm:py-4"
              >
                Get a Quote

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="tel:1300492798"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-white/40 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:border-[#17B1E7] hover:bg-[#17B1E7]/10 sm:w-auto sm:px-7 sm:py-4"
              >
                <Phone size={19} className="text-[#17B1E7]" />

                1300 492 798

                <ArrowUpRight size={18} />
              </a>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRODUCTION SECTION
      ===================================================== */}

      <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-10 lg:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Image */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            variants={fadeLeft}
            className="relative"
          >
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-2xl bg-[#FFD600]" />

            <div className="relative z-10 h-[380px] overflow-hidden rounded-2xl sm:h-[500px]">
              <Image
                src="/images/services/commercial/what.jpg"
                alt="Modern commercial office furniture and workstations"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-1000 hover:scale-105"
              />
            </div>

            {/* Floating Information Box */}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportSettings}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-6 -left-5 z-20 rounded-xl bg-[#17B1E7] p-7 text-white shadow-xl md:-left-8 md:p-9"
            >
              <p className="text-2xl font-extrabold">
                PAT EXPRESS
              </p>

              <p className="mt-2 text-sm font-semibold">
                Commercial Installation Solutions
              </p>
            </motion.div>
          </motion.div>

          {/* Content */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            variants={staggerContainer}
          >

            <motion.p
              variants={fadeUp}
              className="mb-5 flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]"
            >
              WHAT WE DO
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              Creating Workspaces

              <span className="text-[#17B1E7]">
                {" "}That Work Better.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 leading-8 text-gray-600"
            >
              At PAT Express, we provide professional commercial furniture
              installation services in Sydney and Brisbane, helping
              businesses create functional, organised and professional
              work environments.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 leading-8 text-gray-600"
            >
              Whether you are establishing a new office, relocating your
              workplace or upgrading existing furniture, our team can
              assist with furniture delivery coordination, assembly
              and installation.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 leading-8 text-gray-600"
            >
              From individual workstations to larger commercial
              furniture projects, we focus on careful handling,
              organised installation and a professional finish.
            </motion.p>

            {/* Features */}

            <motion.div
              variants={staggerContainer}
              className="mt-8 space-y-4"
            >
              {[
                "Office desks and workstation installation",
                "Commercial furniture assembly",
                "Partitions and workspace setup",
                "Furniture delivery coordination",
              ].map((item) => (
                <motion.div
                  variants={fadeUp}
                  key={item}
                  className="group flex items-center gap-3"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#17B1E7]/10 text-[#17B1E7] transition-colors duration-300 group-hover:bg-[#17B1E7] group-hover:text-white">
                    <CheckCircle2 size={19} />
                  </span>

                  <span className="font-semibold text-gray-800">
                    {item}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA */}

            <motion.div variants={fadeUp} className="mt-9">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-8 py-4 font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-[#17B1E7]"
              >
                Discuss Your Project

                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-2"
                />
              </Link>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* =====================================================
          REUSABLE SERVICES COMPONENT
      ===================================================== */}

      <section className="relative">
        <Service />
      </section>

      {/* =====================================================
          WHY CHOOSE PAT EXPRESS
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#080E15] px-5 py-24 text-white sm:px-8 lg:px-10 lg:py-28">

        {/* Background Decorations */}

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#17B1E7]/10 blur-3xl"
        />

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#FFD600]/5 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl">

          {/* Heading */}

          <div className="mb-16 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              variants={staggerContainer}
            >
              <motion.p
                variants={fadeUp}
                className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]"
              >
                THE PAT EXPRESS ADVANTAGE
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[44px]"
              >
                Why Choose PAT Express

                <span className="block text-[#17B1E7]">
                  for Furniture Installation?
                </span>
              </motion.h2>
            </motion.div>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              variants={fadeUp}
              className="max-w-xl leading-8 text-white/65 lg:justify-self-end"
            >
              We understand that a well-organised workspace matters.
              Our team focuses on reliable coordination, careful
              furniture handling and efficient installation.
            </motion.p>
          </div>

          {/* Benefit Cards */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            variants={staggerContainer}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 45,
                      scale: 0.96,
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        duration: 0.7,
                        delay: index * 0.04,
                        ease: "easeOut",
                      },
                    },
                  }}
                  whileHover={{
                    y: -9,
                    transition: { duration: 0.3 },
                  }}
                  className="group rounded-2xl border border-white/15 bg-white/[0.04] p-8 transition-all duration-300 hover:border-[#17B1E7] hover:bg-white/[0.08] hover:shadow-[0_15px_45px_rgba(23,177,231,0.08)]"
                >
                  <motion.div
                    whileHover={{
                      rotate: [0, -10, 10, 0],
                      scale: 1.08,
                    }}
                    transition={{ duration: 0.4 }}
                    className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#17B1E7] text-white transition-colors duration-300 group-hover:bg-[#FFD600] group-hover:text-black"
                  >
                    <Icon size={27} strokeWidth={1.8} />
                  </motion.div>

                  <h3 className="text-xl font-extrabold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/60">
                    {item.description}
                  </p>

                  <div className="mt-7 h-1 w-10 rounded-full bg-[#FFD600] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          PROCESS SECTION
      ===================================================== */}

      <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-10 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            eyebrow="OUR PROCESS"
            title="A Simple Process for Better Workspaces"
            description="From initial planning through to final installation, we coordinate each stage to help make your commercial furniture project straightforward."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            variants={staggerContainer}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  whileHover={{
                    y: -8,
                    transition: { duration: 0.3 },
                  }}
                  className="group relative rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-[#17B1E7]/50 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">

                    <span className="text-4xl font-black text-slate-100 transition-colors duration-300 group-hover:text-[#17B1E7]/20">
                      {step.number}
                    </span>

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition-all duration-300 group-hover:bg-[#17B1E7] group-hover:text-white">
                      <Icon size={27} />
                    </div>
                  </div>

                  <h3 className="mt-8 text-xl font-bold text-[#080E15]">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>

                  <div className="mt-7 h-1 w-12 rounded-full bg-[#FFD600] transition-all duration-500 group-hover:w-20" />

                  {index !== steps.length - 1 && (
                    <div className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-[#17B1E7] lg:flex">
                      <ArrowRight size={16} />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          SHARED HOW WE WORK COMPONENT
      ===================================================== */}

      <HowWeWork />

      {/* =====================================================
          FURNITURE GALLERY
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#F4F8FA] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">

        <div className="mx-auto max-w-7xl">

          {/* Gallery Heading */}

          <div className="mb-14 grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              variants={staggerContainer}
            >
              <motion.p
                variants={fadeUp}
                className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]"
              >
                OUR WORKSPACES
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl"
              >
                Creating Better

                <span className="block text-[#17B1E7]">
                  Working Environments.
                </span>
              </motion.h2>
            </motion.div>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
              variants={fadeUp}
              className="max-w-md leading-7 text-gray-600 md:justify-self-end"
            >
              Explore modern commercial workspace inspiration,
              from collaborative offices to professional meeting spaces.
            </motion.p>
          </div>

          {/* Gallery Cards */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            variants={staggerContainer}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {gallery.map((item, index) => (
              <motion.div
                key={item.title}
                variants={{
                  hidden: {
                    opacity: 0,
                    y: 45,
                    scale: 0.96,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.7,
                      delay: index * 0.08,
                      ease: "easeOut",
                    },
                  },
                }}
                whileHover={{
                  y: -7,
                  transition: { duration: 0.3 },
                }}
                className="group relative h-[330px] overflow-hidden rounded-2xl bg-black"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent transition-all duration-500 group-hover:from-black/95" />

                <div className="absolute bottom-0 left-0 w-full p-6">

                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#FFD600]">
                    {item.category}
                  </p>

                  <h3 className="text-xl font-extrabold text-white">
                    {item.title}
                  </h3>

                  <div className="mt-4 h-1 w-10 rounded-full bg-[#17B1E7] transition-all duration-500 group-hover:w-full" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          SERVICE LOCATIONS
      ===================================================== */}

      <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-10 lg:py-28">

        <div className="mx-auto max-w-7xl">

          {/* Location Heading */}

          <SectionHeading
            eyebrow="OUR SERVICE LOCATIONS"
            title="Supporting Workspaces Across Australia."
            description="PAT Express provides commercial furniture installation services in Sydney and Brisbane, helping businesses organise and set up their commercial spaces."
          />

          {/* Location Cards */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            variants={staggerContainer}
            className="grid gap-7 md:grid-cols-2"
          >
            {locations.map((item) => (
              <motion.div
                key={item.city}
                variants={fadeUp}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 },
                }}
                className="group relative h-[360px] overflow-hidden rounded-2xl bg-black shadow-sm"
              >
                <Image
                  src={item.image}
                  alt={`${item.city} commercial furniture installation`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent transition-opacity duration-500 group-hover:from-black/95" />

                <div className="absolute bottom-0 left-0 w-full p-8 sm:p-9">

                  <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#FFD600]">
                    <MapPin size={17} />
                    PAT EXPRESS
                  </p>

                  <h3 className="mt-3 text-4xl font-extrabold text-white">
                    {item.city}
                  </h3>

                  <p className="mt-3 max-w-md leading-7 text-white/75">
                    {item.description}
                  </p>

                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 font-bold text-[#17B1E7] transition-all duration-300 hover:gap-4"
                  >
                    Enquire Now
                    <ArrowRight size={18} />
                  </Link>

                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#080E15] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-24">

        {/* Background Decoration */}

        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -right-24 -top-32 h-80 w-80 rounded-full border border-[#17B1E7]/20"
        />

        <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#17B1E7]/10 blur-3xl" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          variants={staggerContainer}
          className="relative mx-auto max-w-5xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex rounded-full border border-[#17B1E7]/30 bg-[#17B1E7]/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]"
          >
            LET'S GET STARTED
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="mt-7 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl"
          >
            Ready to Transform Your

            <span className="block text-[#17B1E7]">
              Commercial Workspace?
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl leading-8 text-white/65"
          >
            Speak with PAT Express about your commercial furniture
            installation requirements. Our team is ready to help
            coordinate your next workspace project.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#FFD600] px-8 py-4 font-bold text-[#05070C] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Request a Quote

              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <a
              href="tel:1300492798"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/30 px-8 py-4 font-bold text-white transition-all duration-300 hover:border-[#17B1E7] hover:bg-[#17B1E7]/10"
            >
              <Phone size={19} className="text-[#17B1E7]" />

              1300 492 798
            </a>
          </motion.div>
        </motion.div>
      </section>

    </main>
  );
}