"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X, ChevronDown, Phone, Mail, } from "lucide-react";

const services = [
  {
    name: "Freight Forwarding",
    href: "/services/freight-forwarding-company",
  },
  {
    name: "Third Party Logistics",
    href: "/services/third-party-logistics-company",
  },
  {
    name: "Project Logistics Management",
    href: "/services/project-logistics-management-company",
  },
  {
    name: "Container Unpacking",
    href: "/services/container-unpacking-company",
  },
  {
    name: "Commercial Furniture Installation",
    href: "/services/commercial-furniture-installations-company",
  },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <>
      {/* TOP BAR */}
      <div className="hidden bg-black text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 text-xs">
          <a href="tel:+1-1300 492 798" className="flex items-center gap-2">
            <Phone size={14} className="inline" />
            1300 492 798
          </a>

          <a
            href="mailto: info@patexpress.com.au "
            className="flex items-center gap-2"
          >
            <Mail size={14} className="inline" />
            <span className="inline">info@patexpress.com.au</span>
          </a>
        </div>
      </div>

      {/* MAIN HEADER */}
      <header className="sticky top-0 z-50 bg-primary">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6">
          {/* LOGO */}
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={closeMobileMenu}
          >
            <img
              src="/images/client4.webp"
              alt="PAT Express Logo"
              className="h-15 w-auto"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-8 lg:flex">
            <Link
              href="/"
              className="font-medium transition hover:text-white/70"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="font-medium transition hover:text-white/70"
            >
              About Us
            </Link>

            {/* SERVICES DROPDOWN */}
            <div className="group relative">
              <Link
                href="#"
                className="flex items-center gap-1.5 font-medium transition hover:text-white/70"
              >
                Services
                <ChevronDown
                  size={16}
                  className="transition-transform duration-200 group-hover:rotate-180"
                />
              </Link>

              {/* DROPDOWN MENU */}
              <div className="invisible absolute left-0 top-full z-50 w-80 translate-y-3 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <div className="overflow-hidden rounded-xl border border-gray-100 bg-white py-2 text-gray-900 shadow-xl">
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      className="flex items-center justify-between px-5 py-3 text-sm font-medium transition hover:bg-[#EAF8FD] hover:text-[#17B1E7]"
                    >
                      {service.name}
                      <ArrowUpRight size={15} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/freight-insurance"
              className="font-medium transition hover:text-white/70"
            >
              Freight Insurance
            </Link>
            <Link
              href="/career"
              className="font-medium transition hover:text-white/70"
            >
              Careers
            </Link>
          </nav>

          {/* DESKTOP CTA */}
          <Link
            href="/contact"
            className="hidden items-center rounded-xl gap-2 bg-[#FFD600] px-6 py-3 text-sm font-bold text-black transition hover:bg-black hover:text-white lg:flex"
          >
            Request a Quote
            <ArrowUpRight size={17} />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center justify-center text-black lg:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {mobileMenuOpen && (
          <div className="border-t border-black/10 bg-white px-5 py-5 text-black shadow-lg lg:hidden">
            <nav className="flex flex-col">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className="border-b border-gray-100 py-3 font-medium"
              >
                Home
              </Link>

              <Link
                href="/about"
                onClick={closeMobileMenu}
                className="border-b border-gray-100 py-3 font-medium"
              >
                About Us
              </Link>

              {/* MOBILE SERVICES */}
              <div className="border-b border-gray-100">
                <div className="flex items-center justify-between py-3">
                  <Link
                    href="#"
                    onClick={closeMobileMenu}
                    className="font-medium"
                  >
                    Services
                  </Link>

                  <button
                    type="button"
                    onClick={() => setServicesOpen(!servicesOpen)}
                    className="p-1"
                    aria-label="Toggle services"
                    aria-expanded={servicesOpen}
                  >
                    <ChevronDown
                      size={20}
                      className={`transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {servicesOpen && (
                  <div className="mb-3 ml-3 flex flex-col border-l-2 border-[#17B1E7]">
                    {services.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        onClick={closeMobileMenu}
                        className="px-4 py-3 text-sm text-gray-600 transition hover:text-[#17B1E7]"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/career"
                onClick={closeMobileMenu}
                className="border-b border-gray-100 py-3 font-medium"
              >
                Careers
              </Link>

              <Link
                href="/contact"
                onClick={closeMobileMenu}
                className="mt-5 flex items-center rounded-xl justify-center gap-2 bg-[#FFD600] px-6 py-3 font-bold text-black"
              >
                Request a Quote
                <ArrowUpRight size={17} />
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
