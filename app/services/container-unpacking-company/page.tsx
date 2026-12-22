
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Service from "@/app/component/service"
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  ShieldCheck,
  Warehouse,
  Truck,
  Boxes,
  Users,
  MapPin,
  PackageCheck,
  Layers3,
  CircleCheck,
  Phone,
  Package,
  ClipboardCheck,
  Ship,
  Plane,
} from "lucide-react";

import HowWeWork from "@/app/component/howwework";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const benefits = [
  {
    icon: Clock3,
    title: "Time-Efficient Unpacking",
    description:
      "Our experienced team works efficiently to unpack containers and keep your supply chain moving.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Handling",
    description:
      "We carefully handle your goods throughout the unpacking process to minimise damage and disruption.",
  },
  {
    icon: Warehouse,
    title: "Flexible Storage",
    description:
      "Access practical warehouse storage options to suit your inventory and distribution requirements.",
  },
  {
    icon: PackageCheck,
    title: "Reliable Processing",
    description:
      "Every shipment is handled with attention to detail, accuracy and care.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description:
      "Our team coordinates each stage of the process to deliver a dependable service.",
  },
  {
    icon: Layers3,
    title: "Complete Logistics Support",
    description:
      "From unpacking to storage and onward transport, we help simplify your logistics.",
  },
];

const processSteps = [
  {
    icon: ClipboardCheck,
    number: "01",
    title: "Container Arrival",
    description:
      "We coordinate container arrivals and prepare the facility and team for unloading.",
  },
  {
    icon: Package,
    number: "02",
    title: "Unpacking",
    description:
      "Our team carefully unloads and handles your goods according to your requirements.",
  },
  {
    icon: Boxes,
    number: "03",
    title: "Sorting & Storage",
    description:
      "Goods are sorted, checked and organised for storage or further processing.",
  },
  {
    icon: Truck,
    number: "04",
    title: "Ready for Distribution",
    description:
      "Your goods are prepared for collection, delivery or onward distribution.",
  },
];

