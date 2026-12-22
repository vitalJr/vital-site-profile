# Design — Estudos: competências do curso concluído + novo curso em curso

> Status: APPROVED · 2026-12-22 · Author: designer · Requirements: docs/requirements/learning-course-skills/

Âmbito: apenas a secção **Learning** da Home (`#learning`, componente `src/components/sections/Learning/`). As
competências **não** aparecem no Toolkit, no CV nem no JSON-LD (decisão do utilizador). Regras de dados, ids e textos
finais (PT/EN) pertencem ao documento de requisitos; aqui define-se só a apresentação.

Mockups (referência visual, não produção):

- `assets/learning-mockup.html` — mockup estático com os tokens do site (texto PT)
- `assets/learning-mockup-desktop.png` (1440 px, @1x) e `assets/learning-mockup-mobile.png` (390 px, @2x), renderizados
  com as fontes reais do site (Geist / Geist Mono / Instrument Serif) e `prefers-reduced-motion: reduce`.

Não há assets finais a servir em `public/` (só um ícone inline, ver §11).

---

## 1. Revisão do estado atual

Pontos fortes (manter)

- Cartão lima único com etiqueta "Em curso" + "Desde 2026", título grande "AI Engineering", descrição e chips de temas;
  à direita, o painel do curso em curso (rótulo mono "CURSO", título, barra, estado).
- Bloco "Concluídos recentemente" já existe por baixo, separado por `border-top: var(--line)`, com título mono `h4`.
- Hierarquia correta: `h2` (SectionHead) → `h3` (campo) → `h4` (concluídos).

Problemas (por prioridade)

1. **O item concluído é uma linha** (título à esquerda, data à direita, `justify-content: space-between`): não há
   lugar para 7 frases longas. É o motivo deste pedido.
2. **As competências são frases (40–75 caracteres), não etiquetas.** Como `.chip` (mono 11,5 px, maiúsculas não, mas
   caixa com borda) ficariam 7 caixas de 2 linhas, ilegíveis e visualmente mais "gritantes" do que os temas da secção.
   Precisam de tratamento de **lista de texto**, não de chips.
3. **Risco de inverter a hierarquia:** a secção chama-se "A estudar agora"; um curso concluído com 7 linhas pode pesar
   mais do que o curso em curso. O tratamento tem de ser discreto (texto `--text-2`, sem fundos lima).
4. **Data sem rótulo:** hoje o item concluído mostra só "12/2026"; com mais conteúdo, um marcador explícito de
   "concluído" ajuda a ler o bloco num relance (ver D3).
5. Menor: em 390 px a linha título + data (`space-between`) espreme o título quando este é longo.
6. Menor (fora de âmbito, para o engineer ao tocar no ficheiro): `Learning.module.css` usa literais
   `rgba(212, 255, 58, …)`; trocar por `color-mix(in srgb, var(--accent) N%, transparent)` / `--accent-soft` /
   `--accent-line`.

O novo curso em curso ("Generative AI for NodeJs: OpenAI, LangChain - TypeScript") **não precisa de design novo**: entra
no painel existente com a barra indeterminada; o título ocupa 2 linhas em desktop e 3 em mobile, o que o painel já
suporta. Os 5 chips (Claude Code, Coding Agents, LLMs, OpenAI, LangChain) cabem numa linha em desktop e em 2 linhas em
mobile — sem alterações.

## 2. Conceitos e recomendação

### Conceito A — "Ficha de competências" sempre visível (recomendado)

O item concluído passa de linha a bloco:

1. Cabeçalho: título do curso (17 px, como `.courseTitle`) e, à direita, estado mono "✓ CONCLUÍDO · 12/2026".
2. Rótulo mono "COMPETÊNCIAS" (`--muted`).
3. Lista das competências em linhas finas (hairlines `--line`), cada uma com um número mono `01…07` em lima, à
   maneira dos rótulos numerados do site (`02 —— A ESTUDAR AGORA`). 2 colunas em ≥ 1080 px, 1 coluna abaixo.

- Prós: o conteúdo de maior valor para um recrutador está visível sem interação; leitura rápida (uma frase por linha);
  continua a linguagem do site (mono numerado, hairlines, lima só como acento); sem JS, sem estado; imprime tal como
  aparece; acessível por natureza (lista simples).
