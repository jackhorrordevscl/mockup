import type { Service } from "@/types";

interface ServicesProps {
  services: Service[];
}

const modalityLabel: Record<Service["modality"], string> = {
  presencial: "Presencial",
  online: "Online",
  ambas: "Presencial y online",
};

export default function Services({ services }: ServicesProps) {
  return (
    <section
      id="servicios"
      className="py-24 bg-white"
      aria-labelledby="services-heading"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-rose-700 text-sm font-medium tracking-widest uppercase mb-4">
            Lo que ofrezco
          </p>
          <h2
            id="services-heading"
            className="font-serif text-3xl md:text-4xl font-semibold text-stone-800"
          >
            Servicios
          </h2>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <li
              key={service.id}
              className="rounded-2xl border border-stone-100 p-8 hover:border-rose-200 transition-colors"
            >
              <h3 className="font-serif text-xl font-semibold text-stone-800 mb-3">
                {service.title}
              </h3>
              <p className="text-stone-500 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex gap-3 text-xs">
                <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 font-medium">
                  {modalityLabel[service.modality]}
                </span>
                <span className="px-3 py-1 rounded-full bg-stone-100 text-stone-600">
                  {service.duration}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <a
            href="#contacto"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-rose-700 text-white font-medium hover:bg-rose-800 transition-colors focus:outline-none focus:ring-2 focus:ring-rose-700 focus:ring-offset-2"
          >
            Reservar turno
          </a>
        </div>
      </div>
    </section>
  );
}
