# Design — Imagem de projeto nos cartões do portfolio (Prosa)

> Status: PROPOSAL · 2026-12-22 · Author: designer · Requirements: docs/requirements/portfolio-project-image/

Âmbito: apenas o cartão da secção Work (`ProjectCard`). Sem página de case study, sem link externo. O projeto novo é a
app mobile **Prosa** (Expo/React Native + Firebase), estado `in-progress`, com a captura do ecrã de login (tema claro).
Este documento substitui, para o cartão, a proposta de "cartão em destaque" de `docs/design/prosa-case-study.md`
(que pressupunha case study, recusado pelo utilizador).

Mockups (referência visual, não produção):

- `assets/card-mockup.html` — mockup estático com os tokens do site
- `assets/card-mockup-desktop.png` (1440 px, @2x), `assets/card-mockup-tablet.png` (900 px), `assets/card-mockup-mobile.png` (390 px)

Asset final: `public/images/projects/prosa-login.webp` (780 × 1200, 21,8 KB).

---

## 1. Revisão do estado atual

Pontos fortes (manter)

- Grelha `.work` 3 / 2 / 1 colunas com cartões de altura igual (`height: 100%`, `.visual` com `aspect-ratio: 16/10`).
- Área `.visual` com listras, brilho lima e número em contorno: identidade coerente com o resto da Home.
- Corpo do cartão claro: estado (`.tag` + `.dot`) → título `h3` → resumo → `.chips` → CTA mono.

Problemas (por prioridade)

1. **Nenhum cartão mostra trabalho real**: os três visuais são iguais e decorativos. É o motivo deste pedido.
2. A captura disponível é **vertical (780 × 1688)** e a área visual é **horizontal (16/10)**: encaixá-la por inteiro
   deixa-a minúscula; esticar a área visual desalinha a grelha.
3. A captura é **clara** num site **escuro**: sem moldura, o retângulo branco parece um erro de layout.
4. `.visual` tem `aria-hidden` inteiro: uma imagem com informação colocada lá dentro ficaria escondida dos leitores de ecrã.
5. Menor: `ProjectCard.module.css` usa literais `rgba(212, 255, 58, …)`; aproveitar para trocar por `--accent-line` /
   `--accent-soft` ao mexer no ficheiro.

## 2. Conceitos e recomendação

### Conceito A — "Telemóvel em palco" (recomendado)

Mantém a área `.visual` 16/10 e o seu fundo. A captura entra numa **moldura mínima de telemóvel** (só bezel e cantos
arredondados, sem notch desenhado — a barra de estado iOS já vem na captura), alinhada à direita, a **sair pela base**
da área visual. Mostra-se o topo do ecrã: ícone, nome "Prosa", tagline, campos e botão "Entrar". O número `01` em
contorno continua à esquerda; as barras decorativas (`.lines`) desaparecem neste cartão.

- Prós: a grelha não muda (todas as áreas visuais têm a mesma proporção, logo as linhas ficam alinhadas); cartões com e
  sem imagem leem-se como uma série; a moldura escura isola o ecrã claro; leve (uma imagem pequena).
- Contras: só se vê ~2/3 do ecrã (é intencional: o essencial está no topo); a moldura é específica de capturas mobile
  (capturas web, no futuro, precisarão de outra variante — ver D3).

### Conceito B — Imagem a toda a área ("cover")

A captura ocupa toda a área `.visual` com `object-fit: cover`.

- Prós: implementação mínima.
- Contras: com uma captura vertical em 16/10 só se vê uma faixa (~35 % da altura) — ou a barra de estado + ícone, ou
  um pedaço do formulário; o bloco branco a toda a largura rebenta com o tom escuro da secção; perde-se o número.

**Recomendação: A.** É o único que mostra o ecrã de forma legível sem alterar a grelha.

## 3. Fluxo de interação

O cartão do Prosa não é interativo (sem case study, sem link → variante `<article>` atual).

