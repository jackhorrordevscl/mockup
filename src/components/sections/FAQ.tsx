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
      className="py-24 bg-warm"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row gap-16">
        {/* Cabecera lateral */}
        <div className="lg:w-80 shrink-0">
          <div className="flex items-center gap-3 mb-4">
            <span className="block w-8 h-px bg-accent" aria-hidden="true" />
            <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
              Dudas frecuentes
            </span>
          </div>
          <h2
            id="faq-heading"
            className="font-serif text-3xl md:text-4xl font-bold text-primary mb-6"
          >
            Preguntas frecuentes
          </h2>
          <p className="text-primary/60 text-sm leading-relaxed mb-8">
            Si tu pregunta no está aquí, escribime con confianza.
          </p>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:text-accent transition-colors"
          >
            Hacer una consulta <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Acordeón */}
        <div className="flex-1">
          <ul className="divide-y divide-primary/10">
            {faqs.map((faq) => (
              <li key={faq.id}>
                <button
                  onClick={() => toggle(faq.id)}
                  aria-expanded={openId === faq.id}
                  aria-controls={`faq-answer-${faq.id}`}
                  className="w-full flex justify-between items-center py-5 text-left text-primary font-semibold text-sm hover:text-accent transition-colors gap-4"
                >
                  <span>{faq.question}</span>
                  <span
                    className={`shrink-0 w-6 h-6 border border-primary/30 flex items-center justify-center text-xs transition-transform duration-200 ${
                      openId === faq.id
                        ? "rotate-45 border-accent text-accent"
                        : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <div
                  id={`faq-answer-${faq.id}`}
                  role="region"
                  hidden={openId !== faq.id}
                  className="pb-6 text-primary/60 leading-relaxed text-sm"
                >
                  {faq.answer}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
