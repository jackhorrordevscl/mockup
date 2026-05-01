import type { Testimonial } from "@/types";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section
      id="testimonios"
      className="py-24 bg-dark"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4 justify-center">
          <span className="block w-8 h-px bg-accent" aria-hidden="true" />
          <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
            Experiencias
          </span>
          <span className="block w-8 h-px bg-accent" aria-hidden="true" />
        </div>
        <h2
          id="testimonials-heading"
          className="font-serif text-3xl md:text-4xl font-bold text-white text-center mb-4"
        >
          Testimonios
        </h2>
        {/* ⚠️ MOCK: Reemplazar con testimonios reales con consentimiento expreso */}
        <p className="text-white/40 text-xs text-center mb-16 tracking-wide">
          ⚠️ DATOS TEMPORALES — Reemplazar con testimonios reales
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <li
              key={t.id}
              className="bg-primary p-8 relative"
            >
              {/* Comillas decorativas */}
              <span
                className="absolute top-4 right-6 font-serif text-6xl text-accent/20 leading-none select-none"
                aria-hidden="true"
              >
                ”
              </span>
              <blockquote>
                <p className="text-white/70 leading-relaxed mb-8 text-sm italic relative z-10">
                  &ldquo;{t.text}&rdquo;
                </p>
                <footer className="flex items-center gap-3 border-t border-white/10 pt-6">
                  <div
                    className="w-10 h-10 bg-accent text-primary flex items-center justify-center text-sm font-bold shrink-0"
                    aria-hidden="true"
                  >
                    {t.initials.charAt(0)}
                  </div>
                  <div>
                    <cite className="not-italic font-bold text-white text-sm">
                      {t.initials}
                    </cite>
                    <p className="text-white/40 text-xs">{t.context}</p>
                  </div>
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
