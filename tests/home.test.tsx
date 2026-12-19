import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Inicio from "../app/page";

describe("Portada", () => {
  it("muestra la identidad, el eslogan, la introduccion, los tres servicios y el acceso a la galeria", () => {
    render(<Inicio />);

    const inicio = document.querySelector("#inicio") as HTMLElement;
    expect(within(inicio).getByText("HotelHarbor.com")).toBeTruthy();
    expect(
      within(inicio).getByText("Calidad y asequibilidad en hospedaje")
    ).toBeTruthy();
    expect(
      within(inicio).getByText(/nos especializamos en ofrecer alojamiento de calidad/)
    ).toBeTruthy();

    for (const title of [
      "Habitaciones cómodas",
      "Desayuno buffet incluido",
      "Servicio de limpieza diario",
    ]) {
      expect(within(inicio).getByText(title)).toBeTruthy();
    }

    const galleryLink = within(inicio).getByRole("link", {
      name: /Descubre nuestro hotel/i,
    });
    expect(galleryLink.getAttribute("href")).toBe("#fotogaleria");
  });
});
