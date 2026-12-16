export interface Textos {
  tituloHome: RegExp;
  nome: string;
  cargo: string;
  inicio: string;
  sobreMim: string;
  faleComigo: string;
  projetos: string;
  verMais: string;
  fotoCarol: string;
  abrirMenu: string;
  formulario: {
    nome: string;
    email: string;
    mensagem: string;
    enviar: string;
    sucesso: string;
    erroNome: string;
    erroEmail: string;
    erroMensagem: string;
  };
}

// Os textos esperados ficam centralizados por idioma. Quando a
// internacionalização PT/EN entrar no portfólio, basta adicionar a
// chave `en` com a mesma forma e parametrizar os testes pelo idioma,
// sem espalhar seletores traduzidos pelos arquivos de teste.
export const textos = {
  pt: {
    tituloHome: /Carol Bastos/,
    nome: "Carol Bastos",
    cargo: "Desenvolvedora Frontend Sênior",
    inicio: "Início",
    sobreMim: "Sobre Mim",
    faleComigo: "Fale Comigo",
    projetos: "Projetos",
    verMais: "Ver Mais",
    fotoCarol: "Foto de Carol Bastos",
    abrirMenu: "Abrir menu de navegação",
    formulario: {
      nome: "Nome *",
      email: "Email *",
      mensagem: "Mensagem *",
      enviar: "Enviar",
      sucesso: "Mensagem enviada com sucesso!",
      erroNome: "Informe seu nome.",
      erroEmail: "Informe seu email.",
      erroMensagem: "Escreva sua mensagem.",
    },
  },
} satisfies Record<string, Textos>;

export type Idioma = keyof typeof textos;

export const idiomaPadrao: Idioma = "pt";
export const t = textos[idiomaPadrao];