1. O visitante faz scroll até Work; os cartões entram com o reveal atual (`data-reveal`, stagger 100 ms).
2. A imagem carrega em lazy; até lá vê-se a moldura escura vazia com a proporção reservada (sem salto de layout).
3. Hover (rato): o cartão sobe 6 px (atual), o número passa a lima (atual) e o telemóvel sobe mais 8 px.
4. Teclado: nada focável no cartão (igual aos outros cartões "em breve"); a ordem de tabulação não muda.
5. Leitor de ecrã, dentro do item da lista: imagem (alt) → estado "Em curso" → `h3` "Prosa" → resumo → tecnologias → CTA.
   O número `01` e o padrão de fundo continuam `aria-hidden`.

## 4. Layout por breakpoint

A grelha `.work` fica igual. O Prosa é um cartão normal (uma célula).

Geometria do telemóvel, sempre relativa à área `.visual` (escala com a largura do cartão, por isso o recorte é igual
em todos os tamanhos):

| Propriedade | Valor                                                                                            |
| ----------- | ------------------------------------------------------------------------------------------------ |
| Posição     | `position: absolute; top: 12%; right: 10%`                                                       |
| Largura     | `38%` da área visual                                                                             |
| Proporção   | `aspect-ratio: 13 / 20` (igual ao asset 780 × 1200)                                              |
| Bezel       | `padding: 5px`, fundo `--surface-2`, anel `0 0 0 1px var(--line-2)`                              |
| Cantos      | moldura `26px 26px 0 0`; imagem `21px 21px 0 0` (a base está sempre cortada)                     |
| Sombra      | `0 30px 60px -20px` preto 80 % — ver §7, token proposto `--shadow-media`                         |
| Corte       | a moldura passa ~3,5 % da largura abaixo da área visual; `overflow: hidden` da `.visual` corta-a |
| Imagem      | `object-fit: cover; object-position: top`                                                        |

| Breakpoint  | Cartão (aprox.)                  | Telemóvel (CSS px) | Notas                                                                    |
| ----------- | -------------------------------- | ------------------ | ------------------------------------------------------------------------ |
| ≥ 1080 px   | 3 colunas, ~403 px               | ~153 px            | `01` à esquerda (até ~180 px), telemóvel em 210–363 px: sem sobreposição |
| 640–1079 px | 2 colunas, ~440–490 px           | ~170–187 px        | idem                                                                     |
| < 640 px    | 1 coluna, ~350 px (390 viewport) | ~133 px            | `01` a 96 px (mínimo do clamp) continua livre                            |

Ordem dentro do cartão: área visual (imagem) → corpo (estado, título, resumo, tecnologias, CTA). Igual aos outros.

## 5. Componentes

- **Reutilizar `ProjectCard`**, sem componente novo. Variante derivada dos dados: se o projeto tiver imagem, a área
  visual renderiza a moldura com a imagem em vez de `.lines`.
- Estrutura proposta para a área visual (para resolver o problema 4):
  - camada decorativa `aria-hidden` (fundo, número `01`, `.lines` quando não há imagem);
  - irmã dessa camada, **não** escondida: moldura (`div`) com `next/image`.
- Não criar `DeviceFrame` agora (só há um uso). Se aparecer um segundo tipo de captura (web), extrair então (D3).
- `next/image` (recomendação ao engineer):
  - `src="/images/projects/prosa-login.webp"`, `fill` dentro da moldura (posição relativa) **ou** `width={780} height={1200}`;
  - `sizes="(max-width: 640px) 36vw, (max-width: 1080px) 19vw, 160px"`;
  - lazy (por omissão), **sem** `priority` (abaixo da dobra); sem `placeholder="blur"` (ficheiro em `public/`, 22 KB;
    o fundo `--surface-2` da moldura serve de placeholder);
  - o asset tem 780 px de largura: cobre 3× DPR no maior caso (~187 px).
