import type { Specialty } from "@/types";

interface SpecialtiesProps {
  specialties: Specialty[];
}

export default function Specialties({ specialties }: SpecialtiesProps) {
  return (
    <section
      id="especialidades"
      className="py-24 bg-stone-50"
      aria-labelledby="specialties-heading"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-rose-700 text-sm font-medium tracking-widest uppercase mb-4">
            Áreas de trabajo
          </p>
          <h2
            id="specialties-heading"
            className="font-serif text-3xl md:text-4xl font-semibold text-stone-800"
          >
            Especialidades
          </h2>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((specialty) => (
            <li
              key={specialty.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
            >
              <span
                className="text-4xl mb-4 block"
                role="img"
                aria-hidden="true"
              >
                {specialty.icon}
              </span>
              <h3 className="font-serif text-lg font-semibold text-stone-800 mb-2">
                {specialty.title}
              </h3>
              <p className="text-stone-500 text-sm leading-relaxed">
                {specialty.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
