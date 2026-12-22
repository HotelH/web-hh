import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Inicio from "../app/page";

describe("Portada", () => {
  it("muestra la identidad, el eslogan, la introduccion, los tres servicios y el acceso a la galeria", () => {
    render(<Inicio />);

    const inicio = document.querySelector("#inicio") as HTMLElement;
    expect(within(inicio).getByRole("heading", { name: "Hotel Harbor" })).toBeTruthy();

    expect(screen.getByText("HotelHarbor.com")).toBeTruthy();
    expect(
      screen.getByText("Calidad y asequibilidad en hospedaje")
    ).toBeTruthy();
    expect(
      screen.getAllByText(/nos especializamos en ofrecer alojamiento de calidad/).length
    ).toBeGreaterThan(0);

    for (const title of [
      "Habitaciones cómodas",
      "Desayuno buffet incluido",
      "Servicio de limpieza diario",
    ]) {
      expect(screen.getAllByText(title).length).toBeGreaterThan(0);
    }

    const galleryLink = screen.getByRole("link", {
      name: /Descubre nuestro hotel/i,
    });
    expect(galleryLink.getAttribute("href")).toBe("#fotogaleria");
  });
});
