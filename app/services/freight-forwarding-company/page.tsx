
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Truck,
  Ship,
  Plane,
  Clock3,
  Globe2,
  PackageCheck,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  ChevronDown,
  Plus,
  Minus,
  Boxes,
  FileCheck,
  Phone,
} from "lucide-react";

const freightServices = [
  {
    number: "01",
    title: "Sea Freight",
    subtitle: "Global cargo movement",
    description:
      "We provide international ocean freight forwarding for a range of industries. Whether you require Full Container Load (FCL) or Less than Container Load (LCL), we can coordinate your cargo movement.",
    image:
      "/images/services/Freight/sea.webp",
    icon: Ship,
    features: ["FCL shipments", "LCL shipments", "International cargo"],
  },
  {
    number: "02",
    title: "Air Freight",
    subtitle: "When timing matters",
    description:
      "For shipments that need to reach their destination by air, we coordinate air freight solutions around your commercial requirements and delivery priorities.",
    image:
      "/images/services/Freight/air.webp",
    icon: Plane,
    features: ["Time-sensitive freight", "International air cargo", "Flexible solutions"],
  },
  {
    number: "03",
    title: "Road Freight",
    subtitle: "Reliable ground transport",
    description:
      "Our road freight solutions support the movement of goods across Australian locations, helping businesses coordinate local and interstate deliveries.",
    image:
      "/images/services/Freight/fast.png",
    icon: Truck,
    features: ["Domestic transport", "Distribution support", "Delivery coordination"],
  },
];

const benefits = [
  {
    icon: Globe2,
    title: "Domestic & International",
    description:
      "Freight forwarding support for shipments moving within Australia and across international routes.",
  },
  {
    icon: Clock3,
    title: "Time-Sensitive Deliveries",
    description:
      "Same-day and overnight delivery options for urgent freight requirements.",
  },
  {
    icon: PackageCheck,
    title: "Flexible Freight Options",
    description:
      "Air, sea and road freight solutions to suit different cargo and business requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Careful Coordination",
    description:
      "A considered approach to freight handling, documentation and delivery coordination.",
  },
];

