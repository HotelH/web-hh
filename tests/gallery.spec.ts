import { expect, test } from "@playwright/test";

test("la galería de la página única muestra las cuatro imágenes", async ({
  page,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  await nav.getByRole("link", { name: "Fotogalería", exact: true }).click();
  await expect(page).toHaveURL(/#fotogaleria$/);

  const images = page.locator("#fotogaleria img");
  await expect(images).toHaveCount(4);
  for (let i = 0; i < 4; i++) {
    await expect(images.nth(i)).toBeVisible();
  }
});