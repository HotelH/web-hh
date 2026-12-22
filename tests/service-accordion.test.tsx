import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ServiceAccordion from "../components/ServiceAccordion";
import { hotel } from "../content/hotel";

describe("ServiceAccordion", () => {
  it("expande el servicio al pasar el mouse y lo cierra al salir", () => {
    render(<ServiceAccordion services={hotel.services} />);

    const habitaciones = screen.getByRole("button", { name: /Habitaciones cómodas/ });
    const desayuno = screen.getByRole("button", { name: /Desayuno incluido/ });

    expect(habitaciones.getAttribute("aria-expanded")).toBe("false");

    fireEvent.mouseEnter(habitaciones);
    expect(habitaciones.getAttribute("aria-expanded")).toBe("true");
    expect(document.getElementById("servicio-0")?.getAttribute("aria-hidden")).toBe("false");

    fireEvent.mouseEnter(desayuno);
    expect(habitaciones.getAttribute("aria-expanded")).toBe("false");
    expect(desayuno.getAttribute("aria-expanded")).toBe("true");

    fireEvent.mouseLeave(desayuno);
    expect(desayuno.getAttribute("aria-expanded")).toBe("false");
  });
});
