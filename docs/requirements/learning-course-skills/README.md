# Requisitos — Learning: curso concluído com competências + novo curso em curso

> Estado: APPROVED (aprovado pelo utilizador em 2026-12-22) · Criado: 2026-12-22 · Atualizado: 2026-12-22 · Autor: requirements-analyst
> Design aprovado pelo utilizador: `docs/design/learning-course-skills/README.md` (competências sempre visíveis,
> numeradas `01…07`, estado "✓ Concluído · data" no item concluído). Textos das 7 competências (en/pt) aprovados como
> na secção 10. Todas as questões respondidas (secção 14).
>
> **Alteração 2026-12-22 (pedido do utilizador):** os temas da secção passam a ser exatamente as 11 tags do curso em
> curso — Node.js, TypeScript, OpenAI API, Function Calling, LangChain, RAG, Embeddings, Pinecone, ChromaDB, Hugging
> Face, Docker — substituindo "Claude Code", "Coding Agents", "LLMs" (e os "OpenAI"/"LangChain" antes propostos).
> Afeta: secção 1, 4, 5, FR-004, secção 9 e STEP-03.

## 1. Visão geral

**Objetivo.** Na secção Learning (`#learning`, "Currently learning" / "A estudar agora"):

1. marcar o curso **"AI Coder: Complete Claude Code & Coding Agents Course"** como concluído em dezembro de 2026 e
   corrigir o título (hoje diz "AI Code");
2. mostrar as **7 competências** obtidas nesse curso, no próprio item do curso (lista "Recently completed" /
   "Concluídos recentemente");
3. acrescentar o curso em curso **"Generative AI for NodeJs: OpenAI, LangChain - TypeScript"**, sem valor de progresso
   (barra indeterminada);
4. substituir os temas da secção pelas 11 tags do curso em curso (FR-004).

**Problema.** O curso concluído continua como "In progress", o título tem um erro, o modelo `courseSchema` não tem
campo de competências e o novo curso não aparece.

**Critérios de sucesso (verificáveis)**

- Em `/en` e `/pt`, a secção `#learning` mostra:
  - na coluna de cursos em curso, **apenas** "Generative AI for NodeJs: OpenAI, LangChain - TypeScript", com a barra
    indeterminada e o texto "In progress" / "Em curso";
  - o título "Recently completed" / "Concluídos recentemente" e, por baixo, "AI Coder: Complete Claude Code & Coding
    Agents Course" com a data "Dec 2026" (`/en`) / "12/2026" (`/pt`) e as 7 competências no idioma da página, pela
    ordem da tabela da secção 10;
  - os 11 chips de temas de FR-004, por essa ordem, e nenhum dos antigos ("Claude Code", "Coding Agents", "LLMs").
- O texto "AI Code:" deixa de aparecer em qualquer página.
- `npm run check` e `npm run test:e2e` (incluindo axe em desktop e mobile) passam.

## 3. Utilizadores e permissões

Visitante anónimo vê tudo. O autor edita no código (`src/data/profile.ts`, dicionários). Sem autenticação.

## 4. Âmbito

**Dentro**

- Campo **opcional** `skills` (lista de ids) por curso em `courseSchema`, com regras Zod (BR-001 a BR-004).
- Texto das competências nos dois dicionários, por id (BR-005), com verificação em tempo de compilação.
- `Learning` mostra as competências no item do curso concluído.
- Dados: título corrigido, estado `completed`, `completedOn: "12/2026"`, competências; novo curso; temas substituídos (11 tags).
- Estado "✓ Completed · data" / "✓ Concluído · data" em cada item concluído, reutilizando `learning.completed` (FR-001).
- CV: a secção "Currently learning" / "A estudar agora" lista só cursos em curso (FR-005, decisão Q1).
- Testes de schema, componente e e2e.

**Fora**

- Competências na secção Toolkit (`#stack`), no CV (`/[lang]/cv`), no JSON-LD (`knowsAbout`) e na paleta de comandos
  (decisão do utilizador: só no item do curso).
