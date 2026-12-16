import type { Page } from "@playwright/test";

// Intercepta o envio ao Formspree antes de ele sair do navegador.
// O padrão usa curinga para não publicar o ID do formulário neste
// repositório público. Nenhum email real é enviado durante os testes.
export async function mockarFormspree(
  page: Page,
  resposta: "sucesso" | "erro-email",
): Promise<{ enviosInterceptados: () => number }> {
  let envios = 0;

  await page.route("https://formspree.io/f/**", async (route) => {
    if (route.request().method() !== "POST") {
      await route.continue();
      return;
    }

    envios += 1;

    if (resposta === "sucesso") {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true, next: "/obrigado" }),
      });
      return;
    }

    await route.fulfill({
      status: 422,
      contentType: "application/json",
      body: JSON.stringify({
        errors: [
          {
            field: "email",
            code: "TYPE_EMAIL",
            message: "is invalid",
          },
        ],
      }),
    });
  });

  return { enviosInterceptados: () => envios };
}
