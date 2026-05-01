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
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-accent" aria-hidden="true" />
              <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
                Lo que ofrezco
              </span>
            </div>
            <h2
              id="services-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-primary"
            >
              Servicios
            </h2>
          </div>
          <a
            href="#contacto"
            className="self-start md:self-auto inline-flex items-center px-8 py-3 bg-primary text-white text-sm font-semibold hover:bg-primary-light transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Reservar turno
          </a>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <li
              key={service.id}
              className="border border-primary/10 p-10 hover:border-accent hover:shadow-lg transition-all group relative overflow-hidden"
            >
              {/* Detalle decorativo */}
              <div
                className="absolute top-0 left-0 w-1 h-0 bg-accent group-hover:h-full transition-all duration-300"
                aria-hidden="true"
              />
              <h3 className="font-serif text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              <p className="text-primary/60 text-sm leading-relaxed mb-8">
                {service.description}
              </p>
              <div className="flex gap-3 text-xs">
                <span className="px-3 py-1.5 bg-primary text-white font-medium tracking-wide">
                  {modalityLabel[service.modality]}
                </span>
                <span className="px-3 py-1.5 border border-accent text-accent font-medium">
                  {service.duration}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