- Valor de `progress` para o novo curso (decisão: sem progresso).
- Mudar `learning.field`, `learning.description`, `learning.title`, `learning.aside` e `learning.started` (decisão Q2).
- `provider` e `url` dos cursos (decisão Q3: não indicar).
- Estado do cartão quando **não** há nenhum curso em curso (Q1 do design) e limite de cursos em "Concluídos
  recentemente" (Q3 do design) — nota para o futuro, ver secção 14; não bloqueia.
- Regra "um curso `completed` tem de ter `completedOn`" (útil, mas não pedida; pode ir para uma proposta).
- Decisões visuais (chips, lista, separadores, colunas) → `docs/design/learning-course-skills/README.md`.

### O que mais mostra cursos (verificado)

| Onde                        | O que usa                                                                    | Muda?                                                    |
| --------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------- |
| `Learning` (home)           | `learning.courses`, `learning.topics`                                        | Sim (este documento).                                    |
| `CvDocument` (`/[lang]/cv`) | títulos de **todos** os cursos, sob "Currently learning" / "A estudar agora" | Sim: só cursos `in-progress` (FR-005). Sem competências. |
| `Hero`                      | só `t.learning.field`                                                        | Não.                                                     |
| JSON-LD (`lib/jsonLd.ts`)   | `coreStack` (não usa cursos)                                                 | Não.                                                     |
| Paleta de comandos          | não usa cursos                                                               | Não.                                                     |

## 5. Fluxos

**Principal.** O visitante chega a `#learning` (scroll, menu ou paleta). Vê o cartão com a etiqueta "In progress" /
"Em curso", "Since 2026" / "Desde 2026", o campo "AI Engineering", a descrição, os 11 temas e o curso Generative AI com
barra indeterminada. Na parte "Recently completed" / "Concluídos recentemente" vê o curso AI Coder, a data e a lista
das 7 competências.

**Alternativos / erro**

| Caso                                              | Comportamento esperado                                                                                     |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Curso concluído sem `skills`                      | Item igual ao atual (título + data), sem lista vazia nem título de competências.                           |
| Curso `in-progress` com `skills` nos dados        | `next build` e testes falham (BR-002).                                                                     |
| Id de competência sem texto num dos dicionários   | `next build` / `typecheck` falham (BR-005).                                                                |
| Ids repetidos ou mais de 8 competências num curso | `next build` e testes falham (BR-003, BR-004).                                                             |
| Curso com `url`                                   | Título continua a ser link externo (comportamento atual de `CourseTitle`); competências não são links.     |
| Leitor de ecrã / teclado                          | Competências anunciadas como lista (`<ul>`), associada ao curso (FR-002). Não há elementos focáveis novos. |
| Mobile                                            | Todas as competências visíveis, sem scroll horizontal nem texto cortado (layout: ver design).              |
| `prefers-reduced-motion`                          | Sem animação nova; a barra indeterminada mantém o comportamento atual.                                     |
| Impressão                                         | Sem requisito novo (a home não tem estilos de impressão específicos).                                      |

## 6. Requisitos funcionais

**FR-001 — Estado e título do curso AI Coder**
Como recrutador, quero ver que o autor concluiu o curso AI Coder, para avaliar a formação recente.

- Dado `/en`, quando abro `#learning`, então "AI Coder: Complete Claude Code & Coding Agents Course" aparece na lista
  sob o título (`h4`) "Recently completed", com o estado "Completed · Dec 2026"; em `/pt`, sob "Concluídos
  recentemente", com "Concluído · 12/2026". "Completed"/"Concluído" vem de `t.learning.completed` (chave existente);
  o ✓ é decorativo (`aria-hidden`). Aplica-se a todos os itens concluídos, com ou sem competências; sem `completedOn`
  mostra só "Completed"/"Concluído" (sem " · ").
- Dado qualquer idioma, então esse curso **não** aparece na coluna de cursos em curso nem tem barra de progresso.
- Dado qualquer página do site, então o texto "AI Code:" não existe.

**FR-002 — Competências no item do curso concluído**
Como recrutador, quero ver as competências que o curso deu, para perceber o que o autor sabe fazer.

- Dado `/en`, quando vejo o item AI Coder, então vejo 7 competências com o texto EN da secção 10, pela ordem da tabela;
  em `/pt`, o texto PT.
