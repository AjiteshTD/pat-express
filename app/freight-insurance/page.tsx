
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  ShieldCheck,
  Package,
  Truck,
  FileCheck,
  CheckCircle2,
  ClipboardCheck,
  Warehouse,
  Globe2,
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
    title: "Discuss Your Requirements",
    description:
      "Tell us about your freight, shipment value, transport routes and specific insurance requirements.",
  },
  {
    number: "02",
    title: "Explore Available Options",
    description:
      "Our team can help you understand the relevant insurance arrangements and applicable policy conditions.",
  },
  {
    number: "03",
    title: "Review Before Shipping",
    description:
      "Review the applicable terms, conditions, exclusions and documentation before proceeding with your shipment.",
  },
];

export default function FreightInsurancePage() {
  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}

      <section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#05070C]">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/40" />

        <div className="absolute -right-24 top-0 h-full w-[35%] skew-x-[-15deg] border-l border-[#17B1E7]/20 bg-[#17B1E7]/[0.05]" />

        <div className="absolute bottom-0 left-0 h-2 w-40 bg-[#FFD600]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 md:px-10 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >

            {/* Breadcrumb */}

            <div className="mb-7 flex flex-wrap items-center gap-3 text-sm font-semibold text-white/65">
              <Link href="/" className="transition hover:text-[#17B1E7]">
                Home
              </Link>

              <span className="text-[#FFD600]">/</span>

              <span className="text-[#17B1E7]">
                Freight Insurance
              </span>
            </div>

            {/* Main Heading */}

            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Protect your freight.
              <span className="block text-[#17B1E7]">
                Move with confidence.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Freight insurance is an important consideration when
              transporting valuable goods. Explore insurance options
              that help you manage the risks involved in moving your
              freight across Australia and beyond.
            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap items-center gap-4">

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-8 py-4 font-bold text-black transition hover:bg-[#17B1E7]"
              >
                Request a Quote

                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="tel:1300492798"
                className="inline-flex items-center gap-3 rounded-xl border border-white/40 px-8 py-4 font-semibold text-white transition hover:border-[#17B1E7] hover:bg-[#17B1E7]"
              >
                <Phone size={18} />
                1300 492 798
              </a>

            </div>

          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}

      <section className="bg-white py-24 md:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:px-10 lg:grid-cols-2 lg:px-8">

          {/* Left Content */}

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <div className="mb-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Freight Protection
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl">
              Every shipment
              <span className="block text-[#17B1E7]">
                deserves consideration.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-gray-600">
              Transporting goods involves a range of risks, from
              accidental damage to unexpected events during transit.
              Having the right insurance arrangements can help
              businesses manage potential financial exposure.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-600">
              At PAT Express, we understand the importance of
              protecting your freight throughout the logistics
              process. We can help you understand the insurance
              considerations relevant to your transport requirements.
            </p>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 border-b-2 border-[#FFD600] pb-2 text-sm font-bold text-[#05070C] transition hover:text-[#17B1E7]"
            >
              Talk to Our Team
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </motion.div>

          {/* Right Image */}

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >

            <div className="absolute -right-4 -top-4 h-full w-full rounded-2xl border-2 border-[#17B1E7]/30" />

            <div className="relative h-[350px] overflow-hidden rounded-2xl sm:h-[440px]">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85"
                alt="Freight and warehouse logistics"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/70 to-transparent" />

              <div className="absolute bottom-20 left-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  PAT Express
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

        </div>
      </section>

      {/* INSURANCE OPTIONS */}

      <section className="bg-[#F4F7FA] py-24 md:py-28">

        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          {/* Section Heading */}

          <div className="mx-auto mb-16 max-w-3xl text-center">

            <div className="mb-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Insurance Considerations
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl">
              Consider protection
              <span className="text-[#17B1E7]"> at every stage.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              Different shipments have different requirements.
              Understanding your freight movements can help you
              identify the insurance considerations that matter
              to your business.
            </p>

          </div>

          {/* Cards */}

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {insuranceOptions.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#17B1E7] hover:shadow-xl"
                >

                  <div className="absolute right-6 top-5 text-5xl font-extrabold text-gray-100 transition group-hover:text-[#17B1E7]/10">
                    {item.number}
                  </div>

                  <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-xl bg-[#17B1E7]/10 transition group-hover:bg-[#17B1E7]">
                    <Icon
                      size={30}
                      className="text-[#17B1E7] transition group-hover:text-white"
                    />
                  </div>

                  <h3 className="text-xl font-bold text-[#05070C]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>

                  <div className="mt-8 h-1 w-12 bg-[#FFD600] transition-all duration-300 group-hover:w-24" />

                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

      {/* WHY CONSIDER FREIGHT INSURANCE */}

      <section className="relative overflow-hidden bg-[#05070C] py-24 md:py-28">

        <div className="absolute -right-40 top-0 h-full w-[40%] -skew-x-12 border-l border-[#17B1E7]/15 bg-[#17B1E7]/[0.04]" />

        <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* Left Heading */}

            <div>

              <div className="mb-5">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                  Why It Matters
                </span>
              </div>

              <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
                More confidence
                <span className="block text-[#17B1E7]">
                  in every shipment.
                </span>
              </h2>

              <p className="mt-7 max-w-lg text-base leading-8 text-white/60">
                Unexpected events can affect the movement and value
                of your goods. Understanding your insurance options
                allows you to make more informed decisions when
                planning your logistics.
              </p>

              <Link
                href="/contact"
                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 text-sm font-bold text-black transition hover:bg-[#17B1E7]"
              >
                Discuss Your Requirements
                <ArrowUpRight size={18} />
              </Link>

            </div>

            {/* Right Benefits */}

            <div className="space-y-5">

              {benefits.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.12 }}
                    className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-[#17B1E7]/50"
                  >

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#17B1E7]/10">
                      <Icon size={26} className="text-[#17B1E7]" />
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

            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="bg-white py-24 md:py-28">

        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          <div className="mx-auto mb-16 max-w-3xl text-center">

            <div className="mb-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Simple Process
              </span>
            </div>

            <h2 className="text-3xl font-extrabold text-[#05070C] sm:text-4xl md:text-5xl">
              Getting started is simple.
            </h2>

            <p className="mt-5 text-base leading-8 text-gray-600">
              Start with a conversation about your freight and
              understand the insurance considerations before
              your goods begin their journey.
            </p>

          </div>

          <div className="grid gap-10 md:grid-cols-3">

            {process.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="rounded-2xl border border-gray-100 border-t-2 border-t-[#17B1E7] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >

                <span className="text-5xl font-extrabold text-[#17B1E7]/20">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-[#05070C]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>

              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* INSURANCE DISCLAIMER */}

      <div className="bg-[#F4F7FA] px-6 py-6">
        <p className="mx-auto max-w-7xl text-xs leading-6 text-gray-500">
          Insurance availability, coverage, limits, exclusions and
          conditions depend on the applicable policy and insurer.
          This page provides general information only and does not
          constitute insurance advice or a guarantee of coverage.
          Please review the relevant policy documentation before
          making any insurance decisions.
        </p>
      </div>

    </main>
  );
}
