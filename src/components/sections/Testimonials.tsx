import type { Testimonial } from "@/types";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section
      id="testimonios"
      className="py-24 bg-stone-50"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-rose-700 text-sm font-medium tracking-widest uppercase mb-4">
            Experiencias
          </p>
          <h2
            id="testimonials-heading"
            className="font-serif text-3xl md:text-4xl font-semibold text-stone-800"
          >
            Testimonios
          </h2>
          {/* ⚠️ MOCK: Reemplazar con testimonios reales con consentimiento */}
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <li
              key={t.id}
              className="bg-white rounded-2xl p-8 shadow-sm border border-stone-100"
            >
              <blockquote>
                <p className="text-stone-600 leading-relaxed mb-6 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <footer className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center text-sm font-semibold"
                    aria-hidden="true"
                  >
                    {t.initials.charAt(0)}
                  </div>
                  <div>
                    <cite className="not-italic font-semibold text-stone-800 text-sm">
                      {t.initials}
                    </cite>
                    <p className="text-stone-400 text-xs">{t.context}</p>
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