- As competências estão num `<ul>` com 7 `<li>`, dentro do `<li>` do curso (o teste encontra-as com
  `within(itemDoCurso).getAllByRole("listitem")`).
- As competências estão sempre visíveis (sem expandir/colapsar). Por cima da lista há o rótulo visível "Skills" /
  "Competências" (`t.learning.skillsLabel`, num `<p>`, não um cabeçalho) e a lista tem esse nome acessível via
  `aria-labelledby` (WCAG 2.5.3).
- Cada competência tem um número `01…07` visível, decorativo e fora do texto do `<li>` (o `textContent` de cada item é
  só a frase; ver design).
- Dado um curso concluído sem `skills`, então não há `<ul>` de competências nem rótulo no item.

**FR-005 — CV só com cursos em curso**
Como recrutador, quero que o CV mostre em "A estudar agora" só o que está de facto em curso.

- Dado `/en/cv` e `/pt/cv`, então a secção "Currently learning" / "A estudar agora" mostra "AI Engineering: Generative
  AI for NodeJs: OpenAI, LangChain - TypeScript" e **não** contém "AI Coder" nem competências.
- Dado que não há cursos em curso, então a secção não é renderizada (evita "AI Engineering: " vazio).

**FR-003 — Novo curso em curso**
Como visitante, quero ver o que o autor está a estudar agora.

- Dado `/en` e `/pt`, então "Generative AI for NodeJs: OpenAI, LangChain - TypeScript" aparece na coluna de cursos em
  curso, com o rótulo "Course" / "Curso", sem `role="progressbar"` (barra indeterminada, `aria-hidden`) e com o texto
  "In progress" / "Em curso".
- É o único curso nessa coluna.

**FR-004 — Temas**

- Dado `/en` e `/pt`, então os chips são exatamente 11, por esta ordem: "Node.js", "TypeScript", "OpenAI API",
  "Function Calling", "LangChain", "RAG", "Embeddings", "Pinecone", "ChromaDB", "Hugging Face", "Docker" (nomes de
  tecnologia, iguais nos dois idiomas, ficam em `profile.ts`).
- "Claude Code", "Coding Agents" e "LLMs" deixam de aparecer como chips (o texto da descrição mantém-se — Q2).

## 7. Regras de negócio

- **BR-001** `skills` é **opcional** em cada curso: lista de ids `kebab-case` (`/^[a-z0-9-]+$/`). O texto não vive em
  `profile.ts`.
- **BR-002** Só cursos com `status: "completed"` podem ter `skills` (refine Zod no `courseSchema`). Um curso em curso
  mostra progresso, não competências.
- **BR-003** Ids únicos dentro do mesmo curso; lista com 1 a **8** itens (se existir, não pode ser vazia).
- **BR-004** A ordem de apresentação é a ordem do array em `profile.ts`.
- **BR-005** O texto está em `learning.skills.<skillId>` em `en.ts` e `pt.ts` (mapa plano, partilhável entre cursos).
  Uma verificação `Covers<CourseSkillId, Dictionary["learning"]["skills"]>` em `i18n/dictionaries/index.ts` faz falhar
  o build se faltar texto para algum id usado. Os ids são derivados dos dados `as const` (como `RoleId`).
- **BR-006** Os títulos dos cursos ficam no original em inglês, em `profile.ts`, iguais nos dois idiomas (prática atual).
- **BR-007** O id do curso existente mantém-se `"ai-code"` (não é visível, não gera URL, mudá-lo só cria ruído); o novo
  curso tem o id `"genai-nodejs"`.
- **BR-008** Datas: `completedOn` no formato `MM/YYYY` (`monthYear`), apresentadas com `formatMonthYear` (já usado).

## 8. Requisitos não funcionais

- **NFR-001 (a11y)** axe sem violações em `/en` e `/pt`, desktop e mobile; contraste AA com tokens existentes; um só
  `<h1>`; sem cabeçalhos novos (o rótulo das competências é um `<p>`, conforme o design).
- **NFR-002 (i18n)** Nenhum texto visível novo hard-coded: `skillsLabel` e `skills.*` nos dois dicionários;
  `dictionaries.test.ts` passa (paridade de chaves).
