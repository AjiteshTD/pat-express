"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Warehouse,
  Package,
  Truck,
  Boxes,
  ClipboardCheck,
  Users,
  MapPin,
  PackageCheck,
  Layers3,
  Building2,
  ChevronDown,
  Zap,
  CircleCheck,
  Phone,
} from "lucide-react";
import Link from "next/link";

const benefits = [
  {
    icon: Clock3,
    title: "Fast Turnaround",
    description:
      "Efficient unloading processes help reduce delays and get your cargo ready for its next destination.",
  },
  {
    icon: ShieldCheck,
    title: "Careful Cargo Handling",
    description:
      "Our experienced team handles your goods with care, helping minimise damage and handling risks.",
  },
  {
    icon: Warehouse,
    title: "Storage Solutions",
    description:
      "Access organised warehouse storage solutions to support your inventory and distribution requirements.",
  },
  {
    icon: PackageCheck,
    title: "Flexible Services",
    description:
      "From unloading to sorting, picking and packing, our services adapt to your business needs.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description:
      "Our professional team works to ensure every container is handled efficiently and accurately.",
  },
  {
    icon: Layers3,
    title: "Scalable Operations",
    description:
      "Flexible handling capacity to support businesses with changing shipment volumes and requirements.",
  },
];

const process = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Container Arrival",
    description:
      "Your container arrives at our facility, where we coordinate the receiving and handling process.",
  },
  {
    number: "02",
    icon: Package,
    title: "Unpacking & Unloading",
    description:
      "Our team carefully unloads your cargo using suitable handling methods and equipment.",
  },
  {
    number: "03",
    icon: Boxes,
    title: "Sorting & Checking",
    description:
      "Goods are organised and checked according to your inventory and handling requirements.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Storage & Distribution",
    description:
      "Your goods can be prepared for collection, storage or onward distribution.",
  },
];

