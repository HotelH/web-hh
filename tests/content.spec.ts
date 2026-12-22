import { expect, test } from "@playwright/test";

test("la página única muestra el contenido y enlaza con la galería", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByText("Calidad y asequibilidad en hospedaje")
  ).toBeVisible();
  await expect(
    page.locator("#servicios").getByText("Habitaciones cómodas", { exact: true })
  ).toBeVisible();
  await expect(
    page.locator("#servicios").getByText("Desayuno incluido", { exact: true })
  ).toBeVisible();
  await expect(
    page.locator("#servicios").getByText("Servicio de limpieza frecuente y diario", { exact: true })
  ).toBeVisible();

  await page.getByRole("link", { name: /Descubre nuestro hotel/i }).click();
  await expect(page).toHaveURL(/#fotogaleria$/);
});

test("Sobre nosotros y Servicios están en la misma página", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#sobre-nosotros")).toContainText(
    "hotel por turnos en el centro de Córdoba"
  );
  await expect(page.locator("#servicios")).toContainText("Habitaciones cómodas");
  await expect(page.locator("#servicios")).toContainText("Desayuno incluido");
  await expect(page.locator("#servicios")).toContainText("Servicio de limpieza frecuente y diario");
});
