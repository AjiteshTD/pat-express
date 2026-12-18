
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Globe2,
  Package,
  ShieldCheck,
  Truck,
  Warehouse,
  Clock3,
  Headphones,
  Boxes,
  Ship,
  ClipboardCheck,
  MapPin,
  MoveRight,
  Navigation,
  Container,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Freight Forwarding",
    description:
      "Reliable freight forwarding solutions to help move your goods efficiently.",
    href: "/services/freight-forwarding-company",
    icon: Ship,
  },
  {
    number: "02",
    title: "Third-Party Logistics",
    description:
      "Flexible 3PL solutions designed to simplify your supply chain operations.",
    href: "/services/third-party-logistics-company",
    icon: Warehouse,
  },
  {
    number: "03",
    title: "Project Logistics Management",
    description:
      "Coordinated logistics support for specialised and complex projects.",
    href: "/services/project-logistics-management-company",
    icon: Boxes,
  },
  {
    number: "04",
    title: "Container Unpacking",
    description:
      "Efficient container unloading and goods handling for your business.",
    href: "/services/container-unpacking-company",
    icon: Package,
  },
  {
    number: "05",
    title: "Commercial Furniture Installation",
    description:
      "Professional furniture delivery and installation for commercial spaces.",
    href: "/services/commercial-furniture-installations-company",
    icon: Truck,
  },
];

const benefits = [
  {
    number: "01",
    title: "Customer Focused",
    description:
      "We take the time to understand your requirements and provide solutions that suit your business.",
    icon: Headphones,
  },
  {
    number: "02",
    title: "Reliable Support",
    description:
      "We focus on dependable logistics coordination and consistent service delivery.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Flexible Solutions",
    description:
      "Our range of services can support different logistics and supply chain requirements.",
    icon: Boxes,
  },
  {
    number: "04",
    title: "Industry Experience",
    description:
      "Established in 2006, we bring years of experience supporting business logistics.",
    icon: Clock3,
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your business, requirements and logistics challenges.",
    icon: ClipboardCheck,
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We identify the right services and coordinate the logistics process.",
    icon: MapPin,
  },
  {
    number: "03",
    title: "Coordinate",
    description:
      "We manage the required logistics activities with a focus on efficiency.",
    icon: Truck,
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We work towards a smooth experience from the initial request through to completion.",
    icon: CheckCircle2,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const viewport = {
  once: true,
  amount: 0.15,
};

function TypingText() {
  const words = [
    "Logistics Solutions.",
    "Freight Services.",
    "Supply Chain Support.",
  ];

  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (pause) {
      timeout = setTimeout(() => {
        setPause(false);
        setDeleting(true);
      }, 1500);
    } else if (!deleting) {
      const currentWord = words[wordIndex];

      if (text.length < currentWord.length) {
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, text.length + 1));
        }, 75);
      } else {
        setPause(true);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => {
          setText(text.slice(0, -1));
        }, 35);
      } else {
        setDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, pause]);

  return (
    <span className="inline-flex min-h-[1.2em] items-center text-[#17B1E7]">
      {text}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="ml-1 inline-block h-[0.85em] w-[3px] bg-[#FDD003]"
      />
    </span>
  );
}

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="text-sm font-bold text-[#17B1E7]">{number}</span>
      <span className="h-px w-9 bg-[#17B1E7]" />
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#687780]">
        {children}
      </span>
    </div>
  );
}