const faqs = [
  {
    question: "Do you offer container unpacking and storage in Brisbane?",
    answer:
      "Yes. PAT Express provides container unpacking and storage solutions in Brisbane, supporting efficient cargo handling and inventory management.",
  },
  {
    question: "Do you provide container unpacking services in Sydney?",
    answer:
      "Yes. We provide container unpacking services in Sydney, with a focus on efficient turnaround times and careful cargo handling.",
  },
  {
    question: "Do you offer picking and packing services?",
    answer:
      "Yes. Picking and packing services can be arranged based on your business requirements, cargo quantities and handling needs.",
  },
  {
    question: "What types of containers can you unload?",
    answer:
      "We handle various container types, including standard and high-cube containers. Contact our team to discuss specialised cargo requirements.",
  },
  {
    question: "Can you store goods after unpacking?",
    answer:
      "Yes. We can discuss warehouse storage options to help manage your goods after unloading, subject to availability and your requirements.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function ContainerUnpackingPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="overflow-hidden bg-white text-black">
      {/* hero section */}

      <section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#05070C]">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/services/container/banner.jpg')",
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

              <span className="text-[#17B1E7]">Container Unpacking</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Professional container
              <span className="block text-[#17B1E7]">unpacking services.</span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Reliable container unloading, cargo handling and warehouse
              solutions in Sydney and Brisbane. PAT Express ensures your goods
              are handled efficiently, safely and delivered where your business
              needs them.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 bg-[#FFD600] px-8 py-4 font-bold text-black transition hover:bg-[#17B1E7]"
              >
                Request a Quote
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

      {/* INTRO SECTION */}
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
            <div className="relative overflow-hidden">
              <img
                src="/images/services/container/what.jpg"
                alt="Container unpacking, cargo handling and warehouse logistics"
                className="h-[430px] w-full object-cover object-center md:h-[540px]"
              />

              <div className="absolute bottom-0 left-0 bg-[#17B1E7] p-7 text-white md:p-9">
                <p className="text-4xl font-extrabold">01</p>
                <p className="mt-2 text-sm font-bold uppercase tracking-wider">
                  Efficient Cargo Handling
                </p>
              </div>
            </div>

            <div className="absolute -right-4 -top-5 -z-10 h-36 w-36 bg-[#FFD600] md:-right-7 md:-top-7" />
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
              Making Container Unpacking
              <span className="text-[#17B1E7]"> Easier.</span>
            </h2>

            <p className="mt-7 leading-8 text-gray-600">
              At PAT Express, we provide dependable container unpacking services
              in Sydney and Brisbane, helping businesses manage incoming cargo
              with greater efficiency and control.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Whether you are an importer, wholesaler or eCommerce business, our
              team can assist with unloading, sorting, handling and storage
              according to your operational needs.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              We focus on making the process straightforward, reducing
              unnecessary handling and helping your goods move smoothly through
              the supply chain.
            </p>

            <div className="mt-9 space-y-4">
              {[
                "Container unloading and unpacking",
                "Cargo sorting and handling",
                "Warehouse storage solutions",
                "Picking and packing support",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CircleCheck size={21} className="shrink-0 text-[#17B1E7]" />
                  <span className="font-semibold text-gray-800">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="group mt-10 inline-flex items-center gap-3 border-b-2 border-[#FFD600] pb-2 font-bold transition hover:text-[#17B1E7]"
            >
              Discuss Your Requirements
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-2"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="relative bg-[#F4F8FA] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
              THE PAT EXPRESS ADVANTAGE
            </p>

            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Why Choose Us for
              <span className="text-[#17B1E7]"> Container Unpacking?</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              We combine practical logistics experience with flexible handling
              solutions to support your business at every stage of the container
              unpacking process.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  className="group relative border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:border-[#17B1E7] hover:shadow-xl"
                >
                  <div className="mb-7 flex h-16 w-16 items-center justify-center bg-[#E7F7FC] text-[#17B1E7] transition group-hover:bg-[#17B1E7] group-hover:text-white">
                    <Icon size={29} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-xl font-extrabold">{item.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>

                  <div className="mt-7 h-1 w-10 bg-[#FFD600] transition-all duration-300 group-hover:w-full" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="relative overflow-hidden bg-black py-24 text-white md:py-32">
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#17B1E7]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-8">
          <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
                HOW IT WORKS
              </p>

              <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
                From Container Arrival
                <span className="block text-[#17B1E7]">
                  To Ready for Distribution.
                </span>
              </h2>
            </div>

            <p className="max-w-xl leading-8 text-white/65 lg:justify-self-end">
              A structured approach to container unpacking helps your business
              maintain better visibility and control over incoming goods.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {process.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="relative border border-white/15 bg-white/[0.04] p-7 transition hover:border-[#17B1E7] hover:bg-white/[0.08]"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-5xl font-extrabold text-white/15">
                      {item.number}
                    </span>

                    <div className="flex h-14 w-14 items-center justify-center bg-[#17B1E7] text-white">
                      <Icon size={25} />
                    </div>
                  </div>

                  <h3 className="text-xl font-extrabold">{item.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-white/60">
                    {item.description}
                  </p>

                  <div className="mt-8 h-1 w-12 bg-[#FFD600]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STORAGE SECTION */}
      <section className="py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:px-10 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
              BEYOND UNPACKING
            </p>

            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
              More Than Just
              <span className="text-[#17B1E7]"> Unloading.</span>
            </h2>

            <p className="mt-7 leading-8 text-gray-600">
              Your logistics requirements do not end when a container is
              unloaded. PAT Express offers additional support to help manage the
              movement and organisation of your goods.
            </p>

            <div className="mt-9 space-y-7">
              <div className="flex gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#E7F7FC] text-[#17B1E7]">
                  <Warehouse size={27} />
                </div>

                <div>
                  <h3 className="text-lg font-extrabold">Warehouse Storage</h3>
                  <p className="mt-2 text-sm leading-7 text-gray-600">
                    Storage options to support your inventory management and
                    distribution requirements.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#FFF8D9] text-black">
                  <PackageCheck size={27} />
                </div>

                <div>
                  <h3 className="text-lg font-extrabold">Picking & Packing</h3>
                  <p className="mt-2 text-sm leading-7 text-gray-600">
                    Organised picking and packing support based on your cargo
                    volumes and operational needs.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#E7F7FC] text-[#17B1E7]">
                  <Truck size={27} />
                </div>

                <div>
                  <h3 className="text-lg font-extrabold">
                    Logistics Coordination
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-gray-600">
                    Support with the next stage of your goods movement and
                    distribution.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="/images/services/container/beyond.jpg"
              alt="Warehouse storage and distribution operations"
              className="h-[530px] w-full object-cover"
            />

            <div className="absolute -bottom-6 -left-5 bg-[#FFD600] p-7 text-black md:-left-8 md:p-9">
              <p className="text-sm font-extrabold uppercase tracking-wider">
                Your Cargo
              </p>
              <p className="mt-1 text-2xl font-extrabold">Our Priority.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATIONS SECTION */}
      <section className="bg-[#F4F8FA] py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
              WHERE WE OPERATE
            </p>

            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Supporting Businesses in
              <span className="text-[#17B1E7]"> Sydney & Brisbane.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Our container unpacking services support businesses operating
              across two key Australian logistics locations.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {[
              {
                city: "Sydney",
                subtitle: "Container Unpacking & Storage",
                image: "/images/services/container/what.jpg",
              },
              {
                city: "Brisbane",
                subtitle: "Cargo Handling & Logistics",
                image: "/images/services/container/brisbane.jpg",
              },
            ].map((location) => (
              <div
                key={location.city}
                className="group relative h-[370px] overflow-hidden bg-black"
              >
                <img
                  src={location.image}
                  alt={`${location.city} logistics services`}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full p-8 md:p-10">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#FFD600]">
                    <MapPin size={17} />
                    AUSTRALIA
                  </div>

                  <h3 className="mt-3 text-4xl font-extrabold text-white">
                    {location.city}
                  </h3>

                  <p className="mt-2 text-white/75">{location.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <p className="mb-5 text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
              GOT QUESTIONS?
            </p>

            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Frequently Asked
              <span className="text-[#17B1E7]"> Questions.</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Find answers to common questions about our container unpacking,
              cargo handling and storage services.
            </p>

            <div className="mt-9 bg-[#F4F8FA] p-7">
              <h3 className="font-extrabold">Still have questions?</h3>
              <p className="mt-2 text-sm leading-7 text-gray-600">
                Our team can help you find the right logistics solution.
              </p>

              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 font-extrabold text-[#17B1E7] hover:text-black"
              >
                Contact Our Team
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className={`border ${
                  openFaq === index
                    ? "border-[#17B1E7] bg-[#F4F8FA]"
                    : "border-gray-200 bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  className="flex w-full items-center justify-between gap-5 p-6 text-left md:p-7"
                >
                  <span className="font-bold leading-7">{faq.question}</span>

                  <ChevronDown
                    size={21}
                    className={`shrink-0 text-[#17B1E7] transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="px-6 pb-7 md:px-7">
                    <div className="mb-4 h-[2px] w-12 bg-[#FFD600]" />
                    <p className="text-sm leading-8 text-gray-600">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
