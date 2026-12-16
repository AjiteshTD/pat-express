"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Testimonial from "./component/testimonial";
import Client from "./component/client";
import {
  ArrowRight,
  ArrowUpRight,
  Ship,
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
  Container,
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
// HERO SLIDER
// ========================================

const slides = [
  {
    eyebrow: "YOUR TRUSTED 3PL PARTNER",
    title: "Logistics Built",
    highlight: "Around You.",
    description:
      "Reliable 3PL, warehousing and freight services for importers, distributors and growing businesses across Brisbane and Sydney.",
    image: "/images/pat-express-warehouse.webp",
    featureImage: "/images/pat-express-warehouse-team.jpg",
    featureImageAlt: "Warehouse team moving freight",
  },
  {
    eyebrow: "FREIGHT FORWARDING",
    title: "From Freight",
    highlight: "To Fulfilment.",
    description:
      "Bring freight forwarding, container unpacking and distribution together with one experienced logistics team.",
    image: "/images/pat-express-freight-containers.jpg",
    featureImage: "/images/pat-express-air-freight.webp",
    featureImageAlt: "Air freight and logistics",
  },
  {
    eyebrow: "FLEXIBLE 3PL SERVICES",
    title: "Space to",
    highlight: "Scale Up.",
    description:
      "Flexible warehouse storage and inventory support that adapts as your business and stock needs change.",
    image: "/images/pat-express-warehouse-team.jpg",
    featureImage: "/images/pat-express-warehouse.webp",
    featureImageAlt: "Warehouse storage",
  },
];

// ========================================
// SERVICES
// ========================================

const services = [
  {
    number: "01",
    title: "Freight Forwarding",
    description:
      "Freight coordination and transport solutions shaped around your business requirements.",
    image: "/images/service1.webp",
    href: "/services/freight-forwarding-company",
    icon: Ship,
  },
  {
    number: "02",
    title: "Third Party Logistics",
    description:
      "Warehousing, handling and distribution support to help simplify your supply chain.",
    image: "/images/about.webp",
    href: "/services/third-party-logistics-company",
    icon: Warehouse,
  },
  {
    number: "03",
    title: "Project Logistics",
    description:
      "Coordinated logistics support for specialised and project based requirements.",
    image: "/images/service3.webp",
    href: "/services/project-logistics-management-company",
    icon: Boxes,
  },
  {
    number: "04",
    title: "Container Unpack",
    description:
      "Support for container unloading, cargo handling and goods movement.",
    image: "/images/service4.webp",
    href: "/services/container-unpacking-company",
    icon: Container,
  },
  {
    number: "05",
    title: "Commercial Furniture Installation",
    description:
      "Delivery and installation coordination for commercial furniture and workplace equipment.",
    image: "/images/service5.webp",
    href: "/services/commercial-furniture-installations-company",
    icon: Truck,
  },
];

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
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((previous) => (previous + 1) % slides.length);
    }, 6500);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[currentSlide];

  return (
    <main id="top" className="overflow-hidden bg-white text-black">
      {/* HERO SLIDER */}

      <section className="relative min-h-[700px] overflow-hidden bg-black lg:min-h-[790px]">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.image}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <HomeImage
              src={slide.image}
              alt="PAT Express logistics and warehouse"
              priority={currentSlide === 0}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/10" />

        <div className="pointer-events-none absolute -right-32 top-20 hidden h-[600px] w-[600px] rounded-full border border-white/15 lg:block" />

        <div className="pointer-events-none absolute -right-16 top-36 hidden h-[470px] w-[470px] rounded-full border border-[#17B1E7]/40 lg:block" />

        <div className="relative mx-auto grid min-h-[700px] max-w-7xl items-center px-5 py-20 sm:px-6 lg:min-h-[790px] lg:grid-cols-[1fr_0.75fr]">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div variants={reveal}>
              <span className="inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#FFD600]">
                {slide.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              variants={reveal}
              className="mt-8 text-5xl font-black leading-[1.06] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[82px]"
            >
              {slide.title}
              <span className="block text-[#17B1E7]">{slide.highlight}</span>
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-7 max-w-xl text-base leading-8 text-white/70 sm:text-lg"
            >
              {slide.description}
            </motion.p>

            <motion.div
              variants={reveal}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                href="/contact"
                className="group flex items-center gap-4 rounded-xl bg-[#FFD600] px-7 py-4 text-sm font-extrabold text-black transition hover:bg-[#17B1E7]"
              >
                Discuss Your Requirements
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="#capabilities"
                className="flex items-center gap-3 rounded-xl border border-white/40 bg-black/50 px-7 py-4 text-sm font-bold text-white transition hover:border-[#17B1E7] hover:bg-[#17B1E7]"
              >
                Explore Services
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>

            <motion.div
              variants={reveal}
              className="mt-14 flex items-center gap-6"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-[#17B1E7]"
                  >
                    <Package size={15} />
                  </div>
                ))}
              </div>

              <p className="text-xs font-semibold text-white/65">
                Freight Forwarding
                <span className="mx-2 text-[#FFD600]">/</span>
                Warehousing
                <span className="mx-2 text-[#FFD600]">/</span>
                Project Logistics
              </p>
            </motion.div>
          </motion.div>

          {/* HERO SIDE IMAGE */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative hidden h-[450px] lg:block"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-0 top-12 w-[350px] rounded-2xl border border-white/20 bg-white/10 p-3 backdrop-blur-md"
            >
              <div className="relative h-[290px] overflow-hidden rounded-xl">
                <HomeImage
                  src={slide.featureImage}
                  alt={slide.featureImageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex items-center justify-between px-3 py-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#17B1E7]">
                    PAT Express
                  </p>
                  <p className="mt-1 text-lg font-black text-white">
                    Logistics in motion.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-0 top-0 flex items-center gap-3 rounded-xl bg-[#FFD600] p-4 shadow-xl"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-black text-white">
                <Warehouse size={23} />
              </div>

              <div>
                <p className="text-sm font-black">Connected Services</p>
                <p className="text-xs text-black/65">One logistics partner</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* SLIDER CONTROLS */}

        <div className="absolute bottom-9 left-0 right-0 z-10">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-6">
            <div className="flex gap-3">
              {slides.map((item, index) => (
                <button
                  key={item.eyebrow}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-1.5 transition-all duration-500 ${
                    currentSlide === index
                      ? "w-14 bg-[#FFD600]"
                      : "w-7 bg-white/40 hover:bg-white"
                  }`}
                />
              ))}
            </div>

            <span className="text-xs font-bold tracking-widest text-white/60">
              0{currentSlide + 1} / 0{slides.length}
            </span>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-[#17B1E7]" />
      </section>

      {/* MOVING SERVICE MARQUEE */}

      <section className="overflow-hidden bg-[#FFD600] py-5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex w-max"
        >
          {[0, 1].map((group) => (
            <div key={group} className="flex items-center">
              {[
                "FREIGHT FORWARDING",
                "THIRD PARTY LOGISTICS",
                "PROJECT LOGISTICS",
                "CONTAINER UNPACK",
                "COMMERCIAL FURNITURE INSTALLATION",
              ].map((item) => (
                <div
                  key={`${group}-${item}`}
                  className="flex items-center gap-8 px-8"
                >
                  <span className="whitespace-nowrap text-sm font-black tracking-[0.14em]">
                    {item}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#17B1E7]" />
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </section>

      {/* ABOUT SECTION */}

      <section
        id="about"
        className="overflow-hidden bg-white px-5 py-24 sm:px-6 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -left-8 -top-8 h-40 w-40 border-[18px] border-[#FFD600]" />

            <div className="relative grid grid-cols-[1fr_0.75fr] items-end gap-4">
              <div className="relative h-[450px] overflow-hidden rounded-2xl">
                <HomeImage
                  src="/images/pat-express-air-freight.webp"
                  alt="Shipping and freight logistics"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="relative h-[220px] overflow-hidden rounded-2xl">
                  <HomeImage
                    src="/images/about.webp"
                    alt="Warehouse logistics"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex min-h-[190px] flex-col justify-center rounded-2xl bg-[#17B1E7] p-6">
                  <Truck size={38} />
                  <p className="mt-5 text-2xl font-black leading-tight">
                    Moving goods.
                    <br />
                    Moving business.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-4 h-28 w-28 rounded-full bg-[#FFD600]" />
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.span
              variants={reveal}
              className="inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]"
            >
              ABOUT PAT EXPRESS
            </motion.span>

            <motion.h2
              variants={reveal}
              className="mt-4 text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl"
            >
              More Than Moving
              <span className="block text-[#17B1E7]">Freight.</span>
              We Move Business.
            </motion.h2>

            <motion.p
              variants={reveal}
              className="mt-7 text-base leading-8 text-black/60"
            >
              PAT Express provides reliable 3PL logistics services for
              businesses in Brisbane and Sydney. From warehouse storage and
              inventory management to container unpacking and distribution, our
              team helps keep your supply chain moving.
            </motion.p>

            <motion.div variants={reveal} className="mt-8 space-y-4">
              {[
                "Warehouse storage and inventory management",
                "Container unpacking and distribution",
                "Freight, project and furniture logistics",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="shrink-0 text-[#17B1E7]" />
                  <span className="text-sm font-bold text-black/75">
                    {item}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={reveal}>
              <Link
                href="#contact"
                className="mt-10 inline-flex items-center gap-3 rounded-xl bg-black px-7 py-4 text-sm font-bold text-white transition hover:bg-[#17B1E7] hover:text-black"
              >
                Talk to Our Team
                <ArrowUpRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE PAT */}

      <section
        id="why-pat"
        className="relative overflow-hidden bg-black px-5 py-24 text-white sm:px-6 lg:py-32"
      >
        <div className="pointer-events-none absolute -right-48 -top-48 h-[600px] w-[600px] rounded-full border-[80px] border-[#17B1E7]/10" />
        <div className="pointer-events-none absolute -bottom-60 -left-40 h-[500px] w-[500px] rounded-full border-[70px] border-[#FFD600]/10" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
                WHY CHOOSE PAT EXPRESS
              </span>

              <h2 className="mt-6 text-4xl font-black leading-tight sm:text-5xl">
                A Better Way to
                <span className="block text-[#17B1E7]">Move Forward.</span>
              </h2>

              <p className="mt-7 max-w-lg text-base leading-8 text-white/60">
                Get the storage, freight and fulfilment support your business
                needs today, with room to adapt as your inventory and operations
                grow.
              </p>

              <Link
                href="#contact"
                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 text-sm font-extrabold text-black transition hover:bg-[#17B1E7]"
              >
                Talk to Our Team
                <ArrowUpRight size={18} />
              </Link>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group rounded-2xl border border-white/15 bg-white/[0.04] p-7 transition duration-300 hover:border-[#17B1E7] hover:bg-white/[0.08]"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFD600] text-black transition duration-300 group-hover:rotate-6 group-hover:bg-[#17B1E7]">
                      <Icon size={26} />
                    </div>

                    <h3 className="mt-7 text-xl font-black">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/55">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE IMAGE SHOWCASE */}

      <section
        id="capabilities"
        className="relative overflow-hidden bg-white px-5 py-24 sm:px-6 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16 grid gap-8 md:grid-cols-2 md:items-end"
          >
            <div>
              <span className="mb-5 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
                What We Do
              </span>

              <h2 className="text-4xl font-black leading-[1.08] tracking-tight text-black sm:text-5xl lg:text-6xl">
                Our Logistics
                <span className="mt-2 block text-[#17B1E7]">Capabilities.</span>
              </h2>
            </div>

            <div className="flex flex-col justify-end md:items-end">
              <p className="max-w-md text-sm leading-8 text-gray-500 md:text-base">
                Explore the services available through PAT Express and discover
                how our tailored logistics solutions can support your business
                operations.
              </p>
            </div>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-12 gap-5">
            {services.map((service, index) => {
              const Icon = service.icon;

              const cardLayout =
                index < 3
                  ? "col-span-12 md:col-span-6 lg:col-span-4"
                  : index === 3
                    ? "col-span-12 md:col-span-5 lg:col-span-5"
                    : "col-span-12 md:col-span-7 lg:col-span-7";

              return (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.7,
                    delay: (index % 3) * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group ${cardLayout}`}
                >
                  <Link
                    href={service.href}
                    className="relative block h-[390px] overflow-hidden rounded-[22px] bg-[#080D12] sm:h-[430px] lg:h-[430px]"
                  >
                    {/* Background Image */}
                    <div className="absolute inset-0 overflow-hidden">
                      <HomeImage
                        src={service.image}
                        alt={service.title}
                        className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                      />
                    </div>

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/5 opacity-95 transition-opacity duration-500 group-hover:opacity-100" />

                    {/* Hover Blue Overlay */}
                    <div className="absolute inset-0 bg-[#17B1E7]/0 transition-colors duration-500 group-hover:bg-[#17B1E7]/10" />

                    {/* Top Content */}
                    <div className="absolute left-6 right-6 top-6 flex items-center justify-between sm:left-7 sm:right-7 sm:top-7">
                      {/* Icon */}
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#17B1E7] text-black shadow-lg shadow-[#17B1E7]/20 transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-[-5deg] group-hover:bg-[#FFD600]">
                        <Icon size={25} strokeWidth={2} />
                      </div>

                      {/* Number */}
                      <span className="text-sm font-black tracking-widest text-white/80">
                        {service.number}
                      </span>
                    </div>

                    {/* Bottom Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                      <div className="mb-3 h-[3px] w-10 rounded-full bg-[#FFD600] transition-all duration-500 group-hover:w-20" />

                      <h3 className="max-w-lg text-2xl font-black leading-tight text-white sm:text-[28px]">
                        {service.title}
                      </h3>

                      <p className="mt-3 max-w-md text-sm leading-7 text-white/75">
                        {service.description}
                      </p>

                      {/* Explore Link */}
                      <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5">
                        <span className="inline-flex items-center gap-3 text-sm font-extrabold text-[#FFD600]">
                          Explore Service
                          <ArrowRight
                            size={19}
                            className="transition-transform duration-300 group-hover:translate-x-2"
                          />
                        </span>

                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-[#FFD600] group-hover:bg-[#FFD600] group-hover:text-black">
                          <ArrowUpRight size={17} />
                        </span>
                      </div>
                    </div>

                    {/* Bottom Hover Accent */}
                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#17B1E7] transition-all duration-700 group-hover:w-full" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORKING PROCESS */}

      <section
        id="working-process"
        className="relative overflow-hidden bg-white px-5 py-24 sm:px-6 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <span className="inline-block text-xs font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
              OUR WORKING PROCESS
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight sm:text-5xl">
              Simple Steps.
              <span className="block text-[#17B1E7]">Connected Solutions.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-black/60">
              A straightforward approach to understanding, coordinating and
              supporting your logistics requirements.
            </p>
          </motion.div>

          <div className="relative grid gap-10 md:grid-cols-3">
            <div className="absolute left-[17%] right-[17%] top-12 hidden border-t-2 border-dashed border-[#17B1E7]/50 md:block" />

            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative text-center"
                >
                  <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-full border-[9px] border-white bg-[#FFD600] shadow-[0_0_0_1px_rgba(0,0,0,0.1)]">
                    <Icon size={31} />
                  </div>

                  <p className="mt-6 text-xs font-black tracking-widest text-[#17B1E7]">
                    STEP {step.number}
                  </p>

                  <h3 className="mt-3 text-xl font-black">{step.title}</h3>

                  <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-black/60">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}

      <Testimonial />

      {/* CLIENTS */}

      <Client />

      {/* CTA SECTION */}

      <section
        id="work-together"
        className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="max-w-3xl">
              <div className="mb-5">
                <span className="text-xs font-black uppercase tracking-[0.2em] text-black">
                  LET&apos;S WORK TOGETHER
                </span>
              </div>

              <h2 className="text-4xl font-black leading-[1.08] tracking-tight text-black sm:text-5xl lg:text-7xl">
                Ready to move
                <span className="block text-[#17B1E7]">
                  your business forward?
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-black/60 md:pb-2">
              From freight and warehousing to specialist logistics, let&apos;s
              find the right solution for your business.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[350px] overflow-hidden rounded-2xl sm:h-[460px] lg:h-[540px]">
              <HomeImage
                src="/images/cta.jpg"
                alt="Logistics and freight services"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white sm:bottom-9 sm:left-9">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFD600] text-black">
                  <Warehouse size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold">
                    Freight. Logistics. Delivery.
                  </p>
                  <p className="mt-1 text-xs text-white/70">
                    Practical solutions for your operation
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mx-4 -mt-5 rounded-2xl bg-[#17B1E7] p-7 text-black shadow-xl sm:mx-8 sm:p-10 lg:absolute lg:-bottom-8 lg:right-10 lg:mx-0 lg:mt-0 lg:w-[440px] lg:p-10">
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
                className="group mt-7 inline-flex w-full items-center justify-between rounded-xl bg-[#FFD600] px-6 py-4 text-sm font-black transition-colors duration-300 hover:bg-black hover:text-white"
              >
                Talk to Our Team
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#FFD600] group-hover:text-black">
                  <ArrowUpRight size={19} />
                </span>
              </Link>
            </div>
          </motion.div>

          <div className="mt-12 flex items-center justify-between border-t border-black/10 pt-6 lg:mt-16">
            <p className="text-xs font-bold uppercase tracking-widest text-black/45">
              PAT EXPRESS · LOGISTICS SOLUTIONS
            </p>

            <div className="flex gap-2">
              <span className="h-2 w-8 rounded-full bg-[#17B1E7]" />
              <span className="h-2 w-3 rounded-full bg-[#FFD600]" />
            </div>
          </div>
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
