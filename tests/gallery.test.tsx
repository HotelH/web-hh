import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PhotoGallery from "../components/PhotoGallery";

const images = [
  {
    src: "https://d58218f855.cbaul-cdnwnd.com/95644065affa95be6050a3e888c24846/200000110-a66bfa66c1/IMG_20231011_214009110~2.jpeg?ph=d58218f855",
    alt: "Habitación del hotel",
  },
  {
    src: "https://d58218f855.cbaul-cdnwnd.com/95644065affa95be6050a3e888c24846/200000026-551b7551b9/IMG_0338.png?ph=d58218f855",
    alt: "Fachada del hotel",
  },
  {
    src: "https://d58218f855.cbaul-cdnwnd.com/95644065affa95be6050a3e888c24846/200000028-4c79e4c7a0/IMG_0386.jpeg?ph=d58218f855",
    alt: "Instalaciones del hotel",
  },
  {
    src: "https://d58218f855.cbaul-cdnwnd.com/95644065affa95be6050a3e888c24846/200000014-ca0b5ca0b7/images-pexels-com-photos-261102-pexels-photo-261102-auto-compress-cs-tinysrgb-dpr-2-h-650-w-940.jpeg?ph=d58218f855",
    alt: "Zona común del hotel",
  },
];

describe("PhotoGallery", () => {
  it("muestra las cuatro imágenes con su texto alternativo y su destino", () => {
    render(<PhotoGallery images={images} />);
    const rendered = screen.getAllByRole("img");
    expect(rendered).toHaveLength(4);
    images.forEach((image, index) => {
      expect(rendered[index].getAttribute("src")).toBe(image.src);
      expect(rendered[index].getAttribute("alt")).toBe(image.alt);
    });
  });
});