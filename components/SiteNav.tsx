const sections = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-nosotros", label: "Sobre nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#fotogaleria", label: "Fotogalería" },
  { href: "#contacto", label: "Contacto" },
];

export default function SiteNav() {
  return (
    <nav aria-label="Navegación principal">
      <ul className="flex flex-wrap items-center gap-2 text-sm text-white/90 sm:gap-4 sm:text-base">
        {sections.map((section) => (
          <li key={section.href}>
            <a
              href={section.href}
              className="inline-block rounded px-2 py-1 hover:bg-white/10 hover:text-accent"
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}