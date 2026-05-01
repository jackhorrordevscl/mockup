"use client";

import { useState } from "react";
import type { Contact as ContactType } from "@/types";

interface ContactProps {
  contact: ContactType;
}

export default function Contact({ contact }: ContactProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // ⚠️ MOCK: Formulario visual. Integrar servicio de email real cuando esté disponible.
    setSubmitted(true);
  }

  return (
    <section
      id="contacto"
      className="py-24 bg-rose-50"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-rose-700 text-sm font-medium tracking-widest uppercase mb-4">
            Escribime
          </p>
          <h2
            id="contact-heading"
            className="font-serif text-3xl md:text-4xl font-semibold text-stone-800"
          >
            Contacto
          </h2>
        </div>

        {submitted ? (
          <div
            role="alert"
            className="text-center py-12 text-stone-700"
          >
            <p className="font-serif text-2xl font-semibold text-stone-800 mb-3">
              ¡Mensaje recibido!
            </p>
            <p>Me comunicaré contigo a la brevedad.</p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-sm p-8 flex flex-col gap-6"
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-stone-700"
                >
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="rounded-lg border border-stone-200 px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-rose-700"
                  placeholder="Tu nombre"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-stone-700"
                >
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="rounded-lg border border-stone-200 px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-rose-700"
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="message"
                className="text-sm font-medium text-stone-700"
              >
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="rounded-lg border border-stone-200 px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-rose-700 resize-none"
                placeholder="¿En qué puedo ayudarte?"
              />
            </div>

            <button
              type="submit"
              className="self-start inline-flex items-center justify-center px-8 py-3 rounded-full bg-rose-700 text-white font-medium hover:bg-rose-800 transition-colors focus:outline-none focus:ring-2 focus:ring-rose-700 focus:ring-offset-2"
            >
              Enviar mensaje
            </button>
          </form>
        )}

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-6 text-sm text-stone-600">
          <a
            href={`mailto:${contact.email}`}
            className="hover:text-rose-700 transition-colors"
          >
            {contact.email}
          </a>
          <a
            href={`tel:${contact.phone}`}
            className="hover:text-rose-700 transition-colors"
          >
            {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
