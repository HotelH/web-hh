import { expect, test } from "@playwright/test";

test("aplica la paleta y la tipografia del sitio de referencia", async ({
  page,
}) => {
  await page.goto("/");

  const styles = await page.evaluate(() => {
    const body = getComputedStyle(document.body);
    const cta = [...document.querySelectorAll('a[href="#fotogaleria"]')].find(
      (link) => link.textContent?.includes("Descubre nuestro hotel")
    ) as HTMLElement;
    const heading = document.querySelector("#inicio h1") as HTMLElement;
    const card = document.querySelector("#sobre-nosotros") as HTMLElement;
    return {
      font: body.fontFamily,
      bodyBg: body.backgroundColor,
      bodyColor: body.color,
      ctaBg: getComputedStyle(cta).backgroundColor,
      headingColor: getComputedStyle(heading).color,
      cardBg: getComputedStyle(card).backgroundColor,
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    };
  });

  expect(styles.font).toContain("Roboto Flex");
  expect(styles.bodyBg).toBe("rgb(250, 190, 91)");
  expect(styles.bodyColor).toBe("rgb(78, 88, 110)");
  expect(styles.ctaBg).toBe("rgb(39, 35, 32)");
  expect(styles.headingColor).toBe("rgb(43, 33, 24)");
  expect(styles.cardBg).toBe("rgb(249, 168, 37)");
  expect(styles.scrollBehavior).toBe("smooth");
});
