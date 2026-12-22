
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  BriefcaseBusiness,
  Armchair,
  LayoutGrid,
  Building2,
  Truck,
  Wrench,
  ClipboardCheck,
  PackageCheck,
  Users,
  Ruler,
  ShieldCheck,
  Clock3,
  Sparkles,
  Boxes,
  CheckCircle2,
  MapPin,
} from "lucide-react";

import Service from "@/app/component/service";
import HowWeWork from "@/app/component/howwework";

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
    image: "/images/services/commercial/banner.jpg",
    title: "Modern Office Workspaces",
    category: "Office Interiors",
  },
  {
    image: "/images/services/commercial/what.jpg",
    title: "Collaborative Workstations",
    category: "Workspace Setup",
  },
  {
    image: "/images/services/commercial/what3.jpg",
    title: "Professional Office Design",
    category: "Commercial Furniture",
  },
  {
    image: "/images/services/commercial/what4.jpg",
    title: "Contemporary Meeting Spaces",
    category: "Office Installation",
  },
];

const locations = [
  {
    city: "Sydney",
    image: "/images/services/commercial/banner.jpg",
    description:
      "Commercial furniture installation and workspace setup support for businesses across Sydney.",
  },
  {
    city: "Brisbane",
    image: "/images/services/commercial/what3.jpg",
    description:
      "Reliable furniture assembly, delivery coordination and installation support for Brisbane businesses.",
  },
];

