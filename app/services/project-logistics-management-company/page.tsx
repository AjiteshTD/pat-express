
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  CalendarClock,
  ClipboardList,
  Compass,
  Globe2,
  MapPinned,
  Minus,
  Plus,
  Route,
  ShieldCheck,
  Target,
  TrendingDown,
  Truck,
  Warehouse,
  Phone,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    icon: Compass,
    title: "Proven Project Expertise",
    description:
      "Experienced logistics coordination for projects with complex requirements, multiple moving parts and important delivery milestones.",
  },
  {
    number: "02",
    icon: Globe2,
    title: "Strong Network & Reach",
    description:
      "A logistics network supporting local and interstate movements across Sydney, Brisbane and beyond.",
  },
  {
    number: "03",
    icon: Target,
    title: "Proactive Problem Solving",
    description:
      "Identify potential challenges early and coordinate practical solutions to help keep project operations moving.",
  },
  {
    number: "04",
    icon: TrendingDown,
    title: "Cost-Optimised Planning",
    description:
      "Thoughtful logistics planning designed to minimise unnecessary costs while maintaining service quality.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Compliance & Risk Management",
    description:
      "Consider operational requirements, safety and relevant regulations throughout the logistics process.",
  },
  {
    number: "06",
    icon: CalendarClock,
    title: "Precision & Execution",
    description:
      "Coordinate resources, transport arrangements and delivery schedules around your project requirements.",
  },
  {
    number: "07",
    icon: Boxes,
    title: "Tailored Solutions",
    description:
      "Logistics strategies shaped around your project scope, industry, delivery needs and timeline.",
  },
  {
    number: "08",
    icon: ClipboardList,
    title: "Transparent Communication",
    description:
      "Clear communication and regular updates to help you maintain visibility of project progress.",
  },
  {
    number: "09",
    icon: MapPinned,
    title: "Technology Integration",
    description:
      "Modern logistics systems support tracking, coordination and informed operational decisions.",
  },
];

const capabilities = [
  {
    icon: Truck,
    number: "01",
    title: "Project Transportation",
    description:
      "Coordinate the movement of project materials, equipment and resources to support planned delivery schedules.",
  },
  {
    icon: Warehouse,
    number: "02",
    title: "Warehousing & Storage",
    description:
      "Manage storage requirements and coordinate the handling of project goods as part of your logistics plan.",
  },
  {
    icon: ClipboardList,
    number: "03",
    title: "Resource Planning",
    description:
      "Plan logistics requirements, allocate resources and organise delivery schedules around project milestones.",
  },
  {
    icon: Route,
    number: "04",
    title: "Logistics Coordination",
    description:
      "Bring transport, storage and delivery arrangements together through a coordinated project approach.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand the Project",
    description:
      "We learn about your project scope, delivery requirements, locations and timeline.",
  },
  {
    number: "02",
    title: "Plan the Logistics",
    description:
      "We coordinate the transport, warehousing and resources required for your project.",
  },
  {
    number: "03",
    title: "Coordinate Execution",
    description:
      "We manage the moving parts and communicate throughout the logistics process.",
  },
  {
    number: "04",
    title: "Track & Review",
    description:
      "We maintain visibility of progress and address challenges as the project moves forward.",
  },
];

