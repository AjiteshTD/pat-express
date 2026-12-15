
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  Headphones,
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

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="relative flex min-h-[430px] items-center overflow-hidden bg-[#05070C]">

        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-[#05070C]/45" />

        {/* Decorative Shape */}
        <div className="absolute -right-24 top-0 h-full w-[35%] skew-x-[-15deg] border-l border-[#17B1E7]/20 bg-[#17B1E7]/[0.05]" />

        {/* Yellow Accent */}
        <div className="absolute bottom-0 left-0 h-2 w-40 bg-[#FFD600]" />

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-10 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >

            {/* Breadcrumb */}
            <div className="mb-7 flex items-center gap-3 text-sm font-semibold text-white/65">

              <Link href="/" className="transition hover:text-[#17B1E7]">
                Home
              </Link>

              <span className="text-[#FFD600]">/</span>

              <span className="text-[#17B1E7]">
                Contact Us
              </span>

            </div>

            {/* Label */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FFD600]" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                We &apos;re Here To Help
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Let&apos;s Talk
              <span className="block text-[#17B1E7]">
                Logistics.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Have a question, need a freight quote or looking for
              a reliable logistics partner? Get in touch with the
              PAT Express team. We&apos;re ready to help move your
              business forward.
            </p>

            {/* CTA */}
            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="#contact-form"
                className="group inline-flex items-center gap-3 bg-[#FFD600] px-8 py-4 font-bold text-black transition hover:bg-[#17B1E7]"
              >
                Send an Enquiry

                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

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


      {/* =====================================
          CONTACT INTRO + FORM
      ===================================== */}

      <section
        id="contact-form"
        className="scroll-mt-20 bg-[#F4F7FA] py-24 md:py-28"
      >

        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-12 lg:px-8">

          {/* LEFT CONTACT INFORMATION */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >

            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FFD600]" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Get In Touch
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl">
              How can we
              <span className="block text-[#17B1E7]">
                help your business?
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-600">
              Whether you&apos;re looking for freight transportation,
              warehousing or specialised logistics support, our
              team is ready to discuss your requirements.
            </p>

            {/* Contact Cards */}
            <div className="mt-10 space-y-4">

              {contactDetails.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.a
                    key={item.title}
                    href={item.href}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="group flex items-start gap-5 border border-gray-200 bg-white p-5 transition-all duration-300 hover:border-[#17B1E7] hover:shadow-lg"
                  >

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#17B1E7]/10 transition group-hover:bg-[#17B1E7]">
                      <Icon
                        size={24}
                        className="text-[#17B1E7] transition group-hover:text-white"
                      />
                    </div>

                    <div className="min-w-0 flex-1">

                      <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        {item.title}
                      </p>

                      <h3 className="mt-1 text-lg font-extrabold text-[#05070C]">
                        {item.value}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-gray-500">
                        {item.description}
                      </p>

                    </div>

                    <ArrowUpRight
                      size={18}
                      className="mt-1 shrink-0 text-gray-400 transition group-hover:text-[#17B1E7]"
                    />

                  </motion.a>
                );
              })}

            </div>

            {/* Support Message */}
            <div className="mt-8 flex gap-4 border-l-4 border-[#FFD600] bg-white p-5">

              <Headphones size={27} className="shrink-0 text-[#17B1E7]" />

              <div>
                <h3 className="font-bold text-[#05070C]">
                  Need immediate assistance?
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Give our team a call and we&apos;ll be happy to
                  discuss your enquiry.
                </p>

                <a
                  href="tel:1300492798"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#17B1E7] hover:text-[#05070C]"
                >
                  Call 1300 492 798
                  <ArrowRight size={16} />
                </a>
              </div>

            </div>

          </motion.div>


          {/* RIGHT CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative lg:col-span-7"
          >

            {/* Decorative Border */}
            <div className="absolute -right-3 -top-3 h-full w-full border-2 border-[#17B1E7]/25" />

            <div className="relative bg-white p-7 shadow-xl sm:p-10 lg:p-12">

              {/* Form Heading */}
              <div className="mb-9">

                <div className="mb-4 flex h-12 w-12 items-center justify-center bg-[#17B1E7]/10">
                  <MessageSquare size={24} className="text-[#17B1E7]" />
                </div>

                <h2 className="text-2xl font-extrabold text-[#05070C] sm:text-3xl">
                  Drop Us a Line
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  Fill out the form below and tell us how we can
                  assist with your logistics requirements.
                </p>

              </div>

              {/* Contact Form */}
              <form
                action="/api/contact"
                method="POST"
                className="space-y-6"
              >

                {/* Name + Email */}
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
                      className="w-full border border-gray-200 bg-[#F8FAFC] px-4 py-4 text-sm text-[#05070C] outline-none transition placeholder:text-gray-400 focus:border-[#17B1E7] focus:bg-white"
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
                      className="w-full border border-gray-200 bg-[#F8FAFC] px-4 py-4 text-sm text-[#05070C] outline-none transition placeholder:text-gray-400 focus:border-[#17B1E7] focus:bg-white"
                    />
                  </div>

                </div>

                {/* Phone + Service */}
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
                      className="w-full border border-gray-200 bg-[#F8FAFC] px-4 py-4 text-sm text-[#05070C] outline-none transition placeholder:text-gray-400 focus:border-[#17B1E7] focus:bg-white"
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
                      className="w-full border border-gray-200 bg-[#F8FAFC] px-4 py-4 text-sm text-gray-500 outline-none transition focus:border-[#17B1E7] focus:bg-white"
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

                {/* Subject */}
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
                    className="w-full border border-gray-200 bg-[#F8FAFC] px-4 py-4 text-sm text-[#05070C] outline-none transition placeholder:text-gray-400 focus:border-[#17B1E7] focus:bg-white"
                  />
                </div>

                {/* Message */}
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
                    className="w-full resize-y border border-gray-200 bg-[#F8FAFC] px-4 py-4 text-sm text-[#05070C] outline-none transition placeholder:text-gray-400 focus:border-[#17B1E7] focus:bg-white"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-3 bg-[#FFD600] px-8 py-4 text-sm font-extrabold text-black transition-all duration-300 hover:bg-[#17B1E7]"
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


      {/* =====================================
          BUSINESS HOURS
      ===================================== */}

      <section className="bg-white py-24 md:py-28">

        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >

              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#FFD600]" />

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                  When We&apos;re Available
                </span>
              </div>

              <h2 className="text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl">
                We&apos;re here
                <span className="block text-[#17B1E7]">
                  when you need us.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-base leading-8 text-gray-600">
                Our team is available during business hours to
                answer your questions and assist with your
                freight and logistics enquiries.
              </p>

              <div className="mt-8 flex items-center gap-4 bg-[#F4F7FA] p-5">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#17B1E7]/10">
                  <Clock size={24} className="text-[#17B1E7]" />
                </div>

                <div>
                  <p className="font-bold text-[#05070C]">
                    Business Hours
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Monday – Friday, 9:00 am – 5:00 pm
                  </p>
                </div>

              </div>

            </motion.div>

            {/* Hours Table */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border border-gray-200 bg-white p-7 shadow-lg sm:p-9"
            >

              <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-5">

                <h3 className="text-xl font-extrabold text-[#05070C]">
                  Opening Hours
                </h3>

                <Clock size={23} className="text-[#17B1E7]" />

              </div>

              <div className="space-y-0">

                {businessHours.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between border-b border-gray-100 py-4 last:border-0"
                  >

                    <span className="text-sm font-semibold text-gray-700">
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

        </div>
      </section>


      {/* =====================================
          SERVICE LOCATIONS
      ===================================== */}

      <section
        id="locations"
        className="bg-[#F4F7FA] py-24 md:py-28"
      >

        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-8">

          <div className="mx-auto mb-14 max-w-3xl text-center">

            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 bg-[#FFD600]" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                Our Service Areas
              </span>

              <span className="h-[2px] w-8 bg-[#FFD600]" />
            </div>

            <h2 className="text-3xl font-extrabold leading-tight text-[#05070C] sm:text-4xl md:text-5xl">
              Connecting businesses
              <span className="block text-[#17B1E7]">
                across locations.
              </span>
            </h2>

            <p className="mt-5 text-base leading-8 text-gray-600">
              PAT Express supports freight and logistics
              requirements across Sydney and Brisbane.
            </p>

          </div>

          <div className="grid gap-7 md:grid-cols-2">

            {/* Sydney */}
            <div className="group relative overflow-hidden bg-[#05070C] p-9 sm:p-11">

              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#17B1E7]/20" />

              <div className="relative">

                <div className="mb-7 flex h-14 w-14 items-center justify-center bg-[#17B1E7]/15">
                  <MapPin size={28} className="text-[#17B1E7]" />
                </div>

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  New South Wales
                </span>

                <h3 className="mt-3 text-3xl font-extrabold text-white">
                  Sydney
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-white/60">
                  Supporting businesses with freight transportation,
                  warehousing and logistics services across Sydney.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sydney+NSW+Australia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#17B1E7] transition hover:text-[#FFD600]"
                >
                  Explore Location
                  <ArrowUpRight size={18} />
                </a>

              </div>
            </div>

            {/* Brisbane */}
            <div className="group relative overflow-hidden bg-[#05070C] p-9 sm:p-11">

              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#FFD600]/20" />

              <div className="relative">

                <div className="mb-7 flex h-14 w-14 items-center justify-center bg-[#FFD600]/15">
                  <MapPin size={28} className="text-[#FFD600]" />
                </div>

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#17B1E7]">
                  Queensland
                </span>

                <h3 className="mt-3 text-3xl font-extrabold text-white">
                  Brisbane
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-white/60">
                  Delivering flexible logistics and freight solutions
                  for businesses throughout Brisbane.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Brisbane+QLD+Australia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#17B1E7] transition hover:text-[#FFD600]"
                >
                  Explore Location
                  <ArrowUpRight size={18} />
                </a>

              </div>
            </div>

          </div>

        </div>
      </section>
    </main>
  );
}
