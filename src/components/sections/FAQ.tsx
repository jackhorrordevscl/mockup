"use client";

import { useState } from "react";
import type { FAQ as FAQType } from "@/types";

interface FAQProps {
  faqs: FAQType[];
}

export default function FAQ({ faqs }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="faq"
      className="py-24 bg-white"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-rose-700 text-sm font-medium tracking-widest uppercase mb-4">
            Dudas frecuentes
          </p>
          <h2
            id="faq-heading"
            className="font-serif text-3xl md:text-4xl font-semibold text-stone-800"
          >
            Preguntas frecuentes
          </h2>
        </div>

        <ul className="divide-y divide-stone-100">
          {faqs.map((faq) => (
            <li key={faq.id}>
              <button
                onClick={() => toggle(faq.id)}
                aria-expanded={openId === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
                className="w-full flex justify-between items-center py-5 text-left text-stone-800 font-medium hover:text-rose-700 transition-colors"
              >
                <span>{faq.question}</span>
                <span
                  className={`ml-4 flex-shrink-0 transition-transform duration-200 ${
                    openId === faq.id ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                >
                  ▾
                </span>
              </button>
              <div
                id={`faq-answer-${faq.id}`}
                role="region"
                hidden={openId !== faq.id}
                className="pb-5 text-stone-500 leading-relaxed text-sm"
              >
                {faq.answer}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
