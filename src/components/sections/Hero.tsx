import type { Professional } from "@/types";

interface HeroProps {
  professional: Professional;
}

const stats = [
  { value: "+10", label: "Años de experiencia" },
  { value: "+500", label: "Pacientes acompañados" },
  { value: "100%", label: "Confidencialidad" },
  { value: "2", label: "Modalidades de atención" },
];

export default function Hero({ professional }: HeroProps) {
  return (
    <section
      id="inicio"
      className="min-h-screen flex flex-col bg-primary pt-18"
      aria-label="Presentación principal"
    >
      {/* Contenido principal */}
      <div className="flex-1 max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-16 w-full">
        {/* Texto */}
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="block w-8 h-px bg-accent" aria-hidden="true" />
            <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
              Psicología Clínica · [Ciudad] {/* ⚠️ MOCK */}
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-tight mb-6">
            {/* ⚠️ MOCK */}
            Un espacio de escucha<br />
            <span className="text-accent">profesional y confidencial</span>
          </h1>

          <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-lg">
            {professional.bio}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-primary font-bold text-sm tracking-wide hover:bg-accent-dark transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-primary"
            >
              RESERVAR PRIMERA CONSULTA
            </a>
            <a
              href="#sobre-mi"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white text-sm font-semibold tracking-wide hover:border-accent hover:text-accent transition-colors"
            >
              CONOCER MÁS
            </a>
          </div>
        </div>

        {/* Foto */}
        <div className="shrink-0 relative">
          {/* ⚠️ MOCK: Reemplazar con next/image cuando haya foto real */}
          <div
            className="w-72 h-80 md:w-80 md:h-96 bg-primary-light border-2 border-accent/30 flex items-end justify-center overflow-hidden"
            aria-label="Foto de la profesional (pendiente)"
          >
            <span className="text-white/30 text-sm pb-8">Foto profesional</span>
          </div>
          {/* Detalle decorativo */}
          <div
            className="absolute -bottom-3 -right-3 w-full h-full border border-accent/20 z-0 pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Barra de estadísticas */}
      <div className="border-t border-white/10 bg-dark">
        <div className="max-w-6xl mx-auto px-6">
          <ul className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {stats.map((stat) => (
              <li
                key={stat.label}
                className="flex flex-col items-center justify-center py-8 gap-1 text-center"
              >
                {/* ⚠️ MOCK: Reemplazar con valores reales */}
                <span className="font-serif text-3xl font-bold text-accent">
                  {stat.value}
                </span>
                <span className="text-white/50 text-xs tracking-wide uppercase">
                  {stat.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
