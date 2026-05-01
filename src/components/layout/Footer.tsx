import type { Contact } from "@/types";

interface FooterProps {
  contact: Contact;
}

export default function Footer({ contact }: FooterProps) {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            {/* ⚠️ MOCK: Reemplazar con nombre real */}
            <p className="font-serif text-white text-lg font-semibold mb-2">
              Dra. [Nombre Apellido]
            </p>
            <p className="text-sm">Psicóloga Clínica</p>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <a
              href={`mailto:${contact.email}`}
              className="hover:text-white transition-colors"
            >
              {contact.email}
            </a>
            <a
              href={`tel:${contact.phone}`}
              className="hover:text-white transition-colors"
            >
              {contact.phone}
            </a>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-stone-700 text-xs text-stone-500 text-center">
          © {new Date().getFullYear()} Dra. [Nombre]. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
