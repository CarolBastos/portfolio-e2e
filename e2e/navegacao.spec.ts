import { expect, test } from "@playwright/test";
import { t } from "./support/textos.js";

test.describe("navegação", () => {
  test("menu desktop navega entre as páginas @smoke", async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name.includes("mobile"),
      "O menu desktop não aparece no viewport mobile.",
    );

    await page.goto("/");

    const menu = page.getByRole("navigation");
    await menu.getByRole("link", { name: t.sobreMim, exact: true }).click();
    await expect(page).toHaveURL(/\/sobremim$/);
    await expect(
      page.getByRole("heading", { level: 1, name: t.sobreMim }),
    ).toBeVisible();

    await menu.getByRole("link", { name: t.faleComigo, exact: true }).click();
    await expect(page).toHaveURL(/\/contato$/);
    await expect(
      page.getByRole("heading", { name: t.faleComigo, exact: true }),
    ).toBeVisible();

    await menu.getByRole("link", { name: t.inicio, exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(t.nome);
  });

  test("menu mobile volta para a home tocando na linha inteira @smoke", async ({
    page,
  }, testInfo) => {
    test.skip(
      !testInfo.project.name.includes("mobile"),
      "O menu mobile só aparece no viewport mobile.",
    );

    await page.goto("/sobremim");

    await page.getByRole("button", { name: t.abrirMenu }).click();

    const itemInicio = page.getByRole("menuitem", {
      name: t.inicio,
      exact: true,
    });
    await expect(itemInicio).toBeVisible();

    // Regressão de 15/12/2026: tocar na área do item fora do texto
    // só fechava o menu, sem navegar. O toque aqui é na borda direita
    // da linha, longe da palavra "Início".
    const caixa = await itemInicio.boundingBox();
    if (!caixa) {
      throw new Error("Item Início do menu mobile não tem caixa visível.");
    }

    await page.mouse.click(
      caixa.x + caixa.width - 8,
      caixa.y + caixa.height / 2,
    );

    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(t.nome);
  });

  test("página Sobre Mim mostra foto e bio @smoke", async ({ page }) => {
    await page.goto("/sobremim");

    await expect(
      page.getByRole("heading", { level: 1, name: t.sobreMim }),
    ).toBeVisible();
    await expect(page.getByRole("img", { name: t.fotoCarol })).toBeVisible();
    await expect(page.getByRole("main")).toContainText("TOTVS");
  });
});
