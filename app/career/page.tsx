
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Phone,
  Users,
  TrendingUp,
  Award,
  Truck,
  MapPin,
  Clock,
  CheckCircle2,
  ChevronRight,
  BriefcaseBusiness,
  UserRoundCheck,
  Route,
} from "lucide-react";

const opportunities = [
  {
    icon: Truck,
    title: "MR / HR Drivers",
    category: "DRIVERS",
    type: "Casual / Full Time",
    location: "Moorebank NSW & Darra QLD",
    description:
      "Join our transport team and help deliver reliable freight and logistics services. We are looking for experienced, responsible and motivated drivers.",
    href: "/careers-details/",
  },
];

const benefits = [
  {
    icon: TrendingUp,
    title: "Career Development",
    description:
      "We encourage our people to develop their skills and progress towards their personal career goals.",
  },
  {
    icon: Users,
    title: "Supportive Team",
    description:
      "Become part of a team where people are valued and their contributions make a difference.",
  },
  {
    icon: Award,
    title: "Recognising Success",
    description:
      "We believe in recognising individual achievements and celebrating the successes of our people.",
  },
];

const requirements = [
  "Minimum 1 year experience operating a heavy vehicle",
  "Current heavy vehicle licence",
  "Clean driving history",
  "Manual handling experience, including pallet jacks",
  "Sound geographical knowledge of Sydney and Brisbane",
  "Reliable, responsible and motivated attitude",
  "Excellent customer service skills",
  "Load restraint experience",
];