- **NFR-003 (desempenho)** `Learning` continua Server Component, sem `"use client"` nem JavaScript novo no cliente.
- **NFR-004 (SEO)** Sem rotas novas; sitemap e metadados inalterados.

## 9. Modelo de dados

`src/data/schema.ts` — `courseSchema` ganha:

```ts
skills: z.array(z.string().regex(/^[a-z0-9-]+$/))
  .min(1)
  .max(8)
  .optional();
// + refine: ids únicos; skills só quando status === "completed"
```

`src/data/profile.ts` — `learning`:

```ts
topics: ["Node.js", "TypeScript", "OpenAI API", "Function Calling", "LangChain", "RAG", "Embeddings",
         "Pinecone", "ChromaDB", "Hugging Face", "Docker"],
courses: [
  {
    id: "genai-nodejs",
    title: "Generative AI for NodeJs: OpenAI, LangChain - TypeScript",
    status: "in-progress",
  },
  {
    id: "ai-code",
    title: "AI Coder: Complete Claude Code & Coding Agents Course",
    status: "completed",
    completedOn: "12/2026",
    skills: ["agent-assisted-dev", "subagent-orchestration", "hooks-automation", "mcp-integration",
             "ai-code-review", "cloud-agents", "git-docker"],
  },
],
```

(A ordem do array de cursos não é relevante para o ecrã — o componente separa por estado.)

`src/data/profile.ts` exporta um tipo `CourseSkillId` derivado dos dados (cursos com `skills`).

Dicionários (`en.ts` e `pt.ts`), dentro de `learning`:

- `skillsLabel: string`
- `skills: { [skillId]: string }` — 7 entradas (secção 10).

A leitura de `l.skills[id]` no componente faz-se sem `as` sobre dados não validados: usar um type guard
(`Object.hasOwn`) ou tipar `Course["skills"]` com `CourseSkillId`; a verificação de BR-005 garante que o texto existe.

## 10. Texto visível (copy)

| Chave / id                      | en                                                                    | pt                                                                           |
| ------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `learning.skillsLabel`          | Skills                                                                | Competências                                                                 |
| `skills.agent-assisted-dev`     | AI agent-assisted development with Claude Code                        | Desenvolvimento assistido por agentes de IA com Claude Code                  |
| `skills.subagent-orchestration` | Subagent orchestration and parallel task execution                    | Orquestração de subagentes e execução de tarefas em paralelo                 |
| `skills.hooks-automation`       | Development workflow automation with hooks                            | Automação do fluxo de desenvolvimento com hooks                              |
| `skills.mcp-integration`        | Integrating external tools and data via MCP (Model Context Protocol)  | Integração de ferramentas e dados externos via MCP (Model Context Protocol)  |
| `skills.ai-code-review`         | AI-assisted code review across front-end, back-end and infrastructure | Revisão de código assistida por IA em front-end, back-end e infraestrutura ¹ |
| `skills.cloud-agents`           | Remote session management and running agents in the cloud             | Gestão de sessões remotas e execução de agentes na cloud ²                   |
| `skills.git-docker`             | Git and Docker workflows                                              | Fluxos de trabalho com Git e Docker                                          |

Títulos dos cursos e temas: iguais nos dois idiomas (secção 9).

Notas de revisão do PT (texto do utilizador mantido, exceto):

1. **Alterado** "frontend, backend" → "front-end, back-end": grafia já usada no site (`learning.description` em
   `pt.ts`: "do front-end para AI engineering"). Reverter se o utilizador preferir a forma sem hífen.
2. **Mantido** "na cloud": anglicismo corrente no meio tecnológico em Portugal (decisão Q4).

Ambas as notas foram aprovadas pelo utilizador. Chave reutilizada: `learning.completed` ("Completed" / "Concluído").

## 11. Plano de implementação

- **STEP-01 — Schema.** `src/data/schema.ts`: campo `skills` e refines (BR-001 a BR-003). Testes em
  `src/data/profile.test.ts`: aceita curso concluído com skills; aceita curso sem skills; rejeita skills em
  `in-progress`, lista vazia, 9 itens, id repetido, id com maiúsculas/espaços.
