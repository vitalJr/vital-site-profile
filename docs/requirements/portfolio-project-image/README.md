# Requisitos — Imagem nos cartões do portfólio + projeto "Prosa"

> Estado: APPROVED (aprovado pelo utilizador em 2026-12-22) · Criado: 2026-12-22 · Atualizado: 2026-12-22 · Autor: requirements-analyst
> Design aprovado pelo utilizador (conceito A, moldura de telemóvel): `docs/design/portfolio-project-image/README.md`.
> Relação com `docs/requirements/prosa-case-study/` (DRAFT de 2026-12-12): este documento **substitui-o no que toca
> ao cartão**. O utilizador decidiu "só o cartão", sem página de case study; o documento antigo fica como referência
> para um eventual case study futuro.

## 1. Visão geral

**Objetivo.** Mostrar na secção Work ("Selected work" / "Projetos") um projeto real do autor, o **Prosa** (app de chat
mobile, pasta/package `teams`), com uma imagem da app, um resumo curto e as tecnologias usadas.

**Problema.** Hoje a secção só tem 3 cartões de exemplo, nenhum com imagem; o modelo `projectSchema` não tem campo
de imagem e o `ProjectCard` mostra só um visual decorativo (número + linhas).

**Critérios de sucesso (verificáveis)**

- Em `/en` e `/pt`, o **primeiro** cartão da secção `#work` mostra o título "Prosa", o estado "In progress" / "Em
  curso", o ano "2026", o resumo no idioma da página, 4 chips de tecnologia e uma imagem com texto alternativo no
  idioma da página; **não** mostra rodapé ("Case study coming soon" / "Caso de estudo em breve" ausentes no cartão).
- Os cartões existentes mantêm o aspeto atual, exceto a regra do rodapé (BR-008).
- `npm run check` e `npm run test:e2e` (incluindo axe em desktop e mobile) passam.

## 3. Utilizadores e permissões

Visitante anónimo (recrutador, cliente, colega) vê tudo. O autor edita conteúdo no código
(`src/data/profile.ts`, dicionários, `public/`).

## 4. Âmbito

**Dentro**

- Campo **opcional** de imagem por projeto (`profile.ts` + Zod), texto alternativo por idioma nos dicionários.
- `ProjectCard` mostra a imagem, numa moldura de telemóvel, quando existe; sem imagem, mantém o visual atual.
- Regra do rodapé do cartão (BR-008).
- Novo projeto `prosa` (dados, textos `en`/`pt`); o ficheiro de imagem já existe (BR-002).
- Testes unitários, de componente e e2e.

**Fora**

- Página de case study `/[lang]/work/prosa` (`caseStudy: false`), entrada no sitemap, metadados próprios, imagem OG.
- Link externo (o projeto não tem link público → sem `href`).
- Galeria, várias imagens por projeto, ampliação (lightbox), vídeo.
- Alterar o conteúdo dos 3 projetos de exemplo, o título "Portfolio in the making" e o texto lateral da secção
  (decidido em Q5: mantêm-se).
- Prosa no CV ou na paleta de comandos (NEW-001 de `proposals/2026-12-12-work-case-studies.md`).
- Decisões visuais → `docs/design/portfolio-project-image/README.md`.

## 5. Fluxos

**Principal.** O visitante abre `/en` ou `/pt`, chega a `#work` (scroll, menu ou paleta) e vê, em primeiro lugar, o
cartão Prosa: imagem da app, estado, ano, título, resumo e chips, sem rodapé. O cartão não é um link (variante
`<article>` atual, porque não há `caseStudy` nem `href`).

**Alternativos / erro**

| Caso                                                | Comportamento esperado                                                                                                                                             |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Projeto sem imagem (os 3 atuais)                    | Visual decorativo atual (número + linhas).                                                                                                                         |
| Imagem falha a carregar (404, rede)                 | A moldura mantém as dimensões (sem salto de layout); o texto do cartão continua legível; o browser expõe o alt.                                                    |
| `image` definido mas ficheiro em falta em `public/` | Um teste unitário falha (antes do deploy).                                                                                                                         |
| Alt em falta num idioma                             | O build/typecheck ou um teste falha (BR-003).                                                                                                                      |
| Leitor de ecrã                                      | Ordem: imagem (alt, no idioma da página) → estado → `<h3>` → resumo → tecnologias. Número e padrão de fundo continuam `aria-hidden`. Nenhum elemento focável novo. |
| Teclado                                             | Sem alterações: o cartão sem link não recebe foco.                                                                                                                 |
| Mobile                                              | Imagem visível sem scroll horizontal e sem distorção; layout no design.                                                                                            |
| `prefers-reduced-motion`                            | Qualquer movimento novo definido no design desliga-se; o reveal atual mantém-se.                                                                                   |
| JavaScript desativado                               | Imagem visível (Server Component).                                                                                                                                 |

