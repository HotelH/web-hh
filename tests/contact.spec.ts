import { expect, test } from "@playwright/test";

test("El contacto de la página única muestra datos y enlaces", async ({
  page,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  await nav.getByRole("link", { name: "Contacto", exact: true }).click();
  await expect(page).toHaveURL(/#contacto$/);

  const contacto = page.locator("#contacto");
  await expect(contacto.getByText("Parana 126, Centro, Córdoba, Argentina")).toBeVisible();
  await expect(contacto.getByText("(+54) 3514217300")).toBeVisible();
  await expect(contacto.getByText("info@hotelharbor.net")).toBeVisible();
  await expect(contacto.getByText("harborhotel4@gmail.com")).toBeVisible();
  await expect(contacto.getByText("Abierto L a V. 24 hs.")).toBeVisible();

  await expect(
    contacto.getByRole("link", { name: "(+54) 3514217300" })
  ).toHaveAttribute("href", "tel:+5493514217300");
  await expect(
    contacto.getByRole("link", { name: "info@hotelharbor.net" })
  ).toHaveAttribute("href", "mailto:info@hotelharbor.net");
  await expect(
    contacto.getByRole("link", { name: "harborhotel4@gmail.com" })
  ).toHaveAttribute("href", "mailto:harborhotel4@gmail.com");
});