import type { Contact } from "@/types";

interface HeaderProps {
  contact?: Contact;
}

export default function Header({ contact }: HeaderProps) {
  const navLinks = [
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Especialidades", href: "#especialidades" },
    { label: "Servicios", href: "#servicios" },
    { label: "Testimonios", href: "#testimonios" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-stone-100 shadow-sm">
      <nav
        className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between"
        aria-label="Navegación principal"
      >
        <a
          href="#inicio"
          className="font-serif text-lg font-semibold text-stone-800 hover:text-rose-700 transition-colors"
        >
          {/* ⚠️ MOCK: Reemplazar con nombre real */}
          Dra. [Nombre]
        </a>

        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-stone-600 hover:text-rose-700 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contacto"
          className="hidden md:inline-flex items-center px-4 py-2 rounded-full bg-rose-700 text-white text-sm font-medium hover:bg-rose-800 transition-colors focus:outline-none focus:ring-2 focus:ring-rose-700 focus:ring-offset-2"
        >
          Reservar turno
        </a>
      </nav>
    </header>
  );
}
