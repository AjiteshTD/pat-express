"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Testimonial from "./component/testimonial";
import Client from "./component/client";
import Hero from "./component/hero";
import Service from "./component/service";
import Whychooseuse from "./component/whychooseuse"
import Howwework from "./component/howwework"
import {
  ArrowUpRight,
  Truck,
  Warehouse,
  Package,
  Boxes,
  ShieldCheck,
  Globe2,
  Headphones,
  Clock3,
  CheckCircle2,
  Plus,
} from "lucide-react";

// ========================================
// REUSABLE IMAGE COMPONENT
// ========================================

function HomeImage({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}

// ========================================
// FEATURES
// ========================================

const features = [
  {
    icon: Globe2,
    title: "Brisbane & Sydney",
    description:
      "Warehouse and logistics support for businesses operating in two of Australia's key markets.",
  },
  {
    icon: ShieldCheck,
    title: "Inventory Visibility",
    description:
      "Inventory tracking helps you monitor stock levels, movements and orders.",
  },
  {
    icon: Headphones,
    title: "Flexible 3PL",
    description:
      "Scalable storage, container unpacking and distribution shaped around your operation.",
  },
  {
    icon: Clock3,
    title: "Quick Onboarding",
    description:
      "A straightforward start to moving your logistics operations into reliable hands.",
  },
];

// ========================================
// WORKING PROCESS
// ========================================

const steps = [
  {
    number: "01",
    title: "Tell Us What You Need",
    description:
      "Share your freight, storage, project or installation requirements with our team.",
    icon: Headphones,
  },
  {
    number: "02",
    title: "Plan & Coordinate",
    description:
      "We discuss the requirements and coordinate the appropriate logistics support.",
    icon: Boxes,
  },
  {
    number: "03",
    title: "Move Forward",
    description:
      "Your logistics activities progress with a clear and coordinated approach.",
    icon: Truck,
  },
];

// ========================================
// FAQ
// ========================================

const faqs = [
  {
    question: "What industries does PAT Express support?",
    answer:
      "PAT Express supports eCommerce, retail, importers and distributors with flexible logistics services in Brisbane and Sydney.",
  },
  {
    question: "What logistics services are available?",
    answer:
      "Services include third party logistics, warehouse storage, inventory management, container unpacking, freight forwarding, project logistics and commercial furniture installation.",
  },
  {
    question: "Can you support high volume or seasonal inventory?",
    answer:
      "Yes. PAT Express's 3PL services are designed to scale with changing inventory levels and seasonal demand.",
  },
  {
    question: "Where are PAT Express's logistics services available?",
    answer:
      "PAT Express provides logistics and warehouse services for businesses in Brisbane and Sydney. Get in touch to discuss your requirements.",
  },
];

// ========================================
// ANIMATION VARIANTS
// ========================================

const reveal = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: "easeOut" as const,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

// ========================================
// HOME PAGE
// ========================================

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <main id="top" className="overflow-hidden bg-white text-black">
      {/* HERO COMPONENT */}
      <Hero />

      {/* ABOUT SECTION */}

      <section
        id="about"
        className="relative overflow-hidden bg-[#F7FAFC] px-5 py-24 sm:px-6 lg:py-32"
      >
        {/* Background decorations */}
        <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#17B1E7]/[0.07] blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#FFD600]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* LEFT IMAGE AREA */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[600px]"
          >
            {/* Decorative shape */}
            <motion.div
              animate={{ rotate: [0, 8, 0], scale: [1, 1.04, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-5 -top-5 h-32 w-32 rounded-2xl bg-[#FFD600] sm:-left-8 sm:-top-8 sm:h-40 sm:w-40"
            />

            {/* Main image */}
            <motion.div
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 h-[390px] overflow-hidden rounded-[28px] sm:h-[480px]"
            >
              <HomeImage
                src="/images/pat-express-air-freight.webp"
                alt="PAT Express freight and logistics operations"
                className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </motion.div>

            {/* Secondary image */}
            <motion.div
              initial={{ opacity: 0, y: 60, rotate: 5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="absolute -bottom-12 -right-2 z-20 h-[190px] w-[48%] overflow-hidden rounded-2xl border-[7px] border-[#F7FAFC] shadow-2xl sm:-right-8 sm:h-[235px]"
            >
              <HomeImage
                src="/images/about.webp"
                alt="PAT Express warehouse and logistics"
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* Floating blue experience card */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-5 left-3 z-30 flex items-center gap-4 rounded-2xl bg-[#17B1E7] p-5 text-black shadow-xl sm:-left-6 sm:p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-[#FFD600]">
                <Truck size={26} />
              </div>
              <div>
                <p className="text-2xl font-black leading-none">3PL</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider">
                  Logistics Partner
                </p>
              </div>
            </motion.div>

            {/* Small decorative circle */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], rotate: [0, 90, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-5 top-20 z-0 h-16 w-16 rounded-full border-[10px] border-[#17B1E7]/30"
            />
          </motion.div>

          {/* RIGHT CONTENT AREA */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="pt-10 lg:pt-0"
          >
            <motion.div
              variants={reveal}
              className="mb-6 flex items-center gap-3"
            >
              <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#17B1E7]">
                ABOUT PAT EXPRESS
              </span>
            </motion.div>

            <motion.h2
              variants={reveal}
              className="max-w-xl text-4xl font-black leading-[1.12] tracking-tight text-[#101820] sm:text-5xl lg:text-[58px]"
            >
              We Keep Your
              <span className="block text-[#17B1E7]">Business Moving.</span>
              Every Step of the Way.
            </motion.h2>

            <motion.p
              variants={reveal}
              className="mt-7 max-w-xl text-base leading-8 text-slate-600"
            >
              PAT Express provides dependable third-party logistics solutions
              for businesses across Brisbane and Sydney. From warehousing and
              inventory management to freight forwarding, container unpacking
              and distribution, we make complex logistics simpler.
            </motion.p>

            <motion.p
              variants={reveal}
              className="mt-4 max-w-xl text-base leading-8 text-slate-600"
            >
              Our team focuses on reliable service, practical solutions and
              efficient supply chain operations, helping your business move
              forward with confidence.
            </motion.p>

            {/* Feature list */}
            <motion.div
              variants={reveal}
              className="mt-8 grid gap-4 sm:grid-cols-2"
            >
              {[
                "Warehouse & inventory management",
                "Freight forwarding solutions",
                "Container unpacking & distribution",
                "Project & furniture logistics",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#17B1E7]/10 text-[#17B1E7]">
                    <CheckCircle2 size={16} />
                  </span>
                  <span className="text-sm font-bold leading-6 text-[#17212B]">
                    {item}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Bottom CTA */}
            <motion.div
              variants={reveal}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <Link
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 text-sm font-bold text-black transition-all duration-300 hover:bg-[#17B1E7] hover:text-black"
              >
                Discover How We Help
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFD600] text-black">
                  <Truck size={21} />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[#101820]">
                    Your Trusted 3PL Partner
                  </p>
                  <p className="text-xs text-slate-500">
                    Reliable. Efficient. Connected.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE PAT */}

      <Whychooseuse />

      {/* REUSABLE SERVICES COMPONENT */}
      <Service />

      {/* WORKING PROCESS */}

      <Howwework />


      {/* TESTIMONIALS */}

      <Testimonial />

      {/* CLIENTS */}

      <Client />

      {/* CTA SECTION */}

      <section
        id="work-together"
        className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-28"
      >
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#17B1E7]/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-[#FFD600]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end"
          >
            <div className="max-w-4xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="text-xs font-black uppercase tracking-[0.2em] text-[#17B1E7]">
                  LET&apos;S WORK TOGETHER
                </span>
              </div>

              {/* Two-line heading */}
              <h2 className="text-4xl font-black leading-[1.08] tracking-tight text-black sm:text-5xl lg:text-6xl">
                Ready to move
                <span className="block text-[#17B1E7]">
                  your business forward?
                </span>
              </h2>
            </div>

            <motion.p
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-sm text-sm leading-7 text-black/60 md:pb-2"
            >
              From freight and warehousing to specialist logistics, let&apos;s
              find the right solution for your business.
            </motion.p>
          </motion.div>

          {/* Main CTA */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative"
          >
            <div className="group relative h-[350px] overflow-hidden rounded-3xl sm:h-[460px] lg:h-[540px]">
              {/* Image zoom animation */}
              <motion.div
                initial={{ scale: 1.12 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full w-full"
              >
                <HomeImage
                  src="/images/cta.jpg"
                  alt="Logistics and freight services"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </motion.div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

              {/* Floating image label */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="absolute bottom-6 left-6 flex items-center gap-3 text-white sm:bottom-9 sm:left-9"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFD600] text-black shadow-lg">
                  <Warehouse size={22} />
                </div>

                <div>
                  <p className="text-sm font-bold">
                    Freight. Logistics. Delivery.
                  </p>
                  <p className="mt-1 text-xs text-white/70">
                    Practical solutions for your operation
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Floating CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
              className="relative mx-4 -mt-5 overflow-hidden rounded-3xl bg-[#17B1E7] p-7 text-black shadow-2xl sm:mx-8 sm:p-10 lg:absolute lg:-bottom-8 lg:right-10 lg:mx-0 lg:mt-0 lg:w-[440px] lg:p-10"
            >
              {/* Decorative circle */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border-[25px] border-white/10" />

              <div className="relative z-10">
                <span className="text-xs font-black uppercase tracking-[0.18em]">
                  YOUR NEXT MOVE STARTS HERE
                </span>

                <h3 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
                  Let&apos;s get your logistics moving.
                </h3>

                <p className="mt-4 text-sm leading-7 text-black/75">
                  Tell us about your requirements. Our team is ready to discuss
                  practical logistics support for your business.
                </p>

                <Link
                  href="https://pat-express.vercel.app/contact"
                  className="group mt-7 inline-flex w-full items-center justify-between rounded-xl bg-[#FFD600] px-6 py-4 text-sm font-black transition-all duration-300 hover:bg-black hover:text-white"
                >
                  Talk to Our Team
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#FFD600] group-hover:text-black">
                    <ArrowUpRight size={19} />
                  </span>
                </Link>
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 flex items-center justify-between border-t border-black/10 pt-6 lg:mt-16"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-black/45">
              PAT EXPRESS · LOGISTICS SOLUTIONS
            </p>

            <div className="flex gap-2">
              <span className="h-2 w-8 rounded-full bg-[#17B1E7]" />
              <span className="h-2 w-3 rounded-full bg-[#FFD600]" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ SECTION */}

      <section className="bg-white px-5 py-24 sm:px-6 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
              FREQUENTLY ASKED QUESTIONS
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight sm:text-5xl">
              Have Questions?
              <span className="block text-[#17B1E7]">
                We&apos;ve Got Answers.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-black/60">
              Learn more about our logistics services and how to get started
              with PAT Express.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 text-sm font-black transition hover:text-[#17B1E7]"
            >
              Contact Our Team
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border bg-white transition ${
                    isOpen ? "border-[#17B1E7]" : "border-black/10"
                  }`}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-5 rounded-2xl p-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-extrabold sm:text-base">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                        isOpen ? "rotate-45 bg-[#17B1E7]" : "bg-[#FFD600]"
                      }`}
                    >
                      <Plus size={19} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm leading-7 text-black/60">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
