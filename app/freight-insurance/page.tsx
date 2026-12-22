
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  ShieldCheck,
  Package,
  Truck,
  ClipboardCheck,
  Warehouse,
  Globe2,
  CheckCircle2,
  CircleCheck,
  FileCheck,
  ShieldAlert,
} from "lucide-react";

const insuranceOptions = [
  {
    icon: Package,
    number: "01",
    title: "Goods in Transit",
    description:
      "Explore insurance options for goods while they are being transported, helping you manage the financial risks associated with freight movement.",
  },
  {
    icon: Truck,
    number: "02",
    title: "Domestic Freight",
    description:
      "Discuss suitable insurance arrangements for goods moving between locations across Australia, based on your transport requirements.",
  },
  {
    icon: Globe2,
    number: "03",
    title: "International Freight",
    description:
      "Consider insurance requirements for international shipments and the different stages involved in moving goods across borders.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Risk Awareness",
    description:
      "Understand potential transport risks and consider appropriate insurance arrangements for your freight.",
  },
  {
    icon: ClipboardCheck,
    title: "Informed Decisions",
    description:
      "Get clarity around insurance requirements, policy conditions and the options available for your shipment.",
  },
  {
    icon: Warehouse,
    title: "Supply Chain Support",
    description:
      "Consider freight insurance as part of a broader approach to managing your logistics and supply chain.",
  },
];