- Contras: em mobile o bloco tem ~7 linhas de 2–3 linhas de texto (≈ 1 ecrã de altura); com vários cursos concluídos
  com competências a secção cresce (ver D4).

### Conceito B — Competências recolhidas (`<details>` "Ver 7 competências")

O item mantém a linha atual e ganha um `<details>`/`<summary>` nativo que abre a mesma lista.

- Prós: a secção fica compacta; a hierarquia "em curso > concluído" mantém-se forte.
- Contras: esconde exatamente o que o utilizador quis mostrar (a maioria dos visitantes não abre); acrescenta um
  controlo interativo (foco, alvo de 44 px, estado aberto/fechado, texto do botão nos 2 idiomas); `<details>` fechado
  não imprime o conteúdo; ícone/rotação = mais motion a gerir.

**Recomendação: A.** Sete itens é uma quantidade que ainda se lê de relance, e o objetivo do utilizador é que sejam
vistos. O peso visual controla-se com tipografia (texto `--text-2`, 15 px) em vez de os esconder. Se no futuro houver
vários cursos concluídos com competências, aplica-se B só aos mais antigos (D4).

## 3. Fluxo de interação

1. O visitante chega a `#learning` (scroll, menu, paleta). O cartão revela-se como hoje (`data-reveal`).
2. Lê: etiqueta → campo "AI Engineering" → descrição → 5 temas → painel do curso em curso (barra indeterminada) →
   "Concluídos recentemente" → curso AI Coder + estado/data → "Competências" → 7 itens.
3. **Teclado:** nada novo para focar. Se o curso tiver `url` (hoje não tem), o título é o único link do item e usa o
   foco global (`outline 2px var(--accent)`). As competências não são interativas (sem hover, sem foco).
4. **Leitor de ecrã (ordem do DOM):** "Concluídos recentemente, cabeçalho nível 4" → "lista, 1 item" → título do curso →
   "Concluído · 12/2026" → "Competências" → "Competências, lista, 7 itens" → cada frase. Os números `01…07` e o ✓ não
   são anunciados.

## 4. Layout por breakpoint

Contexto: o cartão tem `padding: clamp(28px, 4vw, 52px)`; largura útil ≈ 1134 px a 1440, ≈ 790 px a 900, ≈ 290 px a 390.

|                                          | < 640 px                                                      | 640–1079 px                                                                             | ≥ 1080 px                                                                                    |
| ---------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Grelha de topo (campo + painel do curso) | 1 coluna (já existe, quebra a 900 px)                         | 1 coluna até 900, 2 colunas acima                                                       | 2 colunas `1.5fr / 1fr` (inalterado)                                                         |
| Cabeçalho do item concluído              | estado/data **por cima** do título (como o "CURSO" no painel) | título e estado/data na mesma linha, `flex-wrap`; estado passa para baixo se não couber | título à esquerda (`max-width: 60ch`), estado à direita, `align-items: baseline`             |
| Lista de competências                    | 1 coluna, número 24 px + gap 10 px                            | 1 coluna, número 28 px + gap 12 px                                                      | **2 colunas**, `column-gap: 40px`, preenchidas em coluna (01–04 à esquerda, 05–07 à direita) |

Dimensões do bloco concluído:

- `.completed` mantém `margin-top`, `padding-top: 24px`, `border-top: 1px solid var(--line)`; `h4` com
  `margin-bottom: 18px` (hoje 14 px).
- Item concluído com competências (`.done`): sem caixa nem fundo (fica abaixo do painel em curso na hierarquia). Entre
  dois itens concluídos: `margin-top: 28px; padding-top: 24px; border-top: 1px solid var(--line)`.
- Título: 17 px / 500 / `line-height: 1.35` / `letter-spacing: -0.01em` / `--text` (igual a `.courseTitle`).
- Estado: `.mono` 11–12 px `--muted`, `white-space: nowrap`, ícone ✓ 18 × 18 px antes do texto, gap 10 px.
- Rótulo "Competências": `.mono` 11 px `--muted`, `margin: 22px 0 4px`.
- Lista: `display: grid`. Em ≥ 1080 px: `grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-flow: column;
grid-template-rows: repeat(var(--rows), auto)`, com `--rows = ceil(n / 2)` passado como propriedade custom inline
  (como `--d` em `revealDelay`). As linhas ficam alinhadas entre colunas (hairlines contínuas).
