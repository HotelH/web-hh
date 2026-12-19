import { expect, test } from "@playwright/test";

const sections = [
  { anchor: "inicio", label: "Inicio" },
  { anchor: "sobre-nosotros", label: "Sobre nosotros" },
  { anchor: "servicios", label: "Servicios" },
  { anchor: "fotogaleria", label: "Fotogalería" },
  { anchor: "contacto", label: "Contacto" },
];

for (const section of sections) {
  test(`se desplaza a ${section.label} y vuelve al inicio`, async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Navegación principal" });
    await nav.getByRole("link", { name: section.label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${section.anchor}$`));
    await expect(page.locator(`#${section.anchor}`)).toBeVisible();

    await nav.getByRole("link", { name: "Inicio", exact: true }).click();
    await expect(page).toHaveURL(/#inicio$/);
  });
}

test("mantiene visibles los cinco enlaces de navegación", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  for (const section of sections) {
    await expect(
      nav.getByRole("link", { name: section.label, exact: true })
    ).toBeVisible();
  }
});