
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Howwework from "@/app/component/howwework";
import {
  ArrowUpRight,
  ArrowRight,
  Warehouse,
  Package,
  Boxes,
  Truck,
  ShieldCheck,
  Clock3,
  Users,
  MapPin,
  PackageCheck,
  Layers3,
  CircleCheck,
  ClipboardCheck,
  Plane,
  Ship,
} from "lucide-react";

/* =====================================================
   BENEFITS
===================================================== */

const benefits = [
  {
    title: "Time-Efficient Unpacking",
    description:
      "Our experienced team works efficiently to unpack containers and keep your supply chain moving.",
    icon: Clock3,
  },
  {
    title: "Safe Handling",
    description:
      "We carefully handle your goods throughout the unpacking process to minimise damage and disruption.",
    icon: ShieldCheck,
  },
  {
    title: "Flexible Storage",
    description:
      "Access practical warehouse storage options to suit your inventory and distribution requirements.",
    icon: Warehouse,
  },
  {
    title: "Reliable Processing",
    description:
      "Every shipment is handled with attention to detail, accuracy and care.",
    icon: PackageCheck,
  },
  {
    title: "Experienced Team",
    description:
      "Our team coordinates each stage of the process to deliver a dependable service.",
    icon: Users,
  },
  {
    title: "Complete Logistics Support",
    description:
      "From unpacking to storage and onward transport, we help simplify your logistics.",
    icon: Layers3,
  },
];

/* =====================================================
   PROCESS
===================================================== */

const processSteps = [
  {
    number: "01",
    title: "Container Arrival",
    description:
      "We coordinate container arrivals and prepare the facility and team for unloading.",
    icon: ClipboardCheck,
  },
  {
    number: "02",
    title: "Unpacking",
    description:
      "Our team carefully unloads and handles your goods according to your requirements.",
    icon: Package,
  },
  {
    number: "03",
    title: "Sorting & Storage",
    description:
      "Goods are sorted, checked and organised for storage or further processing.",
    icon: Boxes,
  },
  {
    number: "04",
    title: "Ready for Distribution",
    description:
      "Your goods are prepared for collection, delivery or onward distribution.",
    icon: Truck,
  },
];

/* =====================================================
   ADDITIONAL SERVICES
===================================================== */

const additionalServices = [
  {
    title: "Warehouse Storage",
    description:
      "Flexible storage solutions to keep your goods secure and organised after unpacking.",
    icon: Warehouse,
  },
  {
    title: "Picking & Packing",
    description:
      "Goods can be picked, packed and prepared for your next delivery or distribution requirement.",
    icon: PackageCheck,
  },
  {
    title: "Logistics Coordination",
    description:
      "We help coordinate the movement of your goods from the warehouse to their next destination.",
    icon: Truck,
  },
];

/* =====================================================
   ANIMATIONS
===================================================== */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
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
  hidden: { opacity: 0, x: -40 },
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
  hidden: { opacity: 0, x: 40 },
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

const viewport = {
  once: true,
  amount: 0.2,
};

/* =====================================================
   CONTAINER UNPACKING PAGE
===================================================== */

