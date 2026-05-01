import type { Professional } from "@/types";

interface ApproachProps {
  professional: Professional;
}

export default function Approach({ professional }: ApproachProps) {
  return (
    <section
      id="enfoque"
      className="py-24 bg-primary relative overflow-hidden"
      aria-labelledby="approach-heading"
    >
      {/* Detalle decorativo de fondo */}
      <div
        className="absolute top-0 right-0 w-96 h-96 border border-accent/10 translate-x-1/2 -translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 border border-accent/10 -translate-x-1/2 translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-6 relative">
        <div className="flex items-center gap-3 mb-6 justify-center">
          <span className="block w-8 h-px bg-accent" aria-hidden="true" />
          <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
            Enfoque terapéutico
          </span>
          <span className="block w-8 h-px bg-accent" aria-hidden="true" />
        </div>

        <h2
          id="approach-heading"
          className="font-serif text-3xl md:text-4xl font-bold text-white text-center mb-10"
        >
          Cómo trabajo
        </h2>

        {/* Cita estilizada */}
        <blockquote className="border-l-4 border-accent pl-8 text-white/80 text-lg leading-relaxed italic mb-12">
          &ldquo;{professional.approach}&rdquo;
        </blockquote>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { title: "Escucha activa", desc: "Cada proceso parte de entender tu historia única y lo que necesitás." },
            { title: "Herramientas concretas", desc: "Estrategias basadas en evidencia científica adaptadas a tu situación." },
            { title: "Vínculo terapéutico", desc: "Un espacio de confianza donde puedas explorar sin miedo al juicio." },
          ].map((item) => (
            <div key={item.title} className="border-t border-accent/30 pt-6">
              <h3 className="font-serif font-bold text-accent text-base mb-2">{item.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
