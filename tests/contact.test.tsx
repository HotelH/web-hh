import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ContactInfo from "../components/ContactInfo";

describe("ContactInfo", () => {
  it("muestra los datos y los enlaces de llamada y correo", () => {
    render(
      <ContactInfo
        address="Parana 126, Centro, Córdoba, Argentina"
        phone="(+54) 3514217300"
        phoneHref="tel:+5493514217300"
        emails={["info@hotelharbor.net", "harborhotel4@gmail.com"]}
        hours="Abierto L a V. 24 hs."
      />
    );

    expect(
      screen.getByText("Parana 126, Centro, Córdoba, Argentina")
    ).toBeTruthy();
    expect(screen.getByText("(+54) 3514217300")).toBeTruthy();
    expect(screen.getByText("Abierto L a V. 24 hs.")).toBeTruthy();

    const phoneLink = screen.getByRole("link", {
      name: "(+54) 3514217300",
    });
    expect(phoneLink.getAttribute("href")).toBe("tel:+5493514217300");

    for (const email of ["info@hotelharbor.net", "harborhotel4@gmail.com"]) {
      const emailLink = screen.getByRole("link", { name: email });
      expect(emailLink.getAttribute("href")).toBe(`mailto:${email}`);
    }
  });
});