const faqs = [
  {
    question: "What types of freight forwarding services do you provide?",
    answer:
      "We offer air, sea and road freight forwarding services in Sydney and Brisbane, including warehousing, documentation and end-to-end logistics management.",
  },
  {
    question: "Do you handle international freight shipments as well?",
    answer:
      "Yes. Our team manages domestic and international shipments, coordinating freight movements and relevant shipping requirements to support delivery.",
  },
  {
    question: "How do you ensure safe handling of goods during transport?",
    answer:
      "We focus on appropriate handling procedures and work with transport partners to help ensure goods are moved securely and arrive in good condition.",
  },
  {
    question: "Can you manage urgent or time-sensitive deliveries?",
    answer:
      "Yes. We offer same-day and overnight delivery options, as well as air freight solutions for shipments where timing is important. Availability depends on the shipment and destination.",
  },
  {
    question: "What is the difference between FCL and LCL sea freight?",
    answer:
      "FCL (Full Container Load) refers to a shipment using an entire container, while LCL (Less than Container Load) allows cargo to share container space with other shipments.",
  },
  {
    question: "Do you provide freight services between Australia and Vietnam?",
    answer:
      "Yes. PAT Express can assist with freight movements between Australia and Vietnam. Contact our team to discuss your shipment and specific requirements.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function FreightForwardingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="overflow-hidden bg-white text-black">

      {/* HERO SECTION */}
<section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#05070C]">

  {/* Background Image */}
  <div
  className="absolute inset-0 bg-cover bg-center"
  style={{
    backgroundImage:
      "url('/images/services/project/banner.webp')",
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

        <span className="text-[#17B1E7]">
          Freight Forwarding
        </span>
      </div>

      {/* Heading */}
      <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
        Freight forwarding
        <span className="block text-[#17B1E7]">
          that moves business.
        </span>
      </h1>

      {/* Description */}
      <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
        Reliable freight forwarding services in Sydney and Brisbane,
        connecting your business to local and international
        destinations through flexible transport solutions.
      </p>

      {/* Buttons */}
      <div className="mt-10 flex flex-wrap items-center gap-4">

        <Link
          href="/contact"
          className="group inline-flex items-center rounded-xl gap-3 bg-[#FFD600] px-8 py-4 font-bold text-black transition hover:bg-[#17B1E7]"
        >
          Request a Quote

          <ArrowUpRight
            size={19}
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>

        <a
          href="tel:1300492798"
          className="inline-flex items-center rounded-xl gap-3 border border-white/40 px-8 py-4 font-semibold text-white transition hover:border-[#17B1E7] hover:bg-[#17B1E7]"
        >
          <Phone size={18} />
          1300 492 798
        </a>

      </div>
    </motion.div>
  </div>
</section>

      {/* INTRODUCTION SECTION */}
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
                Freight Solutions
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Transportation &
              <span className="text-[#17B1E7]">
                {" "}distribution for all industries.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-black/65">
              We provide reliable freight forwarding services in Sydney
              and Brisbane for a wide range of industries and product
              types. Our team coordinates transportation and distribution
              with a focus on moving goods efficiently and securely.
            </p>

            <p className="mt-5 text-base leading-8 text-black/65">
              From local transport to international shipping, our freight
              forwarding solutions are designed to simplify supply chains
              while supporting cost efficiency and accurate coordination.
            </p>

            <div className="mt-9 space-y-4">
              {[
                "Domestic and international freight",
                "Air, sea and road transport options",
                "Same-day and overnight delivery options",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-[#17B1E7]"
                  />
                  <span className="text-sm font-semibold text-black/75">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="/images/services/Freight/soluction.webp"
              alt="Freight being loaded for transportation"
              className="h-[390px] w-full object-cover sm:h-[500px] rounded-xl"
            />

            <div className="absolute -bottom-6 -left-3 bg-[#FFD600] p-6 sm:-left-6 sm:p-8 rounded-xl">
              <p className="text-3xl font-bold text-black sm:text-4xl">
                PAT Express
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.15em] text-black/65">
                Freight & Logistics
              </p>
            </div>

            <div className="absolute -right-3 -top-3 h-24 w-24 border-r-4 border-t-4 border-[#17B1E7] sm:-right-5 sm:-top-5" />
          </motion.div>
        </div>
      </section>

      {/* DELIVERY SECTION */}
      <section className="bg-[#F5F8FA] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative order-2 lg:order-1"
          >
            <img
              src="/images/services/Freight/fast.png"
              alt="Freight truck travelling at sunset"
              className="h-[360px] w-full object-cover sm:h-[470px] rounded-xl"
            />

            <div className="absolute top-100 left-0 bg-[#17B1E7] px-7 py-5 sm:px-9 ">
              <p className="text-2xl font-bold text-black">
                Delivery that keeps
                <br />
                your business moving.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#17B1E7]" />

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
                Fast & Flexible
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Same-day &
              <span className="text-[#17B1E7]">
                {" "}overnight deliveries Australia-wide.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-black/60">
              When delivery deadlines matter, having the right freight
              solution makes a difference. We offer same-day and overnight
              delivery options across Sydney and surrounding regions,
              helping businesses manage urgent transport requirements.
            </p>

            <p className="mt-5 text-base leading-8 text-black/60">
              Our freight forwarding services are designed to support
              reliable coordination, so you can manage time-sensitive
              deliveries with greater confidence.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-4">
              <div className="border-l-4 border-[#17B1E7] bg-white p-5">
                <Clock3 size={24} className="text-[#17B1E7]" />
                <h3 className="mt-4 text-lg font-bold">Same Day</h3>
                <p className="mt-2 text-xs leading-6 text-black/55">
                  For urgent delivery requirements.
                </p>
              </div>

              <div className="border-l-4 border-[#FFD600] bg-white p-5">
                <Truck size={24} className="text-black" />
                <h3 className="mt-4 text-lg font-bold">Overnight</h3>
                <p className="mt-2 text-xs leading-6 text-black/55">
                  For next-day delivery requirements.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FREIGHT TYPES SECTION */}
      <section className="bg-white px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mb-16 max-w-3xl"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#17B1E7]" />

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
                Our Freight Services
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              The right way to move
              <span className="text-[#17B1E7]"> your freight.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-black/60">
              Different shipments have different requirements. We provide
              flexible freight forwarding options to help you move cargo
              across local and international supply chains.
            </p>
          </motion.div>

          <div className="grid gap-7 md:grid-cols-3 ">
            {freightServices.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="group border border-black/10 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-[230px] overflow-hidden ">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent " />

                    <span className="absolute bottom-5 left-6 text-xs font-bold uppercase tracking-[0.2em] text-white">
                      {service.subtitle}
                    </span>

                    <div className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center bg-[#FFD600] text-black">
                      <Icon size={23} />
                    </div>
                  </div>

                  <div className="p-7">
                    <div className="mb-4 text-xs font-bold tracking-[0.2em] text-[#17B1E7]">
                      {service.number}
                    </div>

                    <h3 className="text-2xl font-bold">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-black/60">
                      {service.description}
                    </p>

                    <div className="mt-7 space-y-3 border-t border-black/10 pt-6">
                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-3 text-sm font-medium text-black/70"
                        >
                          <CheckCircle2
                            size={17}
                            className="shrink-0 text-[#17B1E7]"
                          />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="mt-8 inline-flex items-center gap-3 text-sm font-bold transition hover:text-[#17B1E7]"
                    >
                      Enquire Now
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY PAT EXPRESS SECTION */}
      <section className="bg-black px-5 py-24 text-white sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#FFD600]" />

                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#FFD600]">
                  The PAT Express Approach
                </span>
              </div>

              <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Freight solutions
                <span className="text-[#17B1E7]">
                  {" "}built around your business.
                </span>
              </h2>

              <p className="mt-7 text-base leading-8 text-white/60">
                Managing freight involves more than moving goods from one
                place to another. It requires coordination, communication
                and an understanding of your business needs.
              </p>

              <Link
                href="/about"
                className="group mt-10 inline-flex items-center gap-3 bg-[#FFD600] px-7 py-4 text-sm font-bold text-black transition hover:bg-[#17B1E7] rounded-xl"
              >
                More About PAT Express
                <ArrowUpRight size={18} />
              </Link>
            </motion.div>

            <div className="grid gap-0 sm:grid-cols-2">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="border-b border-r border-l border-t border-white/8 p-10 sm:p-08"
                  >
                    <div className="mb-7 flex h-12 w-12 items-center justify-center bg-[#17B1E7]/15 text-[#17B1E7]">
                      <Icon size={24} />
                    </div>

                    <h3 className="text-lg font-bold">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-white/55">
                      {benefit.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* AUSTRALIA - VIETNAM TRADE LANE */}
      <section className="px-5 py-24 sm:px-8 lg:px-10 lg:py-32 ">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20 ">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src="/images/services/Freight/International.jpg"
              alt="International shipping port and container freight"
              className="h-[390px] w-full object-cover sm:h-[510px] rounded-xl "
            />

            <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-white px-5 py-4 shadow-lg rounded-xl">
              <Globe2 size={24} className="text-[#17B1E7]" />
              <span className="text-sm font-bold">
                International Freight
              </span>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 flex items-center gap-3 ">
              <span className="h-[2px] w-10 bg-[#17B1E7] " />

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#17B1E7] ">
                International Shipping
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Australia –
              <span className="text-[#17B1E7]">
                {" "}Vietnam trade lane.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-black/60">
              Shipping goods between Australia and Vietnam can involve
              different transport, documentation and regulatory
              requirements. PAT Express can assist businesses with
              coordinating freight movements along this trade lane.
            </p>

            <p className="mt-5 text-base leading-8 text-black/60">
              Our team can discuss your cargo, shipping requirements and
              the support needed to coordinate your shipment.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <MapPin size={19} className="text-[#17B1E7]" />
                <span className="text-sm font-semibold">
                  Australia to Vietnam
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FileCheck size={19} className="text-[#17B1E7]" />
                <span className="text-sm font-semibold">
                  Shipping and documentation coordination
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Boxes size={19} className="text-[#17B1E7]" />
                <span className="text-sm font-semibold">
                  Cargo and freight requirements
                </span>
              </div>
            </div>

            <Link
              href="/contact"
              className="group mt-10 inline-flex items-center gap-3 bg-[#FFD600] px-7 py-4 text-sm font-bold text-black transition hover:bg-[#17B1E7] rounded-xl"
            >
              Enquire About This Trade Lane
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-[#F5F8FA] px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">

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
                FAQs
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Freight forwarding
              <span className="text-[#17B1E7]">
                {" "}questions.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-black/60">
              Find answers to common questions about our freight
              forwarding services and transport solutions.
            </p>

            <div className="mt-9 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center bg-[#17B1E7]/10 text-[#17B1E7]">
                <ShieldCheck size={23} />
              </div>

              <div>
                <p className="text-sm font-bold">Need more information?</p>
                <Link
                  href="/contact"
                  className="mt-1 text-xs font-semibold text-[#17B1E7] hover:underline"
                >
                  Contact our team
                </Link>
              </div>
            </div>
          </motion.div>

          <div className="border-t border-black/10">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className="border-b border-black/10"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="flex items-start gap-4">
                      <span className="pt-1 text-xs font-bold text-[#17B1E7]">
                        0{index + 1}
                      </span>

                      <span className="text-base font-bold leading-7 sm:text-lg">
                        {faq.question}
                      </span>
                    </span>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-black/10 transition-colors">
                      {isOpen ? (
                        <Minus size={17} />
                      ) : (
                        <Plus size={17} />
                      )}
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
                        <p className="max-w-2xl pb-7 pl-9 text-sm leading-8 text-black/60 sm:text-base">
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
