"use client";
 
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Testimonial from "./component/testimonial";
import Client from "./component/client";
import Hero from "./component/hero";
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
        <span className="h-[3px] w-10 rounded-full bg-[#FFD600]" />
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
      <motion.div variants={reveal} className="mt-8 grid gap-4 sm:grid-cols-2">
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
          className="group inline-flex items-center gap-3 rounded-xl bg-[#101820] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#17B1E7] hover:text-black"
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
 


<section
  id="why-pat"
  className="relative overflow-hidden bg-white px-5 pb-24 pt-10 text-[#101820] sm:px-6 lg:pb-32"
>
  <div className="mx-auto max-w-7xl">

    {/* SECTION INTRO */}
    <div className="grid items-end gap-6 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="text-xs font-black uppercase tracking-[0.22em] text-[#17B1E7]">
          WHY CHOOSE PAT EXPRESS
        </span>

        <h2 className="mt-4 max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          Moving Your Business
          <span className="block text-[#17B1E7]">
            Forward, Together.
          </span>
        </h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="max-w-lg text-sm leading-8 text-slate-500 md:ml-auto"
      >
        From the warehouse to the final destination, PAT Express
        delivers practical logistics support that helps your
        business stay connected, organised and ready to grow.
      </motion.p>
    </div>

    {/* CONTAINER ANIMATION AREA */}
    <div className="relative mt-10 min-h-[390px] sm:mt-12 sm:min-h-[490px] lg:min-h-[540px]">

      {/* SOFT BLUE GLOW */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-1/2 top-[48%] h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#17B1E7]/10 blur-[90px] sm:h-[450px] sm:w-[450px]"
      />

      {/* CRANE HOOK */}
      <motion.div
        initial={{ opacity: 0, y: -25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="absolute left-1/2 top-0 z-30 flex -translate-x-1/2 flex-col items-center"
      >
        <div className="h-3 w-3 rounded-full bg-[#101820]" />
        <div className="h-8 w-[2px] bg-[#687985]" />
        <div className="h-5 w-5 rounded-full border-[4px] border-[#17B1E7] bg-white" />
      </motion.div>

      {/* SUSPENSION CABLES */}
      <svg
        className="pointer-events-none absolute left-1/2 top-4 z-10 h-[165px] w-[90%] -translate-x-1/2 sm:h-[205px] lg:h-[225px]"
        viewBox="0 0 900 250"
        fill="none"
        preserveAspectRatio="none"
      >
        {[
          "M450 0 L100 220",
          "M450 0 L800 220",
          "M450 0 L240 220",
          "M450 0 L660 220",
        ].map((path, index) => (
          <motion.path
            key={path}
            d={path}
            stroke={index < 2 ? "#687985" : "#AAB5BC"}
            strokeWidth={index < 2 ? 1.7 : 1.2}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 1.3,
              delay: index * 0.12,
              ease: "easeOut",
            }}
          />
        ))}
      </svg>

      {/* SHIPPING CONTAINER */}
      <motion.div
        initial={{
          y: -180,
          opacity: 0,
          rotate: -3,
        }}
        whileInView={{
          y: 0,
          opacity: 1,
          rotate: 0,
        }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 1.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute left-1/2 top-[65px] z-20 w-[108%] max-w-[900px] -translate-x-1/2 sm:top-[85px] sm:w-full lg:top-[95px]"
      >
        <motion.div
          animate={{
            y: [0, -8, 0, 6, 0],
            rotate: [0, 0.3, 0, -0.3, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.7,
          }}
        >
          <HomeImage
            src="/images/pat-suspended-container.png"
            alt="Shipping container suspended by crane"
            className="h-auto w-full object-contain drop-shadow-[0_25px_30px_rgba(0,0,0,0.18)]"
          />
        </motion.div>
      </motion.div>

      {/* LEFT FLOATING INFORMATION */}
      <motion.div
        initial={{ opacity: 0, x: -35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.5 }}
        animate={{ y: [0, -7, 0] }}
        className="absolute left-0 top-[48%] z-30 hidden rounded-xl border border-slate-100 bg-white p-4 shadow-lg md:block"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#17B1E7]/10 text-[#17B1E7]">
            <Truck size={21} />
          </div>
          <div>
            <p className="text-xs font-black">Freight Solutions</p>
            <p className="mt-1 text-[10px] text-slate-400">
              Moving with confidence
            </p>
          </div>
        </div>
      </motion.div>

      {/* RIGHT FLOATING INFORMATION */}
      <motion.div
        initial={{ opacity: 0, x: 35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.65 }}
        animate={{ y: [0, 7, 0] }}
        className="absolute right-0 top-[48%] z-30 hidden rounded-xl border border-slate-100 bg-white p-4 shadow-lg md:block"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD600]/20 text-black">
            <Package size={21} />
          </div>
          <div>
            <p className="text-xs font-black">Smart Warehousing</p>
            <p className="mt-1 text-[10px] text-slate-400">
              Organised operations
            </p>
          </div>
        </div>
      </motion.div>
    </div>

    {/* NUMBERED INFORMATION POINTS */}
    <div className="relative mt-5 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
      {[
        {
          number: "01",
          title: "Reliable Logistics",
          description:
            "Dependable logistics support designed to keep your business moving.",
        },
        {
          number: "02",
          title: "Flexible Storage",
          description:
            "Practical warehouse and inventory solutions for changing business needs.",
        },
        {
          number: "03",
          title: "Freight Solutions",
          description:
            "Freight forwarding and transport coordination for your supply chain.",
        },
        {
          number: "04",
          title: "Efficient Handling",
          description:
            "Container unpacking, distribution and careful goods handling.",
        },
        {
          number: "05",
          title: "Business Focus",
          description:
            "A service-focused approach that supports your business as it grows.",
        },
      ].map((item, index) => (
        <motion.div
          key={item.number}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            delay: index * 0.1,
          }}
          className="group"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="text-3xl font-black text-[#17B1E7]/30 transition-colors duration-300 group-hover:text-[#17B1E7]">
              {item.number}
            </span>
            <div className="h-[2px] flex-1 bg-slate-100 transition-colors duration-300 group-hover:bg-[#17B1E7]/40" />
          </div>

          <h3 className="text-lg font-black text-[#101820] transition-colors duration-300 group-hover:text-[#17B1E7]">
            {item.title}
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            {item.description}
          </p>
        </motion.div>
      ))}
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