## 6. Requisitos funcionais

### FR-001 — Imagem opcional no cartão

Como visitante, quero ver uma imagem do projeto no cartão, para perceber o produto à primeira vista.

- **Dado** um projeto com `image`, **quando** a secção Work é mostrada, **então** o cartão contém um `img` com o `alt`
  de `work.projects[slug].imageAlt` do idioma da página e com `width`/`height` definidos.
- **Dado** esse cartão, **então** o `img` está **fora** de qualquer contentor `aria-hidden` (é encontrado por
  `getByRole("img", { name })`); o número e o padrão decorativo continuam `aria-hidden`.
- **Dado** um projeto sem `image`, **então** o cartão não contém nenhum `img` e mostra o visual decorativo atual.
- **Dado** a home, **então** a imagem do cartão não é prioritária (`loading="lazy"`): a secção está abaixo da dobra.
- **Dado** um projeto com `image` em qualquer das 3 variantes do cartão (case study, externo, sem link), **então** a
  imagem é mostrada.

### FR-002 — Projeto Prosa na secção Work

Como recrutador, quero ver o Prosa com resumo e tecnologias, para avaliar trabalho real do autor.

- **Dado** `/en`, **então** o primeiro item da lista de projetos tem `<h3>` "Prosa", o estado "In progress", o ano
  "2026", o resumo EN da §10 e os chips `React Native`, `Expo`, `Firebase`, `TypeScript` (por esta ordem).
- **Dado** `/pt`, **então** o mesmo cartão mostra "Em curso" e o resumo PT da §10; título, ano e tags são iguais.
- **Dado** o cartão Prosa, **então** não é um link e não mostra rodapé (BR-008).

### FR-003 — Rodapé do cartão segundo o que existe para abrir

Como visitante, quero que o rodapé do cartão só prometa o que existe, para não procurar conteúdo que não vai chegar.

- **Dado** `caseStudy: true`, **então** o rodapé mostra "Read case study →" / "Ler caso de estudo →" (atual).
- **Dado** `caseStudy: false` e `href` definido, **então** mostra "Visit project ↗" / "Ver projeto ↗" (atual).
- **Dado** sem `caseStudy` nem `href` e `status: "planned"`, **então** mostra "Case study coming soon" / "Caso de
  estudo em breve" (atual).
- **Dado** sem `caseStudy` nem `href` e `status` `"in-progress"` ou `"live"`, **então** o rodapé **não** é
  renderizado (nem texto, nem elemento vazio).

## 7. Regras de negócio

- **BR-001 — Imagem opcional.** `image` é opcional em `projectSchema`; os projetos sem imagem continuam válidos.
- **BR-002 — Onde vive o ficheiro.** Em `public/images/projects/`, nome `kebab-case` com o slug como prefixo
  (ex.: `prosa-login.webp`). O `src` em `profile.ts` é um caminho local que começa por `/images/projects/` (sem URLs
  externas). `width` e `height` são inteiros positivos e iguais às dimensões reais do ficheiro. O ficheiro do Prosa
  **já existe**: `public/images/projects/prosa-login.webp`, WebP, 780×1200, 21,8 KB (recorte do topo de
  `teams/docs/design/design-refresh/images/login-light-mobile.png`, preparado pelo designer).
- **BR-003 — Texto alternativo.** Todo projeto com `image` tem `imageAlt` não vazio em `work.projects[slug]` nos
  **dois** dicionários (≤ 150 caracteres). Descreve o que o ecrã mostra (não "screenshot"). A imagem é
  **informativa** (cartão sem link), por isso não usa `alt=""`.
- **BR-004 — Privacidade.** Só capturas com dados fictícios (a do Prosa mostra `ana.souza@email.com`, fictício). O
  projeto `teams` não é alterado.
