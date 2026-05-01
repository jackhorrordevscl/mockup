import type { Professional } from "@/types";

interface AboutProps {
  professional: Professional;
}

export default function About({ professional }: AboutProps) {
  return (
    <section
      id="sobre-mi"
      className="py-24 bg-white"
      aria-labelledby="about-heading"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-shrink-0">
            {/* ⚠️ MOCK: Reemplazar con imagen real */}
            <div
              className="w-56 h-56 rounded-2xl bg-stone-100 flex items-center justify-center text-stone-400 text-sm"
              aria-label="Foto profesional (pendiente)"
            >
              Foto
            </div>
          </div>

          <div className="flex-1">
            <p className="text-rose-700 text-sm font-medium tracking-widest uppercase mb-3">
              Sobre mí
            </p>
            <h2
              id="about-heading"
              className="font-serif text-3xl md:text-4xl font-semibold text-stone-800 mb-6"
            >
              {professional.name}
            </h2>
            <p className="text-stone-500 text-sm mb-1">{professional.title}</p>
            <p className="text-stone-400 text-sm mb-6">
              {professional.registration}
            </p>
            <p className="text-stone-600 leading-relaxed">{professional.bio}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
