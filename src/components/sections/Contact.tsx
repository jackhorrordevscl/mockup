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
      className="py-24 bg-white"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Info lateral */}
          <div className="lg:w-80 shrink-0">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px text-accent" aria-hidden="true" />
              <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
                Escribime
              </span>
            </div>
            <h2
              id="contact-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-primary mb-6"
            >
              Contacto
            </h2>
            <p className="text-primary/60 text-sm leading-relaxed mb-10">
              Respondó a la brevedad. La primera consulta es para conocernos
              y evaluar si podemos trabajar juntos.
            </p>

            <ul className="flex flex-col gap-5">
              <li>
                <span className="text-accent text-xs font-semibold tracking-widest uppercase block mb-1">
                  Email
                </span>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-primary text-sm font-medium hover:text-accent transition-colors"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <span className="text-accent text-xs font-semibold tracking-widest uppercase block mb-1">
                  Teléfono
                </span>
                <a
                  href={`tel:${contact.phone}`}
                  className="text-primary text-sm font-medium hover:text-accent transition-colors"
                >
                  {contact.phone}
                </a>
              </li>
              <li>
                <span className="text-accent text-xs font-semibold tracking-widest uppercase block mb-1">
                  Instagram
                </span>
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary text-sm font-medium hover:text-accent transition-colors"
                >
                  @[usuario] {/* ⚠️ MOCK */}
                </a>
              </li>
            </ul>
          </div>

          {/* Formulario */}
          <div className="flex-1">
            {submitted ? (
              <div
                role="alert"
                className="h-full flex flex-col items-center justify-center text-center py-20 border border-accent"
              >
                <span className="text-accent text-4xl mb-4" aria-hidden="true">✓</span>
                <p className="font-serif text-2xl font-bold text-primary mb-3">
                  ¡Mensaje recibido!
                </p>
                <p className="text-primary/60 text-sm">
                  Me comunicaré contigo a la brevedad.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-semibold text-primary tracking-widest uppercase"
                    >
                      Nombre
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="border-b border-primary/20 py-3 text-sm text-primary bg-transparent focus:outline-none focus:border-accent transition-colors placeholder:text-primary/30"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-semibold text-primary tracking-widest uppercase"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="border-b border-primary/20 py-3 text-sm text-primary bg-transparent focus:outline-none focus:border-accent transition-colors placeholder:text-primary/30"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-semibold text-primary tracking-widest uppercase"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="border-b border-primary/20 py-3 text-sm text-primary bg-transparent focus:outline-none focus:border-accent transition-colors resize-none placeholder:text-primary/30"
                    placeholder="¿En qué puedo ayudarte?"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-10 py-4 bg-primary text-white text-sm font-bold tracking-wide hover:bg-accent hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  >
                    ENVIAR MENSAJE
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
