import { expect, test } from "@playwright/test";
import { t } from "./support/textos.js";

test.describe("home", () => {
  test("carrega com identidade, chamada e projetos @smoke", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(t.tituloHome);

    const titulo = page.getByRole("heading", { level: 1 });
    await expect(titulo).toContainText(t.nome);
    await expect(titulo).toContainText(t.cargo);

    const conteudo = page.getByRole("main");
    await expect(
      conteudo.getByRole("link", { name: t.sobreMim, exact: true }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: t.projetos, exact: true }),
    ).toBeVisible();

    // Smoke estrutural: os projetos vêm do Firebase público em tempo
    // real, então o teste valida a estrutura do card sem depender de
    // títulos exatos, que mudam quando um projeto novo é cadastrado.
    const cards = page
      .locator("#projetos")
      .getByRole("link")
      .filter({ hasText: t.verMais });

    await expect(cards.first()).toBeVisible();
    expect(await cards.count()).toBeGreaterThan(0);

    const primeiroCard = cards.first();
    await expect(primeiroCard.getByRole("heading")).not.toBeEmpty();
    await expect(primeiroCard.getByRole("img")).toBeVisible();
    await expect(primeiroCard).toHaveAttribute("href", /^https:\/\//);
    await expect(primeiroCard).toHaveAttribute("rel", /noopener/);
  });

  test("links sociais do rodapé apontam para os perfis certos @smoke", async ({
    page,
  }) => {
    await page.goto("/");

    const rodape = page.getByRole("contentinfo");

    await expect(rodape.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/carol-bastos/",
    );
    await expect(rodape.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/CarolBastos",
    );
  });
});