- **STEP-02 — Dicionários e verificação de ids.** `en.ts`/`pt.ts`: `learning.skillsLabel` e `learning.skills.*`
  (secção 10). `profile.ts`: exportar `CourseSkillId`. `i18n/dictionaries/index.ts`: `Covers<CourseSkillId, …>`.
  `dictionaries.test.ts` deve passar sem alterações.
- **STEP-03 — Dados.** `profile.ts`: título corrigido, `completed`, `completedOn: "12/2026"`, `skills`; novo curso
  `genai-nodejs`; `topics` substituído pelas 11 tags (FR-004). Atualizar `profile.test.ts` se necessário (temas únicos já testado).
- **STEP-04 — Componente.** `components/sections/Learning/Learning.tsx`: dentro do `<li>` de cada curso concluído,
  renderizar o estado "✓ Completed · data" (FR-001, `t.learning.completed`) e a lista de competências quando existir
  (FR-002); estilos em `Learning.module.css` conforme o design aprovado
  (`docs/design/learning-course-skills/README.md`: lista numerada `01…07`, rótulo `<p>`, `aria-labelledby`), só com
  tokens existentes.
  Testes em `Learning.test.tsx`:
  - curso concluído com skills → `<ul>` com nome "Skills" e os textos EN pela ordem;
  - curso concluído → mostra "Completed · Mar 2026" (e só "Completed" sem `completedOn`);
  - curso concluído sem skills → sem lista "Skills";
  - render com `pt` mostra os textos PT;
  - **corrigir** o teste "hides the completed list when there is nothing completed": hoje usa os dados reais e vai
    falhar; passar `courses` explícitos só com cursos em curso.
- **STEP-05 — E2E.** `e2e/site.spec.ts`: em `/en` e `/pt`, `#learning` contém o curso Generative AI, "Recently
  completed"/"Concluídos recentemente", o curso AI Coder com a data e as 7 competências; axe (já existente) passa em
  desktop e mobile.
- **STEP-06 — CV.** `CvDocument.tsx` lista sob "Currently learning" apenas os cursos `in-progress` e omite a secção se
  não houver nenhum (FR-005); atualizar `CvDocument.test.tsx` (mostra o curso em curso, não contém "AI Coder"). E2E do
  CV existente continua a passar.

Ordem: 01 → 02 → 03 → 04 → 05; 06 independente de 04/05. Cada passo deixa `npm run check` verde.

## 12. Estratégia de testes

| Nível      | O quê                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------ |
| Unitário   | `courseSchema` (STEP-01); paridade dos dicionários (existente); verificação de ids no typecheck. |
| Componente | `Learning.test.tsx` (STEP-04), por `getByRole`/`within`, sem classes CSS.                        |
| E2E + axe  | `site.spec.ts` (STEP-05), `/en` e `/pt`, desktop e mobile.                                       |

## 13. Riscos e dependências

- Design aprovado (`docs/design/learning-course-skills/README.md`); nenhuma dependência pendente.
- O teste "hides the completed list…" quebra com os dados novos (tratado no STEP-04).
- Data de conclusão: dezembro de 2026 é o mês atual (2026-12-22) — confirmado pelo utilizador.

## 14. Questões (todas resolvidas pelo utilizador em 2026-12-22)

- **Q1 — CV lista o curso concluído sob "A estudar agora".** ✔ Opção A: o CV mostra só cursos em curso, sem
  competências (FR-005, STEP-06).
- **Q2 — Texto descritivo da secção.** ✔ Manter `learning.description` como está.
- **Q3 — Plataforma e link dos cursos.** ✔ Não indicar `provider` nem `url`.
- **Q4 — "na cloud" vs "na nuvem".** ✔ Manter "na cloud". Textos en/pt da secção 10 aprovados como propostos.

### Notas para o futuro (fora de âmbito, não bloqueiam)

- **Sem cursos em curso** (Q1 do design): se todos os cursos estiverem concluídos, a etiqueta "In progress" / "Em
  curso" do cartão e a coluna de cursos em curso ficam sem sentido. Hoje há um curso em curso, por isso não se aplica;
  definir comportamento quando acontecer.
- **Limite de cursos em "Concluídos recentemente"** (Q3 do design): sem limite por agora (há um só curso concluído).
