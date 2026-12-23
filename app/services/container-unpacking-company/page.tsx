
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Service from "@/app/component/service";
import HowWeWork from "@/app/component/howwework";

import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  ShieldCheck,
  Warehouse,
  Truck,
  Boxes,
  Users,
  MapPin,
  PackageCheck,
  Layers3,
  CircleCheck,
  Package,
  ClipboardCheck,
  Ship,
  Plane,
} from "lucide-react";

/* =====================================================
   ANIMATIONS - APPROVED PROJECT LOGISTICS STYLE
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
  hidden: { opacity: 0, x: -35 },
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
  hidden: { opacity: 0, x: 35 },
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

const viewport = {
  once: true,
  amount: 0.2,
};

/* =====================================================
   BENEFITS
===================================================== */

const benefits = [
  {
    number: "01",
    icon: Clock3,
    title: "Time-Efficient Unpacking",
    description:
      "Our experienced team works efficiently to unpack containers and keep your supply chain moving.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Safe Handling",
    description:
      "We carefully handle your goods throughout the unpacking process to minimise damage and disruption.",
  },
  {
    number: "03",
    icon: Warehouse,
    title: "Flexible Storage",
    description:
      "Access practical warehouse storage options to suit your inventory and distribution requirements.",
  },
  {
    number: "04",
    icon: PackageCheck,
    title: "Reliable Processing",
    description:
      "Every shipment is handled with attention to detail, accuracy and care.",
  },
  {
    number: "05",
    icon: Users,
    title: "Experienced Team",
    description:
      "Our team coordinates each stage of the process to deliver a dependable service.",
  },
  {
    number: "06",
    icon: Layers3,
    title: "Complete Logistics Support",
    description:
      "From unpacking to storage and onward transport, we help simplify your logistics.",
  },
];

/* =====================================================
   PROCESS
===================================================== */

const processSteps = [
  {
    icon: ClipboardCheck,
    number: "01",
    title: "Container Arrival",
    description:
      "We coordinate container arrivals and prepare the facility and team for unloading.",
  },
  {
    icon: Package,
    number: "02",
    title: "Unpacking",
    description:
      "Our team carefully unloads and handles your goods according to your requirements.",
  },
  {
    icon: Boxes,
    number: "03",
    title: "Sorting & Storage",
    description:
      "Goods are sorted, checked and organised for storage or further processing.",
  },
  {
    icon: Truck,
    number: "04",
    title: "Ready for Distribution",
    description:
      "Your goods are prepared for collection, delivery or onward distribution.",
  },
];

/* =====================================================
   ADDITIONAL SERVICES
===================================================== */

const storageServices = [
  {
    icon: Warehouse,
    title: "Warehouse Storage",
    description:
      "Flexible storage solutions to keep your goods secure and organised after unpacking.",
  },
  {
    icon: PackageCheck,
    title: "Picking & Packing",
    description:
      "Goods can be picked, packed and prepared for your next delivery or distribution requirement.",
  },
  {
    icon: Truck,
    title: "Logistics Coordination",
    description:
      "We help coordinate the movement of your goods from the warehouse to their next destination.",
  },
];

/* =====================================================
   LOCATIONS
===================================================== */

const locations = [
  {
    city: "Sydney",
    image: "/images/services/container/what.jpg",
    description:
      "Dependable container unpacking and logistics support for businesses operating across Sydney.",
  },
  {
    city: "Brisbane",
    image: "/images/services/container/brisbane.jpg",
    description:
      "Practical container unpacking solutions to support your Brisbane freight and warehouse requirements.",
  },
];