const storageServices = [
  {
    icon: Warehouse,
    title: "Warehouse Storage",
    description:
      "Flexible storage solutions to keep your goods secure and organised after unpacking.",
  },
  {
    icon: PackageCheck,
    title: "Picking & Packing",
    description:
      "Goods can be picked, packed and prepared for your next delivery or distribution requirement.",
  },
  {
    icon: Truck,
    title: "Logistics Coordination",
    description:
      "We help coordinate the movement of your goods from the warehouse to their next destination.",
  },
];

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
        className={`text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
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

export default function ContainerUnpackingPage() {
  return (
    <main className="service-detail-page overflow-hidden bg-white">

      {/* HERO SECTION */}
    
<section
  id="container-introduction"
  className="relative flex min-h-[500px] items-center overflow-hidden bg-[#05070C] px-5 py-16 text-white sm:px-8 lg:min-h-[540px] lg:px-10 lg:py-20"
>
  {/* Background image */}
  <div className="absolute inset-0">
    <Image
      src="/images/services/container/banner.jpg"
      alt="Professional container unpacking services"
      fill
      priority
      sizes="100vw"
      className="object-cover opacity-25"
    />

    <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/55" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/70 via-transparent to-[#05070C]/20" />
  </div>

  {/* Background decoration */}
  <div className="absolute -right-32 top-0 h-[600px] w-[420px] -skew-x-12 bg-[#17B1E7]/15 blur-3xl" />
  <div className="absolute bottom-0 left-0 h-1.5 w-full bg-[#FFD600]" />

  <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">

    {/* Hero content */}
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      <motion.div variants={fadeUp}>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD600] backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#FFD600]" />
          Container Unpacking Solutions
        </span>
      </motion.div>

      <motion.h1
        variants={fadeUp}
        className="mt-7 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[58px] xl:text-[66px]"
      >
        <span className="block whitespace-nowrap">
          Unpacking Made
        </span>
        <span className="block whitespace-nowrap text-[#17B1E7]">
          Simple & Efficient.
        </span>
      </motion.h1>

      <motion.p
        variants={fadeUp}
        className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg"
      >
        Simplify your supply chain with professional container unpacking
        services across Sydney and Brisbane. From unloading and sorting
        to storage and distribution, PAT Express helps keep your goods
        moving.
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
          href="#container-benefits"
          className="inline-flex items-center gap-3 rounded-xl border border-white/25 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition hover:border-[#17B1E7] hover:bg-[#17B1E7]/15"
        >
          Explore Solutions
          <ArrowRight size={18} className="text-[#17B1E7]" />
        </a>
      </motion.div>
    </motion.div>

    {/* Floating logistics icons */}
    <div className="relative mx-auto hidden h-[430px] w-full max-w-[480px] lg:flex lg:items-center lg:justify-center">

      {/* Orbit circles */}
      <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#17B1E7]/20" />
      <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFD600]/20" />

      {/* Decorative dots */}
      <div className="absolute left-[17%] top-[25%] h-3 w-3 rounded-full bg-[#FFD600] shadow-[0_0_20px_#FFD600]" />
      <div className="absolute right-[16%] top-[35%] h-2.5 w-2.5 rounded-full bg-[#17B1E7] shadow-[0_0_20px_#17B1E7]" />
      <div className="absolute bottom-[22%] left-[30%] h-2 w-2 rounded-full bg-white/80" />
      <div className="absolute bottom-[25%] right-[24%] h-3 w-3 rounded-full bg-[#FFD600]" />

      {/* Main icon */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-10 flex h-48 w-48 items-center justify-center rounded-[36px] border border-[#17B1E7]/30 bg-[#17B1E7]/10 shadow-[0_0_80px_rgba(23,177,231,0.2)] backdrop-blur-xl"
      >
        <div className="flex h-28 w-28 items-center justify-center rounded-[30px] bg-[#17B1E7] text-white shadow-lg shadow-[#17B1E7]/30">
          <Package size={62} strokeWidth={1.5} />
        </div>
      </motion.div>

      {/* Warehouse icon */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-2 top-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[#111923]/90 text-[#FFD600] shadow-2xl backdrop-blur-xl"
      >
        <Warehouse size={30} />
      </motion.div>

      {/* Truck icon */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-2 top-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[#111923]/90 text-[#17B1E7] shadow-2xl backdrop-blur-xl"
      >
        <Truck size={30} />
      </motion.div>

      {/* Boxes icon */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 4.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-8 left-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[#111923]/90 text-white shadow-2xl backdrop-blur-xl"
      >
        <Boxes size={30} />
      </motion.div>

      {/* Ship icon */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 5.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-4 right-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[#111923]/90 text-[#FFD600] shadow-2xl backdrop-blur-xl"
      >
        <Ship size={30} />
      </motion.div>

      {/* Plane icon */}
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[22%] top-0 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#111923]/90 text-white shadow-xl backdrop-blur-xl"
      >
        <Plane size={24} />
      </motion.div>

    </div>
  </div>
</section>


      {/* INTRO SECTION */}
      <section className="px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="relative"
          >
            <div className="absolute -bottom-5 -right-5 h-40 w-40 rounded-3xl bg-[#FFD600]" />

            <div className="relative h-[380px] overflow-hidden rounded-3xl sm:h-[480px]">
              <Image
                src="/images/services/container/what.jpg"
                alt="Container unpacking and warehouse operations"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div className="absolute -left-5 top-10 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#17B1E7] text-white shadow-xl">
              <Boxes size={38} />
            </div>
          </motion.div>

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
              Efficient Logistics Support
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-bold leading-tight text-[#080E15] sm:text-4xl lg:text-5xl"
            >
              Making Container Unpacking Easier
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 leading-8 text-slate-600"
            >
              Managing incoming containers can be demanding. PAT Express
              provides practical container unpacking solutions designed to
              help businesses manage their freight efficiently and keep
              operations running smoothly.
            </motion.p>

            <div className="mt-8 space-y-5">
              {[
                "Professional unloading and handling of containerised goods.",
                "Organised sorting and preparation of incoming stock.",
                "Flexible warehouse storage and inventory support.",
                "Coordination of onward transport and distribution.",
              ].map((item) => (
                <motion.div
                  variants={fadeUp}
                  key={item}
                  className="flex items-start gap-4"
                >
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#17B1E7]/10 text-[#17B1E7]">
                    <CircleCheck size={17} />
                  </span>

                  <p className="text-sm leading-7 text-slate-700 sm:text-base">
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUp} className="mt-9">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#080E15] px-7 py-4 font-semibold text-white transition hover:bg-[#17B1E7]"
              >
                Talk to Our Team
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
     
<Service />
      {/* PROCESS SECTION */}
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
              title="From Container Arrival to Ready for Distribution"
              description="A clear and organised process helps your goods move efficiently from arrival through to their next destination."
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    variants={fadeUp}
                    key={step.number}
                    className="group relative rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#17B1E7]/40 hover:shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-4xl font-black text-slate-100 transition-colors group-hover:text-[#17B1E7]/20">
                        {step.number}
                      </span>

                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition-colors group-hover:bg-[#17B1E7] group-hover:text-white">
                        <Icon size={27} />
                      </div>
                    </div>

                    <h3 className="mt-8 text-xl font-bold text-[#080E15]">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {step.description}
                    </p>

                    <div className="mt-7 h-1 w-12 rounded-full bg-[#FFD600] transition-all group-hover:w-20" />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SHARED HOW WE WORK SECTION */}
      <HowWeWork />

      {/* STORAGE & ADDITIONAL SERVICES */}
      <section className="bg-[#080E15] px-5 py-24 text-white sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="relative"
          >
            <div className="absolute -bottom-5 -left-5 h-40 w-40 rounded-3xl bg-[#17B1E7]" />

            <div className="relative h-[380px] overflow-hidden rounded-3xl sm:h-[480px]">
              <Image
                src="/images/services/container/beyond.jpg"
                alt="Warehouse storage and logistics services"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>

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
              Beyond Unpacking
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
            >
              More Than Just Container Unpacking
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 leading-8 text-white/65"
            >
              Our support can extend beyond unloading. We help businesses
              manage their goods with additional warehouse and logistics
              services.
            </motion.p>

            <div className="mt-9 space-y-7">
              {storageServices.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    variants={fadeUp}
                    key={item.title}
                    className="flex gap-5"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#17B1E7]/15 text-[#17B1E7]">
                      <Icon size={27} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-white/60">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* LOCATIONS SECTION */}
      <section className="px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
          >
            <SectionHeading
              eyebrow="Where We Operate"
              title="Container Unpacking Across Key Australian Locations"
              description="PAT Express supports container unpacking requirements across Sydney and Brisbane, helping businesses manage incoming freight and distribution."
            />

            <div className="grid gap-8 md:grid-cols-2">
              {[
                {
                  city: "Sydney",
                  image: "/images/services/container/what.jpg",
                  description:
                    "Dependable container unpacking and logistics support for businesses operating across Sydney.",
                },
                {
                  city: "Brisbane",
                  image: "/images/services/container/brisbane.jpg",
                  description:
                    "Practical container unpacking solutions to support your Brisbane freight and warehouse requirements.",
                },
              ].map((location) => (
                <motion.div
                  variants={fadeUp}
                  key={location.city}
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-[280px] overflow-hidden">
                    <Image
                      src={location.image}
                      alt={`${location.city} container unpacking services`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/80 via-transparent to-transparent" />

                    <div className="absolute bottom-6 left-7 flex items-center gap-3 text-white">
                      <MapPin size={22} className="text-[#FFD600]" />
                      <h3 className="text-2xl font-bold">{location.city}</h3>
                    </div>
                  </div>

                  <div className="p-7">
                    <p className="leading-7 text-slate-600">
                      {location.description}
                    </p>

                    <Link
                      href="/contact"
                      className="mt-6 inline-flex items-center gap-2 font-bold text-[#17B1E7] transition hover:gap-4"
                    >
                      Enquire Now
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

     
    </main>
  );
}
