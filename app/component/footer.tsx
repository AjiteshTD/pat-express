
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Freight Forwarding",
    href: "/services/freight-forwarding-company",
  },
  {
    number: "02",
    title: "Third-Party Logistics (3PL)",
    href: "/services/third-party-logistics-company",
  },
  {
    number: "03",
    title: "Project Logistics",
    href: "/services/project-logistics-management-company",
  },
  {
    number: "04",
    title: "Container Unpack",
    href: "/services/container-unpacking-company",
  },
  {
    number: "05",
    title: "Commercial Furniture Installation",
    href: "/services/commercial-furniture-installations-company",
  },
];


export default function Footer() {
  return (
    <>
      {/* FINAL CTA STRIP */}
      <section
        id="contact"
        className="relative overflow-hidden bg-black px-5 py-16 text-white sm:px-6 lg:py-20"
      >
        <div className="pointer-events-none absolute -right-36 -top-44 h-[420px] w-[420px] rounded-full border-[55px] border-[#17B1E7]/15" />

        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#FFD600]">
              READY TO GET STARTED?
            </p>

            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Let&apos;s move your business
              <span className="text-[#17B1E7]"> forward.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/65">
              Talk to our team about freight, 3PL, warehousing or project
              logistics in Brisbane and Sydney.
            </p>
          </div>

          <Link
            href="https://pat-express.vercel.app/contact"
            className="group inline-flex shrink-0 items-center gap-4 rounded-xl bg-[#FFD600] px-7 py-4 text-sm font-bold text-black transition hover:bg-[#17B1E7]"
          >
            Contact PAT Express
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black px-5 pb-8 pt-16 text-white sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div>
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="PAT Express Logo"
                className="h-auto w-auto"
              />
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/50">
              Connecting freight, logistics and business operations through
              practical logistics solutions.
            </p>
          </div>

          {/* COMPANY LINKS */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-[#FFD600]">
              Company
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Our Services", "/services"],
                ["Freight Insurance", "/freight-insurance"],
                ["Career", "/career"],
              ].map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className="text-sm text-white/55 transition hover:translate-x-1 hover:text-[#17B1E7]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-[#FFD600]">
              Our Services
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {services.map((service) => (
                <Link
                  key={service.number}
                  href={service.href}
                  className="text-sm text-white/55 transition hover:translate-x-1 hover:text-[#17B1E7]"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-[#FFD600]">
              Get in Touch
            </h3>

            <p className="mt-6 text-sm leading-7 text-white/55">
              Have a freight or logistics requirement? Contact the PAT Express
              team to discuss your needs.
            </p>

            <Link
              href="https://pat-express.vercel.app/contact"
              className="mt-6 inline-flex items-center gap-3 text-sm font-bold text-[#17B1E7] transition hover:text-[#FFD600]"
            >
              Contact Us <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="mx-auto mt-16 flex max-w-7xl flex-col justify-between gap-4 border-t border-white/15 pt-7 text-xs text-white/40 sm:flex-row">
          <p>© PAT Express. All rights reserved.</p>
          <p>Logistics & Supply Chain Solutions</p>
        </div>
      </footer>
    </>
  );
}
