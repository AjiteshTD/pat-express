
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  Headphones,
  Package,
  Truck,
  Globe2,
  Warehouse,
  ShieldCheck,
} from "lucide-react";

const businessHours = [
  { day: "Monday", time: "9:00 am – 5:00 pm" },
  { day: "Tuesday", time: "9:00 am – 5:00 pm" },
  { day: "Wednesday", time: "9:00 am – 5:00 pm" },
  { day: "Thursday", time: "9:00 am – 5:00 pm" },
  { day: "Friday", time: "9:00 am – 5:00 pm" },
  { day: "Saturday", time: "Closed" },
  { day: "Sunday", time: "Closed" },
];

const contactDetails = [
  {
    icon: Phone,
    title: "Call Our Team",
    value: "1300 492 798",
    description: "Speak with our team about your logistics requirements.",
    href: "tel:1300492798",
  },
  {
    icon: Mail,
    title: "Send an Enquiry",
    value: "Contact PAT Express",
    description: "Get in touch with us about your next shipment.",
    href: "mailto:info@patexpress.com.au",
  },
  {
    icon: MapPin,
    title: "Service Locations",
    value: "Sydney & Brisbane",
    description: "Supporting your freight and logistics requirements.",
    href: "#locations",
  },
];

const services = [
  "Freight Forwarding",
  "Third-Party Logistics",
  "Project Logistics",
  "Container Unpacking",
  "Commercial Furniture Installation",
  "Freight Insurance",
  "General Enquiry",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const viewport = { once: true, amount: 0.2 };

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-white text-[#05070C]">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden bg-[#05070C] lg:min-h-[680px]">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/95 to-[#05070C]/55" />

        <div className="absolute -right-28 top-0 hidden h-full w-[38%] skew-x-[-15deg] border-l border-[#17B1E7]/20 bg-[#17B1E7]/[0.07] lg:block" />

        <div className="absolute bottom-0 left-0 h-2 w-40 bg-[#FFD600]" />
        <div className="absolute bottom-0 right-0 h-1 w-1/3 bg-[#17B1E7]" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-28 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">

          {/* HERO CONTENT */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >

            <span className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#17B1E7]/30 bg-[#17B1E7]/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              <MessageSquare size={15} />
              Let's Start a Conversation
            </span>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Let's talk
              <span className="mt-2 block text-[#17B1E7]">
                logistics.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/70 md:text-lg">
              Have a question, need a freight quote or looking for a reliable
              logistics partner? Get in touch with the PAT Express team.
              We're ready to help move your business forward.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#contact-form"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#FFD600] px-8 py-4 font-bold text-black transition duration-300 hover:bg-[#17B1E7]"
              >
                Send an Enquiry
                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="tel:1300492798"
                className="inline-flex items-center gap-3 rounded-xl border border-white/30 px-8 py-4 font-semibold text-white transition duration-300 hover:border-[#17B1E7] hover:bg-[#17B1E7]"
              >
                <Phone size={18} />
                1300 492 798
              </a>
            </div>
          </motion.div>

          {/* HERO VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto hidden w-full max-w-[450px] lg:block"
          >
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#101923]/95 p-8 shadow-2xl backdrop-blur-xl">

              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-[#17B1E7]/10" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                    PAT EXPRESS
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFD600]" />
                </div>

                <div className="mt-12">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#17B1E7] text-white">
                    <Truck size={38} strokeWidth={1.5} />
                  </div>

                  <h2 className="mt-8 text-3xl font-bold leading-tight text-white">
                    Let's move your
                    <span className="block text-[#17B1E7]">
                      business forward.
                    </span>
                  </h2>

                  <p className="mt-4 max-w-xs text-sm leading-7 text-white/55">
                    Your trusted 3PL logistics partner in Australia.
                  </p>
                </div>

                <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6">
                  <div>
                    <p className="text-xs text-white/45">Talk to our team</p>
                    <p className="mt-1 text-lg font-bold text-white">
                      1300 492 798
                    </p>
                  </div>

                  <a
                    href="tel:1300492798"
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFD600] text-black transition hover:bg-[#17B1E7]"
                  >
                    <ArrowUpRight size={23} />
                  </a>
                </div>
              </div>
            </div>

            {/* FLOATING CARDS */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#101923] p-4 shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFD600]/15 text-[#FFD600]">
                <Package size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Logistics Support</p>
                <p className="text-xs text-white/50">Here to help you</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-5 top-12 flex items-center gap-3 rounded-2xl border border-[#17B1E7]/30 bg-[#101923] p-4 shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#17B1E7]/15 text-[#17B1E7]">
                <Globe2 size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Australia Wide</p>
                <p className="text-xs text-white/50">Freight solutions</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT INFORMATION + FORM */}
      <section
        id="contact-form"
        className="scroll-mt-24 px-5 py-24 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* LEFT INFORMATION */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FFD600]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Get In Touch
              </span>
            </div>

            <h2 className="max-w-lg text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              How can we help
              <span className="block text-[#17B1E7]">
                your business?
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-600">
              Whether you're looking for freight transportation, warehousing
              or specialised logistics support, our team is ready to discuss
              your requirements.
            </p>

            <div className="mt-10 space-y-4">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={item.title}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={viewport}
                    transition={{ duration: 0.5, delay: index * 0.12 }}
                    className="group flex items-center gap-5 rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#17B1E7] hover:shadow-xl"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7] transition-colors duration-300 group-hover:bg-[#17B1E7] group-hover:text-white">
                      <Icon size={24} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        {item.title}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-[#05070C]">
                        {item.value}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-gray-500">
                        {item.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="shrink-0 text-gray-400 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#17B1E7]"
                    />
                  </motion.a>
                );
              })}
            </div>

            {/* QUICK CONTACT CARD */}
            <div className="mt-7 flex gap-4 rounded-2xl border border-gray-200 bg-[#F4F7FA] p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFD600] text-black">
                <Headphones size={24} />
              </div>

              <div>
                <h3 className="font-bold text-[#05070C]">
                  Need immediate assistance?
                </h3>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Give our team a call and we'll be happy to discuss your
                  enquiry.
                </p>
                <a
                  href="tel:1300492798"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#17B1E7] transition hover:text-[#05070C]"
                >
                  Call 1300 492 798
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -right-3 -top-3 h-full w-full rounded-[26px] border-2 border-[#17B1E7]/25" />

            <div className="relative rounded-[26px] border border-gray-200 bg-white p-6 shadow-[0_20px_70px_rgba(16,24,32,0.07)] sm:p-9 lg:p-11">

              <div className="mb-9">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#17B1E7]/10 text-[#17B1E7]">
                  <MessageSquare size={25} />
                </div>

                <h2 className="text-3xl font-extrabold tracking-tight text-[#05070C]">
                  Drop us a line.
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  Fill out the form below and tell us how we can assist with
                  your logistics requirements.
                </p>
              </div>

              <form
                action="/api/contact"
                method="POST"
                className="space-y-6"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-bold text-[#05070C]"
                    >
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      required
                      autoComplete="name"
                      className="w-full rounded-xl border border-gray-200 bg-[#F7F9FA] px-4 py-4 text-sm text-[#05070C] outline-none transition placeholder:text-gray-400 focus:border-[#17B1E7] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-bold text-[#05070C]"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      required
                      autoComplete="email"
                      className="w-full rounded-xl border border-gray-200 bg-[#F7F9FA] px-4 py-4 text-sm text-[#05070C] outline-none transition placeholder:text-gray-400 focus:border-[#17B1E7] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-bold text-[#05070C]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      autoComplete="tel"
                      className="w-full rounded-xl border border-gray-200 bg-[#F7F9FA] px-4 py-4 text-sm text-[#05070C] outline-none transition placeholder:text-gray-400 focus:border-[#17B1E7] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="mb-2 block text-sm font-bold text-[#05070C]"
                    >
                      Service Required
                    </label>
                    <select
                      id="service"
                      name="service"
                      defaultValue=""
                      className="w-full rounded-xl border border-gray-200 bg-[#F7F9FA] px-4 py-4 text-sm text-gray-500 outline-none transition focus:border-[#17B1E7] focus:bg-white"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-bold text-[#05070C]"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Enter enquiry subject"
                    className="w-full rounded-xl border border-gray-200 bg-[#F7F9FA] px-4 py-4 text-sm text-[#05070C] outline-none transition placeholder:text-gray-400 focus:border-[#17B1E7] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-bold text-[#05070C]"
                  >
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell us about your requirements..."
                    className="w-full resize-y rounded-xl border border-gray-200 bg-[#F7F9FA] px-4 py-4 text-sm text-[#05070C] outline-none transition placeholder:text-gray-400 focus:border-[#17B1E7] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#FFD600] px-8 py-4 text-sm font-extrabold text-black transition-all duration-300 hover:bg-[#17B1E7]"
                >
                  Send Your Enquiry
                  <Send
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                <p className="text-center text-xs leading-5 text-gray-400">
                  Fields marked with * are required.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BUSINESS HOURS */}
      <section className="bg-[#F4F7FA] px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FFD600]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                When We're Available
              </span>
            </div>

            <h2 className="max-w-lg text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              We're here when
              <span className="block text-[#17B1E7]">
                you need us.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-600">
              Our team is available during business hours to answer your
              questions and assist with your freight and logistics enquiries.
            </p>

            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7]">
                <Clock size={24} />
              </div>
              <div>
                <p className="font-bold text-[#05070C]">Business Hours</p>
                <p className="mt-1 text-sm text-gray-500">
                  Monday – Friday, 9:00 am – 5:00 pm
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7 }}
            className="rounded-[24px] border border-gray-200 bg-white p-7 shadow-sm sm:p-9"
          >
            <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-5">
              <h3 className="text-xl font-extrabold text-[#05070C]">
                Opening Hours
              </h3>
              <Clock size={23} className="text-[#17B1E7]" />
            </div>

            <div>
              {businessHours.map((item) => (
                <div
                  key={item.day}
                  className="flex items-center justify-between border-b border-gray-100 py-4 last:border-0"
                >
                  <span className="text-sm font-semibold text-gray-500">
                    {item.day}
                  </span>
                  <span
                    className={`text-sm font-bold ${
                      item.time === "Closed"
                        ? "text-gray-400"
                        : "text-[#17B1E7]"
                    }`}
                  >
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICE LOCATIONS */}
      <section
        id="locations"
        className="px-5 py-24 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mb-14 max-w-2xl"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FFD600]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Our Service Areas
              </span>
            </div>

            <h2 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Connecting businesses
              <span className="block text-[#17B1E7]">
                across locations.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">
              PAT Express supports freight and logistics requirements across
              Sydney and Brisbane.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">

            {/* SYDNEY */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              transition={{ duration: 0.6 }}
              className="group relative overflow-hidden rounded-[24px] border border-gray-200 bg-[#F4F7FA] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:p-10"
            >
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[35px] border-[#17B1E7]/[0.05] transition-transform duration-700 group-hover:scale-110" />

              <div className="relative">
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#17B1E7] text-white">
                  <MapPin size={29} />
                </div>

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                  New South Wales
                </span>

                <h3 className="mt-3 text-4xl font-extrabold text-[#05070C]">
                  Sydney
                </h3>

                <p className="mt-5 max-w-sm text-sm leading-7 text-gray-600">
                  Supporting businesses with freight transportation,
                  warehousing and logistics services across Sydney.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sydney+NSW+Australia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#05070C] shadow-sm transition-all duration-300 hover:bg-[#17B1E7] hover:text-white"
                >
                  Explore Location
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                  />
                </a>
              </div>
            </motion.div>

            {/* BRISBANE */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="group relative overflow-hidden rounded-[24px] border border-gray-200 bg-[#F4F7FA] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:p-10"
            >
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[35px] border-[#FFD600]/[0.12] transition-transform duration-700 group-hover:scale-110" />

              <div className="relative">
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFD600] text-black">
                  <MapPin size={29} />
                </div>

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                  Queensland
                </span>

                <h3 className="mt-3 text-4xl font-extrabold text-[#05070C]">
                  Brisbane
                </h3>

                <p className="mt-5 max-w-sm text-sm leading-7 text-gray-600">
                  Delivering flexible logistics and freight solutions for
                  businesses throughout Brisbane.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Brisbane+QLD+Australia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#05070C] shadow-sm transition-all duration-300 hover:bg-[#17B1E7] hover:text-white"
                >
                  Explore Location
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                  />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#05070C] px-6 py-20 md:px-10 md:py-24">
        <div className="absolute -right-20 top-0 h-full w-[35%] -skew-x-12 bg-[#17B1E7]/[0.06]" />
        <div className="absolute bottom-0 left-0 h-1.5 w-32 bg-[#FFD600]" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
              Let's Get Moving
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
              Have a logistics requirement?
            </h2>

            <p className="mt-4 text-base leading-7 text-white/60">
              Talk to the PAT Express team and find the right solution for
              your business.
            </p>
          </div>

          <a
            href="tel:1300492798"
            className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#FFD600] px-8 py-4 font-bold text-black transition hover:bg-[#17B1E7]"
          >
            <Phone size={18} />
            Call Our Team
            <ArrowUpRight
              size={19}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </section>

    </main>
  );
}
