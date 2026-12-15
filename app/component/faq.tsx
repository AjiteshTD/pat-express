
"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

type FAQ = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  faqs: FAQ[];
  title?: string;
  highlightedTitle?: string;
  eyebrow?: string;
  description?: string;
  contactTitle?: string;
  contactDescription?: string;
  contactLink?: string;
};

export default function FAQSection({
  faqs,
  title = "Frequently Asked",
  highlightedTitle = "Questions.",
  eyebrow = "GOT QUESTIONS?",
  description = "Find answers to some of the most common questions about our services.",
  contactTitle = "Still have questions?",
  contactDescription = "Our team is ready to help you find the right solution for your requirements.",
  contactLink = "/contact",
}: FAQSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const sectionId = useId();

  return (
    <section className="relative overflow-hidden bg-[#F4F8FA] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* LEFT CONTENT */}
          <div>
            <span className="mb-5 inline-block text-sm font-extrabold uppercase tracking-[0.2em] text-[#17B1E7]">
              {eyebrow}
            </span>

            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#05070C] md:text-5xl">
              {title}{" "}
              <span className="text-[#17B1E7]">
                {highlightedTitle}
              </span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-gray-600">
              {description}
            </p>

            {/* CONTACT CARD */}
            <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-7 md:p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#17B1E7]/10 text-[#17B1E7]">
                <ArrowRight size={23} />
              </div>

              <h3 className="text-xl font-extrabold text-[#05070C]">
                {contactTitle}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {contactDescription}
              </p>

              <Link
                href={contactLink}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#17B1E7] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#05070C]"
              >
                Contact Our Team
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          {/* RIGHT FAQ ACCORDION */}
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;
              const answerId = `${sectionId}-answer-${index}`;

              return (
                <div
                  key={`${faq.question}-${index}`}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? "border-[#17B1E7] shadow-md"
                      : "border-gray-200 hover:border-[#17B1E7]/50"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-center justify-between gap-5 p-6 text-left md:p-7"
                  >
                    <span className="text-base font-bold leading-7 text-[#05070C] md:text-lg">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 bg-[#17B1E7] text-white"
                          : "bg-[#17B1E7]/10 text-[#17B1E7]"
                      }`}
                    >
                      <ChevronDown size={21} />
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={answerId}
                      className="px-6 pb-7 md:px-7"
                    >
                      <div className="mb-4 h-[3px] w-12 rounded-full bg-[#FFD600]" />

                      <p className="text-sm leading-8 text-gray-600 md:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
