import type { Specialty } from "@/types";

interface SpecialtiesProps {
  specialties: Specialty[];
}

export default function Specialties({ specialties }: SpecialtiesProps) {
  return (
    <section
      id="especialidades"
      className="py-24 bg-warm"
      aria-labelledby="specialties-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-accent" aria-hidden="true" />
              <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
                Áreas de trabajo
              </span>
            </div>
            <h2
              id="specialties-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-primary"
            >
              Especialidades
            </h2>
          </div>
          <a
            href="#contacto"
            className="self-start md:self-auto inline-flex items-center gap-2 text-primary text-sm font-semibold hover:text-accent transition-colors"
          >
            Ver todos los servicios
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((specialty) => (
            <li
              key={specialty.id}
              className="bg-white border border-primary/8 p-8 hover:border-accent hover:shadow-lg transition-all group"
            >
              <span
                className="text-3xl mb-6 block"
                role="img"
                aria-hidden="true"
              >
                {specialty.icon}
              </span>
              <h3 className="font-serif text-lg font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                {specialty.title}
              </h3>
              <p className="text-primary/60 text-sm leading-relaxed">
                {specialty.description}
              </p>
              <div className="mt-6 w-8 h-px bg-accent" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
