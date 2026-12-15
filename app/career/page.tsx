"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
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

export default function CareerPage() {
  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}

      <section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#05070C]">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/40" />

        <div className="absolute -right-24 top-0 h-full w-[35%] skew-x-[-15deg] border-l border-[#17B1E7]/20 bg-[#17B1E7]/[0.05]" />

        <div className="absolute bottom-0 left-0 h-2 w-40 bg-[#FFD600]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 md:px-10 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >

            {/* BREADCRUMB */}

            <div className="mb-7 flex flex-wrap items-center gap-3 text-sm font-semibold text-white/65">
              <Link href="/" className="transition hover:text-[#17B1E7]">
                Home
              </Link>

              <span className="text-[#FFD600]">/</span>

              <span className="text-[#17B1E7]">
                Careers
              </span>
            </div>

            {/* MAIN HEADING */}

            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Your Next Career
              <span className="block text-[#17B1E7]">
                Starts With PAT.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Be part of a growing logistics team where your
              contribution matters. Discover opportunities to
              develop your skills, grow your career and make
              a difference with PAT Express.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">

              <Link
                href="#open-positions"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-8 py-4 font-bold text-black transition hover:bg-[#17B1E7]"
              >
                Explore Opportunities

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

      {/* INTRODUCTION SECTION */}

      <section className="bg-white py-24 md:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:px-10 lg:grid-cols-2 lg:px-8">

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <div className="mb-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Life at PAT Express
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl">
              Great people
              <span className="block text-[#17B1E7]">
                drive great success.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-gray-600">
              At PAT Express, we believe our people are the key
              to our success. We are always looking for talented
              individuals who are passionate about what they do
              and ready to contribute to our growing national team.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-600">
              We value employee development and take pride in
              supporting our team members as they work towards
              their personal career goals. Your achievements
              matter, and your success deserves to be recognised.
            </p>

            <Link
              href="#open-positions"
              className="group mt-9 inline-flex items-center gap-3 rounded-lg border-b-2 border-[#FFD600] pb-2 text-sm font-bold text-[#05070C] transition hover:text-[#17B1E7]"
            >
              Find Your Opportunity

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </motion.div>

          {/* RIGHT IMAGE */}

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >

            <div className="absolute -right-4 -top-4 h-full w-full rounded-2xl border-2 border-[#17B1E7]/30" />

            <div className="relative h-[350px] overflow-hidden rounded-2xl sm:h-[440px]">

              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85"
                alt="Professional team working together"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/70 to-transparent" />

              <div className="absolute bottom-7 left-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  People First
                </p>

                <h3 className="mt-2 max-w-sm text-2xl font-bold text-white sm:text-3xl">
                  Growing Together. Moving Forward.
                </h3>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* EMPLOYEE DEVELOPMENT */}

      <section className="bg-[#F4F7FA] py-24 md:py-28">

        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          <div className="mx-auto mb-16 max-w-3xl text-center">

            <div className="mb-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Employee Development
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl">
              More than just
              <span className="text-[#17B1E7]"> a workplace.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              We believe a successful business starts with people
              who feel valued, supported and encouraged to grow.
            </p>

          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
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

          <div>

            <div className="mb-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Your Career Journey
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl">
              Your potential.
              <span className="block text-[#17B1E7]">
                Your next opportunity.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-white/60">
              At PAT Express, career development is an important
              part of our approach. We encourage our people to
              build experience and explore opportunities to
              progress within the business.
            </p>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 sm:p-10">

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

                  <span className="font-semibold text-white">
                    {item}
                  </span>

                  <ChevronRight className="ml-auto text-[#FFD600]" size={19} />

                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS */}

      <section
        id="open-positions"
        className="scroll-mt-24 bg-white py-24 md:py-28"
      >

        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          <div className="mb-14 max-w-3xl">

            <div className="mb-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Join Our Team
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl">
              Explore current
              <span className="text-[#17B1E7]"> opportunities.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600">
              Take the next step in your career. Explore our
              current vacancies and find an opportunity to
              become part of PAT Express.
            </p>

          </div>

          <div className="space-y-7">

            {opportunities.map((job, index) => {
              const Icon = job.icon;

              return (
                <motion.div
                  key={job.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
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

          <div>

            <div className="mb-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Driver Opportunities
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl">
              Are you ready
              <span className="block text-[#17B1E7]">
                to get behind the wheel?
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              We are looking for skilled MR / HR drivers who
              take pride in their work, understand the importance
              of customer service and are ready to join our
              transport team.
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
              A forklift licence and furniture removal experience
              are preferred but not essential.
            </p>

            <Link
              href="/careers-details/"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-8 py-4 text-sm font-bold text-black transition hover:bg-[#17B1E7]"
            >
              Apply for This Position
              <ArrowUpRight size={19} />
            </Link>

          </div>

          {/* RIGHT IMAGE */}

          <div className="relative">

            <div className="absolute -right-4 -top-4 h-full w-full rounded-2xl border-2 border-[#17B1E7]/30" />

            <div className="relative h-[420px] overflow-hidden rounded-2xl">

              <img
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=85"
                alt="Professional freight transport truck"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/70 to-transparent" />

              <div className="absolute bottom-7 left-7">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  PAT Express Careers
                </span>

                <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                  Drive Your Career Forward.
                </h3>
              </div>

            </div>
          </div>

        </div>
      </section>

    </main>
  );
}