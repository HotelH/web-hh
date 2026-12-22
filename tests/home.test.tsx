import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Inicio from "../app/page";

describe("Portada", () => {
  it("muestra la identidad, la introduccion, los tres servicios y el acceso a la galeria", () => {
    render(<Inicio />);

    const inicio = document.querySelector("#inicio") as HTMLElement;
    expect(within(inicio).getByRole("heading", { name: "Hotel Harbor" })).toBeTruthy();

    expect(screen.getByText("Calidad y asequibilidad en hospedaje")).toBeTruthy();
    expect(screen.getByText(/hotel por turnos en el centro de Córdoba/)).toBeTruthy();

    const servicios = document.querySelector("#servicios") as HTMLElement;
    for (const title of [
      "Habitaciones cómodas",
      "Desayuno incluido",
      "Servicio de limpieza frecuente y diario",
    ]) {
      expect(within(servicios).getByText(title)).toBeTruthy();
    }

    const galleryLink = screen.getByRole("link", {
      name: /Descubre nuestro hotel/i,
    });
    expect(galleryLink.getAttribute("href")).toBe("#fotogaleria");
  });
});
