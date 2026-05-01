import type { Professional } from "@/types";

interface AboutProps {
  professional: Professional;
}

const credentials = [
  { label: "Psicóloga Clínica", detail: "Lic. en Psicología" },
  { label: "Matrícula Nacional", detail: "N.° [XXXXX] ⚠️ MOCK" },
  { label: "Formación en TCC", detail: "Terapia Cognitivo-Conductual" },
];

export default function About({ professional }: AboutProps) {
  return (
    <section
      id="sobre-mi"
      className="py-24 bg-white"
      aria-labelledby="about-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-start gap-16">
          {/* Foto */}
          <div className="shrink-0 relative">
            {/* ⚠️ MOCK: Reemplazar con next/image cuando haya foto real */}
            <div
              className="w-72 h-80 bg-warm border-l-4 border-accent flex items-end justify-center"
              aria-label="Foto profesional (pendiente)"
            >
              <span className="text-primary/20 text-sm pb-6">Foto</span>
            </div>
            {/* Badge de experiencia */}
            <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-primary flex flex-col items-center justify-center text-center">
              <span className="font-serif text-2xl font-bold text-accent">+10</span>
              <span className="text-white text-[10px] tracking-wide uppercase leading-tight mt-1">
                años de{"\n"}experiencia
              </span>
            </div>
          </div>

          {/* Contenido */}
          <div className="flex-1 pt-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-accent" aria-hidden="true" />
              <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
                Sobre mí
              </span>
            </div>

            <h2
              id="about-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2"
            >
              {professional.name}
            </h2>
            <p className="text-accent font-semibold text-sm mb-6 tracking-wide">
              {professional.title}
            </p>

            <p className="text-primary/70 leading-relaxed mb-10">
              {professional.bio}
            </p>

            {/* Credenciales */}
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {credentials.map((cred) => (
                <li
                  key={cred.label}
                  className="border-t-2 border-accent pt-4"
                >
                  <p className="font-semibold text-primary text-sm">{cred.label}</p>
                  <p className="text-primary/50 text-xs mt-1">{cred.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
