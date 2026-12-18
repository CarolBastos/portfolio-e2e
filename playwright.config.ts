import { defineConfig, devices } from "@playwright/test";

// Este repositório é público e o relatório do CI vira artefato baixável.
// Por isso a URL alvo é restrita a uma lista de domínios conhecidos:
// produção, previews da Vercel e desenvolvimento local. URL com
// credenciais embutidas ou query string (ex.: token de bypass de
// preview) é recusada, para nenhum segredo parar no relatório.
function validarBaseURL(bruta: string): string {
  let url: URL;
  try {
    url = new URL(bruta);
  } catch {
    throw new Error(`BASE_URL inválida: ${bruta}`);
  }

  if (url.username || url.password || url.search) {
    throw new Error(
      "BASE_URL não pode conter credenciais nem query string. " +
        "Nunca cole uma URL de preview com token de bypass.",
    );
  }

  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  const permitido =
    url.hostname === "carolbastos.dev.br" ||
    url.hostname.endsWith(".vercel.app") ||
    local;

  if (!permitido || (url.protocol !== "https:" && !local)) {
    throw new Error(
      `BASE_URL fora da lista permitida: ${url.origin}. ` +
        "Use carolbastos.dev.br, um preview *.vercel.app ou localhost.",
    );
  }

  return url.origin;
}

const baseURL = validarBaseURL(
  process.env.BASE_URL ?? "https://carolbastos.dev.br",
);
const ci = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 2 : 0,
  workers: ci ? 2 : undefined,
  reporter: ci
    ? [["github"], ["html", { open: "never" }]]
    : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    locale: "pt-BR",
    timezoneId: "America/Manaus",
    // Trace e vídeo gravam a rede inteira (headers e corpos). No CI o
    // artefato é público, então ficam desligados lá; localmente seguem
    // disponíveis para depurar. Screenshot é só da página pública.
    trace: ci ? "off" : "retain-on-failure",
    screenshot: "only-on-failure",
    video: ci ? "off" : "retain-on-failure",
  },
  projects: [
    {
      name: "chromium-desktop",
      use: {
        ...devices["Desktop Chrome"],
        // O menu desktop do portfólio só aparece a partir de 1300px;
        // o viewport padrão do Desktop Chrome (1280px) mostra o
        // hambúrguer e esconde a navegação.
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "chromium-mobile",
      use: { ...devices["Pixel 7"] },
    },
  ],
});