- **BR-005 — Ordem.** Os cartões seguem a ordem do array `projects`. Prosa é o **primeiro** (Q1).
- **BR-006 — Nomes.** "Prosa" e os nomes de tecnologias não se traduzem. Slug `prosa`; o nome interno `teams` não
  aparece no site.
- **BR-007 — Peso.** Cada ficheiro de imagem de projeto tem ≤ 200 KB.
- **BR-008 — Rodapé do cartão.** O rodapé é escolhido assim, por esta ordem:
  1. `caseStudy: true` → `work.viewCaseStudy`;
  2. senão, `href` definido → `work.visit`;
  3. senão, `status: "planned"` → `work.comingSoon`;
  4. senão (`in-progress` ou `live` sem nada para abrir) → **sem rodapé**.

  Efeito nos cartões atuais: `type-safe-web` e `testing-playbook` (`planned`) ficam iguais; **`cross-platform`
  (`in-progress`, sem link) também perde o rodapé "Case study coming soon"**. É consequência deliberada da regra (um
  projeto em curso sem link não promete nada); se o autor quiser manter o rodapé nesse cartão, a alternativa é mudar o
  seu estado para `planned` — decisão de conteúdo, fora deste âmbito.

## 8. Requisitos não funcionais

- **NFR-001 Acessibilidade:** WCAG 2.2 AA; axe sem violações em `/en` e `/pt`, desktop e mobile; um único `<h1>` por
  página; o título do cartão continua `<h3>`.
- **NFR-002 Desempenho:** sem deslocamento de layout causado pela imagem (dimensões reservadas); `next/image` com
  `sizes` adequado ao layout do design.
- **NFR-003 i18n:** todo o texto novo nos dois dicionários; `dictionaries.test.ts` e `Covers<ProjectSlug, …>` cobrem
  a paridade.
- **NFR-004 SEO:** sem rotas novas, sitemap inalterado.
- **NFR-005 Server Components:** nenhum `"use client"` novo.

## 9. Modelo de dados

**`src/data/schema.ts` — `projectSchema`** (campo novo, opcional):

| Campo   | Tipo                                             | Regras                                                                        |
| ------- | ------------------------------------------------ | ----------------------------------------------------------------------------- |
| `image` | `{ src: string; width: number; height: number }` | opcional; `src` começa por `/images/projects/`; `width`/`height` inteiros > 0 |

**`src/data/profile.ts` — entrada nova, primeira posição do array `projects`:**

```ts
{
  slug: "prosa",
  tags: ["React Native", "Expo", "Firebase", "TypeScript"],
  year: "2026",
  status: "in-progress",
  caseStudy: false,
  image: { src: "/images/projects/prosa-login.webp", width: 780, height: 1200 },
}
```

**Dicionários `en.ts` e `pt.ts`** — `work.projects.prosa = { title, summary, imageAlt }`. A prop `copy` do
`ProjectCard` passa a aceitar `imageAlt?: string`. Nenhuma chave nova em `work` (o rodapé reutiliza as existentes).

## 10. Texto visível (copy) — aprovado (Q4)

| Chave                          | en                                                                                                                             | pt (pt-PT)                                                                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `work.projects.prosa.title`    | Prosa                                                                                                                          | Prosa                                                                                                                                            |
| `work.projects.prosa.summary`  | Real-time chat app for iOS and Android — contacts, conversations and images, secured by Firebase rules tested in the emulator. | App de chat em tempo real para iOS e Android — contactos, conversas e imagens, protegidos por regras de segurança Firebase testadas no emulador. |
| `work.projects.prosa.imageAlt` | Prosa sign-in screen: app logo, email and password fields and a "Sign in" button.                                              | Ecrã de início de sessão do Prosa: logótipo da app, campos de email e palavra-passe e botão "Entrar".                                            |
| Estado (existente)             | In progress                                                                                                                    | Em curso                                                                                                                                         |
| Rodapé                         | — (oculto, BR-008)                                                                                                             | — (oculto, BR-008)                                                                                                                               |

## 11. Plano de implementação

**Abordagem:** ficheiro em `public/images/projects/` + `width`/`height` explícitos em `profile.ts` validados por Zod,
renderizado com `next/image` dentro da moldura de telemóvel no próprio `ProjectCard` (sem componente `DeviceFrame`
novo, decisão D3 do design).

### STEP-01 — Campo `image` no modelo (sem mudança visível)

