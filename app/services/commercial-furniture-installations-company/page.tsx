
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Armchair,
  BriefcaseBusiness,
  LayoutGrid,
  Building2,
  Truck,
  ClipboardCheck,
  PackageCheck,
  Users,
  Ruler,
  Wrench,
  ChevronDown,
  Boxes,
  Sparkles,
  Phone,
} from "lucide-react";

const services = [
  {
    icon: BriefcaseBusiness,
    title: "Office Desk Installation",
    description:
      "Professional assembly and installation of office desks, executive desks and workstations for functional work environments.",
  },
  {
    icon: LayoutGrid,
    title: "Workstation Installation",
    description:
      "Organised workstation installation designed to create comfortable and productive spaces for your employees.",
  },
  {
    icon: Building2,
    title: "Office Partition Installation",
    description:
      "Installation of office partitions and workspace dividers to help create practical and organised office layouts.",
  },
  {
    icon: Armchair,
    title: "Commercial Furniture Assembly",
    description:
      "Careful assembly and setup of commercial furniture, seating, storage units and office fixtures.",
  },
  {
    icon: Boxes,
    title: "Furniture Delivery Coordination",
    description:
      "Coordinated furniture delivery and handling to help ensure your items arrive ready for installation.",
  },
  {
    icon: Ruler,
    title: "Workspace Setup",
    description:
      "Furniture positioning and workspace setup based on your office layout and operational requirements.",
  },
];

const benefits = [
  {
    icon: Users,
    title: "Experienced Installation Team",
    description:
      "Our team works with commercial furniture and workplace installations, focusing on careful assembly and professional results.",
  },
  {
    icon: Clock3,
    title: "Timely Project Completion",
    description:
      "We coordinate installation activities around your project requirements to help minimise unnecessary disruption.",
  },
  {
    icon: ShieldCheck,
    title: "Careful Furniture Handling",
    description:
      "Furniture is handled with care throughout delivery, positioning and installation.",
  },
  {
    icon: ClipboardCheck,
    title: "End-to-End Coordination",
    description:
      "From delivery coordination to final furniture setup, we help simplify the installation process.",
  },
  {
    icon: Sparkles,
    title: "Professional Finish",
    description:
      "Attention to detail helps create clean, organised and professional workspaces.",
  },
  {
    icon: LayoutGrid,
    title: "Flexible Solutions",
    description:
      "Installation solutions can be tailored to your office layout, furniture types and project requirements.",
  },
];

const steps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Planning & Coordination",
    description:
      "We discuss your furniture requirements, workspace layout, delivery details and installation schedule.",
  },
  {
    number: "02",
    icon: Truck,
    title: "Furniture Delivery",
    description:
      "Furniture is coordinated and handled for delivery to your commercial premises.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Assembly & Installation",
    description:
      "Our team assembles and installs desks, workstations, partitions and other commercial furniture.",
  },
  {
    number: "04",
    icon: PackageCheck,
    title: "Final Workspace Setup",
    description:
      "Furniture is positioned according to your requirements, helping prepare your workspace for use.",
  },
];

const gallery = [
  {
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    title: "Modern Office Workspaces",
    category: "Office Interiors",
  },
  {
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
    title: "Collaborative Workstations",
    category: "Workspace Setup",
  },
  {
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85",
    title: "Professional Office Design",
    category: "Commercial Furniture",
  },
  {
    image:
      "https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1000&q=85",
    title: "Contemporary Meeting Spaces",
    category: "Office Installation",
  },
];