- Item: `display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 12px; align-items: baseline;
padding: 12px 0; border-bottom: 1px solid var(--line)`; texto 15 px / `line-height: 1.45` / `--text-2`.
- Número: `::before` com `counter(skill, decimal-leading-zero)`, mono 11 px, `letter-spacing: .08em`, `--accent`.

## 5. Componentes

- **Reutilizar** `Learning` (sem componente novo). O `<li>` de `completed` ganha a variante "com competências"; sem
  competências renderiza exatamente como hoje.
- **Novo bloco interno**, não exportado (ex.: função `CompletedCourse` no mesmo ficheiro, como `CourseTitle`). Não
  justifica pasta em `ui/` (só é usado aqui).
- **Não usar** `.chip` para as competências (são frases; `.chip--accent` fica reservado aos temas).
- Ícone ✓: SVG inline 12 × 12 `viewBox`, `stroke="currentColor"`, dentro de um círculo com `--accent-line` /
  `--accent-soft` (ver mockup). `aria-hidden`.

## 6. Estados

| Estado                          | Comportamento                                                                                                                               |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Default (com competências)      | Como no mockup.                                                                                                                             |
| Concluído **sem** competências  | Só o cabeçalho, sem rótulo nem lista (FR-002): o mesmo cabeçalho (título + estado "✓ Concluído · data") para consistência entre itens (D3). |
| Sem `completedOn`               | Estado mostra só "✓ Concluído" (sem " · ").                                                                                                 |
| Com `url`                       | Título é link `target="_blank"` com "↗" `aria-hidden` (como hoje); hover `--accent`; foco global.                                           |
| Hover / active nas competências | Nenhum (não interativas; sem cursor pointer).                                                                                               |
| Focus-visible                   | Só no link do título, se existir (estilo global).                                                                                           |
| Disabled / loading / error      | Não aplicável (dados estáticos, renderizados no servidor).                                                                                  |
| Lista de concluídos vazia       | Bloco "Concluídos recentemente" não é renderizado (como hoje).                                                                              |
| Nenhum curso em curso           | Fora de âmbito (comportamento atual; pergunta para o analista, ver Q2).                                                                     |
| Imagem em falta                 | Não há imagens.                                                                                                                             |
| Frase muito longa               | Quebra em várias linhas dentro da coluna de texto; o número fica alinhado à 1.ª linha (`baseline`). Sem truncar.                            |

## 7. Tokens

Só tokens existentes: `--text`, `--text-2`, `--muted`, `--accent`, `--accent-soft`, `--accent-line`, `--line`,
`--f-mono`, `--ease`. Nenhum token novo. Nenhuma cor literal nova.

## 8. Motion

- Nenhuma animação nova. O bloco entra com o reveal do cartão (`data-reveal`, 0,9 s `--ease`). Não escalonar os 7
  itens (seria ruído).
- A barra indeterminada do novo curso já existe (2,6 s `--ease` infinito) e já é neutralizada pela regra global de
  `prefers-reduced-motion` (fica parada a 40 %). Sem alterações.

## 9. Acessibilidade

Contraste medido (WCAG 2.x) sobre `--surface` `#0f1114`; entre parênteses, sobre o pior caso tingido de lima
(`#2d351a`, zona do brilho no topo — o bloco concluído fica em baixo, longe do brilho):

| Texto                              | Cor                  | Rácio         |
| ---------------------------------- | -------------------- | ------------- |
| Competências (15 px)               | `--text-2` `#b4b7bf` | 9,4:1 (6,4:1) |
| Título do curso                    | `--text` `#ececef`   | 16,0:1        |
| Rótulo "Competências", estado/data | `--muted` `#8a8f99`  | 5,8:1         |
| Números `01…07` (decorativos)      | `--accent` `#d4ff3a` | 16,4:1        |
| Ícone ✓ (não-texto, ≥ 3:1)         | `--accent`           | 16,4:1        |

Semântica esperada:

```html
<h4>Concluídos recentemente</h4>
<ul>
  <li>
    <p>AI Coder: Complete Claude Code &amp; Coding Agents Course</p>
    <!-- ou <a> se houver url -->
    <span class="mono"><svg aria-hidden="true">…</svg> Concluído · 12/2026</span>
    <p class="mono" id="learning-ai-coder-skills">Competências</p>
    <ul aria-labelledby="learning-ai-coder-skills">
      <li>Desenvolvimento assistido por agentes de IA com Claude Code</li>
      …
    </ul>
  </li>
</ul>
```