- Ficheiros: `src/data/schema.ts`, `src/data/profile.test.ts`.
- Testes: projeto sem `image` válido; `width: 0`, `width: 1.5`, `src: "https://…"`, `src: "/work/x.png"`,
  `src: "images/projects/x.webp"` rejeitados; `/images/projects/x.webp` aceite.

### STEP-02 — `ProjectCard`: imagem + regra do rodapé

- Ficheiros: `src/components/ui/ProjectCard/ProjectCard.tsx`, `.module.css`, `ProjectCard.test.tsx`.
- Estrutura e estilos: `docs/design/portfolio-project-image/README.md` (camada decorativa `aria-hidden` separada da
  imagem; moldura de telemóvel; tokens existentes; `cx()`).
- Testes: com `image` + `imageAlt` → `getByRole("img", { name: imageAlt })` com `width`/`height`; sem `image` →
  `queryByRole("img")` nulo; imagem nas 3 variantes; rodapé (BR-008): `planned` sem link → `comingSoon`;
  `in-progress` sem link → nenhum dos textos `comingSoon`/`viewCaseStudy`/`visit`; `href` → `visit`; `caseStudy` →
  `viewCaseStudy`. Testes atuais continuam verdes (o teste "non-link card" usa `planned`).

### STEP-03 — Verificação do ficheiro (o ficheiro já existe)

- Teste unitário (ex.: em `profile.test.ts`): para cada projeto com `image`, o ficheiro existe em `public/`, tem
  ≤ 200 KB e, se for simples ler o cabeçalho WebP/PNG, as dimensões coincidem com `width`/`height`.

### STEP-04 — Publicar o Prosa

- Ficheiros: `src/data/profile.ts` (Prosa em primeiro), `src/i18n/dictionaries/en.ts`, `pt.ts`,
  `src/components/sections/Work/Work.test.tsx`, `e2e/site.spec.ts` (ou `e2e/work.spec.ts`).
- Verificar: `Work.test.tsx` — primeiro `listitem` contém "Prosa", "2026", chips e `img` com alt em `en` e `pt`, sem
  "Case study coming soon"; e2e em `/en` e `/pt` — `img` com o alt da §10 carregado (`naturalWidth > 0`), "In
  progress"/"Em curso"; axe 0 violações desktop e mobile; sitemap sem `/work/prosa`.

Sem passos bloqueados.

## 12. Estratégia de testes

| Nível       | O quê                                                                                                     |
| ----------- | --------------------------------------------------------------------------------------------------------- |
| Unitário    | Schema (`image` opcional, prefixo `/images/projects/`); ficheiro existe/peso; alt presente nos 2 idiomas. |
| Componente  | `ProjectCard` com/sem imagem e as 4 linhas de BR-008; `Work` com Prosa em primeiro em `en` e `pt`.        |
| Dicionários | `dictionaries.test.ts` (paridade, existente).                                                             |
| E2E + axe   | Imagem visível e carregada em `/en` e `/pt`, desktop e mobile; axe 0 violações; sem rota nova.            |

## 13. Riscos e dependências

- **R1 — Idioma da captura.** A UI do Prosa está em pt-BR ("Senha", "Entrar") e aparece em `/en` e `/pt`. Aceite;
  o alt explica o conteúdo em cada idioma.
- **R2 — `cross-platform` perde o rodapé** (BR-008). Mudança visível num cartão existente; coberta por teste.
  **Fechado:** aceite pelo utilizador em 2026-12-22 (escolheu a regra geral: ambos sem rodapé).
- **Dependência:** design aprovado em `docs/design/portfolio-project-image/README.md` (STEP-02).

## 14. Perguntas — todas respondidas

| ID  | Pergunta                                         | Decisão do utilizador (2026-12-22) |
| --- | ------------------------------------------------ | ---------------------------------- |
| Q1  | Posição do Prosa                                 | Primeiro (BR-005).                 |
| Q2  | Ano no cartão                                    | "2026" (§9).                       |
| Q3  | Rodapé sem case study nem link                   | Esconder → regra BR-008 / FR-003.  |
| Q4  | Resumo, tags e alt                               | Aprovados como propostos (§10).    |
| Q5  | Título "Portfolio in the making" e texto lateral | Mantêm-se (fora de âmbito).        |

Outras decisões: nome "Prosa"; estado "Em curso"; sem link; só o cartão; imagem = login claro; design conceito A
(moldura de telemóvel) aprovado.