/* =====================================================
   SECTION HEADING
===================================================== */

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
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      className="mb-12 max-w-3xl"
    >
      <motion.span
        variants={fadeUp}
        className="text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]"
      >
        {eyebrow}
      </motion.span>

      <motion.h2
        variants={fadeUp}
        className={`mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-[#101820]"
        }`}
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={fadeUp}
          className={`mt-5 max-w-2xl text-base leading-8 ${
            light ? "text-white/65" : "text-gray-600"
          }`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

/* =====================================================
   MAIN PAGE
===================================================== */

export default function ContainerUnpackingPage() {
  return (
    <main className="overflow-hidden bg-white text-[#101820]">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative flex min-h-[480px] items-center overflow-hidden bg-[#05070C] sm:min-h-[540px] lg:min-h-[750px]">

        {/* Background Image */}

        <Image
          src="/images/services/container/banner.jpg"
          alt="Professional container unpacking services"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />

        {/* Dark Gradient */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/55" />

        {/* Blue Decorative Shape */}

        <div className="absolute -right-40 top-0 hidden h-full w-[45%] skew-x-[-18deg] bg-[#17B1E7]/10 lg:block" />

        {/* Rotating Orbit */}

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 45,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute right-[9%] top-1/2 hidden h-[340px] w-[340px] -translate-y-1/2 rounded-full border border-[#17B1E7]/20 xl:block"
        />

        <div className="absolute right-[13%] top-1/2 hidden h-[260px] w-[260px] -translate-y-1/2 rounded-full border border-white/10 xl:block" />

        {/* Main Floating Package */}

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
          <Package size={58} strokeWidth={1.2} />
        </motion.div>

        {/* Warehouse Icon */}

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[9%] top-[20%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-[#FFD600] backdrop-blur-md lg:block"
        >
          <Warehouse size={27} />
        </motion.div>

        {/* Truck Icon */}

        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[20%] right-[12%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-[#17B1E7] backdrop-blur-md lg:block"
        >
          <Truck size={27} />
        </motion.div>

        {/* Boxes Icon */}

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[18%] right-[34%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-white backdrop-blur-md lg:block"
        >
          <Boxes size={25} />
        </motion.div>

        {/* Ship Icon */}

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 5.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[30%] right-[5%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-[#FFD600] backdrop-blur-md lg:block"
        >
          <Ship size={25} />
        </motion.div>

        {/* Plane Icon */}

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
          className="absolute right-[35%] top-[17%] hidden rounded-2xl border border-white/10 bg-white/5 p-4 text-[#FFD600] backdrop-blur-md lg:block"
        >
          <Plane size={24} />
        </motion.div>

        {/* Decorative Dots */}

        <div className="absolute right-[30%] top-[20%] hidden h-3 w-3 rounded-full bg-[#FFD600] shadow-[0_0_20px_#FFD600] lg:block" />

        <div className="absolute bottom-[25%] right-[27%] hidden h-2 w-2 rounded-full bg-[#17B1E7] shadow-[0_0_20px_#17B1E7] lg:block" />

        {/* Bottom Yellow Line */}

        <div className="absolute bottom-0 left-0 h-1.5 w-40 bg-[#FFD600]" />

        {/* Hero Content */}

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >

            {/* Label */}

            <motion.div
              variants={fadeUp}
              className="mb-4 inline-flex items-center gap-3 rounded-full border border-[#17B1E7]/40 bg-[#17B1E7]/10 px-4 py-2 sm:mb-6 sm:px-5"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#FFD600]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:text-xs sm:tracking-[0.15em]">
                Container Unpacking Solutions
              </span>
            </motion.div>

            {/* Heading */}

            <motion.h1
              variants={fadeUp}
              className="max-w-3xl text-[32px] font-bold leading-[1.13] tracking-tight text-white sm:text-[42px] sm:leading-[1.15] md:text-[48px] lg:text-[54px] xl:text-[56px]"
            >
              Unpacking Made

              <span className="block text-[#17B1E7]">
                Simple & Efficient.
              </span>
            </motion.h1>

            {/* Description */}

            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-2xl text-sm leading-6 text-white/70 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg"
            >
              Simplify your supply chain with professional container unpacking
              services across Sydney and Brisbane. From unloading and sorting
              to storage and distribution, PAT Express helps keep your goods
              moving.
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
                href="#container-benefits"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-white/40 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:border-[#17B1E7] hover:bg-[#17B1E7]/10 sm:w-auto sm:px-7 sm:py-4"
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
              className="absolute -bottom-1 -right-2 h-40 w-40 rounded-2xl bg-[#FFD600] sm:h-48 sm:w-48"
            />

            <div className="relative h-[420px] overflow-hidden rounded-2xl shadow-xl sm:h-[500px]">

              <Image
                src="/images/services/container/what.jpg"
                alt="Container unpacking and warehouse operations"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/30 to-transparent" />

            </div>

            {/* Floating Package Badge */}

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-2 top-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-xl sm:-left-6 sm:p-6"
            >

              <div className="flex items-center gap-3">

                <div className="rounded-xl bg-[#17B1E7]/10 p-3 text-[#17B1E7]">
                  <Boxes size={27} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    Container Handling
                  </p>

                  <p className="text-lg font-bold text-[#101820]">
                    PAT Express
                  </p>
                </div>

              </div>

            </motion.div>

            {/* Bottom Badge */}

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-4 right-5 flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-5 py-4 shadow-xl sm:right-10"
            >

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFD600]/20 text-[#101820]">
                <PackageCheck size={21} />
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Reliable processing
                </p>

                <p className="text-sm font-bold text-[#101820]">
                  Goods Handling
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
              Efficient Logistics Support
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-bold leading-tight text-[#101820] sm:text-4xl lg:text-5xl"
            >
              Making Container Unpacking Easier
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

            <div className="mt-8 space-y-5">

              {[
                "Professional unloading and handling of containerised goods.",
                "Organised sorting and preparation of incoming stock.",
                "Flexible warehouse storage and inventory support.",
                "Coordination of onward transport and distribution.",
              ].map((item) => (
                <motion.div
                  variants={fadeUp}
                  key={item}
                  className="flex items-start gap-4"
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

                <ArrowRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

            </motion.div>

          </motion.div>

        </div>

      </section>

      {/* =====================================================
          SHARED SERVICES
      ===================================================== */}

      <Service />

      {/* =====================================================
          OUR PROCESS
      ===================================================== */}

      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">

        <div className="pointer-events-none absolute right-0 top-20 h-64 w-64 rounded-full bg-[#17B1E7]/[0.04] blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="Our Process"
            title="From Container Arrival to Ready for Distribution"
            description="A clear and organised process helps your goods move efficiently from arrival through to their next destination."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >

            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  className="group relative min-h-[290px] overflow-hidden rounded-xl border border-gray-200 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#17B1E7] hover:shadow-xl"
                >

                  <div className="mb-9 flex items-center justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition-all duration-300 group-hover:bg-[#17B1E7] group-hover:text-white">
                      <Icon size={27} strokeWidth={1.8} />
                    </div>

                    <span className="text-5xl font-bold text-gray-100 transition-colors group-hover:text-[#17B1E7]/10">
                      {step.number}
                    </span>

                  </div>

                  <h3 className="text-xl font-bold text-[#101820]">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {step.description}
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

      {/* =====================================================
          HOW WE WORK
      ===================================================== */}

      <HowWeWork />

      {/* =====================================================
          STORAGE & ADDITIONAL SERVICES
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#080E15] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-24">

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
                className="absolute -bottom-1 -left-2 h-40 w-40 rounded-2xl bg-[#17B1E7] sm:h-48 sm:w-48"
              />

              <div className="relative h-[420px] overflow-hidden rounded-2xl shadow-xl sm:h-[500px]">

                <Image
                  src="/images/services/container/beyond.jpg"
                  alt="Warehouse storage and logistics services"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080D14]/30 to-transparent" />

              </div>

              {/* Floating Warehouse Badge */}

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-2 top-8 rounded-2xl border border-white/10 bg-[#141820] p-5 shadow-xl sm:-right-6 sm:p-6"
              >

                <div className="flex items-center gap-3">

                  <div className="rounded-xl bg-[#17B1E7]/15 p-3 text-[#17B1E7]">
                    <Warehouse size={27} />
                  </div>

                  <div>
                    <p className="text-xs text-white/50">
                      Flexible Solutions
                    </p>

                    <p className="text-base font-bold text-white">
                      Warehouse Support
                    </p>
                  </div>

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
                className="block text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]"
              >
                Beyond Unpacking
              </motion.span>

              <motion.h2
                variants={fadeUp}
                className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
              >
                More Than Just Container Unpacking
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mt-7 text-base leading-8 text-white/65"
              >
                Our support can extend beyond unloading. We help businesses
                manage their goods with additional warehouse and logistics
                services.
              </motion.p>

              <div className="mt-9 space-y-7">

                {storageServices.map((item) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      variants={fadeUp}
                      key={item.title}
                      className="group flex gap-5 rounded-xl border border-white/10 bg-[#141820]/60 p-5 transition-all duration-300 hover:border-[#17B1E7]/40 hover:bg-[#171D27]"
                    >

                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#17B1E7]/15 text-[#17B1E7] transition-all duration-300 group-hover:bg-[#17B1E7] group-hover:text-white">
                        <Icon size={27} />
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-white">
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

        </div>

      </section>

      {/* =====================================================
          SERVICE LOCATIONS
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#F5F8FA] py-20 sm:py-24 lg:py-28">

        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#17B1E7]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <SectionHeading
            eyebrow="Where We Operate"
            title="Container Unpacking Across Key Australian Locations"
            description="PAT Express supports container unpacking requirements across Sydney and Brisbane, helping businesses manage incoming freight and distribution."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-7 md:grid-cols-2"
          >

            {locations.map((location) => (
              <motion.div
                variants={fadeUp}
                key={location.city}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#17B1E7] hover:shadow-xl"
              >

                <div className="relative h-[300px] overflow-hidden">

                  <Image
                    src={location.image}
                    alt={`${location.city} container unpacking services`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/80 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-7 flex items-center gap-3 text-white">

                    <MapPin size={23} className="text-[#FFD600]" />

                    <h3 className="text-2xl font-bold">
                      {location.city}
                    </h3>

                  </div>

                </div>

                <div className="p-8">

                  <p className="text-sm leading-7 text-gray-600 sm:text-base">
                    {location.description}
                  </p>

                  <Link
                    href="/contact"
                    className="group/link mt-6 inline-flex items-center gap-3 font-bold text-[#17B1E7] transition-all duration-300 hover:gap-5"
                  >
                    Enquire Now

                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover/link:translate-x-1"
                    />
                  </Link>

                  <div className="mt-7 h-1 w-12 rounded-full bg-[#FFD600] transition-all duration-500 group-hover:w-full" />

                </div>

              </motion.div>
            ))}

          </motion.div>

        </div>

      </section>

    </main>
  );
}