- Dados (sugestão a validar pelo analista): campo opcional de imagem no projeto (`src`, `width`, `height`) em
  `profile.ts` e o texto alternativo por idioma nos dicionários (`work.projects.<slug>.imageAlt`).

## 6. Estados

| Estado                            | Comportamento                                                                                                                                        |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default (com imagem)              | como no mockup; `.lines` ocultas, `01` visível                                                                                                       |
| Default (sem imagem)              | exatamente o cartão atual (listras, `01`, barras)                                                                                                    |
| Hover (`@media (hover: hover)`)   | cartão `translateY(-6px)` e borda `--line-2` (atuais); `01` lima (atual); moldura `translateY(-8px)`, 0,6 s `--ease`                                 |
| Focus-visible / active / disabled | não aplicável — o cartão não tem elementos focáveis                                                                                                  |
| A carregar                        | moldura com proporção fixa e fundo `--surface-2`; a imagem aparece sem animação (CLS = 0)                                                            |
| Imagem em falta / erro            | a moldura mantém-se vazia (escura) — aceitável; se o projeto não tiver imagem nos dados, mostra o visual atual. Não é preciso estado de erro próprio |
| Vazio                             | n/a                                                                                                                                                  |

Coexistência na grelha: como a área visual tem sempre 16/10, um cartão com imagem e outro sem ficam com a mesma altura
de visual e o corpo alinha pelo `flex: 1` do resumo (ver mockup desktop). Não alterar a altura só para o Prosa.

## 7. Tokens

Existentes: `--surface` (fundo da área), `--surface-2` (bezel), `--line`, `--line-2` (anel), `--accent`,
`--accent-soft`, `--accent-line`, `--radius`, `--ease`.

Proposto (opcional, evita literal na sombra; já sugerido em `prosa-case-study.md`):

| Token            | Valor                                | Uso                                                |
| ---------------- | ------------------------------------ | -------------------------------------------------- |
| `--shadow-media` | `0 30px 60px -20px rgb(0 0 0 / 0.8)` | sombra da moldura (o anel `--line-2` fica à parte) |

Raios da moldura (26 / 21 px) são específicos do componente; ficam no `*.module.css`.

## 8. Motion

| Interação             | Duração               | Easing   |
| --------------------- | --------------------- | -------- |
| Moldura sobe no hover | 0,6 s (igual ao `01`) | `--ease` |
| Reveal do cartão      | atual (0,9 s)         | `--ease` |

`prefers-reduced-motion: reduce`: o reset global já reduz as durações a ~0, mas o deslocamento continuaria a acontecer
de forma brusca. Pedir explicitamente: sem `transform` na moldura (e, idealmente, também no cartão); manter apenas a
mudança de cor da borda e do `01`. Hover só em `(hover: hover)` para não ficar "preso" em toque.

## 9. Acessibilidade

- **Texto alternativo**: a imagem é a única prova visual do projeto e o cartão não é link, por isso recomenda-se `alt`
  curto e descritivo, por idioma (D2). Intenção: "o que se vê", sem "imagem de"/"captura de". Ex. de intenção:
  `[Ecrã de início de sessão da app Prosa num telemóvel]`. Máx. ~80 caracteres. Não transcrever o e-mail de exemplo.
- A imagem fica **fora** do contentor `aria-hidden`; número e padrão continuam decorativos.
- Contraste: o texto do cartão não muda (medido em `prosa-case-study.md` §7: `--text-2`/`--bg-2` > 9:1, `--muted`/`--bg-2`
  6,03:1). Nunca pôr texto por cima da captura. O texto dentro da captura é conteúdo de imagem (coberto pelo alt).
- Moldura: anel `--line-2` é decorativo (1,36:1) — a separação vem do contraste ecrã claro / fundo escuro (~17:1).
- Sem alvos de toque novos; sem foco novo; sem alteração da ordem de leitura.
- Impressão: manter a imagem (é conteúdo), remover a sombra, `break-inside: avoid` no cartão. O ecrã é claro, imprime bem.
- Tema: o site é só escuro; a captura clara é escolha do utilizador e funciona como ponto de foco. Não aplicar filtros
  (escurecer/dessaturar) à captura — altera as cores reais do produto.

