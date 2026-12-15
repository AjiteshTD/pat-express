"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Warehouse,
  Package,
  Boxes,
  Truck,
  ClipboardCheck,
  BarChart3,
  ShieldCheck,
  Clock3,
  Globe2,
  Layers3,
  CheckCircle2,
  ChevronDown,
  Plus,
  Minus,
  PackageCheck,
  RefreshCw,
  Phone,
} from "lucide-react";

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
      "Use modern systems and real-time insights to monitor inventory, orders and shipment activity.",
    icon: BarChart3,
  },
];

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

const faqs = [
  {
    question:
      "How quickly can you handle order fulfilment in Sydney and Brisbane?",
    answer:
      "We offer efficient order fulfilment in Sydney and Brisbane. Our local warehouse operations and streamlined processes support timely order preparation, dispatch and delivery.",
  },
  {
    question: "Can your 3PL services support eCommerce businesses?",
    answer:
      "Yes. Our 3PL solutions can support eCommerce operations through inventory management, order processing, packing and shipping coordination.",
  },
  {
    question: "Do you provide real-time inventory tracking?",
    answer:
      "Our logistics systems provide inventory and shipment visibility, helping businesses monitor stock levels, orders and logistics activity.",
  },
  {
    question: "How do you help reduce logistics costs?",
    answer:
      "We help businesses improve logistics efficiency through organised storage, streamlined workflows and distribution coordination. The right approach depends on your products and operational requirements.",
  },
  {
    question: "Where are your 3PL services available?",
    answer:
      "PAT Express provides third-party logistics services for businesses in Sydney and Brisbane.",
  },
  {
    question: "Can I customise a 3PL solution for my business?",
    answer:
      "Yes. We understand that every business has different logistics requirements. Contact our team to discuss your storage, fulfilment and distribution needs.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function ThirdPartyLogisticsPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <main className="overflow-hidden bg-white text-[#111827]">
      {/* HERO SECTION */}
      {/* HERO SECTION */}
      <section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#05070C]">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/services/third/banner.jpg')",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/40" />

        {/* Blue Decorative Shape */}
        <div className="absolute -right-24 top-0 h-full w-[35%] skew-x-[-15deg] border-l border-[#17B1E7]/20 bg-[#17B1E7]/[0.05]" />

        {/* Bottom Yellow Accent */}
        <div className="absolute bottom-0 left-0 h-2 w-40 bg-[#FFD600]" />

        {/* Hero Content */}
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

              <span className="text-[#17B1E7]">Third-Party Logistics</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Simplify your
              <span className="block text-[#17B1E7]">supply chain.</span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Take control of your logistics with flexible 3PL solutions. From
              warehousing and inventory management to order fulfilment and
              distribution, PAT Express helps keep your business moving.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex rounded-xl items-center gap-3 bg-[#FFD600] px-8 py-4 font-bold text-black transition hover:bg-[#17B1E7]"
              >
                Discuss Your Requirements
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="tel:1300492798"
                className="inline-flex rounded-xl items-center gap-3 border border-white/40 px-8 py-4 font-semibold text-white transition hover:border-[#17B1E7] hover:bg-[#17B1E7]"
              >
                <Phone size={18} />
                1300 492 798
              </a>
            </div>
          </motion.div>
        </div>
      </section>
      {/* INTRODUCTION */}
      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              <span className="h-[2px] w-8 bg-[#FFD600]" />
              Logistics made simpler
            </span>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#101827] sm:text-5xl">
              Your supply chain.
              <span className="block text-[#17B1E7]">
                Our logistics expertise.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-gray-600">
              At PAT Express, we provide third-party logistics services in
              Sydney and Brisbane to help businesses manage their supply chain
              more efficiently.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-600">
              From secure warehouse facilities to inventory management, order
              fulfilment and transportation, our flexible 3PL solutions are
              designed to support your day-to-day operations.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-600">
              Whether you are growing your business or managing established
              operations, we work with you to coordinate the logistics behind
              your products.
            </p>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 border-b-2 border-[#17B1E7] pb-2 text-sm font-bold text-[#101827] transition hover:text-[#17B1E7]"
            >
              Talk to our logistics team
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-2"
              />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -left-5 -top-5 h-28 w-28 border-l-4 border-t-4 border-[#FFD600]" />
            <img
              src="/images/services/third/supply.jpg"
              alt="Modern warehouse storage and third-party logistics operations"
              className="relative z-10 h-[360px] w-full object-cover object-center sm:h-[480px] rounded-xl"
            />
            <div className="absolute -bottom-5 -right-5 z-00 h-28 w-28 bg-[#17B1E7] " />
            <div className="absolute bottom-0 left-0 z-20 max-w-[260px] bg-white p-6 shadow-xl sm:-left-8">
              <p className="text-3xl font-bold text-[#17B1E7]">3PL</p>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Warehousing, fulfilment and logistics coordination in one
                connected solution.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#F4F7FA] px-6 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mb-14 max-w-3xl"
          >
            <span className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              <span className="h-[2px] w-8 bg-[#FFD600]" />
              Our 3PL capabilities
            </span>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#101827] sm:text-5xl">
              Complete logistics support
              <span className="block">for your business.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600">
              Bring your key logistics activities together with services
              designed to support the movement and management of your goods.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  className="group relative min-h-[280px] overflow-hidden border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#17B1E7] hover:shadow-xl"
                >
                  <div className="absolute right-7 top-7 text-5xl font-bold text-gray-100 transition group-hover:text-[#17B1E7]/10 rounded-xl">
                    {service.number}
                  </div>

                  <div className="relative flex h-14 w-14 items-center justify-center bg-[#17B1E7]/10 text-[#17B1E7] transition group-hover:bg-[#17B1E7] group-hover:text-white">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <h3 className="relative mt-8 text-xl font-bold text-[#101827]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#FFD600] transition-all duration-300 group-hover:w-full" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#080D14] px-6 py-24 text-white lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              <span className="h-[2px] w-8 bg-[#FFD600]" />
              The PAT Express difference
            </span>

            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              More than storage.
              <span className="block text-[#17B1E7]">
                A smarter way to move.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-white/60">
              Your logistics partner should make business operations easier. PAT
              Express brings together practical logistics experience, flexible
              services and technology to help support your supply chain.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 bg-[#FFD600] px-7 py-4 text-sm font-bold text-[#101827] transition hover:bg-white"
            >
              Work With PAT Express
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <div className="grid gap-8 sm:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="border-t border-white/0 pt-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center bg-[#17B1E7]/15 text-[#17B1E7]">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">{benefit.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-white/60">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              <span className="h-[2px] w-8 bg-[#FFD600]" />
              How we work
              <span className="h-[2px] w-8 bg-[#FFD600]" />
            </span>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#101827] sm:text-5xl">
              A more connected
              <span className="block">logistics process.</span>
            </h2>

            <p className="mt-5 text-base leading-8 text-gray-600">
              We take a practical approach to understanding your business and
              coordinating the logistics services you need.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative border-t-2 border-[#17B1E7] pt-7"
              >
                <span className="text-5xl font-bold tracking-tight text-[#17B1E7]/20">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-[#101827]">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <ArrowRight
                    size={22}
                    className="absolute right-0 top-8 hidden text-[#FFD600] lg:block"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="relative overflow-hidden bg-[#080D14] px-6 py-24 text-white lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              <span className="h-[2px] w-8 bg-[#FFD600]" />
              Our Service Locations
            </span>

            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Connecting businesses
              <span className="block text-[#17B1E7]">
                through smarter logistics.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/65">
              PAT Express supports businesses in Sydney and Brisbane with
              practical third-party logistics solutions. From warehousing and
              inventory management to order fulfilment and distribution, we help
              coordinate the movement of your goods.
            </p>

            {/* LOCATIONS */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="group border border-white/15 bg-white/[0.04] p-6 transition duration-300 hover:border-[#17B1E7] hover:bg-white/[0.07]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">
                    Location 01
                  </span>
                  <Warehouse size={22} className="text-[#17B1E7]" />
                </div>

                <h3 className="mt-5 text-2xl font-bold">Sydney</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">
                  Warehousing and logistics support for businesses.
                </p>

                <div className="mt-5 h-[2px] w-10 bg-[#17B1E7] transition-all duration-300 group-hover:w-full" />
              </div>

              <div className="group border border-white/15 bg-white/[0.04] p-6 transition duration-300 hover:border-[#FFD600] hover:bg-white/[0.07]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">
                    Location 02
                  </span>
                  <Globe2 size={22} className="text-[#FFD600]" />
                </div>

                <h3 className="mt-5 text-2xl font-bold">Brisbane</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">
                  Flexible logistics solutions for growing operations.
                </p>

                <div className="mt-5 h-[2px] w-10 bg-[#FFD600] transition-all duration-300 group-hover:w-full" />
              </div>
            </div>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 text-sm font-bold text-white transition hover:text-[#17B1E7]"
            >
              Discuss Your Logistics Requirements
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-2"
              />
            </Link>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -right-4 -top-4 h-32 w-32 border-r-2 border-t-2 border-[#17B1E7]" />

            <div className="relative overflow-hidden">
              <img
                src="/images/services/third/connecting.jpg"
                alt="PAT Express logistics operations"
                className="h-[420px] w-full object-cover sm:h-[540px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080D14]/75 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  PAT Express
                </span>
                <h3 className="mt-3 max-w-md text-3xl font-bold leading-tight sm:text-4xl">
                  Logistics that keep your business moving.
                </h3>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 h-24 w-24 border-b-2 border-l-2 border-[#FFD600]" />
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              <span className="h-[2px] w-8 bg-[#FFD600]" />
              Frequently asked questions
            </span>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#101827] sm:text-5xl">
              Your questions,
              <span className="block text-[#17B1E7]">answered.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              Find out more about our third-party logistics services and how PAT
              Express can support your business.
            </p>

            <div className="mt-9 border-l-4 border-[#FFD600] bg-[#F4F7FA] p-6">
              <p className="font-bold text-[#101827]">Need more information?</p>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Speak with our team about your warehousing and logistics
                requirements.
              </p>
              <a
                href="tel:1300492798"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#078EBE]"
              >
                1300 492 798
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="divide-y divide-gray-200 border-t border-gray-200">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <div key={faq.question} className="py-6">
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 text-left"
                  >
                    <span className="text-base font-bold leading-7 text-[#101827] sm:text-lg">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center transition ${
                        isOpen
                          ? "bg-[#17B1E7] text-white"
                          : "bg-[#F0F4F7] text-[#101827]"
                      }`}
                    >
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pt-5 text-sm leading-7 text-gray-600">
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
