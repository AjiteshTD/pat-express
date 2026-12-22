
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Howwework from "@/app/component/howwework"
import {
  ArrowRight,
  ArrowUpRight,
  Warehouse,
  Package,
  Boxes,
  Truck,
  BarChart3,
  ShieldCheck,
  Clock3,
  Globe2,
  Layers3,
  PackageCheck,
  RefreshCw,
  Phone,
  MapPin,
  CheckCircle2,
  Plane,
  Ship,
} from "lucide-react";

/* =====================================================
   SERVICES
===================================================== */

const services = [
  {
    number: "01",
    title: "Warehousing & Storage",
    description:
      "Keep your inventory organised and accessible with warehousing solutions designed around your operational requirements.",
    icon: Warehouse,
  },
  {
    number: "02",
    title: "Order Fulfilment",
    description:
      "From receiving orders to preparing them for dispatch, we help streamline the fulfilment process.",
    icon: PackageCheck,
  },
  {
    number: "03",
    title: "Inventory Management",
    description:
      "Maintain better control over your stock with inventory visibility and organised warehouse processes.",
    icon: Boxes,
  },
  {
    number: "04",
    title: "Distribution & Transport",
    description:
      "Coordinate the movement of your goods through reliable distribution and transportation solutions.",
    icon: Truck,
  },
  {
    number: "05",
    title: "Supply Chain Coordination",
    description:
      "Bring storage, fulfilment and transportation together with logistics support tailored to your business.",
    icon: Layers3,
  },
  {
    number: "06",
    title: "Logistics Visibility",
    description:
      "Use modern systems and useful insights to monitor inventory, orders and shipment activity.",
    icon: BarChart3,
  },
];

/* =====================================================
   BENEFITS
===================================================== */

const benefits = [
  {
    title: "Industry Experience",
    description:
      "Our team understands the practical demands of logistics and supply chain management.",
    icon: ShieldCheck,
  },
  {
    title: "Flexible Solutions",
    description:
      "Logistics services can be tailored to your business operations and changing requirements.",
    icon: RefreshCw,
  },
  {
    title: "Operational Efficiency",
    description:
      "Streamlined workflows help reduce unnecessary complexity across storage and fulfilment.",
    icon: Clock3,
  },
  {
    title: "Greater Visibility",
    description:
      "Access useful information about stock, orders and shipments through modern systems.",
    icon: Globe2,
  },
];

/* =====================================================
   HOW WE WORK
===================================================== */

