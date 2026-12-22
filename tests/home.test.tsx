import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "../app/page";

describe("Homepage", () => {
  it("shows the identity, introduction, three services, and gallery link", () => {
    render(<Home />);

    const hero = document.querySelector("#inicio") as HTMLElement;
    expect(within(hero).getByRole("heading", { name: "Hotel Harbor" })).toBeTruthy();

    expect(screen.getByText("Calidad y asequibilidad en hospedaje")).toBeTruthy();
    expect(screen.getByText(/hotel por turnos en el centro de Córdoba/)).toBeTruthy();

    const services = document.querySelector("#servicios") as HTMLElement;
    for (const title of [
      "Habitaciones cómodas",
      "Desayuno incluido",
      "Servicio de limpieza frecuente y diario",
    ]) {
      expect(within(services).getByText(title)).toBeTruthy();
    }

    const galleryLink = screen.getByRole("link", {
      name: /Descubre nuestro hotel/i,
    });
    expect(galleryLink.getAttribute("href")).toBe("#fotogaleria");
  });
});