## 10. Texto visível necessário (copy final: analista/utilizador, EN + PT)

| Chave (sugestão)                              | Intenção                                                                                           | Máx.                            |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------- |
| `work.projects.prosa.title`                   | "Prosa" (nome próprio, igual nos dois idiomas)                                                     | 24 car.                         |
| `work.projects.prosa.summary`                 | o que é a app + 1 detalhe técnico/produto                                                          | 140 car. (2–3 linhas no cartão) |
| `work.projects.prosa.imageAlt`                | descrição do ecrã (ver §9)                                                                         | 80 car.                         |
| CTA do rodapé do cartão                       | hoje cai em `comingSoon` = "Caso de estudo em breve", que contradiz "sem case study" (pergunta Q2) | 32 car.                         |
| Tecnologias (`tags` em `profile.ts`, neutras) | 4–6 chips; mais do que 6 começa a ocupar 3 linhas em mobile                                        | 6 chips                         |

Sugestão de tecnologias (do `package.json` do projeto, a confirmar): React Native, Expo, Firebase, TypeScript, Zod
(+ Jest se quiser destacar testes).

## 11. Assets

| Ficheiro                                                      | Formato  | Dimensões            | Peso    | Notas                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------- | -------- | -------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/images/projects/prosa-login.webp`                     | WebP q88 | 780 × 1200           | 21,8 KB | recorte do topo (0–1200 px) de `teams/docs/design/design-refresh/images/login-light-mobile.png`; o original não foi alterado. Inclui barra de estado, ícone, nome, tagline, campos, "Esqueceu a senha?" e "Entrar"; corta o fundo vazio e "Criar conta" |
| `docs/design/portfolio-project-image/assets/card-mockup*.png` | PNG      | 1440 / 900 / 390 @2x | —       | só referência                                                                                                                                                                                                                                           |

Alt pretendido: ver §9 / §10.

## 12. Decisões em aberto

- **D1 — Enquadramento da captura.** (a) Telemóvel em palco, topo do ecrã, base cortada (Conceito A);
  (b) captura inteira a toda a área (Conceito B). **Recomendação: (a).**
- **D2 — Alt da imagem.** (a) Descritivo e curto, por idioma; (b) `alt=""` decorativo. **Recomendação: (a)** — o
  cartão não é link e a imagem é a única evidência visual do projeto.
- **D3 — Moldura genérica.** (a) Moldura de telemóvel só para este caso, dentro do `ProjectCard`; (b) criar já
  `ui/DeviceFrame` com `phone | browser`. **Recomendação: (a)** até existir uma captura web.
- **D4 — Posição do Prosa na grelha.** (a) Primeiro (`01`), por ser o único projeto real; (b) no fim. Afeta só a
  numeração visual. **Recomendação: (a)**, mas é decisão de conteúdo (analista/utilizador).
- **D5 — Asset em `public/` vs import estático.** (a) `public/images/projects/` + `width/height` explícitos (atual);
  (b) `src/assets/…` com import estático (blur automático). **Recomendação: (a)** — imagem leve, a moldura escura já
  serve de placeholder.

### Perguntas para o analista

- Q1: A imagem é opcional por projeto e um projeto tem no máximo uma imagem no cartão? Há regra de formato (só mobile vertical?).
- Q2: Que CTA mostra um cartão sem link e sem case study planeado ("Caso de estudo em breve" deixa de ser verdade para o Prosa)? Esconder o rodapé ou novo texto (ex.: intenção "Em desenvolvimento")?
- Q3: Ordem dos projetos e se os placeholders existentes se mantêm (afeta o título "Portefólio em construção" e o `aside`).
- Q4: Mostrar o ano (`year`) no cartão do Prosa?