const steps = [
  {
    number: "01",
    title: "Understand Your Needs",
    description:
      "We learn about your products, order volumes, storage requirements and distribution needs.",
  },
  {
    number: "02",
    title: "Plan Your Logistics",
    description:
      "We work with you to shape a logistics solution that fits your business operations.",
  },
  {
    number: "03",
    title: "Manage & Fulfil",
    description:
      "Your warehousing, inventory and fulfilment activities are coordinated through our logistics processes.",
  },
  {
    number: "04",
    title: "Monitor & Improve",
    description:
      "Use available system visibility and operational insights to keep your supply chain moving.",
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
    x: -40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 40,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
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
   THIRD PARTY LOGISTICS PAGE
===================================================== */

export default function ThirdPartyLogisticsPage() {
  return (
    <main className="overflow-hidden bg-white text-[#101820]">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative flex min-h-[620px] items-center overflow-hidden bg-[#05070C] lg:min-h-[680px]">

        <Image
          src="/images/services/third/banner.jpg"
          alt="Third-party logistics and warehouse operations"
          fill
          priority
          unoptimized
          className="object-cover opacity-50"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/35" />

        {/* Blue decorative shape */}

        <div className="absolute -right-40 top-0 h-full w-[45%] skew-x-[-18deg] bg-[#17B1E7]/10" />

        {/* Animated circles */}

        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[12%] top-20 hidden h-72 w-72 rounded-full border border-[#17B1E7]/20 lg:block"
        />

        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[18%] top-32 hidden rounded-2xl border border-white/10 bg-white/5 p-5 text-[#FFD600] backdrop-blur-md lg:block"
        >
          <Warehouse size={30} />
        </motion.div>

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-28 right-[8%] hidden rounded-2xl border border-white/10 bg-white/5 p-5 text-[#17B1E7] backdrop-blur-md lg:block"
        >
          <Package size={30} />
        </motion.div>

        <div className="absolute bottom-0 left-0 h-2 w-40 bg-[#FFD600]" />

        {/* Hero content */}

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-28 sm:px-8 lg:px-10">

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >

            {/* Breadcrumb */}

            <motion.div
              variants={fadeUp}
              className="mb-7 flex flex-wrap items-center gap-3 text-sm font-semibold text-white/65"
            >
              <Link href="/" className="transition hover:text-[#17B1E7]">
                Home
              </Link>

              <span className="text-[#FFD600]">/</span>

              <span className="text-[#17B1E7]">
                Third-Party Logistics
              </span>
            </motion.div>

            {/* Label */}

            <motion.div
              variants={fadeUp}
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#17B1E7]/40 bg-[#17B1E7]/10 px-5 py-2.5"
            >
              <span className="h-2 w-2 rounded-full bg-[#FFD600]" />

              <span className="text-sm font-semibold tracking-wide text-white">
                THIRD-PARTY LOGISTICS SOLUTIONS
              </span>
            </motion.div>

            {/* Heading */}

            <motion.h1
              variants={fadeUp}
              className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-7xl"
            >
              Simplify Your

              <span className="block text-[#17B1E7]">
                Supply Chain.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-base leading-8 text-white/75 sm:text-lg"
            >
              Take control of your logistics with flexible 3PL solutions.
              From warehousing and inventory management to order fulfilment
              and distribution, PAT Express helps keep your business moving.
            </motion.p>

            {/* Buttons */}

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-4"
            >

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 font-bold text-[#05070C] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Discuss Your Requirements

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

      </section>


      {/* =====================================================
          INTRODUCTION
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#F5F8FA] pt-20 pb-12 sm:pt-24 sm:pb-14 lg:pt-28 lg:pb-16">

        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#17B1E7]/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">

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
              Logistics Made Simpler
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-bold leading-tight text-[#101820] sm:text-4xl lg:text-5xl"
            >
              Your Supply Chain.

              <span className="block text-[#17B1E7]">
                Our Logistics Expertise.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 text-base leading-8 text-gray-600"
            >
              At PAT Express, we provide third-party logistics services in
              Sydney and Brisbane to help businesses manage their supply chain
              more efficiently.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-8 text-gray-600"
            >
              From secure warehouse facilities to inventory management, order
              fulfilment and transportation, our flexible 3PL solutions are
              designed to support your day-to-day operations.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-8 text-gray-600"
            >
              Whether you are growing your business or managing established
              operations, we work with you to coordinate the logistics behind
              your products.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9">

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#17B1E7] px-7 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#101820]"
              >
                Talk to Our Logistics Team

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
              className="absolute -bottom-1 -left-2 h-40 w-40 rounded-2xl bg-[#FFD600]"
            />

            <div className="relative h-[420px] overflow-hidden rounded-2xl shadow-xl sm:h-[500px]">

              <Image
                src="/images/services/third/supply.jpg"
                alt="Modern warehouse storage and logistics operations"
                fill
                unoptimized
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/30 to-transparent" />

            </div>

            {/* Floating information card */}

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
                  <Warehouse size={28} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    Complete Logistics
                  </p>

                  <p className="text-lg font-bold text-[#101820]">
                    3PL Solutions
                  </p>
                </div>

              </div>

            </motion.div>

            {/* Bottom floating badge */}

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
                <Boxes size={21} />
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Smarter logistics
                </p>

                <p className="text-sm font-bold text-[#101820]">
                  Connected Solutions
                </p>
              </div>

            </motion.div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          WHAT WE OFFER
      ===================================================== */}

      <section className="relative overflow-hidden bg-white pt-12 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">

        <div className="pointer-events-none absolute right-0 top-20 h-64 w-64 rounded-full bg-[#17B1E7]/[0.04] blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-12 max-w-3xl"
          >

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              What We Offer
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#101820] sm:text-4xl lg:text-5xl">
              Complete Logistics Support

              <span className="block text-[#17B1E7]">
                For Your Business.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600">
              Bring your key logistics activities together with services
              designed to support the movement and management of your goods.
            </p>

          </motion.div>


          {/* SERVICE CARDS */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  variants={fadeUp}
                  className="group relative min-h-[280px] overflow-hidden rounded-xl border border-gray-200 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#17B1E7] hover:shadow-xl"
                >

                  <span className="absolute right-7 top-5 text-5xl font-bold text-gray-100 transition-colors duration-300 group-hover:text-[#17B1E7]/10">
                    {service.number}
                  </span>

                  <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition-all duration-300 group-hover:bg-[#17B1E7] group-hover:text-white">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <h3 className="relative mt-8 text-xl font-bold text-[#101827]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#FFD600] transition-all duration-500 group-hover:w-full" />

                  <ArrowUpRight
                    size={20}
                    className="absolute bottom-7 right-7 text-gray-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#17B1E7]"
                  />

                </motion.div>
              );
            })}

          </motion.div>

        </div>

      </section>


   
{/* WHY CHOOSE US - PAT EXPRESS APPROACH */}

<section className="relative overflow-hidden bg-[#080E15] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-24">

  {/* Animated Background Glow */}
  <motion.div
    animate={{
      scale: [1, 1.15, 1],
      opacity: [0.4, 0.7, 0.4],
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#17B1E7]/[0.07] blur-[100px]"
  />

  <div className="relative mx-auto max-w-7xl">

    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">

      {/* LEFT CONTENT */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <span className="mb-6 block text-xs font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
          The PAT Express Approach
        </span>

        <h2 className="max-w-xl text-4xl font-bold leading-[1.18] tracking-tight sm:text-5xl">
          Logistics solutions
          <span className="text-[#17B1E7]">
            {" "}built around your business.
          </span>
        </h2>

        <p className="mt-7 max-w-xl text-sm leading-8 text-white/65 sm:text-base">
          Managing logistics involves more than storing and moving
          products. It requires coordination, communication and an
          understanding of your business needs.
        </p>

        <Link
          href="/about"
          className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 text-sm font-bold text-[#080E15] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
        >
          More About PAT Express

          <ArrowUpRight
            size={19}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </motion.div>

      {/* RIGHT BENEFIT CARDS */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid gap-0 sm:grid-cols-2"
      >
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <motion.div
              key={benefit.title}
              variants={fadeUp}
              className="group min-h-[245px] rounded-xl border border-white/10 bg-[#141820] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#17B1E7]/40 hover:bg-[#171D27] sm:p-7"
            >
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-[#17B1E7]/15 text-[#17B1E7] transition-all duration-300 group-hover:bg-[#17B1E7] group-hover:text-white">
                <Icon size={24} />
              </div>

              <h3 className="text-lg font-bold text-white">
                {benefit.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/55">
                {benefit.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

    </div>
  </div>
</section>



      {/* =====================================================
          HOW WE WORK
      ===================================================== */}

   <Howwework />


      {/* =====================================================
          SERVICE LOCATIONS
      ===================================================== */}

      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">

          {/* LEFT CONTENT */}

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              Our Service Locations
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#101820] sm:text-4xl lg:text-5xl">
              Connecting Businesses

              <span className="block text-[#17B1E7]">
                Through Smarter Logistics.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-600">
              PAT Express supports businesses in Sydney and Brisbane with
              practical third-party logistics solutions. From warehousing and
              inventory management to order fulfilment and distribution, we
              help coordinate the movement of your goods.
            </p>

            {/* LOCATIONS */}

            <div className="mt-10 grid gap-4 sm:grid-cols-2">

              <motion.div
                whileHover={{ y: -5 }}
                className="group rounded-xl border border-gray-200 bg-[#F5F8FA] p-6 transition-all duration-300 hover:border-[#17B1E7] hover:shadow-lg"
              >

                <div className="flex items-center justify-between">

                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                    Location 01
                  </span>

                  <Warehouse size={23} className="text-[#17B1E7]" />

                </div>

                <h3 className="mt-5 text-2xl font-bold text-[#101820]">
                  Sydney
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Warehousing and logistics support for businesses.
                </p>

                <div className="mt-5 h-[2px] w-10 rounded-full bg-[#17B1E7] transition-all duration-300 group-hover:w-full" />

              </motion.div>


              <motion.div
                whileHover={{ y: -5 }}
                className="group rounded-xl border border-gray-200 bg-[#F5F8FA] p-6 transition-all duration-300 hover:border-[#FFD600] hover:shadow-lg"
              >

                <div className="flex items-center justify-between">

                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                    Location 02
                  </span>

                  <Globe2 size={23} className="text-[#FFD600]" />

                </div>

                <h3 className="mt-5 text-2xl font-bold text-[#101820]">
                  Brisbane
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Flexible logistics solutions for growing operations.
                </p>

                <div className="mt-5 h-[2px] w-10 rounded-full bg-[#FFD600] transition-all duration-300 group-hover:w-full" />

              </motion.div>

            </div>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-[#17B1E7] px-7 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#101820]"
            >
              Discuss Your Requirements

              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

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
              className="absolute -right-2 -top-2 h-32 w-32 rounded-2xl bg-[#17B1E7]"
            />

            <div className="relative h-[420px] overflow-hidden rounded-2xl shadow-xl sm:h-[540px]">

              <Image
                src="/images/services/third/connecting.jpg"
                alt="PAT Express logistics operations"
                fill
                unoptimized
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080D14]/75 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  PAT Express
                </span>

                <h3 className="mt-3 max-w-md text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Logistics That Keep Your Business Moving.
                </h3>

              </div>

            </div>

            {/* Floating badge */}

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-4 -left-2 flex items-center gap-3 rounded-xl bg-white p-4 shadow-xl sm:-left-6 sm:p-5"
            >

              <div className="rounded-xl bg-[#FFD600]/20 p-3 text-[#101820]">
                <MapPin size={23} />
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Supporting Businesses
                </p>

                <p className="font-bold text-[#101820]">
                  Sydney & Brisbane
                </p>
              </div>

            </motion.div>

          </motion.div>

        </div>

      </section>




    </main>
  );
}
