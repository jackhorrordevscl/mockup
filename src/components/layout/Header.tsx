"use client";

import { useState, useEffect } from "react";
import type { Contact } from "@/types";

interface HeaderProps {
  contact?: Contact;
}

export default function Header({ contact }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Especialidades", href: "#especialidades" },
    { label: "Servicios", href: "#servicios" },
    { label: "Testimonios", href: "#testimonios" },
    { label: "Contacto", href: "#contacto" },
  ];

  // Cierra el menú al hacer resize a desktop
  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 768) setMenuOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Bloquea el scroll del body cuando el menú está abierto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-primary shadow-lg">
        <nav
          className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between"
          aria-label="Navegación principal"
        >
          {/* ⚠️ MOCK: Reemplazar con nombre real */}
          <a href="#inicio" className="flex flex-col leading-none" onClick={closeMenu}>
            <span className="font-serif text-white text-lg font-semibold tracking-wide">
              Dra. [Nombre Apellido]
            </span>
            <span className="text-accent text-xs tracking-widest uppercase">
              Psicóloga Clínica
            </span>
          </a>

          {/* Nav desktop */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-white/80 hover:text-accent transition-colors font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA desktop */}
          <a
            href="#contacto"
            className="hidden md:inline-flex items-center px-5 py-2.5 bg-accent text-primary text-sm font-semibold hover:bg-accent-dark transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-primary"
          >
            Reservar turno
          </a>

          {/* Botón hamburguesa mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.25 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-primary"
          >
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${
                menuOpen ? "rotate-45 translate-y-1.75" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${
                menuOpen ? "-rotate-45 -translate-y-1.75" : ""
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Menú mobile — overlay + panel */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          menuOpen ? "visible" : "invisible"
        }`}
      >
        {/* Fondo oscuro */}
        <div
          onClick={closeMenu}
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden="true"
        />

        {/* Panel lateral */}
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-dark flex flex-col pt-24 pb-10 px-8 transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Separador dorado superior */}
          <div className="w-8 h-px bg-accent mb-8" aria-hidden="true" />

          <ul className="flex flex-col gap-1 flex-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block py-3 text-white/80 hover:text-accent font-medium text-base transition-colors border-b border-white/5"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contacto"
            onClick={closeMenu}
            className="mt-auto inline-flex items-center justify-center px-6 py-3.5 bg-accent text-primary text-sm font-bold hover:bg-accent-dark transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
          >
            RESERVAR TURNO
          </a>
        </div>
      </div>
    </>
  );
}
