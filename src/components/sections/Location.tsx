import type { Contact } from "@/types";

interface LocationProps {
  contact: Contact;
}

export default function Location({ contact }: LocationProps) {
  return (
    <section
      id="ubicacion"
      className="py-24 bg-primary"
      aria-labelledby="location-heading"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-80 shrink-0">
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-accent" aria-hidden="true" />
              <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
                Dónde encontrarme
              </span>
            </div>
            <h2
              id="location-heading"
              className="font-serif text-3xl md:text-4xl font-bold text-white mb-6"
            >
              Ubicación
            </h2>
            <p className="text-white font-medium mb-1">{contact.address}</p>
            <p className="text-white/50 text-sm mb-8">{contact.city}</p>
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-primary text-sm font-bold hover:bg-accent-dark transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-primary"
            >
              VER EN GOOGLE MAPS
            </a>
          </div>

          {/* ⚠️ MOCK: Reemplazar con iframe de Google Maps cuando haya dirección real confirmada */}
          <div className="flex-1 w-full">
            <div
              className="w-full h-72 border border-accent/20 flex items-center justify-center text-white/20 text-sm"
              aria-label="Mapa de ubicación (pendiente)"
            >
              Mapa — pendiente de dirección real
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
