
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  RefreshCw,
  Clock3,
  Globe2,
  CheckCircle2,
  MapPin,
  Truck,
  Package,
  Ship,
  Plane,
  Boxes,
  Warehouse,
} from "lucide-react";

import Service from "@/app/component/service";
import HowWeWork from "@/app/component/howwework";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Industry Experience",
    description:
      "Our team understands the practical demands of logistics and supply chain management.",
  },
  {
    icon: RefreshCw,
    title: "Flexible Solutions",
    description:
      "Logistics services can be tailored to your business operations and changing requirements.",
  },
  {
    icon: Clock3,
    title: "Operational Efficiency",
    description:
      "Streamlined workflows help reduce unnecessary complexity across storage and fulfilment.",
  },
  {
    icon: Globe2,
    title: "Greater Visibility",
    description:
      "Access useful information about stock, orders and shipments through modern systems.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const viewport = { once: true, amount: 0.2 };

export default function FreightForwardingPage() {
  return (
    <main className="service-detail-page overflow-hidden bg-white">

      {/* HERO SECTION */}

    
{/* HERO SECTION */}

<section className="relative flex min-h-[480px] items-center overflow-hidden bg-[#05070C] sm:min-h-[540px] lg:min-h-[750px]">

  {/* Background Image */}
  <Image
    src="/images/services/Freight/banner.webp"
    alt="Freight forwarding and logistics"
    fill
    priority
    sizes="100vw"
    className="object-cover object-center opacity-85"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/55" />

  {/* Background Decorations */}
  <div className="absolute -right-40 top-0 hidden h-full w-[45%] skew-x-[-18deg] bg-[#17B1E7]/10 lg:block" />

  <motion.div
    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    className="absolute -right-32 top-10 hidden h-[400px] w-[400px] rounded-full border border-[#17B1E7]/20 lg:block"
  />

  <motion.div
    animate={{ y: [0, 15, 0] }}
    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    className="absolute right-[15%] top-24 hidden h-24 w-24 rounded-2xl border border-[#FFD600]/30 bg-[#FFD600]/5 lg:block"
  />

  {/* Bottom Accent */}
  <div className="absolute bottom-0 left-0 h-1.5 w-40 bg-[#FFD600]" />

  {/* Hero Content */}
  <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:px-10 lg:py-16">

    {/* LEFT CONTENT */}
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="max-w-4xl"
    >

      {/* Label */}
      <motion.div
        variants={fadeUp}
        className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#17B1E7]/40 bg-[#17B1E7]/10 px-4 py-2 sm:mb-6 sm:px-5"
      >
        <span className="h-2 w-2 rounded-full bg-[#FFD600]" />

        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:text-xs sm:tracking-[0.2em]">
          Freight Forwarding Solutions
        </span>
      </motion.div>

      {/* Heading */}
      <motion.h1
        variants={fadeUp}
        className="text-[32px] font-bold leading-[1.13] tracking-tight text-white sm:text-[42px] sm:leading-[1.15] md:text-[48px] lg:text-[54px] xl:text-[56px]"
      >
        <span className="block">
          Moving Your Business
        </span>

        <span className="block text-[#17B1E7]">
          Forward, Worldwide.
        </span>
      </motion.h1>

      {/* Description */}
      <motion.p
        variants={fadeUp}
        className="mt-4 max-w-2xl text-sm leading-6 text-white/70 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg"
      >
        Reliable freight forwarding solutions designed to keep your
        business connected. From international shipping to local
        distribution, PAT Express helps move your cargo with confidence.
      </motion.p>

      {/* Buttons */}
      <motion.div
        variants={fadeUp}
        className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4"
      >
        <Link
          href="/contact"
          className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#FFD600] px-6 py-3.5 text-sm font-bold text-[#05070C] transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:w-auto sm:px-7 sm:py-4 sm:text-base"
        >
          Get a Quote

          <ArrowUpRight
            size={19}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>

        <Link
          href="#freight-introduction"
          className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#17B1E7] hover:bg-[#17B1E7]/10 sm:w-auto sm:px-7 sm:py-4 sm:text-base"
        >
          Explore Solutions

          <ArrowRight size={18} />
        </Link>
      </motion.div>
    </motion.div>

    {/* RIGHT SIDE - FLOATING ICONS */}
    <div className="relative hidden h-[340px] items-center justify-center lg:flex">

      {/* Main Truck Icon */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, -3, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-[#17B1E7]/30 bg-[#17B1E7]/10 text-[#17B1E7] shadow-[0_0_70px_rgba(23,177,231,0.15)] xl:h-36 xl:w-36"
      >
        <Truck size={65} strokeWidth={1.2} className="xl:h-[85px] xl:w-[85px]" />
      </motion.div>

      {/* Package Icon */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-10 top-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FFD600]/30 bg-[#FFD600]/10 text-[#FFD600]"
      >
        <Package size={32} strokeWidth={1.5} />
      </motion.div>

      {/* Ship Icon */}
      <motion.div
        animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#17B1E7]/30 bg-[#17B1E7]/10 text-[#17B1E7]"
      >
        <Ship size={32} strokeWidth={1.5} />
      </motion.div>

      {/* Plane Icon */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-2 right-12 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-white"
      >
        <Plane size={27} strokeWidth={1.5} />
      </motion.div>

      {/* Decorative Dots */}
      <span className="absolute left-16 top-12 h-3 w-3 rounded-full bg-[#FFD600]" />
      <span className="absolute right-0 top-40 h-2 w-2 rounded-full bg-[#17B1E7]" />
      <span className="absolute bottom-20 right-28 h-2.5 w-2.5 rounded-full bg-[#FFD600]" />

      {/* Orbit Circles */}
      <div className="absolute h-[260px] w-[260px] rounded-full border border-dashed border-white/10" />
      <div className="absolute h-[330px] w-[330px] rounded-full border border-white/5" />

    </div>
  </div>
</section>


      {/* FREIGHT INTRODUCTION */}

      <section
        id="freight-introduction"
        className="relative overflow-hidden bg-[#F5F8FA] py-20 sm:py-24 lg:py-28"
      >
        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#17B1E7]/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">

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
              Freight Forwarding
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-bold leading-tight text-[#101820] sm:text-4xl lg:text-5xl"
            >
              Connecting Your Cargo
              <span className="text-[#17B1E7]">
                {" "}To Every Destination.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 text-base leading-8 text-gray-600"
            >
              At PAT Express, we provide dependable freight forwarding and
              transportation solutions to help businesses move goods
              efficiently. We understand that every shipment matters, which
              is why we focus on practical planning, clear communication and
              reliable coordination.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-8 text-gray-600"
            >
              Whether you are transporting goods domestically or managing
              international freight, our team works to simplify the process
              and provide a smooth experience from beginning to end.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#17B1E7] px-7 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#101820]"
              >
                Discuss Your Freight Needs
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* INTRO IMAGE */}

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative px-3 pb-5"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-1 -left-2 h-40 w-40 rounded-2xl bg-[#FFD600]"
            />

            <div className="relative h-[420px] overflow-hidden rounded-2xl shadow-xl sm:h-[500px]">
              <Image
                src="/images/services/Freight/soluction.webp"
                alt="Freight forwarding logistics solutions"
                fill
                unoptimized
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/25 to-transparent" />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-2 top-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-xl sm:-right-6 sm:p-6"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#17B1E7]/10 p-3 text-[#17B1E7]">
                  <Truck size={28} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500">
                    Your Logistics Partner
                  </p>
                  <p className="text-lg font-bold text-[#101820]">
                    PAT Express
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 left-5 flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-5 py-4 shadow-xl sm:left-10"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFD600]/20 text-[#101820]">
                <Package size={21} />
              </div>
              <div>
                <p className="text-xs text-gray-500">
                  Freight made simpler
                </p>
                <p className="text-sm font-bold text-[#101820]">
                  End-to-end support
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}

      <Service />

      {/* WHY PAT EXPRESS */}

      <section className="relative overflow-hidden bg-[#080E15] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-24">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#17B1E7]/[0.05] blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.7 }}
            >
              <span className="mb-6 block text-xs font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
                The PAT Express Difference
              </span>

              <h2 className="max-w-xl text-4xl font-bold leading-[1.18] tracking-tight sm:text-5xl">
                More than storage.
                <span className="mt-2 block text-[#17B1E7]">
                  A smarter way to move.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-sm leading-8 text-white/65 sm:text-base">
                Your logistics partner should make business operations easier.
                PAT Express brings together practical logistics experience,
                flexible services and technology to help support your supply chain.
              </p>

              <Link
                href="/about"
                className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 text-sm font-bold text-[#080E15] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Work With PAT Express
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.12 },
                },
              }}
              className="grid gap-5 sm:grid-cols-2"
            >
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <motion.div
                    key={benefit.title}
                    variants={{
                      hidden: { opacity: 0, y: 25 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.55, ease: "easeOut" },
                      },
                    }}
                    className="group min-h-[245px] rounded-2xl border border-white/10 bg-[#141820] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#17B1E7]/40 hover:bg-[#171D27]"
                  >
                    <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-[#17B1E7]/15 text-[#17B1E7] transition-all duration-300 group-hover:bg-[#17B1E7] group-hover:text-white">
                      <Icon size={23} strokeWidth={2} />
                    </div>

                    <h3 className="text-lg font-bold tracking-tight text-white">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-white/65">
                      {benefit.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}

      <HowWeWork />

      {/* AUSTRALIA - VIETNAM TRADE LANE */}

      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">

          {/* IMAGE */}

          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative px-3 pb-5"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-2 -top-2 h-32 w-32 rounded-2xl bg-[#17B1E7]"
            />

            <div className="relative h-[380px] overflow-hidden rounded-2xl shadow-xl sm:h-[460px]">
              <Image
                src="/images/services/Freight/International.jpg"
                alt="International freight transportation"
                fill
                unoptimized
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-3 -right-2 rounded-xl bg-[#FFD600] p-5 shadow-xl sm:-right-6 sm:p-7"
            >
              <div className="flex items-center gap-3 text-[#101820]">
                <MapPin size={26} />
                <div>
                  <p className="text-sm font-semibold">Connecting</p>
                  <p className="font-bold">Australia & Vietnam</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* CONTENT */}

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
              International Freight
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-bold leading-tight text-[#101820] sm:text-4xl lg:text-5xl"
            >
              Connecting
              <span className="text-[#17B1E7]">
                {" "}Australia & Vietnam.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 leading-8 text-gray-600"
            >
              PAT Express supports freight movement between Australia and
              Vietnam, helping businesses coordinate their international
              transportation requirements.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 leading-8 text-gray-600"
            >
              Our team focuses on clear communication and dependable
              coordination to help simplify cross-border freight movements
              and support your supply chain.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col gap-4"
            >
              {[
                "International freight coordination",
                "Shipment planning and communication",
                "Reliable logistics support",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-[#17B1E7]"
                  />
                  <span className="font-medium text-[#101820]">
                    {item}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10">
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
        </div>
      </section>

    </main>
  );
}
