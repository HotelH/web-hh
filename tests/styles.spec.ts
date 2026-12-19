import { expect, test } from "@playwright/test";

test("aplica la paleta y la tipografia del sitio de referencia", async ({
  page,
}) => {
  await page.goto("/");

  const styles = await page.evaluate(() => {
    const body = getComputedStyle(document.body);
    const cta = document.querySelector('#inicio a[href="#fotogaleria"]') as HTMLElement;
    const heading = document.querySelector("#inicio h1") as HTMLElement;
    return {
      font: body.fontFamily,
      bodyBg: body.backgroundColor,
      bodyColor: body.color,
      ctaBg: getComputedStyle(cta).backgroundColor,
      headingColor: getComputedStyle(heading).color,
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    };
  });

  expect(styles.font).toContain("Roboto Flex");
  expect(styles.bodyBg).toBe("rgb(245, 245, 245)");
  expect(styles.bodyColor).toBe("rgb(78, 88, 110)");
  expect(styles.ctaBg).toBe("rgb(249, 168, 37)");
  expect(styles.headingColor).toBe("rgb(55, 63, 81)");
  expect(styles.scrollBehavior).toBe("smooth");
});
