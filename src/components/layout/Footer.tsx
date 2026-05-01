import type { Contact } from "@/types";

interface FooterProps {
  contact: Contact;
}

export default function Footer({ contact }: FooterProps) {
  const links = [
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Especialidades", href: "#especialidades" },
    { label: "Servicios", href: "#servicios" },
    { label: "Testimonios", href: "#testimonios" },
    { label: "Preguntas frecuentes", href: "#faq" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <footer className="bg-dark text-white/60">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            {/* ⚠️ MOCK: Reemplazar con nombre real */}
            <p className="font-serif text-white text-xl font-bold mb-1">
              Dra. [Nombre Apellido]
            </p>
            <p className="text-accent text-xs tracking-widest uppercase mb-6">
              Psicóloga Clínica
            </p>
            <p className="text-sm leading-relaxed">
              Acompañamiento terapéutico profesional. Atención presencial
              y online.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-widest uppercase mb-6">
              Navegación
            </h3>
            <ul className="flex flex-col gap-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-widest uppercase mb-6">
              Contacto
            </h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-accent transition-colors"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone}`}
                  className="hover:text-accent transition-colors"
                >
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/30">
          <p>
            © {new Date().getFullYear()} Dra. [Nombre]. Todos los derechos reservados.
          </p>
          <p>
            {/* ⚠️ MOCK: Reemplazar con matrícula real */}
            Matrícula Nacional N.° [XXXXX]
          </p>
        </div>
      </div>
    </footer>
  );
}
