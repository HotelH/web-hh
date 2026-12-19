import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SiteNav from "../components/SiteNav";

const sections = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-nosotros", label: "Sobre nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#fotogaleria", label: "Fotogalería" },
  { href: "#contacto", label: "Contacto" },
];

describe("SiteNav", () => {
  it("ofrece un enlace a cada sección de la página única", () => {
    render(<SiteNav />);
    for (const section of sections) {
      const link = screen.getByRole("link", { name: section.label });
      expect(link.getAttribute("href")).toBe(section.href);
    }
  });
});