const process = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Discuss Your Requirements",
    description:
      "Tell us about your freight, shipment value, transport routes and specific insurance requirements.",
  },
  {
    number: "02",
    icon: FileCheck,
    title: "Explore Available Options",
    description:
      "Our team can help you understand the relevant insurance arrangements and applicable policy conditions.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Review Before Shipping",
    description:
      "Review the applicable terms, conditions, exclusions and documentation before proceeding with your shipment.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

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
      variants={fadeUp}
      className="mx-auto mb-14 max-w-3xl text-center"
    >
      <span className="mb-4 inline-flex rounded-full border border-[#17B1E7]/30 bg-[#17B1E7]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
        {eyebrow}
      </span>

      <h2
        className={`text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-[#080E15]"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mx-auto mt-5 max-w-2xl text-base leading-8 ${
            light ? "text-white/65" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

export default function FreightInsurancePage() {
  return (
    <main className="overflow-hidden bg-white text-[#080E15]">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[680px] items-center overflow-hidden bg-[#05070C] px-5 py-24 text-white sm:px-8 lg:px-10">

        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/insurance/banner.avif"
            alt="Freight insurance and logistics"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/70 via-transparent to-[#05070C]/20" />
        </div>

        {/* Decorative Background */}
        <div className="absolute -right-32 top-0 h-[600px] w-[420px] -skew-x-12 bg-[#17B1E7]/15 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-1.5 w-full bg-[#FFD600]" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">

          {/* Hero Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp}>
              <div className="mb-7 flex flex-wrap items-center gap-3 text-sm font-semibold text-white/65">
                <Link href="/" className="transition hover:text-[#17B1E7]">
                  Home
                </Link>

                <span className="text-[#FFD600]">/</span>

                <span className="text-[#17B1E7]">Freight Insurance</span>
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#FFD600]" />
                Freight Protection Solutions
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-7 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Protect Your Freight.
              <span className="block text-[#17B1E7]">
                Move with Confidence.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg"
            >
              Freight insurance is an important consideration when
              transporting valuable goods. Explore insurance options
              that help you manage the risks involved in moving your
              freight across Australia and beyond.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 font-bold text-[#080E15] transition hover:bg-white"
              >
                Request a Quote
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="tel:1300492798"
                className="inline-flex items-center gap-3 rounded-xl border border-white/25 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition hover:border-[#17B1E7] hover:bg-[#17B1E7]/15"
              >
                <Phone size={19} className="text-[#17B1E7]" />
                1300 492 798
              </a>
            </motion.div>
          </motion.div>

          {/* HERO FLOATING ICONS */}
          <div className="relative mx-auto hidden h-[440px] w-full max-w-[480px] lg:block">

            <div className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#17B1E7]/20" />

            <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFD600]/20" />

            {/* Main Icon */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-1/2 top-1/2 flex h-48 w-48 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[36px] border border-[#17B1E7]/30 bg-[#17B1E7]/10 shadow-[0_0_80px_rgba(23,177,231,0.2)] backdrop-blur-xl"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-[#17B1E7] text-white shadow-lg shadow-[#17B1E7]/30">
                  <ShieldCheck size={54} strokeWidth={1.5} />
                </div>

                <span className="text-sm font-bold tracking-wide text-white">
                  Freight Protection
                </span>
              </div>
            </motion.div>

            {/* Floating Card 1 */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-0 top-8 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#111923]/90 p-4 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFD600] text-[#080E15]">
                <Package size={25} />
              </div>

              <div>
                <p className="text-sm font-bold text-white">Goods in Transit</p>
                <p className="mt-1 text-xs text-white/50">
                  Shipment protection
                </p>
              </div>
            </motion.div>

            {/* Floating Card 2 */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 5.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-0 top-20 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#111923]/90 p-4 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#17B1E7] text-white">
                <Truck size={25} />
              </div>

              <div>
                <p className="text-sm font-bold text-white">Freight Movement</p>
                <p className="mt-1 text-xs text-white/50">
                  Domestic transport
                </p>
              </div>
            </motion.div>

            {/* Floating Card 3 */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-8 left-0 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#111923]/90 p-4 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#17B1E7]">
                <Globe2 size={25} />
              </div>

              <div>
                <p className="text-sm font-bold text-white">Global Freight</p>
                <p className="mt-1 text-xs text-white/50">
                  International shipments
                </p>
              </div>
            </motion.div>

            {/* Floating Card 4 */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-4 right-0 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#111923]/90 p-4 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFD600] text-[#080E15]">
                <ClipboardCheck size={25} />
              </div>

              <div>
                <p className="text-sm font-bold text-white">Informed Decisions</p>
                <p className="mt-1 text-xs text-white/50">
                  Review your options
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="relative"
          >
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-2xl bg-[#FFD600]" />

            <div className="relative h-[380px] overflow-hidden rounded-3xl sm:h-[500px]">
              <Image
                src="/images/insurance/about.avif"
                alt="Freight and warehouse logistics"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/70 to-transparent" />

              <div className="absolute bottom-10 left-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  PAT EXPRESS
                </p>
                <h3 className="mt-2 max-w-sm text-2xl font-bold text-white sm:text-3xl">
                  Moving Goods. Managing Risk.
                </h3>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 flex items-center gap-4 rounded-xl bg-[#05070C] p-5 shadow-xl sm:-left-8">
              <ShieldCheck size={35} className="text-[#17B1E7]" />
              <div>
                <p className="text-sm font-bold text-white">
                  Freight Protection
                </p>
                <p className="mt-1 text-xs text-white/55">
                  Make informed decisions
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <motion.span
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]"
            >
              FREIGHT PROTECTION
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl"
            >
              Every Shipment
              <span className="block text-[#17B1E7]">
                Deserves Consideration.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 leading-8 text-gray-600"
            >
              Transporting goods involves a range of risks, from accidental
              damage to unexpected events during transit. Having the right
              insurance arrangements can help businesses manage potential
              financial exposure.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 leading-8 text-gray-600"
            >
              At PAT Express, we understand the importance of protecting your
              freight throughout the logistics process. We can help you
              understand the insurance considerations relevant to your transport
              requirements.
            </motion.p>

            <motion.div variants={staggerContainer} className="mt-8 space-y-4">
              {[
                "Understand potential freight and transit risks.",
                "Explore domestic and international freight considerations.",
                "Review relevant insurance terms and conditions.",
                "Make informed decisions before your shipment moves.",
              ].map((item) => (
                <motion.div
                  key={item}
                  variants={fadeUp}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={21}
                    className="mt-1 shrink-0 text-[#17B1E7]"
                  />
                  <span className="leading-7 text-gray-700">{item}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-9">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 font-bold text-black transition hover:bg-[#17B1E7]"
              >
                Talk to Our Team
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* INSURANCE OPTIONS */}
      <section className="bg-[#F4F8FA] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
          >
            <SectionHeading
              eyebrow="Insurance Considerations"
              title="Consider Protection at Every Stage."
              description="Different shipments have different requirements. Understanding your freight movements can help you identify the insurance considerations that matter to your business."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {insuranceOptions.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.number}
                    variants={fadeUp}
                    className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#17B1E7] hover:shadow-xl"
                  >
                    <div className="absolute right-6 top-5 text-5xl font-extrabold text-gray-100 transition group-hover:text-[#17B1E7]/10">
                      {item.number}
                    </div>

                    <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition group-hover:bg-[#17B1E7] group-hover:text-white">
                      <Icon size={30} strokeWidth={1.8} />
                    </div>

                    <h3 className="text-xl font-bold text-[#05070C]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-600">
                      {item.description}
                    </p>

                    <div className="mt-8 h-1 w-12 rounded-full bg-[#FFD600] transition-all duration-300 group-hover:w-24" />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY CONSIDER FREIGHT INSURANCE */}
      <section className="relative overflow-hidden bg-[#080E15] px-5 py-24 text-white sm:px-8 lg:px-10 lg:py-28">

        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#17B1E7]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#FFD600]/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Left Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.span
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]"
            >
              WHY IT MATTERS
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl"
            >
              More Confidence
              <span className="block text-[#17B1E7]">
                in Every Shipment.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-lg leading-8 text-white/65"
            >
              Unexpected events can affect the movement and value of your
              goods. Understanding your insurance options allows you to make
              more informed decisions when planning your logistics.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 font-bold text-[#080E15] transition hover:bg-white"
              >
                Discuss Your Requirements
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Benefit Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="space-y-5"
          >
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="group flex gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-[#17B1E7]/50 hover:bg-white/[0.07]"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#17B1E7]/15 text-[#17B1E7] transition group-hover:bg-[#17B1E7] group-hover:text-white">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-white/55">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
          >
            <SectionHeading
              eyebrow="Our Process"
              title="Getting Started Is Simple."
              description="Start with a conversation about your freight and understand the insurance considerations before your goods begin their journey."
            />

            <div className="grid gap-6 md:grid-cols-3">
              {process.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.number}
                    variants={fadeUp}
                    className="group rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#17B1E7]/50 hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-5xl font-extrabold text-slate-100 transition group-hover:text-[#17B1E7]/20">
                        {item.number}
                      </span>

                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition group-hover:bg-[#17B1E7] group-hover:text-white">
                        <Icon size={27} />
                      </div>
                    </div>

                    <h3 className="mt-8 text-xl font-bold text-[#080E15]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-600">
                      {item.description}
                    </p>

                    <div className="mt-7 h-1 w-12 rounded-full bg-[#FFD600] transition-all duration-300 group-hover:w-20" />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* INSURANCE DISCLAIMER */}
      <section className="bg-[#F4F8FA] px-5 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7]">
            <ShieldAlert size={23} />
          </div>

          <div>
            <h3 className="font-bold text-[#080E15]">
              Important Insurance Information
            </h3>

            <p className="mt-2 text-xs leading-6 text-gray-500 sm:text-sm">
              Insurance availability, coverage, limits, exclusions and
              conditions depend on the applicable policy and insurer. This
              page provides general information only and does not constitute
              insurance advice or a guarantee of coverage. Please review the
              relevant policy documentation before making any insurance
              decisions.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
