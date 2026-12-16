
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Quote, Star, ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
  {
    name: "Kilisitina Fakatoumafi",
    company: "Google Review",
    position: "Verified Customer Review",
    quote:
      "Excellent service, highly reliable and punctual. This is my first experience with this service, and I am delighted to continue using it in the future. Thanks to Mr Cliff for being trustworthy and ensuring timely package delivery. I appreciate your services.",
  },
  {
    name: "Angela McAllister",
    company: "Google Review",
    position: "Verified Customer Review",
    quote:
      "Paul and the team at PAT Express have gone out of their way to help us since we first met. The effort to accommodate us, often at short notice, has been nothing but outstanding. Communication, service and pricing are all very competitive and efficient.",
  },
  {
    name: "Roman Tepes",
    company: "Google Review",
    position: "Verified Customer Review",
    quote:
      "Personal service and flexible 3PL service provider. All in one solution.",
  },
  {
    name: "José Lira",
    company: "Google Review",
    position: "Verified Customer Review",
    quote:
      "Good dispatch service. Loads truck in a timely manner. Professional forklift drivers.",
  },
  {
    name: "Litsa Cremen",
    company: "Google Review",
    position: "Verified Customer Review",
    quote:
      "Great service and very nice people to deal with.",
  },
  {
    name: "Ash M",
    company: "Google Review",
    position: "Verified Customer Review",
    quote:
      "I have had a lot of experience with freight companies, but none have matched the service from PAT Express.",
  },
];

const AUTO_SLIDE_DELAY = 4000;

export default function TestimonialSlider() {
  const [active, setActive] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  const maxIndex = testimonials.length - visibleCount;

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    setActive((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActive((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, AUTO_SLIDE_DELAY);

    return () => clearInterval(interval);
  }, [maxIndex, isPaused]);

  const next = () => {
    setActive((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const previous = () => {
    setActive((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="relative overflow-hidden bg-[#080D14] px-5 py-16 text-white md:py-20">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full bg-[#17B1E7]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="mb-3 inline-flex text-[11px] font-bold uppercase tracking-[0.22em] text-[#17B1E7]">
            Client Testimonials
          </span>

          <h2 className="text-2xl font-bold leading-tight tracking-tight md:text-4xl">
            What Our Clients
            <span className="text-[#17B1E7]"> Say About Us.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-gray-400 md:text-sm">
            Strong relationships are built on trust, consistency and
            delivering on promises. Here&apos;s what our customers have
            shared about their experience with PAT Express.
          </p>
        </div>

        {/* Carousel */}
        <div
          className="overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
        >
          <motion.div
            className="flex"
            animate={{
              x: `-${active * (100 / visibleCount)}%`,
            }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="w-full shrink-0 px-2 sm:w-1/2 lg:w-1/3"
              >
                <article className="flex h-[290px] flex-col rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-300 hover:border-[#17B1E7]/50 hover:bg-white/[0.07] md:h-[310px] md:p-6">

                  {/* Stars and Quote */}
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex gap-1 text-[#FFD600]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={13}
                          fill="currentColor"
                        />
                      ))}
                    </div>

                    <Quote
                      size={30}
                      className="text-[#17B1E7]/50"
                    />
                  </div>

                  {/* Review */}
                  <p className="flex-1 overflow-y-auto pr-1 text-[13px] leading-6 text-gray-300 md:text-sm md:leading-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  {/* Customer Details */}
                  <div className="mt-4 border-t border-white/10 pt-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#17B1E7]/15 text-sm font-bold text-[#17B1E7]">
                        {item.name.charAt(0)}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-white">
                          {item.name}
                        </h3>

                        <p className="mt-0.5 text-[10px] text-gray-400">
                          {item.position}
                        </p>

                        <p className="mt-0.5 text-[10px] font-semibold text-[#17B1E7]">
                          {item.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Carousel Controls */}
        <div className="mt-7 flex items-center justify-between">

          {/* Pagination */}
          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setActive(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active === index
                    ? "w-7 bg-[#17B1E7]"
                    : "w-1.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          {/* Navigation */}
          <div className="flex gap-2">
            <button
              onClick={previous}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 transition-all duration-300 hover:border-[#17B1E7] hover:bg-[#17B1E7]"
            >
              <ArrowLeft size={16} />
            </button>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFD600] text-black transition-all duration-300 hover:bg-[#17B1E7]"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
