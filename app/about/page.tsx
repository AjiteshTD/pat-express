
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Truck,
  Package,
  Warehouse,
  Boxes,
  Building2,
  ShieldCheck,
  Lightbulb,
  Leaf,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Freight Forwarding",
    description:
      "Reliable freight solutions that keep your goods moving efficiently across domestic and international supply chains.",
    icon: Truck,
  },
  {
    number: "02",
    title: "Third-Party Logistics",
    description:
      "Flexible 3PL services designed to simplify your operations, improve efficiency and support business growth.",
    icon: Warehouse,
  },
  {
    number: "03",
    title: "Project Logistics",
    description:
      "Carefully coordinated logistics solutions for complex projects, specialised cargo and unique delivery requirements.",
    icon: Boxes,
  },
  {
    number: "04",
    title: "Container Unpack",
    description:
      "Efficient container unloading and handling services to help your products move smoothly through the supply chain.",
    icon: Package,
  },
  {
    number: "05",
    title: "Commercial Furniture Installation",
    description:
      "Professional delivery and installation support for commercial furniture and workplace projects.",
    icon: Building2,
  },
];

const values = [
  {
    number: "01",
    title: "Customer First",
    description:
      "We put our customers at the centre of everything we do, building strong relationships through dependable service and clear communication.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Innovation",
    description:
      "We continuously look for smarter ways to manage logistics, improve processes and create better experiences for our customers.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Sustainability",
    description:
      "We believe in responsible business practices and making thoughtful decisions that support a more sustainable future.",
    icon: Leaf,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-black">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden bg-black  sm:min-h-[680px] ">
        <div className="absolute inset-0">
          <img
            src="/images/about/aboutbanner.webp"
            alt="PAT Express logistics operations"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#17B1E7]" />
              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#FFD600]">
                About PAT Express
              </span>
            </div>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Moving business
              <br />
              <span className="text-[#17B1E7]">
                forward since 2006.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              We help Australian businesses move forward with practical,
              reliable and customer-focused logistics solutions.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#17B1E7] px-8 py-4 text-sm font-bold text-black transition duration-300 hover:bg-[#FFD600]"
              >
                Talk to Our Team
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 right-0 hidden h-2 w-1/3 rounded-tl-full bg-[#FFD600] md:block" />
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-20">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#17B1E7]" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
                Who We Are
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Logistics is what we do.
              <span className="text-[#17B1E7]">
                {" "}Your success is why.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-black/65">
              Since 2006, PAT Express has been focused on helping businesses
              simplify the complexities of logistics. We understand that
              efficient transport, handling and coordination are essential
              to keeping businesses moving.
            </p>

            <p className="mt-5 text-base leading-8 text-black/65">
              Our approach is built around dependable service, practical
              solutions and strong customer relationships. We work to
              understand each customer&apos;s requirements and deliver logistics
              support that fits their operations.
            </p>

            <div className="mt-9 space-y-4">
              {[
                "Customer-focused logistics solutions",
                "Practical and flexible service",
                "Commitment to continuous improvement",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-[#17B1E7]"
                  />
                  <span className="text-sm font-semibold text-black/80">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="group mt-10 inline-flex items-center gap-3 rounded-xl border border-[#17B1E7] px-6 py-3 text-sm font-bold transition duration-300 hover:bg-[#17B1E7] hover:text-black"
            >
              Get to Know Us
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-2 mb-8"
          >
            <div className="relative overflow-hidden rounded-[28px] shadow-xl sm:rounded-[36px]">
              <img
                src="/images/about/whoweare.webp"
                alt="PAT Express transport and logistics"
                className="h-[420px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[540px]"
              />
            </div>

            <div className="absolute -bottom-7 -left-3 rounded-2xl bg-[#FFD600] p-7 shadow-xl sm:-left-7 sm:p-9">
              <p className="text-5xl font-bold tracking-tight text-black">
                2006
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-black/70">
                Established
              </p>
            </div>

            <div className="absolute -right-3 -top-3 -z-10 h-24 w-24 rounded-tr-[28px] border-r-4 border-t-4 border-[#17B1E7] sm:-right-5 sm:-top-5" />
          </motion.div>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="bg-[#F5F8FA] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 bg-[#17B1E7]" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
                What Matters to Us
              </span>
              <span className="h-[2px] w-8 bg-[#17B1E7]" />
            </div>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              The values behind
              <span className="text-[#17B1E7]">
                {" "}every delivery.
              </span>
            </h2>

            <p className="mt-5 leading-8 text-black/60">
              Our values guide the way we work, the decisions we make and
              the relationships we build.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="group relative overflow-hidden rounded-[24px] border border-black/5 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-10"
                >
                  <div className="mb-12 flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#17B1E7]/10 text-[#17B1E7] transition duration-300 group-hover:bg-[#17B1E7] group-hover:text-black">
                      <Icon size={27} />
                    </div>

                    <span className="text-5xl font-bold text-black/[0.06]">
                      {value.number}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold">{value.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-black/60">
                    {value.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-1 w-0 rounded-full bg-[#FFD600] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-white px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#17B1E7]" />
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
                  What We Do
                </span>
              </div>

              <h2 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                One logistics partner.
                <span className="text-[#17B1E7]">
                  {" "}Multiple solutions.
                </span>
              </h2>
            </motion.div>

            <p className="max-w-xl leading-8 text-black/60 lg:justify-self-end">
              From freight forwarding to specialised logistics support,
              our services are designed to help businesses manage their
              supply chains with greater confidence.
            </p>
          </div>

          <div className="overflow-hidden rounded-[24px] border border-black/10">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group grid gap-5 border-b border-black/10 px-5 py-8 transition last:border-b-0 hover:bg-[#F5F8FA] sm:grid-cols-[70px_1fr_2fr_60px] sm:items-center sm:px-7"
                >
                  <span className="text-sm font-bold text-[#17B1E7]">
                    {service.number}
                  </span>

                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition duration-300 group-hover:bg-[#17B1E7] group-hover:text-black">
                      <Icon size={23} />
                    </div>

                    <h3 className="text-lg font-bold sm:text-xl">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-7 text-black/60">
                    {service.description}
                  </p>

                  <Link
                    href="/contact"
                    aria-label={`Enquire about ${service.title}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 transition duration-300 group-hover:border-[#FFD600] group-hover:bg-[#FFD600]"
                  >
                    <ArrowUpRight size={20} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MISSION & VISION SECTION */}
      <section className="relative overflow-hidden bg-[#F5F8FA] px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:sticky lg:top-32 lg:self-start"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#17B1E7]" />
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
                  Our Purpose
                </span>
              </div>

              <h2 className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                Moving goods.
                <br />
                <span className="text-[#17B1E7]">Building trust.</span>
                <br />
                Creating progress.
              </h2>

              <p className="mt-7 max-w-md text-base leading-8 text-black/60">
                Everything we do is guided by a clear purpose: making logistics
                simpler, more reliable and more effective for the businesses
                we support.
              </p>

              <div className="mt-10 h-1 w-24 rounded-full bg-[#FFD600]" />
            </motion.div>

            {/* RIGHT CONTENT */}
            <div className="space-y-6">

              {/* MISSION */}
              <motion.div
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="rounded-[28px] border border-black/5 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-11"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
                    01 / Our Mission
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#17B1E7]/30 bg-[#17B1E7]/10 text-[#17B1E7]">
                    <ShieldCheck size={23} />
                  </div>
                </div>

                <h3 className="max-w-lg text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  Making logistics simpler for every business.
                </h3>

                <p className="mt-6 max-w-xl text-sm leading-8 text-black/60 sm:text-base">
                  To simplify the complexities of logistics through reliable,
                  customer-focused and innovative solutions, giving businesses
                  more time to focus on growth and what matters most.
                </p>

                <div className="mt-9 h-[3px] w-16 rounded-full bg-[#17B1E7]" />
              </motion.div>

              {/* VISION */}
              <motion.div
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="rounded-[28px] border border-black/5 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-11"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
                    02 / Our Vision
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FFD600]/50 bg-[#FFD600]/20 text-black">
                    <Lightbulb size={23} />
                  </div>
                </div>

                <h3 className="max-w-lg text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  Becoming a trusted name in Australian logistics.
                </h3>

                <p className="mt-6 max-w-xl text-sm leading-8 text-black/60 sm:text-base">
                  To be the partner of choice for Australian businesses by
                  continuously improving the way goods move, supporting
                  sustainable growth and creating a positive impact on our
                  communities.
                </p>

                <div className="mt-9 h-[3px] w-16 rounded-full bg-[#FFD600]" />
              </motion.div>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