export default function ContainerUnpackingPage() {
  return (
    <main className="overflow-hidden bg-white text-[#101820]">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative flex min-h-[1200px] items-center overflow-hidden bg-[#05070C] lg:min-h-[740px]">

        <Image
          src="/images/services/container/banner.jpg"
          alt="Professional container unpacking services"
          fill
          priority
          unoptimized
          className="object-cover opacity-85"
        />

        {/* Dark Gradient */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/55" />

        {/* Blue Decorative Shape */}

        <div className="absolute -right-40 top-0 hidden h-full w-[45%] skew-x-[-18deg] bg-[#17B1E7]/10 lg:block" />

        {/* Decorative Orbit */}

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute right-[9%] top-1/2 hidden h-[370px] w-[370px] -translate-y-1/2 rounded-full border border-[#17B1E7]/20 lg:block"
        />

        <div className="absolute right-[13%] top-1/2 hidden h-[280px] w-[280px] -translate-y-1/2 rounded-full border border-white/10 lg:block" />

        {/* Main Floating Icon */}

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
          className="absolute right-[19%] top-[30%] hidden h-32 w-32 items-center justify-center rounded-full border border-[#17B1E7]/30 bg-[#17B1E7]/10 text-[#17B1E7] shadow-[0_0_70px_rgba(23,177,231,0.15)] backdrop-blur-md lg:flex"
        >
          <Package size={65} strokeWidth={1.2} />
        </motion.div>

        {/* Warehouse Icon */}

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[9%] top-[22%] hidden rounded-2xl border border-white/10 bg-white/5 p-5 text-[#FFD600] backdrop-blur-md lg:block"
        >
          <Warehouse size={29} />
        </motion.div>

        {/* Truck Icon */}

        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[22%] right-[12%] hidden rounded-2xl border border-white/10 bg-white/5 p-5 text-[#17B1E7] backdrop-blur-md lg:block"
        >
          <Truck size={29} />
        </motion.div>

        {/* Ship Icon */}

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[20%] right-[34%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-white backdrop-blur-md lg:block"
        >
          <Ship size={26} />
        </motion.div>

        {/* Plane Icon */}

        <motion.div
          animate={{ x: [0, 10, 0], y: [0, -8, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[5%] top-[55%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-[#FFD600] backdrop-blur-md lg:block"
        >
          <Plane size={25} />
        </motion.div>

        {/* Decorative Dots */}

        <div className="absolute right-[30%] top-[20%] hidden h-3 w-3 rounded-full bg-[#FFD600] shadow-[0_0_20px_#FFD600] lg:block" />

        <div className="absolute bottom-[25%] right-[27%] hidden h-2 w-2 rounded-full bg-[#17B1E7] shadow-[0_0_20px_#17B1E7] lg:block" />

        {/* Bottom Yellow Line */}

        <div className="absolute bottom-0 left-0 h-1.5 w-40 bg-[#FFD600]" />

        {/* Hero Content */}

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >

            {/* Label */}

            <motion.div
              variants={fadeUp}
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#17B1E7]/40 bg-[#17B1E7]/10 px-5 py-2.5"
            >
              <span className="h-2 w-2 rounded-full bg-[#FFD600]" />

              <span className="text-xs font-bold tracking-[0.12em] text-white sm:text-sm">
                CONTAINER UNPACKING SOLUTIONS
              </span>
            </motion.div>

            {/* Heading */}

            <motion.h1
              variants={fadeUp}
              className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px] xl:text-[66px]"
            >
              <span className="block whitespace-nowrap">
                Unpacking Made
              </span>

              <span className="block whitespace-nowrap text-[#17B1E7]">
                Simple & Efficient.
              </span>
            </motion.h1>

            {/* Description */}

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg"
            >
              Simplify your supply chain with professional container unpacking
              services across Sydney and Brisbane. From unloading and sorting
              to storage and distribution, PAT Express helps keep your goods
              moving.
            </motion.p>

            {/* Buttons */}

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 font-bold text-[#05070C] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Get a Quote

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="#container-introduction"
                className="inline-flex items-center gap-3 rounded-xl border border-white/40 px-7 py-4 font-semibold text-white transition-all duration-300 hover:border-[#17B1E7] hover:bg-[#17B1E7]/10"
              >
                Explore Solutions

                <ArrowUpRight size={18} />
              </a>
            </motion.div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          INTRODUCTION
      ===================================================== */}

      <section
        id="container-introduction"
        className="relative overflow-hidden bg-[#F5F8FA] py-20 sm:py-24 lg:py-28"
      >

        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#17B1E7]/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">

          {/* LEFT CONTENT */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >

            <motion.span
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]"
            >
              Efficient Logistics Support
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-bold leading-tight text-[#101820] sm:text-4xl lg:text-5xl"
            >
              Making Container

              <span className="block text-[#17B1E7]">
                Unpacking Easier.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 text-base leading-8 text-gray-600"
            >
              Managing incoming containers can be demanding. PAT Express
              provides practical container unpacking solutions designed to
              help businesses manage their freight efficiently and keep
              operations running smoothly.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-8 text-gray-600"
            >
              Our team supports the process from container arrival and
              unloading through to sorting, storage and onward distribution.
              We help simplify the handling of incoming goods.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-8 text-gray-600"
            >
              Whether you need support with regular shipments or changing
              inventory requirements, our practical logistics services help
              keep your goods organised and moving.
            </motion.p>

            {/* Checklist */}

            <div className="mt-7 space-y-4">
              {[
                "Professional unloading and handling of containerised goods.",
                "Organised sorting and preparation of incoming stock.",
                "Flexible warehouse storage and inventory support.",
                "Coordination of onward transport and distribution.",
              ].map((item) => (
                <motion.div
                  variants={fadeUp}
                  key={item}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#17B1E7]/10 text-[#17B1E7]">
                    <CircleCheck size={17} />
                  </span>

                  <p className="text-sm leading-7 text-gray-600 sm:text-base">
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUp} className="mt-9">

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#17B1E7] px-7 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#101820]"
              >
                Talk to Our Team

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
            viewport={viewport}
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
                src="/images/services/container/what.jpg"
                alt="Container unpacking and warehouse operations"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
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
                  <Package size={28} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    Container Handling
                  </p>

                  <p className="text-lg font-bold text-[#101820]">
                    Professional Unpacking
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
                <Boxes size={21} />
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Complete Support
                </p>

                <p className="text-sm font-bold text-[#101820]">
                  Unpack, Store & Deliver
                </p>
              </div>

            </motion.div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          BENEFITS
      ===================================================== */}

      <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >

            <motion.div
              variants={fadeUp}
              className="mx-auto mb-14 max-w-3xl text-center"
            >

              <span className="mb-5 inline-flex rounded-full border border-[#17B1E7]/30 bg-[#17B1E7]/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Why PAT Express
              </span>

              <h2 className="text-3xl font-bold leading-tight text-[#101820] sm:text-4xl lg:text-5xl">
                Why Choose Us for

                <span className="text-[#17B1E7]">
                  {" "}Container Unpacking?
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600">
                We combine experienced handling, practical storage options
                and dependable logistics support to make container unpacking
                simpler.
              </p>

            </motion.div>


            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <motion.div
                    variants={fadeUp}
                    key={benefit.title}
                    className="group min-h-[245px] rounded-xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#17B1E7]/40 hover:shadow-xl hover:shadow-[#17B1E7]/10"
                  >

                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition-all duration-300 group-hover:bg-[#17B1E7] group-hover:text-white">
                      <Icon size={27} />
                    </div>

                    <h3 className="text-lg font-bold text-[#101820]">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {benefit.description}
                    </p>

                  </motion.div>
                );
              })}

            </div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          OUR PROCESS
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#F5F8FA] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >

            <motion.div
              variants={fadeUp}
              className="mx-auto mb-14 max-w-3xl text-center"
            >

              <span className="mb-5 inline-flex rounded-full border border-[#17B1E7]/30 bg-[#17B1E7]/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Our Process
              </span>

              <h2 className="text-3xl font-bold leading-tight text-[#101820] sm:text-4xl lg:text-5xl">
                From Container Arrival

                <span className="block text-[#17B1E7]">
                  to Ready for Distribution.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600">
                A clear and organised process helps your goods move efficiently
                from arrival through to their next destination.
              </p>

            </motion.div>


            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

              {processSteps.map((step) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    variants={fadeUp}
                    key={step.number}
                    className="group rounded-xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#17B1E7]/40 hover:shadow-xl"
                  >

                    <div className="flex items-center justify-between">

                      <span className="text-4xl font-black text-gray-100 transition-colors group-hover:text-[#17B1E7]/20">
                        {step.number}
                      </span>

                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition-colors group-hover:bg-[#17B1E7] group-hover:text-white">
                        <Icon size={27} />
                      </div>

                    </div>

                    <h3 className="mt-8 text-xl font-bold text-[#101820]">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-600">
                      {step.description}
                    </p>

                    <div className="mt-7 h-1 w-12 rounded-full bg-[#FFD600] transition-all group-hover:w-20" />

                  </motion.div>
                );
              })}

            </div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          HOW WE WORK
      ===================================================== */}

      <Howwework />


      {/* =====================================================
          ADDITIONAL LOGISTICS SUPPORT
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#080E15] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-24">

        <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#17B1E7]/[0.07] blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT IMAGE */}

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative px-3 pb-5"
          >

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-1 -left-2 h-40 w-40 rounded-2xl bg-[#17B1E7]"
            />

            <div className="relative h-[420px] overflow-hidden rounded-2xl shadow-xl sm:h-[500px]">

              <Image
                src="/images/services/container/beyond.jpg"
                alt="Warehouse storage and logistics services"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/40 to-transparent" />

            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-2 top-8 flex items-center gap-3 rounded-xl bg-white p-5 text-[#101820] shadow-xl sm:-right-6"
            >

              <div className="rounded-xl bg-[#17B1E7]/10 p-3 text-[#17B1E7]">
                <Warehouse size={27} />
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Beyond Unpacking
                </p>

                <p className="font-bold">
                  Complete Support
                </p>
              </div>

            </motion.div>

          </motion.div>


          {/* RIGHT CONTENT */}

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >

            <motion.span
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]"
            >
              Beyond Unpacking
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            >
              More Than Just

              <span className="block text-[#17B1E7]">
                Container Unpacking.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 leading-8 text-white/65"
            >
              Our support can extend beyond unloading. We help businesses
              manage their goods with additional warehouse and logistics
              services.
            </motion.p>

            <div className="mt-9 space-y-7">

              {additionalServices.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    variants={fadeUp}
                    key={item.title}
                    className="flex gap-5"
                  >

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#17B1E7]/15 text-[#17B1E7]">
                      <Icon size={27} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-white/60">
                        {item.description}
                      </p>
                    </div>

                  </motion.div>
                );
              })}

            </div>

            <motion.div variants={fadeUp} className="mt-9">

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 font-bold text-[#080E15] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Discuss Your Requirements

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

            </motion.div>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          SERVICE LOCATIONS
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#F5F8FA] py-20 sm:py-24 lg:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">

          {/* LEFT CONTENT */}

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              Our Service Locations
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#101820] sm:text-4xl lg:text-5xl">
              Container Unpacking

              <span className="block text-[#17B1E7]">
                Across Australia.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-600">
              PAT Express supports container unpacking requirements across
              Sydney and Brisbane, helping businesses manage incoming freight,
              warehouse operations and distribution.
            </p>

            {/* LOCATIONS */}

            <div className="mt-10 grid gap-4 sm:grid-cols-2">

              <motion.div
                whileHover={{ y: -5 }}
                className="group rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-[#17B1E7] hover:shadow-lg"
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
                  Container unpacking and logistics support for Sydney
                  businesses.
                </p>

                <div className="mt-5 h-[2px] w-10 rounded-full bg-[#17B1E7] transition-all duration-300 group-hover:w-full" />

              </motion.div>


              <motion.div
                whileHover={{ y: -5 }}
                className="group rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-[#FFD600] hover:shadow-lg"
              >

                <div className="flex items-center justify-between">

                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                    Location 02
                  </span>

                  <Truck size={23} className="text-[#FFD600]" />

                </div>

                <h3 className="mt-5 text-2xl font-bold text-[#101820]">
                  Brisbane
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Practical unpacking solutions for Brisbane freight and
                  warehouse requirements.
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
            viewport={viewport}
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
                src="/images/services/container/brisbane.jpg"
                alt="PAT Express container unpacking and logistics operations"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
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


            {/* Floating Badge */}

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