function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 rounded-xl bg-[#FDD003] px-7 py-4 text-sm font-bold text-black transition-all duration-300 hover:bg-[#17B1E7] hover:text-black"
    >
      {children}
      <ArrowUpRight
        size={18}
        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </Link>
  );
}

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-[#101820]">

      {/* =========================================
          HERO SECTION
      ========================================= */}
      <section className="relative flex min-h-[500px] items-center overflow-hidden bg-[#071923] lg:min-h-[650px]">

        <Image
          src="/images/about/aboutbanner.webp"
          alt="PAT Express logistics"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071923] via-[#071923]/85 to-[#071923]/20" />

        <div className="absolute -right-24 top-0 h-full w-[45%] -skew-x-12 bg-[#17B1E7]/10" />

        {/* Animated background rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -right-36 top-16 hidden h-[520px] w-[520px] rounded-full border border-white/10 lg:block"
        >
          <div className="absolute left-16 top-16 h-[390px] w-[390px] rounded-full border border-[#17B1E7]/20" />
        </motion.div>

        {/* Floating logistics objects */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">

          <motion.div
            animate={{ y: [0, -18, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[13%] top-[20%] flex h-16 w-16 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#FDD003] shadow-2xl backdrop-blur-md"
          >
            <Package size={30} />
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0], x: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[30%] bottom-[22%] flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#17B1E7]/20 text-white backdrop-blur-md"
          >
            <MapPin size={25} />
          </motion.div>

          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[7%] bottom-[15%] flex h-20 w-20 items-center justify-center rounded-xl bg-[#FDD003] text-black shadow-2xl"
          >
            <Truck size={36} />
          </motion.div>

          <motion.div
            animate={{ scaleX: [0.5, 1, 0.5], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[10%] top-[48%] h-[2px] w-48 origin-left bg-[#17B1E7]"
          />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[25%] top-[55%] flex items-center gap-3 rounded-xl border border-white/15 bg-[#071923]/70 px-4 py-3 backdrop-blur-md"
          >
            <Navigation size={19} className="text-[#17B1E7]" />
            <span className="text-xs font-semibold tracking-wide text-white">
              Logistics in motion
            </span>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-36 sm:px-8 lg:px-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              <Link href="/" className="transition-colors hover:text-[#FDD003]">
                Home
              </Link>
              <span className="text-[#17B1E7]">/</span>
              <span className="text-[#FDD003]">About Us</span>
            </div>

            

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[76px]">
              Moving Your Business
              <br />
              Forward With
              <br />
              <TypingText />
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
              Connecting businesses with practical freight, warehousing and
              logistics solutions across Australia.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <PrimaryButton href="/contact">
                Get in touch
              </PrimaryButton>

              <span className="text-sm text-white/60">
                Supporting businesses since 2006
              </span>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 h-2 w-full bg-[#17B1E7]" />
        <div className="absolute bottom-0 left-0 h-2 w-[28%] bg-[#FDD003]" />
      </section>

      {/* =========================================
          COMPANY INTRODUCTION
      ========================================= */}
      <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-20">

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.8 }}
            className="relative pb-12 pr-8"
          >
            <div className="absolute -left-5 top-8 h-44 w-44 rounded-xl bg-[#FDD003] sm:-left-8" />

            <div className="relative z-10 aspect-[5/4] overflow-hidden rounded-xl">
              <Image
                src="/images/about/whoweare.webp"
                alt="PAT Express company operations"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-0 right-0 z-20 w-[220px] rounded-xl border-[7px] border-white bg-[#17B1E7] p-6 text-black sm:w-[250px]"
            >
              <span className="block text-5xl font-bold tracking-tighter">
                2006
              </span>
              <span className="mt-2 block text-xs font-bold uppercase tracking-[0.15em]">
                Established
              </span>
            </motion.div>

            <motion.div
              animate={{ rotate: [0, 90, 180, 270, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-5 left-0 z-0 h-24 w-24 rounded-xl border-2 border-[#17B1E7]"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="text-xs font-black uppercase tracking-[0.22em] text-[#17B1E7]">About Our Company</span>

            <h2 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
              Logistics is what we do.
              <span className="text-[#17B1E7]">
                {" "}Your success is why.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-[#687780]">
              PAT Express is an Australian logistics company providing
              businesses with a range of freight, warehousing and supply chain
              services.
            </p>

            <p className="mt-4 text-base leading-8 text-[#687780]">
              Since 2006, we have focused on helping businesses manage their
              logistics requirements through practical services and
              customer-focused support.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Customer First Approach",
                "Flexible Logistics Solutions",
                "Freight & Transport Support",
                "Business-Focused Services",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewport}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FDD003] text-black">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span className="text-sm font-semibold text-[#26343C]">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-10">
              <PrimaryButton href="/contact">
                Discover PAT Express
              </PrimaryButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          OUR APPROACH
      ========================================= */}
      <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="text-xs font-black uppercase tracking-[0.22em] text-[#17B1E7]">Our Approach</span>

            <h2 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
              Making logistics work better for your business.
            </h2>

            <p className="mt-7 text-base leading-8 text-[#687780]">
              Every business has different logistics requirements. We believe
              the right support starts with understanding those requirements
              and finding practical ways to meet them.
            </p>

            <div className="mt-9 space-y-6">
              {[
                {
                  title: "Understand your requirements",
                  text: "We focus on the needs and priorities of your business.",
                },
                {
                  title: "Connect the right services",
                  text: "We bring together relevant logistics services to support your operations.",
                },
                {
                  title: "Keep things moving",
                  text: "We focus on reliable coordination and a smoother logistics experience.",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewport}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex gap-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FDD003] text-sm font-bold text-black">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-[#101820]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#687780]">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-[#E9EFF2]">
              <Image
                src="/images/about/aboutbanner.webp"
                alt="Logistics and transportation operations"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-7 -left-5 max-w-[260px] rounded-xl bg-[#FDD003] p-6 sm:-left-8"
            >
              <Truck size={30} className="mb-4" />
              <h3 className="text-xl font-bold">
                Connected logistics solutions
              </h3>
              <p className="mt-2 text-sm leading-6 text-black/65">
                Different services working towards your business requirements.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          CORE FEATURES
      ========================================= */}
      <section className="bg-[#F3F6F7] px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <span className="text-xs font-black uppercase tracking-[0.22em] text-[#17B1E7]">Our Corw Features</span>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              What makes our approach different?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#687780] sm:text-base">
              We focus on the things that matter in logistics: understanding
              customers, coordinating services and delivering practical
              solutions.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Reliable Logistics",
                text: "Dependable logistics support designed to keep your business moving.",
                icon: Truck,
              },
              {
                number: "02",
                title: "Flexible Storage",
                text: "Practical warehouse and inventory solutions for changing business needs.",
                icon: Warehouse,
              },
              {
                number: "03",
                title: "Freight Solutions",
                text: "Freight forwarding and transport coordination for your supply chain.",
                icon: Ship,
              },
              {
                number: "04",
                title: "Efficient Handling",
                text: "Container unpacking, distribution and careful goods handling.",
                icon: Package,
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewport}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -9 }}
                  className="group relative overflow-hidden rounded-xl bg-white p-7 transition-shadow duration-300 hover:shadow-xl sm:p-8"
                >
                  <div className="absolute right-0 top-0 h-24 w-24 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#17B1E7]/10 transition-transform duration-500 group-hover:scale-[2.5]" />

                  <div className="relative">
                    <div className="mb-9 flex items-center justify-between">
                      <span className="text-sm font-bold text-[#17B1E7]">
                        / {item.number}
                      </span>

                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.2,
                        }}
                        className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FDD003] text-black transition-colors duration-300 group-hover:bg-[#17B1E7]"
                      >
                        <Icon size={26} />
                      </motion.div>
                    </div>

                    <h3 className="text-xl font-bold">{item.title}</h3>

                    <p className="mt-4 text-sm leading-7 text-[#687780]">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          SERVICES
      ========================================= */}
      <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={fadeUp}
            >
              <span className="text-xs font-black uppercase tracking-[0.22em] text-[#17B1E7]">Our Services</span>

              <h2 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Logistics services built around your business.
              </h2>
            </motion.div>

            <p className="max-w-md text-sm leading-7 text-[#687780]">
              Explore our range of logistics services and find the support
              your business needs to keep moving.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewport}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  whileHover={{ y: -8 }}
                  className="group"
                >
                  <Link
                    href={service.href}
                    className="relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-xl border border-[#E2E8EB] bg-white p-7 transition-all duration-300 hover:border-[#17B1E7] hover:shadow-xl sm:p-8"
                  >
                    <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#17B1E7]/[0.06] transition-transform duration-500 group-hover:scale-[2]" />

                    <div className="relative mb-10 flex items-center justify-between">
                      <span className="text-sm font-bold text-[#17B1E7]">
                        {service.number}
                      </span>

                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.2,
                        }}
                        className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDD003] text-black transition-colors duration-300 group-hover:bg-[#17B1E7]"
                      >
                        <Icon size={23} />
                      </motion.div>
                    </div>

                    <div className="relative mt-auto">
                      <h3 className="text-xl font-bold leading-snug">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#687780]">
                        {service.description}
                      </p>

                      <div className="mt-7 flex items-center justify-between border-t border-[#E8ECEE] pt-5">
                        <span className="text-xs font-bold uppercase tracking-wider">
                          Explore service
                        </span>
                        <ArrowUpRight
                          size={19}
                          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          WHY CHOOSE US
      ========================================= */}
      <section className="relative overflow-hidden bg-[#071923] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border-[70px] border-white/[0.035]"
        />

        <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="text-xs font-black uppercase tracking-[0.22em] text-[#17B1E7]">Why Choose PAT Express</span>

            <h2 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
              The right support for your logistics journey.
            </h2>

            <p className="mt-7 text-base leading-8 text-white/55">
              We understand that logistics plays an important role in keeping
              your business running. Our focus is on providing practical
              services and support that work around your needs.
            </p>

            <div className="mt-9">
              <PrimaryButton href="/contact">
                Talk to our team
              </PrimaryButton>
            </div>
          </motion.div>

          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewport}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="border-t border-white/20 pt-6"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#17B1E7]">
                      / {item.number}
                    </span>

                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: 3.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.25,
                      }}
                    >
                      <Icon size={27} className="text-[#FDD003]" />
                    </motion.div>
                  </div>

                  <h3 className="text-xl font-bold">{item.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-white/55">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          HOW WE WORK
      ========================================= */}
     


<section className="relative overflow-hidden bg-white px-5 py-24 text-[#101820] sm:px-8 lg:px-12 lg:py-32">
  <div className="mx-auto max-w-7xl">

    {/* Heading */}
    <div className="mb-20 grid gap-8 lg:grid-cols-2 lg:items-end">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="text-xs font-black uppercase tracking-[0.22em] text-[#17B1E7]">How We Work</span>

        <h2 className="mt-6 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[54px]">
  A better way to move
  <span className="block whitespace-nowrap text-[#17B1E7]">
    business forward.
  </span>
</h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="max-w-lg text-sm leading-8 text-[#687780] lg:justify-self-end lg:pb-2 sm:text-base"
      >
        From the first conversation to the final delivery, we bring
        planning, coordination and practical logistics support together
        in one streamlined process.
      </motion.p>
    </div>

    {/* Journey */}
    <div className="relative">

      {/* Route line */}
      <div className="absolute left-0 right-0 top-[43px] hidden h-px bg-[#DCE5EA] lg:block">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="h-full origin-left bg-[#17B1E7]"
        />
      </div>

      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {process.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.15 }}
              className="group relative"
            >
              {/* Step marker */}
              <div className="relative z-10 mb-10 flex h-[86px] w-[86px] items-center justify-center rounded-full border border-[#DCE5EA] bg-white shadow-[0_5px_20px_rgba(16,24,32,0.05)] transition-all duration-500 group-hover:border-[#17B1E7] group-hover:bg-[#17B1E7] group-hover:shadow-[0_10px_30px_rgba(23,177,231,0.2)]">
                <Icon
                  size={30}
                  strokeWidth={1.5}
                  className="text-[#17B1E7] transition-colors duration-300 group-hover:text-black"
                />

                <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#FDD003] text-[10px] font-black text-black">
                  {item.number}
                </span>
              </div>

              {/* Content */}
              <div className="relative border-l border-[#DCE5EA] pb-2 pl-6 transition-colors duration-500 group-hover:border-[#17B1E7]">

                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#17B1E7]">
                  0{index + 1} / THE PROCESS
                </span>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#101820] transition-colors duration-300 group-hover:text-[#17B1E7]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#687780]">
                  {item.description}
                </p>

                <div className="mt-7 h-[2px] w-10 bg-[#FDD003] transition-all duration-500 group-hover:w-20 group-hover:bg-[#17B1E7]" />
              </div>

              {/* Background number */}
              <span className="pointer-events-none absolute -bottom-8 right-0 select-none text-8xl font-black leading-none text-[#101820]/[0.035]">
                {item.number}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>

    {/* Bottom statement */}
    <div className="mt-20 flex flex-col gap-5 border-t border-[#E5EBEF] pt-8 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm font-medium text-[#687780]">
        One connected process. Practical logistics support.
      </p>

      <span className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#101820]">
        PLAN
        <span className="h-px w-8 bg-[#17B1E7]" />
        COORDINATE
        <span className="h-px w-8 bg-[#17B1E7]" />
        DELIVER
      </span>
    </div>

  </div>
</section>




  

    </main>
  );
}
