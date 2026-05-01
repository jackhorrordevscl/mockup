import type { Contact } from "@/types";

interface LocationProps {
  contact: Contact;
}

export default function Location({ contact }: LocationProps) {
  return (
    <section
      id="ubicacion"
      className="py-24 bg-white"
      aria-labelledby="location-heading"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-rose-700 text-sm font-medium tracking-widest uppercase mb-4">
            Dónde encontrarme
          </p>
          <h2
            id="location-heading"
            className="font-serif text-3xl md:text-4xl font-semibold text-stone-800"
          >
            Ubicación
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <p className="text-stone-600 mb-2">{contact.address}</p>
            <p className="text-stone-500 text-sm mb-6">{contact.city}</p>
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-rose-700 text-rose-700 text-sm font-medium hover:bg-rose-700 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-rose-700 focus:ring-offset-2"
            >
              Ver en Google Maps
            </a>
          </div>

          {/* ⚠️ MOCK: Reemplazar con mapa embedido real cuando haya dirección confirmada */}
          <div
            className="flex-1 w-full h-64 rounded-2xl bg-stone-100 flex items-center justify-center text-stone-400 text-sm"
            aria-label="Mapa de ubicación (pendiente)"
          >
            Mapa
          </div>
        </div>
      </div>
    </section>
  );
}
