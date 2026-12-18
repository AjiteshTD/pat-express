
"use client";

import { motion } from "framer-motion";

const clientLogos = [
  { name: "Client 1", image: "/images/clients/client1.png" },
  { name: "Client 2", image: "/images/clients/client2.jpg" },
  { name: "Client 3", image: "/images/clients/client3.png" },
  { name: "Client 5", image: "/images/clients/client5.png" },
  { name: "Client 6", image: "/images/clients/client6.png" },
  { name: "Client 7", image: "/images/clients/client7.png" },
  { name: "Client 8", image: "/images/clients/client8.png" },
  { name: "Client 9", image: "/images/clients/client9.png" },
  { name: "Client 10", image: "/images/clients/client10.png" },
  { name: "Client 11", image: "/images/clients/client11.png" },
  { name: "Client 12", image: "/images/clients/client12.png" },
];

export default function ClientLogoSlider() {
  const logos = [...clientLogos, ...clientLogos];

  return (
    <section className="relative overflow-hidden bg-[#F5F7F9] py-20 md:py-24">

      <div className="mx-auto max-w-7xl px-5">

        {/* Section heading */}
        <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#17B1E7]">
                Trusted Partnerships
              </span>
            </div>

            <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-[#080D14] md:text-5xl">
              The Companies
              <br />
              <span className="text-[#17B1E7]">
                Behind Our Journey.
              </span>
            </h2>
          </div>

          <div className="md:justify-self-end">
            <p className="max-w-md text-sm leading-7 text-gray-500 md:text-base">
              We value every partnership. Our clients trust PAT Express
              to support their transport, logistics and delivery needs
              with dependable service.
            </p>

            
          </div>

        </div>

        {/* Logo slider container */}
        <div className="relative">
          {/* Moving track */}
          <motion.div
            className="flex w-max gap-4 md:gap-5"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 38,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {logos.map((logo, index) => (
              <div
                key={`${logo.name}-${index}`}
                className="group flex h-32 w-[170px] shrink-0 items-center justify-center rounded-2xl border border-gray-200/80 bg-white px-6 py-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#17B1E7]/40 hover:shadow-lg md:h-36 md:w-[215px]"
              >
                <img
                  src={logo.image}
                  alt={logo.name}
                  loading="lazy"
                  className="max-h-[65px] max-w-full object-contain transition-transform duration-300 group-hover:scale-105 md:max-h-[75px]"
                />
              </div>
            ))}
          </motion.div>

        </div>

        {/* Bottom detail */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4  border-gray-200 pt-6 sm:flex-row">

          <div className="flex items-center gap-2">
            <span className="h-1.5 w-8 rounded-full bg-[#17B1E7]" />
            <span className="h-1.5 w-3 rounded-full bg-[#FFD600]" />
            <span className="h-1.5 w-3 rounded-full bg-gray-300" />
          </div>

        </div>

      </div>
    </section>
  );
}