export default function CommercialFurniturePage() {
  return (
    <main className="service-detail-page overflow-hidden bg-white text-[#080E15]">

      {/* HERO SECTION */}
      <section className="service-page-hero relative flex items-center overflow-hidden bg-[#05070C] px-5 text-white sm:px-8 lg:px-10">

        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/services/commercial/banner.jpg"
            alt="Commercial furniture installation"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/70 via-transparent to-[#05070C]/20" />
        </div>

        {/* Decorative Shapes */}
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
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#FFD600]" />
                Commercial Installation Solutions
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-7 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Professional
              <span className="block text-[#17B1E7]">
                Commercial Furniture
              </span>
              Installation Services
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg"
            >
              Transform your workspace with reliable commercial furniture
              installation, workstation assembly and office setup services
              in Sydney and Brisbane.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 font-bold text-[#080E15] transition hover:bg-white"
              >
                Get a Quote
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
                  <Armchair size={52} strokeWidth={1.5} />
                </div>

                <span className="text-sm font-bold tracking-wide text-white">
                  Furniture Installation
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
                <BriefcaseBusiness size={25} />
              </div>

              <div>
                <p className="text-sm font-bold text-white">Office Furniture</p>
                <p className="mt-1 text-xs text-white/50">
                  Professional setup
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
                <LayoutGrid size={25} />
              </div>

              <div>
                <p className="text-sm font-bold text-white">Workstations</p>
                <p className="mt-1 text-xs text-white/50">
                  Organised spaces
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
                <Wrench size={25} />
              </div>

              <div>
                <p className="text-sm font-bold text-white">Expert Assembly</p>
                <p className="mt-1 text-xs text-white/50">
                  Careful installation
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
                <ShieldCheck size={25} />
              </div>

              <div>
                <p className="text-sm font-bold text-white">Trusted Service</p>
                <p className="mt-1 text-xs text-white/50">
                  Reliable team
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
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

            <div className="relative z-10 h-[380px] overflow-hidden rounded-2xl sm:h-[500px]">
              <Image
                src="/images/services/commercial/what.jpg"
                alt="Modern commercial office furniture and workstations"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-6 -left-5 z-20 rounded-xl bg-[#17B1E7] p-7 text-white shadow-xl md:-left-8 md:p-9">
              <p className="text-2xl font-extrabold">PAT EXPRESS</p>
              <p className="mt-2 text-sm font-semibold">
                Commercial Installation Solutions
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeUp}
              className="mb-5 flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]"
            >
              WHAT WE DO
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              Creating Workspaces
              <span className="text-[#17B1E7]">
                {" "}That Work Better.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 leading-8 text-gray-600"
            >
              At PAT Express, we provide professional commercial furniture
              installation services in Sydney and Brisbane, helping
              businesses create functional, organised and professional
              work environments.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 leading-8 text-gray-600"
            >
              Whether you are establishing a new office, relocating your
              workplace or upgrading existing furniture, our team can
              assist with furniture delivery coordination, assembly
              and installation.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 leading-8 text-gray-600"
            >
              From individual workstations to larger commercial
              furniture projects, we focus on careful handling,
              organised installation and a professional finish.
            </motion.p>

            <motion.div variants={staggerContainer} className="mt-8 space-y-4">
              {[
                "Office desks and workstation installation",
                "Commercial furniture assembly",
                "Partitions and workspace setup",
                "Furniture delivery coordination",
              ].map((item) => (
                <motion.div
                  variants={fadeUp}
                  key={item}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-[#17B1E7]"
                  />
                  <span className="font-semibold text-gray-800">
                    {item}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-9">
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
          </motion.div>
        </div>
      </section>

      {/* REUSABLE SERVICES COMPONENT */}
      <section className="relative">
        <Service />
      </section>

      {/* WHY CHOOSE PAT EXPRESS */}
      <section className="relative overflow-hidden bg-[#080E15] px-5 py-24 text-white sm:px-8 lg:px-10 lg:py-28">

        {/* Background Glows */}
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#17B1E7]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#FFD600]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mb-16 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
                THE PAT EXPRESS ADVANTAGE
              </p>

              <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[44px]">
                Why Choose PAT Express
                <span className="block text-[#17B1E7]">
                  for Furniture Installation?
                </span>
              </h2>
            </motion.div>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="max-w-xl leading-8 text-white/65 lg:justify-self-end"
            >
              We understand that a well-organised workspace matters.
              Our team focuses on reliable coordination, careful
              furniture handling and efficient installation.
            </motion.p>
          </div>

          {/* Benefit Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="group rounded-2xl border border-white/15 bg-white/[0.04] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#17B1E7] hover:bg-white/[0.08]"
                >
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#17B1E7] text-white transition-all duration-300 group-hover:bg-[#FFD600] group-hover:text-black">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-xl font-extrabold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/60">
                    {item.description}
                  </p>

                  <div className="mt-7 h-1 w-10 rounded-full bg-[#FFD600] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* SHARED HOW WE WORK COMPONENT */}
      <HowWeWork />

      {/* FURNITURE GALLERY */}
      <section className="bg-[#F4F8FA] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
                OUR WORKSPACES
              </p>

              <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                Creating Better
                <span className="block text-[#17B1E7]">
                  Working Environments.
                </span>
              </h2>
            </motion.div>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="max-w-md leading-7 text-gray-600"
            >
              Explore modern commercial workspace inspiration,
              from collaborative offices to professional meeting spaces.
            </motion.p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {gallery.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="group relative h-[330px] overflow-hidden rounded-2xl bg-black"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full p-6">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#FFD600]">
                    {item.category}
                  </p>

                  <h3 className="text-xl font-extrabold text-white">
                    {item.title}
                  </h3>

                  <div className="mt-4 h-1 w-10 rounded-full bg-[#17B1E7] transition-all duration-500 group-hover:w-full" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SERVICE LOCATIONS */}
      <section className="px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto mb-14 max-w-3xl text-center"
          >
            <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
              OUR SERVICE LOCATIONS
            </p>

            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Supporting Workspaces Across
              <span className="block text-[#17B1E7]">
                Australia.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              PAT Express provides commercial furniture installation
              services in Sydney and Brisbane, helping businesses
              organise and set up their commercial spaces.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="grid gap-7 md:grid-cols-2"
          >
            {locations.map((item) => (
              <motion.div
                key={item.city}
                variants={fadeUp}
                className="group relative h-[360px] overflow-hidden rounded-2xl bg-black"
              >
                <Image
                  src={item.image}
                  alt={`${item.city} commercial furniture installation`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full p-8 sm:p-9">
                  <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#FFD600]">
                    <MapPin size={17} />
                    PAT EXPRESS
                  </p>

                  <h3 className="mt-3 text-4xl font-extrabold text-white">
                    {item.city}
                  </h3>

                  <p className="mt-3 max-w-md leading-7 text-white/75">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>


    </main>
  );
}