const careerPaths = [
  "Site Supervision",
  "Project Coordination",
  "Warehousing",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function CareerPage() {
  return (
    <main className="overflow-hidden bg-white text-[#080E15]">

      {/* ================= CAREER HERO SECTION ================= */}

      <section className="relative flex min-h-[480px] items-center overflow-hidden bg-[#05070C] sm:min-h-[540px] lg:min-h-[750px]">

        {/* Background Image */}
        <Image
          src="/images/career.png"
          alt="PAT Express transport team and career opportunities"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/55" />

        {/* Background Decorations */}
        <div className="absolute -right-40 top-0 hidden h-full w-[45%] skew-x-[-18deg] bg-[#17B1E7]/10 lg:block" />

        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-32 top-10 hidden h-[400px] w-[400px] rounded-full border border-[#17B1E7]/20 lg:block"
        />

        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[15%] top-24 hidden h-24 w-24 rounded-2xl border border-[#FFD600]/30 bg-[#FFD600]/5 lg:block"
        />

        {/* Bottom Accent */}
        <div className="absolute bottom-0 left-0 h-1.5 w-40 bg-[#FFD600]" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.2fr_0.8fr] lg:px-10 lg:py-16">

          {/* LEFT CONTENT */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-4xl"
          >

            {/* Label */}
            <motion.div
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#17B1E7]/40 bg-[#17B1E7]/10 px-4 py-2 sm:mb-6 sm:px-5"
            >
              <span className="h-2 w-2 rounded-full bg-[#FFD600]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:text-xs sm:tracking-[0.2em]">
                Build Your Future With Us
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="text-[32px] font-bold leading-[1.13] tracking-tight text-white sm:text-[42px] sm:leading-[1.15] md:text-[48px] lg:text-[54px] xl:text-[56px]"
            >
              <span className="block">
                Your Next Career
              </span>

              <span className="block text-[#17B1E7]">
                Starts With PAT.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-2xl text-sm leading-6 text-white/70 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg"
            >
              Be part of a growing logistics team where your contribution
              matters. Discover opportunities to develop your skills, grow
              your career and make a difference with PAT Express.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4"
            >
              <Link
                href="#open-positions"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#FFD600] px-6 py-3.5 text-sm font-bold text-[#05070C] transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:w-auto sm:px-7 sm:py-4 sm:text-base"
              >
                Explore Opportunities

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="tel:1300492798"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#17B1E7] hover:bg-[#17B1E7]/10 sm:w-auto sm:px-7 sm:py-4 sm:text-base"
              >
                <Phone size={18} />
                1300 492 798
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - FLOATING CAREER ICONS */}
          <div className="relative hidden h-[340px] items-center justify-center lg:flex">

            {/* Main Team Icon */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, -3, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-[#17B1E7]/30 bg-[#17B1E7]/10 text-[#17B1E7] shadow-[0_0_70px_rgba(23,177,231,0.15)] xl:h-36 xl:w-36"
            >
              <Users
                size={65}
                strokeWidth={1.2}
                className="xl:h-[85px] xl:w-[85px]"
              />
            </motion.div>

            {/* Career Growth Icon */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-10 top-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FFD600]/30 bg-[#FFD600]/10 text-[#FFD600]"
            >
              <TrendingUp size={32} strokeWidth={1.5} />
            </motion.div>

            {/* Truck Icon */}
            <motion.div
              animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-8 left-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#17B1E7]/30 bg-[#17B1E7]/10 text-[#17B1E7]"
            >
              <Truck size={32} strokeWidth={1.5} />
            </motion.div>

            {/* Award Icon */}
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-2 right-12 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-white"
            >
              <Award size={27} strokeWidth={1.5} />
            </motion.div>

            {/* Decorative Dots */}
            <span className="absolute left-16 top-12 h-3 w-3 rounded-full bg-[#FFD600]" />
            <span className="absolute right-0 top-40 h-2 w-2 rounded-full bg-[#17B1E7]" />
            <span className="absolute bottom-20 right-28 h-2.5 w-2.5 rounded-full bg-[#FFD600]" />

            {/* Orbit Circles */}
            <div className="absolute h-[260px] w-[260px] rounded-full border border-dashed border-white/10" />
            <div className="absolute h-[330px] w-[330px] rounded-full border border-white/5" />
          </div>
        </div>
      </section>

      {/* ================= INTRODUCTION SECTION ================= */}

      <section className="bg-white px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Image */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -right-4 -top-4 h-full w-full rounded-2xl border-2 border-[#17B1E7]/30" />

            <div className="relative h-[350px] overflow-hidden rounded-2xl sm:h-[440px]">
              <Image
                src="/images/career.png"
                alt="Professional team working together"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/80 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 right-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  People First
                </p>
                <h3 className="mt-2 max-w-sm text-2xl font-bold text-white sm:text-3xl">
                  Growing Together. Moving Forward.
                </h3>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-xl sm:flex">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#17B1E7]/10">
                <UserRoundCheck size={25} className="text-[#17B1E7]" />
              </div>
              <div>
                <p className="font-bold text-[#05070C]">People Matter</p>
                <p className="text-xs text-gray-500">Growing together</p>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.span
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.2em] text-[#17B1E7]"
            >
              Life at PAT Express
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl lg:text-5xl"
            >
              Great people
              <span className="block text-[#17B1E7]">
                drive great success.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 text-base leading-8 text-gray-600"
            >
              At PAT Express, we believe our people are the key to our success.
              We are always looking for talented individuals who are passionate
              about what they do and ready to contribute to our growing national
              team.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-8 text-gray-600"
            >
              We value employee development and take pride in supporting our
              team members as they work towards their personal career goals.
              Your achievements matter, and your success deserves to be
              recognised.
            </motion.p>

            <motion.div variants={fadeUp}>
              <Link
                href="#open-positions"
                className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#17B1E7]"
              >
                Find Your Opportunity
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= EMPLOYEE DEVELOPMENT ================= */}

      <section className="bg-[#F4F7FA] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.div variants={fadeUp} className="mx-auto mb-16 max-w-3xl text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Employee Development
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl">
                More than just
                <span className="text-[#17B1E7]"> a workplace.</span>
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">
                We believe a successful business starts with people who feel
                valued, supported and encouraged to grow.
              </p>
            </motion.div>

            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {benefits.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    className="group rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#17B1E7] hover:shadow-xl"
                  >
                    <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-xl bg-[#17B1E7]/10 transition group-hover:bg-[#17B1E7]">
                      <Icon
                        size={30}
                        className="text-[#17B1E7] transition group-hover:text-white"
                      />
                    </div>

                    <h3 className="text-xl font-bold text-[#05070C]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-600">
                      {item.description}
                    </p>

                    <div className="mt-8 h-1 w-12 bg-[#FFD600] transition-all duration-300 group-hover:w-24" />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= CAREER GROWTH SECTION ================= */}

      <section className="relative overflow-hidden bg-[#05070C] px-5 py-24 text-white sm:px-8 lg:px-10 lg:py-28">

        <div className="absolute -right-40 top-0 h-full w-[40%] -skew-x-12 border-l border-[#17B1E7]/15 bg-[#17B1E7]/[0.04]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.span
              variants={fadeUp}
              className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]"
            >
              Your Career Journey
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl"
            >
              Your potential.
              <span className="block text-[#17B1E7]">
                Your next opportunity.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-lg text-base leading-8 text-white/60"
            >
              At PAT Express, career development is an important part of our
              approach. We encourage our people to build experience and explore
              opportunities to progress within the business.
            </motion.p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 sm:p-10"
          >
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#17B1E7]/15">
              <TrendingUp size={28} className="text-[#17B1E7]" />
            </div>

            <h3 className="text-xl font-bold text-white">
              Potential Career Pathways
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/55">
              Opportunities for development may include:
            </p>

            <div className="mt-8 space-y-5">
              {careerPaths.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 border-b border-white/10 pb-5 last:border-0 last:pb-0"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#17B1E7]/15">
                    <CheckCircle2 size={21} className="text-[#17B1E7]" />
                  </div>

                  <span className="font-semibold text-white">{item}</span>

                  <ChevronRight className="ml-auto text-[#FFD600]" size={19} />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= OPEN POSITIONS ================= */}

      <section
        id="open-positions"
        className="scroll-mt-24 bg-white px-5 py-24 sm:px-8 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 max-w-3xl"
          >
            <motion.span
              variants={fadeUp}
              className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]"
            >
              Join Our Team
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl"
            >
              Explore current
              <span className="text-[#17B1E7]"> opportunities.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-2xl text-base leading-8 text-gray-600"
            >
              Take the next step in your career. Explore our current vacancies
              and find an opportunity to become part of PAT Express.
            </motion.p>
          </motion.div>

          <div className="space-y-7">
            {opportunities.map((job, index) => {
              const Icon = job.icon;

              return (
                <motion.div
                  key={job.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:border-[#17B1E7] hover:shadow-xl"
                >
                  <div className="grid gap-8 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-10">

                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-lg bg-[#17B1E7]/10 px-3 py-1.5 text-[11px] font-extrabold tracking-[0.15em] text-[#17B1E7]">
                          {job.category}
                        </span>

                        <span className="rounded-lg bg-[#FFD600]/20 px-3 py-1.5 text-[11px] font-bold text-[#05070C]">
                          {job.type}
                        </span>
                      </div>

                      <div className="mt-6 flex items-start gap-4">
                        <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#17B1E7]/10 sm:flex">
                          <Icon size={28} className="text-[#17B1E7]" />
                        </div>

                        <div>
                          <h3 className="text-2xl font-extrabold text-[#05070C] sm:text-3xl">
                            {job.title}
                          </h3>

                          <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600">
                            {job.description}
                          </p>
                        </div>
                      </div>

                      <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <MapPin size={17} className="text-[#17B1E7]" />
                          {job.location}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Clock size={17} className="text-[#17B1E7]" />
                          {job.type}
                        </div>
                      </div>
                    </div>

                    <div className="flex md:justify-end">
                      <Link
                        href={job.href}
                        className="group/btn inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#05070C] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#17B1E7] md:w-auto"
                      >
                        View Position
                        <ArrowUpRight
                          size={19}
                          className="transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                        />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= DRIVER REQUIREMENTS ================= */}

      <section className="bg-[#F4F7FA] px-5 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Left Content */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.span
              variants={fadeUp}
              className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]"
            >
              Driver Opportunities
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl lg:text-5xl"
            >
              Are you ready
              <span className="block text-[#17B1E7]">
                to get behind the wheel?
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-8 text-gray-600"
            >
              We are looking for skilled MR / HR drivers who take pride in
              their work, understand the importance of customer service and are
              ready to join our transport team.
            </motion.p>

            <motion.div variants={stagger} className="mt-8 space-y-4">
              {requirements.map((item) => (
                <motion.div
                  key={item}
                  variants={fadeUp}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#17B1E7]"
                  />
                  <span className="text-sm leading-6 text-gray-700">
                    {item}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-7 text-sm leading-7 text-gray-500"
            >
              A forklift licence and furniture removal experience are preferred
              but not essential.
            </motion.p>

            <motion.div variants={fadeUp}>
              <Link
                href="/careers-details/"
                className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#17B1E7]"
              >
                Apply for This Position
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -right-4 -top-4 h-full w-full rounded-2xl border-2 border-[#17B1E7]/30" />

            <div className="relative h-[350px] overflow-hidden rounded-2xl sm:h-[460px]">
              <Image
                src="/images/career.png"
                alt="Professional freight transport truck"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/80 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 right-7">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  PAT Express Careers
                </span>

                <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                  Drive Your Career Forward.
                </h3>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-xl sm:flex">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#17B1E7]/10">
                <Route size={25} className="text-[#17B1E7]" />
              </div>
              <div>
                <p className="font-bold text-[#05070C]">Move Forward</p>
                <p className="text-xs text-gray-500">Build your future</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="relative overflow-hidden bg-[#05070C] px-5 py-20 text-white sm:px-8 lg:px-10">
        <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[#17B1E7]/10 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              Take the Next Step
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Ready to move forward with PAT?
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-white/60">
              Explore our current opportunities and discover where a career
              with PAT Express could take you.
            </p>
          </div>

          <Link
            href="#open-positions"
            className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#FFD600] px-7 py-4 font-bold text-[#05070C] transition hover:bg-white"
          >
            View Open Positions
            <ArrowRight
              size={19}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

    </main>
  );
}
