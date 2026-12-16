import { expect, test } from "@playwright/test";
import { mockarFormspree } from "./support/formspree.js";
import { t } from "./support/textos.js";

test.describe("contato", () => {
  test("valida campos obrigatórios sem enviar @smoke", async ({ page }) => {
    const formspree = await mockarFormspree(page, "sucesso");

    await page.goto("/contato");
    await page
      .getByRole("button", { name: t.formulario.enviar, exact: true })
      .click();

    await expect(page.getByText(t.formulario.erroNome)).toBeVisible();
    await expect(page.getByText(t.formulario.erroEmail)).toBeVisible();
    await expect(page.getByText(t.formulario.erroMensagem)).toBeVisible();
    await expect(page.getByLabel(t.formulario.nome)).toBeFocused();
    expect(formspree.enviosInterceptados()).toBe(0);
  });

  test("envio mockado mostra sucesso sem mandar email real @smoke", async ({
    page,
  }) => {
    const formspree = await mockarFormspree(page, "sucesso");

    await page.goto("/contato");
    await page.getByLabel(t.formulario.nome).fill("Pessoa de Teste");
    await page.getByLabel(t.formulario.email).fill("teste@example.com");
    await page
      .getByLabel(t.formulario.mensagem)
      .fill("Mensagem fictícia gerada pelo teste e2e.");
    await page
      .getByRole("button", { name: t.formulario.enviar, exact: true })
      .click();

    await expect(page.getByText(t.formulario.sucesso)).toBeVisible();
    expect(formspree.enviosInterceptados()).toBe(1);
  });

  test("erro do servidor aparece no campo e libera o formulário @smoke", async ({
    page,
  }) => {
    const formspree = await mockarFormspree(page, "erro-email");

    await page.goto("/contato");
    await page.getByLabel(t.formulario.nome).fill("Pessoa de Teste");
    await page.getByLabel(t.formulario.email).fill("teste@example.com");
    await page
      .getByLabel(t.formulario.mensagem)
      .fill("Mensagem fictícia gerada pelo teste e2e.");
    await page
      .getByRole("button", { name: t.formulario.enviar, exact: true })
      .click();

    await expect(page.getByText(/Email is invalid/)).toBeVisible();
    await expect(
      page.getByRole("button", { name: t.formulario.enviar, exact: true }),
    ).toBeEnabled();
    expect(formspree.enviosInterceptados()).toBe(1);
  });
});
