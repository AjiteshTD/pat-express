
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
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
  Package,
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

export default function CareerPage() {
  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden bg-[#05070C] lg:min-h-[700px]">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/95 to-[#05070C]/55" />

        <div className="absolute -right-28 top-0 hidden h-full w-[38%] skew-x-[-15deg] border-l border-[#17B1E7]/20 bg-[#17B1E7]/[0.07] lg:block" />

        <div className="absolute bottom-0 left-0 h-2 w-40 bg-[#FFD600]" />

        <div className="absolute bottom-0 right-0 h-1 w-1/3 bg-[#17B1E7]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 md:px-10 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="mb-7 flex flex-wrap items-center gap-3 text-sm font-semibold text-white/60">
             
            </div>

            <span className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#17B1E7]/30 bg-[#17B1E7]/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              <BriefcaseBusiness size={15} />
              Build Your Future With Us
            </span>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Your Next Career
              <span className="mt-2 block text-[#17B1E7]">
                Starts With PAT.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
              Be part of a growing logistics team where your contribution
              matters. Discover opportunities to develop your skills, grow your
              career and make a difference with PAT Express.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="#open-positions"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-8 py-4 font-bold text-black transition duration-300 hover:bg-[#17B1E7]"
              >
                Explore Opportunities
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="tel:1300492798"
                className="inline-flex items-center gap-3 rounded-xl border border-white/30 px-8 py-4 font-semibold text-white transition duration-300 hover:border-[#17B1E7] hover:bg-[#17B1E7]"
              >
                <Phone size={18} />
                1300 492 798
              </a>
            </div>
          </motion.div>

          {/* HERO FLOATING ICON CARDS */}
          <div className="pointer-events-none absolute right-8 top-1/2 hidden w-[310px] -translate-y-1/2 lg:block xl:right-16">

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-4 top-[-145px] flex w-[245px] items-center gap-4 rounded-2xl border border-white/15 bg-[#101923]/90 p-5 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#17B1E7]/15">
                <Users size={28} className="text-[#17B1E7]" />
              </div>
              <div>
                <p className="font-bold text-white">People First</p>
                <p className="mt-1 text-xs text-white/50">
                  A supportive team
                </p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-0 top-[-15px] flex w-[265px] items-center gap-4 rounded-2xl border border-[#17B1E7]/30 bg-[#101923]/95 p-5 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#FFD600]/15">
                <Truck size={28} className="text-[#FFD600]" />
              </div>
              <div>
                <p className="font-bold text-white">Drive Forward</p>
                <p className="mt-1 text-xs text-white/50">
                  Grow your career
                </p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-10 top-[115px] flex w-[245px] items-center gap-4 rounded-2xl border border-white/15 bg-[#101923]/90 p-5 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#17B1E7]/15">
                <TrendingUp size={28} className="text-[#17B1E7]" />
              </div>
              <div>
                <p className="font-bold text-white">Career Growth</p>
                <p className="mt-1 text-xs text-white/50">
                  Opportunities to progress
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="bg-white py-24 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:px-10 lg:grid-cols-2 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              Life at PAT Express
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl">
              Great people
              <span className="block text-[#17B1E7]">
                drive great success.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-gray-600">
              At PAT Express, we believe our people are the key to our success.
              We are always looking for talented individuals who are passionate
              about what they do and ready to contribute to our growing national
              team.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-600">
              We value employee development and take pride in supporting our
              team members as they work towards their personal career goals.
              Your achievements matter, and your success deserves to be
              recognised.
            </p>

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

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -right-4 -top-4 h-full w-full rounded-2xl border-2 border-[#17B1E7]/30" />

            <div className="relative h-[350px] overflow-hidden rounded-2xl sm:h-[440px]">
              <img
                src="/images/career.png"
                alt="Professional team working together"
                className="h-full w-full object-cover"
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
                <p className="text-xs text-gray-500">
                  Growing together
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* EMPLOYEE DEVELOPMENT */}
      <section className="bg-[#F4F7FA] py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          <div className="mx-auto mb-16 max-w-3xl text-center">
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
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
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
        </div>
      </section>

      {/* CAREER GROWTH SECTION */}
      <section className="relative overflow-hidden bg-[#05070C] py-24 md:py-28">
        <div className="absolute -right-40 top-0 h-full w-[40%] -skew-x-12 border-l border-[#17B1E7]/15 bg-[#17B1E7]/[0.04]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 md:px-10 lg:grid-cols-2 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              Your Career Journey
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
              Your potential.
              <span className="block text-[#17B1E7]">
                Your next opportunity.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-white/60">
              At PAT Express, career development is an important part of our
              approach. We encourage our people to build experience and explore
              opportunities to progress within the business.
            </p>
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

      {/* OPEN POSITIONS */}
      <section
        id="open-positions"
        className="scroll-mt-24 bg-white py-24 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          <div className="mb-14 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              Join Our Team
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl">
              Explore current
              <span className="text-[#17B1E7]"> opportunities.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600">
              Take the next step in your career. Explore our current vacancies
              and find an opportunity to become part of PAT Express.
            </p>
          </div>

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

      {/* DRIVER REQUIREMENTS */}
      <section className="bg-[#F4F7FA] py-24 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:px-10 lg:grid-cols-2 lg:px-8">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              Driver Opportunities
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl">
              Are you ready
              <span className="block text-[#17B1E7]">
                to get behind the wheel?
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              We are looking for skilled MR / HR drivers who take pride in their
              work, understand the importance of customer service and are ready
              to join our transport team.
            </p>

            <div className="mt-8 space-y-4">
              {requirements.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#17B1E7]"
                  />
                  <span className="text-sm leading-6 text-gray-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-7 text-sm leading-7 text-gray-500">
              A forklift licence and furniture removal experience are preferred
              but not essential.
            </p>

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
              <img
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=85"
                alt="Professional freight transport truck"
                className="h-full w-full object-cover"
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
                <p className="text-xs text-gray-500">
                  Build your future
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

     

    </main>
  );
}
