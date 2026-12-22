import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PhotoGallery from "../components/PhotoGallery";
import { hotel } from "../content/hotel";

describe("PhotoGallery", () => {
  it("muestra las imágenes y navega como carrusel", () => {
    render(<PhotoGallery images={hotel.gallery} />);

    expect(screen.getAllByRole("img")).toHaveLength(hotel.gallery.length);
    const firstDot = screen.getByRole("button", { name: "Ver Lobby" });
    const secondDot = screen.getByRole("button", { name: "Ver Logo" });
    expect(firstDot.getAttribute("aria-current")).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: "Foto siguiente" }));
    expect(secondDot.getAttribute("aria-current")).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: "Foto anterior" }));
    expect(firstDot.getAttribute("aria-current")).toBe("true");

    fireEvent.click(secondDot);
    expect(secondDot.getAttribute("aria-current")).toBe("true");
  });
});
