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
      <ul className="flex flex-wrap items-center justify-center gap-2 text-sm text-[#2b2118] sm:gap-4 sm:text-base">
        {sections.map((section) => (
          <li key={section.href}>
            <a
              href={section.href}
              className="inline-block rounded px-3 py-2 font-medium hover:bg-black/5 hover:text-black"
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