- Lista `<ul>` (não `<ol>`): as competências não têm ordem com significado. Os números são **decorativos**, gerados em
  CSS com texto alternativo vazio: `content: counter(skill, decimal-leading-zero) / "";` (não chegam ao leitor de ecrã;
  em browsers sem a sintaxe `/ ""` o fallback é aceitável: ler "01" antes do item não é erro). Não pôr os números no DOM.
- Nome acessível da lista = rótulo visível, via `aria-labelledby` (cumpre WCAG 2.5.3 por construção). O `id` deriva do
  id do curso (`learning-<courseId>-skills`) — determinístico, sem `useId` (Server Component).
- Sem novos títulos (`h5`): o rótulo é `<p>` para não aprofundar a hierarquia. Uma única `h1` por página mantém-se.
- Visual vs DOM em < 640 px: o estado aparece por cima do título via `order: -1`; no DOM fica depois do título. O
  conteúdo não é interativo e o significado não depende da ordem (WCAG 1.3.2 cumprido). Alternativa, se o engineer
  preferir zero divergência: manter o estado abaixo do título também em mobile.
- Alvos de toque: nada novo interativo. Link do título (se existir) já é texto de 17 px em linha de 23 px — fora de
  âmbito.

**Impressão** (`@media print`): o Conceito A imprime tal como aparece. Recomendado no módulo: `.skills li {
break-inside: avoid; }`. A Home não tem estilos de impressão dedicados além dos globais; o CV não muda (fora de âmbito).

## 10. Texto visível

| Chave                            | Intenção                                                          | Máx.     | Fonte                                                                     |
| -------------------------------- | ----------------------------------------------------------------- | -------- | ------------------------------------------------------------------------- |
| `learning.skillsLabel`           | Rótulo da lista e nome acessível. PT "Competências" / EN "Skills" | 24 car.  | Requisitos §10                                                            |
| `learning.skills.<id>` ×7        | Frases das competências                                           | ~80 car. | Requisitos §10                                                            |
| `learning.completed` (existente) | "Concluído" / "Completed" no estado do item concluído             | 14 car.  | Já existe nos dicionários; passa a ser usado neste bloco (D3, confirmado) |
| Data                             | `formatMonthYear(completedOn, …)` como hoje ("12/2026" em PT)     | —        | Existente                                                                 |

Separador " · " entre estado e data: igual ao usado em `Curso · fornecedor`.

## 11. Assets

| Asset   | Formato                                                                                                     | Destino                                      | Alt                    |
| ------- | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ---------------------- |
| Ícone ✓ | SVG inline, `viewBox="0 0 12 12"`, `stroke="currentColor"`, `stroke-width 1.8`, path `M2.5 6.2 5 8.6l4.5-5` | No componente (sem ficheiro)                 | Nenhum (`aria-hidden`) |
| Mockups | HTML + PNG                                                                                                  | `docs/design/learning-course-skills/assets/` | —                      |

## 12. Decisões (resolvidas)

- **D1 — Competências visíveis ou recolhidas.** ✅ **A: sempre visíveis** (Conceito A), aprovado pelo utilizador.
- **D2 — Marcador de cada competência.** ✅ **A: números mono lima `01…07`** (decorativos, não lidos), escolhido pelo
  utilizador.
- **D3 — Estado "✓ Concluído · data".** ✅ **A:** ícone + "Concluído" + data em todos os itens concluídos, com ou sem
  competências, reutilizando a chave existente `learning.completed` (sem texto novo).
- **D4 — Vários cursos concluídos com competências.** ✅ **A:** todos abertos. Rever (opção B, só o mais recente
  aberto) quando houver 3 ou mais.
- **D5 — Colunas da lista.** ✅ **A:** 2 colunas só em ≥ 1080 px; 1 coluna abaixo.

### Respostas do analista

- Q1 (nenhum curso em curso) e Q3 (limite de cursos concluídos): fora de âmbito por agora.
- Q2: a descrição da secção mantém-se inalterada.
- Q4: sim, o estado usa a chave existente `learning.completed`.