const faqs = [
  {
    question: "What types of commercial furniture do you install?",
    answer:
      "We install a range of commercial furniture, including office desks, workstations, partitions, conference tables, seating and office storage units.",
  },
  {
    question: "Do you provide furniture installation in Sydney and Brisbane?",
    answer:
      "Yes. PAT Express provides commercial furniture installation services in Sydney and Brisbane for offices and commercial environments.",
  },
  {
    question: "Can you install furniture for a new office?",
    answer:
      "Yes. We can assist with furniture delivery coordination, assembly, workstation installation and workspace setup for new office projects.",
  },
  {
    question: "Can you handle large commercial furniture projects?",
    answer:
      "We can discuss larger commercial installation requirements and coordinate a solution based on furniture quantities, site access and project timelines.",
  },
  {
    question: "How long does furniture installation take?",
    answer:
      "Installation time depends on the furniture type, quantity, workspace layout and site requirements. Contact our team to discuss your project.",
  },
  {
    question: "Can installation be scheduled around business operations?",
    answer:
      "We can discuss suitable installation schedules to help minimise disruption to your normal business activities.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function CommercialFurniturePage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="overflow-hidden bg-white text-black">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#05070C]">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/40" />

        <div className="absolute -right-24 top-0 h-full w-[35%] skew-x-[-15deg] border-l border-[#17B1E7]/20 bg-[#17B1E7]/[0.05]" />

        <div className="absolute bottom-0 left-0 h-2 w-40  bg-[#FFD600]" />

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
                Commercial Furniture Installation
              </span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Professional
              <span className="block text-[#17B1E7]">
                Commercial Furniture
              </span>
              Installation Services
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Transform your workspace with reliable commercial furniture
              installation, workstation assembly and office setup services
              in Sydney and Brisbane.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-8 py-4 font-bold text-black transition hover:bg-[#17B1E7]"
              >
                Get a Quote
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


      {/* WHAT WE DO */}
      <section className="relative py-24 md:py-32">

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:px-10 lg:grid-cols-2 lg:px-8">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-2xl bg-[#FFD600]" />

            <div className="relative z-10 overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85"
                alt="Modern commercial office furniture and workstations"
                className="h-[430px] w-full object-cover md:h-[530px]"
              />
            </div>

            <div className="absolute -bottom-6 -left-5 z-20  bg-[#17B1E7] p-7 text-white md:-left-8 md:p-9">
              <p className="text-3xl font-extrabold">PAT EXPRESS</p>
              <p className="mt-2 text-sm font-semibold">
                Commercial Installation Solutions
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.15 }}
          >

            <p className="mb-5 flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
             <span className="h-[2px] w-10 bg-[#FFD600]" />
              WHAT WE DO
            </p>

            <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Creating Workspaces
              <span className="text-[#17B1E7]">
                {" "}That Work Better.
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-600">
              At PAT Express, we provide professional commercial furniture
              installation services in Sydney and Brisbane, helping
              businesses create functional, organised and professional
              work environments.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Whether you are establishing a new office, relocating your
              workplace or upgrading existing furniture, our team can
              assist with furniture delivery coordination, assembly
              and installation.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              From individual workstations to larger commercial
              furniture projects, we focus on careful handling,
              organised installation and a professional finish.
            </p>

            <div className="mt-9 space-y-4">

              {[
                "Office desks and workstation installation",
                "Commercial furniture assembly",
                "Partitions and workspace setup",
                "Furniture delivery coordination",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-[#17B1E7]"
                  />
                  <span className="font-semibold text-gray-800">
                    {item}
                  </span>
                </div>
              ))}

            </div><br></br>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-8 py-4 font-bold text-black transition hover:bg-[#17B1E7]"
            >
              Discuss Your Project
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-2"
              />
            </Link>

          </motion.div>
        </div>
      </section>


      {/* OUR SERVICES */}
      <section className="relative bg-[#F4F8FA] py-24 md:py-32">

        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              
              WHAT WE OFFER
            </p>

            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Complete Commercial
              <span className="text-[#17B1E7]">
                {" "}Furniture Solutions.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              From furniture assembly to complete workspace installation,
              we provide flexible services to support your commercial
              environment.
            </p>

          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-2xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#17B1E7] hover:shadow-xl"
                >

                  <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-xl bg-[#E7F7FC] text-[#17B1E7] transition group-hover:bg-[#17B1E7] group-hover:text-white">
                    <Icon size={29} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-xl font-extrabold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between">
                    <span className="h-1 w-12 rounded-full bg-[#FFD600] transition-all group-hover:w-24" />
                    <ArrowUpRight
                      size={21}
                      className="text-[#17B1E7] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>

                </motion.div>
              );
            })}

          </div>
        </div>
      </section>


      {/* WHY CHOOSE US */}
      <section className="relative overflow-hidden bg-black py-24 text-white md:py-32">

        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#17B1E7]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">

            <div>
              <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
                THE PAT EXPRESS ADVANTAGE
              </p>

              <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
                Why Choose PAT Express
                <span className="block text-[#17B1E7]">
                  for Furniture Installation?
                </span>
              </h2>
            </div>

            <p className="max-w-xl leading-8 text-white/65 lg:justify-self-end">
              We understand that a well-organised workspace matters.
              Our team focuses on reliable coordination, careful
              furniture handling and efficient installation.
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-2xl border border-white/15 bg-white/[0.04] p-8 transition hover:border-[#17B1E7] hover:bg-white/[0.08]"
                >

                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#17B1E7] text-white transition group-hover:bg-[#FFD600] group-hover:text-black">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-extrabold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/60">
                    {item.description}
                  </p>

                  <div className="mt-7 h-1 w-10 rounded-full bg-[#FFD600] transition-all group-hover:w-full" />

                </motion.div>
              );
            })}

          </div>
        </div>
      </section>


      {/* INSTALLATION PROCESS */}
      <section className="relative py-24 md:py-32">

        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          <div className="mx-auto mb-16 max-w-3xl text-center">

            <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
              OUR PROCESS
            </p>

            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
              From Planning to
              <span className="text-[#17B1E7]">
                {" "}Perfect Placement.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              A straightforward approach to managing your commercial
              furniture installation project.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            {steps.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative rounded-2xl border border-gray-200 bg-white p-7 transition hover:-translate-y-2 hover:border-[#17B1E7] hover:shadow-lg"
                >

                  <div className="mb-8 flex items-center justify-between">

                    <span className="text-5xl font-extrabold text-gray-100">
                      {item.number}
                    </span>

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#E7F7FC] text-[#17B1E7]">
                      <Icon size={26} />
                    </div>

                  </div>

                  <h3 className="text-xl font-extrabold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>

                  <div className="mt-8 h-1 w-12 rounded-full bg-[#FFD600]" />

                </motion.div>
              );
            })}

          </div>
        </div>
      </section>


      {/* FURNITURE GALLERY */}
      <section className="bg-[#F4F8FA] py-24 md:py-32">

        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>
              <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
                OUR WORKSPACES
              </p>

              <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
                Creating Better
                <span className="text-[#17B1E7]">
                  {" "}Working Environments.
                </span>
              </h2>
            </div>

            <p className="max-w-md leading-7 text-gray-600">
              Explore modern commercial workspace inspiration,
              from collaborative offices to professional meeting spaces.
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {gallery.map((item, index) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative h-[330px] overflow-hidden rounded-2xl bg-black"
              >

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full p-6">

                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#FFD600]">
                    {item.category}
                  </p>

                  <h3 className="text-xl font-extrabold text-white">
                    {item.title}
                  </h3>

                  <div className="mt-4 h-1 w-10 rounded-full bg-[#17B1E7] transition-all group-hover:w-full" />

                </div>

              </motion.div>
            ))}

          </div>
        </div>
      </section>


      {/* LOCATIONS */}
      <section className="py-24 md:py-28">

        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          <div className="mx-auto mb-14 max-w-3xl text-center">

            <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
              OUR SERVICE LOCATIONS
            </p>

            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Supporting Workspaces Across
              <span className="text-[#17B1E7]">
                {" "}Australia.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              PAT Express provides commercial furniture installation
              services in Sydney and Brisbane, helping businesses
              organise and set up their commercial spaces.
            </p>

          </div>

          <div className="grid gap-7 md:grid-cols-2">

            {[
              {
                city: "Sydney",
                image:
                  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
              },
              {
                city: "Brisbane",
                image:
                  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85",
              },
            ].map((item) => (

              <div
                key={item.city}
                className="group relative h-[340px] overflow-hidden rounded-2xl bg-black"
              >

                <img
                  src={item.image}
                  alt={`${item.city} commercial office environment`}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                <div className="absolute bottom-0 left-0 p-9">

                  <p className="text-sm font-bold uppercase tracking-wider text-[#FFD600]">
                    PAT EXPRESS
                  </p>

                  <h3 className="mt-3 text-4xl font-extrabold text-white">
                    {item.city}
                  </h3>

                  <p className="mt-2 text-white/75">
                    Commercial Furniture Installation
                  </p>

                </div>

              </div>

            ))}

          </div>
        </div>
      </section>


    </main>
  );
}
