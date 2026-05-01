import type { Professional } from "@/types";

interface HeroProps {
  professional: Professional;
}

export default function Hero({ professional }: HeroProps) {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 to-stone-50 pt-20"
      aria-label="Presentación principal"
    >
      <div className="max-w-5xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <p className="text-rose-700 text-sm font-medium tracking-widest uppercase mb-4">
            Psicología Clínica
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-stone-800 leading-tight mb-6">
            {/* ⚠️ MOCK */}
            Un espacio seguro para tu bienestar emocional
          </h1>
          <p className="text-stone-600 text-lg leading-relaxed mb-8 max-w-xl">
            {professional.bio}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-rose-700 text-white font-medium hover:bg-rose-800 transition-colors focus:outline-none focus:ring-2 focus:ring-rose-700 focus:ring-offset-2"
            >
              Reservar primera consulta
            </a>
            <a
              href="#sobre-mi"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full border border-stone-300 text-stone-700 font-medium hover:border-rose-700 hover:text-rose-700 transition-colors"
            >
              Conocer más
            </a>
          </div>
        </div>

        <div className="flex-shrink-0">
          {/* ⚠️ MOCK: Reemplazar con imagen real */}
          <div
            className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-stone-200 flex items-center justify-center text-stone-400 text-sm"
            aria-label="Foto de la profesional (pendiente)"
          >
            Foto profesional
          </div>
        </div>
      </div>
    </section>
  );
}