const faqs = [
  {
    question: "What is project logistics management?",
    answer:
      "Project logistics management involves planning, coordinating and executing the movement of materials, equipment and resources for complex projects. It brings different logistics activities together to support project timelines and operational requirements.",
  },
  {
    question: "What industries benefit from project logistics services?",
    answer:
      "Industries such as construction, mining, infrastructure and manufacturing can benefit from project logistics services, particularly when projects involve complex movements, multiple locations or time-sensitive deliveries.",
  },
  {
    question: "How do you manage time-sensitive project deliveries?",
    answer:
      "Project deliveries are supported through detailed planning, route coordination and tracking. The approach is tailored to the project schedule and delivery requirements.",
  },
  {
    question: "How can project logistics services help my business?",
    answer:
      "A coordinated logistics approach can help reduce delays, improve communication and manage the movement of project materials more efficiently, supporting better control over time and costs.",
  },
  {
    question: "Do you provide project logistics in Sydney and Brisbane?",
    answer:
      "PAT Express provides project logistics management services in Sydney and Brisbane, with a network that also supports local and interstate logistics requirements.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function ProjectLogisticsPage() {
  // FIX: activeFaq can now accept a number or null.
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <main className="overflow-x-clip bg-white text-black">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#05070C]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/services/project/banner.webp')",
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
            <div className="mb-7 flex flex-wrap items-center gap-3 text-sm font-semibold text-white/65">
              <Link href="/" className="transition hover:text-[#17B1E7]">
                Home
              </Link>

              <span className="text-[#FFD600]">/</span>

              <span className="text-[#17B1E7]">
                Project Logistics Management
              </span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-6xl md:text-6xl lg:text-7xl">
              Project Logistics
              <span className="block text-[#17B1E7]">
                Management Company
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              From transportation and warehousing to resource planning and
              delivery coordination, PAT Express brings your project logistics
              together with a smarter, more organised approach.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 bg-[#FFD600] px-8 py-4 font-bold text-black transition hover:bg-[#17B1E7]"
              >
                Discuss Your Project
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="tel:1300492798"
                className="inline-flex items-center gap-3 border border-white/40 px-8 py-4 font-semibold text-white transition hover:border-[#17B1E7] hover:bg-[#17B1E7]"
              >
                <Phone size={18} />
                1300 492 798
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#17B1E7]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                A Coordinated Approach
              </span>
            </div>

            <h2 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Streamline your projects with{" "}
              <span className="text-[#17B1E7]">expert logistics.</span>
            </h2>

            <p className="mt-7 leading-8 text-gray-600">
              At PAT Express, we provide project logistics management services
              in Sydney and Brisbane, designed to help your projects run
              smoothly from start to finish.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              We understand that project logistics requires precise
              coordination, timely execution and control over every moving part.
              Our team coordinates transportation, warehousing and resource
              planning around your project requirements.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Whether you are managing a large infrastructure project or a
              time-sensitive delivery, our approach is tailored to help minimise
              delays, manage costs and improve efficiency.
            </p>

            <div className="mt-9">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 text-sm font-bold text-black transition hover:text-[#17B1E7]"
              >
                Talk to our logistics team
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-2"
                />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -bottom-5 -left-5 h-40 w-40 bg-[#17B1E7] sm:h-52 sm:w-52" />
            <div className="absolute -right-4 -top-4 h-24 w-24 border-[8px] border-[#FFD600]" />

            <img
              src="/images/services/project/expert.webp"
              alt="Shipping containers and coordinated freight movement"
              className="relative z-10 h-[380px] w-full object-cover sm:h-[490px]"
            />

            <div className="absolute bottom-0 right-0 z-20 bg-[#FFD600] px-7 py-5 sm:px-9">
              <p className="text-3xl font-extrabold">PAT</p>
              <p className="text-xs font-bold uppercase tracking-widest">
                Express Logistics
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* OUR CAPABILITIES */}
      <section className="bg-[#F5F8FA] py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-[2px] w-9 bg-[#17B1E7]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Our Capabilities
              </span>
              <span className="h-[2px] w-9 bg-[#17B1E7]" />
            </div>

            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Logistics that work{" "}
              <span className="text-[#17B1E7]">together.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Every project has different requirements. We bring essential
              logistics activities together through a coordinated approach.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group relative overflow-hidden border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#17B1E7] hover:shadow-xl"
                >
                  <div className="mb-9 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center bg-[#17B1E7]/10 text-[#17B1E7] transition group-hover:bg-[#17B1E7] group-hover:text-white">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>

                    <span className="text-sm font-bold text-gray-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold">{item.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#FFD600] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative isolate overflow-clip bg-[#080D14] py-24 text-white lg:py-32">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[#17B1E7]/10 blur-[120px]" />
          <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#17B1E7]/10 blur-[140px]" />

          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
              backgroundSize: "65px 65px",
            }}
          />

          <svg
            className="absolute right-0 top-0 h-full w-[55%] opacity-[0.12]"
            viewBox="0 0 700 900"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M650 -50 V160 C650 220 590 250 530 250 H420 C350 250 330 290 330 350 V470 C330 530 280 560 220 560 H120 C60 560 30 600 30 660 V950"
              stroke="#17B1E7"
              strokeWidth="2"
              strokeDasharray="8 12"
            />
            <circle cx="650" cy="160" r="8" fill="#FFD600" />
            <circle cx="330" cy="470" r="8" fill="#17B1E7" />
            <circle cx="30" cy="660" r="8" fill="#FFD600" />
          </svg>

          <div className="absolute right-[12%] top-24 h-24 w-24 rounded-full border border-[#FFD600]/10" />
          <div className="absolute bottom-20 left-[8%] h-16 w-16 rounded-full border border-[#17B1E7]/20" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-start gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FFD600]" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
                Why Choose PAT Express
              </span>
            </div>

            <h2 className="max-w-xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-[58px]">
              Logistics Built Around
              <span className="mt-2 block text-[#17B1E7]">Your Project.</span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-white/65">
              Every project comes with unique challenges. We bring together
              planning, coordination and logistics expertise to keep your
              operations moving with confidence.
            </p>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 border border-[#17B1E7]/50 bg-[#17B1E7] px-7 py-4 text-sm font-bold text-black transition-all duration-300 hover:border-[#FFD600] hover:bg-[#FFD600]"
            >
              Discuss Your Project
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

            <div className="mt-12 flex items-center gap-4 border-t border-white/10 pt-7">
              <div className="flex h-11 w-11 items-center justify-center border border-[#17B1E7]/30 bg-[#17B1E7]/10">
                <Truck className="h-5 w-5 text-[#17B1E7]" />
              </div>
              <div>
                <p className="text-sm font-bold tracking-wide text-white">
                  PAT EXPRESS
                </p>
                <p className="mt-1 text-xs tracking-wider text-white/40">
                  Logistics. Coordination. Delivery.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.04 }}
                  className="group relative overflow-hidden border border-white/[0.09] bg-white/[0.035] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#17B1E7]/50 hover:bg-white/[0.075] sm:p-7"
                >
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FFD600] transition-all duration-500 group-hover:w-full" />

                  <div className="flex items-start gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#17B1E7]/20 bg-[#17B1E7]/10 text-[#17B1E7] transition-all duration-300 group-hover:border-[#FFD600]/40 group-hover:bg-[#FFD600] group-hover:text-black">
                      <Icon className="h-6 w-6" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex items-center justify-between gap-4">
                        <h3 className="text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#17B1E7] sm:text-xl">
                          {item.title}
                        </h3>

                        <span className="text-xs font-semibold tracking-widest text-white/25 transition-colors group-hover:text-[#FFD600]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <p className="text-sm leading-7 text-white/55 transition-colors duration-300 group-hover:text-white/75">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR PROCESS */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#17B1E7]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                How We Work
              </span>
            </div>

            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              A clear plan.
              <br />
              <span className="text-[#17B1E7]">A coordinated process.</span>
            </h2>

            <p className="mt-6 max-w-2xl leading-8 text-gray-600">
              We take a structured approach to project logistics, helping
              coordinate each stage around your operational requirements.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {process.map((item, index) => (
              <motion.div
                key={item.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative border-t-2 border-gray-200 pt-8"
              >
                <span className="absolute -top-[2px] left-0 h-[2px] w-16 bg-[#17B1E7]" />

                <p className="text-5xl font-extrabold tracking-tight text-[#17B1E7]/25">
                  {item.number}
                </p>

                <h3 className="mt-6 text-xl font-extrabold">{item.title}</h3>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="bg-[#F5F8FA] py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#17B1E7]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Where We Operate
              </span>
            </div>

            <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">
              Supporting projects across{" "}
              <span className="text-[#17B1E7]">key locations.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              PAT Express provides project logistics management services in
              Sydney and Brisbane. Our established network also supports local
              and interstate logistics requirements.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="border border-gray-200 bg-white p-6 transition hover:border-[#17B1E7]">
                <div className="mb-5 flex h-12 w-12 items-center justify-center bg-[#17B1E7]/10 text-[#17B1E7]">
                  <Building2 size={24} />
                </div>

                <h3 className="text-xl font-extrabold">Sydney</h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Project logistics and coordination in Sydney.
                </p>
              </div>

              <div className="border border-gray-200 bg-white p-6 transition hover:border-[#17B1E7]">
                <div className="mb-5 flex h-12 w-12 items-center justify-center bg-[#17B1E7]/10 text-[#17B1E7]">
                  <MapPinned size={24} />
                </div>

                <h3 className="text-xl font-extrabold">Brisbane</h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Project logistics and coordination in Brisbane.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src="/images/services/Freight/International.jpg"
              alt="Freight containers supporting project logistics"
              className="h-[400px] w-full object-cover sm:h-[520px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 p-8 text-white sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                PAT Express
              </p>

              <h3 className="mt-3 max-w-md text-3xl font-extrabold sm:text-4xl">
                Logistics that keep your business moving.
              </h3>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-10">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#17B1E7]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                FAQs
              </span>
            </div>

            <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">
              Project logistics,
              <br />
              <span className="text-[#17B1E7]">explained.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Find answers to common questions about project logistics
              management and how PAT Express can support your operations.
            </p>

            <div className="mt-9 border-l-4 border-[#FFD600] bg-[#F5F8FA] p-6">
              <p className="font-bold">Still have questions?</p>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Speak with our team about your project requirements.
              </p>

              <a
                href="tel:1300492798"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#17B1E7]"
              >
                1300 492 798 <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <div
                  key={faq.question}
                  className={`border transition ${
                    isOpen
                      ? "border-[#17B1E7] bg-[#F8FCFE]"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-bold leading-6 sm:text-lg">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center transition ${
                        isOpen
                          ? "bg-[#17B1E7] text-white"
                          : "bg-gray-100 text-black"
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
                        <p className="px-6 pb-6 pr-16 text-sm leading-7 text-gray-600">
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
