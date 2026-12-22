# Requisitos — Projeto "Prosa" no portfólio + página de estudo de caso

> Estado: **RASCUNHO — com perguntas em aberto** (secção 15). Não iniciar desenvolvimento dos passos marcados com
> `[bloqueado: Qx]` antes de as perguntas estarem respondidas.
> Criado: 2026-12-12 · Autor: business-analyst-senior
>
> **Nota (2026-12-22):** o utilizador escolheu "só o cartão" (sem case study), estado "Em curso", sem link público e o
> ecrã de login como imagem. O cartão passa a ser especificado em `docs/requirements/portfolio-project-image/README.md`;
> este documento fica em suspenso como referência para um eventual case study futuro.

## 1. Visão geral

**Objetivo.** Mostrar o projeto pessoal "Prosa" na secção "Selected work / Projetos" da home, com imagem e tecnologias
usadas; ao clicar, o visitante abre uma página dedicada (`/en/work/prosa`, `/pt/work/prosa`) onde vê o projeto e
percebe como funciona.

**Problema resolvido.** Hoje a secção de trabalho só tem 3 cartões "em breve"/"em progresso" sem conteúdo real nem
imagens, e o mecanismo de estudo de caso só suporta texto. Recrutadores não conseguem ver trabalho concreto.

**Critérios de sucesso (verificáveis).**

- O cartão Prosa aparece na home nos dois idiomas, com imagem, estado, ano e tecnologias.
- A página do estudo de caso existe nos dois idiomas, está no sitemap, tem metadados próprios e passa axe (0 violações).
- O visitante consegue, sem sair do site, ver pelo menos: o que é o Prosa, o problema, o papel do Vital, as
  tecnologias, imagens do produto e como funciona (fluxo principal). `[conteúdo depende de Q1–Q6]`
- Nenhuma regressão: `npm run check` e `npm run test:e2e` passam.

## 2. Glossário

| Termo                   | Significado                                                                                                                         |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Projeto                 | Entrada em `projects` (`src/data/profile.ts`), mostrada como cartão na secção Work.                                                 |
| Cartão                  | Componente `ProjectCard`; tem 3 variantes: estudo de caso (link interno), externo (link novo separador), "em breve" (sem link).     |
| Estudo de caso          | Página `/[lang]/work/[slug]`, gerada só quando `caseStudy: true` **e** existe `work.caseStudies[slug]` em **todos** os dicionários. |
| Média                   | Imagem (captura de ecrã) ou vídeo do produto mostrado no cartão ou na página.                                                       |
| Imagem de capa          | Imagem principal do projeto, usada no cartão e no topo da página.                                                                   |
| Galeria                 | Conjunto ordenado de imagens com legenda na página do estudo de caso.                                                               |
| Texto alternativo (alt) | Descrição textual de uma imagem para leitores de ecrã, nos dois idiomas.                                                            |

## 3. Utilizadores e permissões

Site público e estático. Um único papel: **Visitante** (recrutador, cliente, colega), sem autenticação, pode ver tudo.
O **Autor** (Vital) edita conteúdo diretamente no código (`profile.ts`, dicionários, `public/`). Não há área de
administração.

## 4. Âmbito

**Incluído**

- Novo projeto `prosa` em `projects`, com tecnologias (tags), estado, ano, link externo opcional.
- Imagem de capa no cartão (só o Prosa a terá inicialmente; cartões sem imagem mantêm o visual atual).
- Extensão do modelo de estudo de caso: ficha do projeto (papel, período, plataformas, links), imagens com legenda e
  alt, secções de texto, e bloco "como funciona" (passos numerados com imagem). `[formato final depende de Q7]`
- Página `/en/work/prosa` e `/pt/work/prosa`, metadados, sitemap, imagem de partilha social.
- Testes unitários, de componente e e2e (incluindo axe) para tudo o que é novo.

**Fora de âmbito (salvo decisão contrária)**

- Demo interativa embebida (iframe) do Prosa `[ver Q7]`.
- Sistema de gestão de conteúdo (CMS) ou edição fora do código.
- Filtros/pesquisa de projetos, página de listagem `/work`.
- Analytics/medição de cliques (não existe hoje no site).
- Alterar o design visual global (é responsabilidade do `ui-designer-senior`).
- Conteúdo dos outros 3 projetos.

## 5. Fluxos

**Fluxo principal**

1. Visitante abre a home (`/en` ou `/pt`) e chega à secção Work (scroll, menu ou paleta de comandos).
2. Vê o cartão Prosa: imagem de capa, estado, ano, título, resumo, tecnologias e CTA "Read case study →".
3. Clica (ou Enter com teclado) → navega para `/{lang}/work/prosa`.
4. Na página vê: título, introdução, ficha do projeto, imagem de capa, secções, "como funciona", galeria, links.
5. Clica "← Back to all work" → volta para `/{lang}#work`.

**Alternativos**

- A1. Visitante chega diretamente pelo link partilhado / pesquisa → página abre com metadados e pré-visualização social próprios.
- A2. Visitante muda de idioma na página → vai para a mesma página no outro idioma `[ver IMP-002: hoje a página não tem Nav]`.
- A3. Visitante clica no link externo (demo/loja/repo) → abre num novo separador `[depende de Q5]`.
- A4. URL com slug inexistente (`/en/work/prozа`) → 404 localizado (comportamento atual).
- A5. Imagem falha a carregar → texto alt visível, layout não colapsa (dimensões reservadas).

## 6. Requisitos funcionais

### FR-001 — Projeto Prosa na secção Work

Como visitante, quero ver o Prosa na lista de projetos, para saber que existe e o que é.

- **Dado** a home em `/en` ou `/pt`, **quando** a secção Work é mostrada, **então** existe um cartão com o título e o
  resumo do Prosa no idioma da página, o estado (`Live` / `In progress` / `Coming soon`), o ano (se definido) e as
  tecnologias como chips, na posição definida em BR-001.
- **Dado** que o resumo ou o título do Prosa falta num dicionário, **quando** se corre o build, **então** o build falha
  (verificação existente `Covers<ProjectSlug, ...>`).
- **Dado** um leitor de ecrã, **quando** foca o cartão, **então** o nome acessível do link inclui o título do Prosa.

### FR-002 — Imagem de capa no cartão

Como visitante, quero ver uma imagem do Prosa no cartão, para perceber visualmente o produto antes de clicar.

- **Dado** que o projeto tem `cover` definido, **quando** o cartão é mostrado, **então** a imagem aparece com o alt do
  dicionário do idioma atual e com largura/altura reservadas (sem deslocamento de layout).
- **Dado** que um projeto **não** tem `cover`, **quando** o cartão é mostrado, **então** mantém o visual decorativo
  atual (número + linhas), sem alterações.
- **Dado** que a imagem não carrega, **então** o cartão mantém as dimensões e o link continua utilizável.
- **Dado** a home, **então** a imagem do cartão é carregada de forma diferida (não está acima da dobra) — BR-007.

### FR-003 — Navegar para o estudo de caso

Como visitante, quero clicar no cartão Prosa e abrir a página do projeto.

- **Dado** `caseStudy: true` e conteúdo em `en` e `pt`, **quando** clico no cartão, **então** navego para
  `/{lang}/work/prosa` no mesmo separador.
- **Dado** que o conteúdo do estudo de caso falta num dos idiomas, **quando** se corre o build/testes, **então** falha
  (BR-003) — nunca pode existir um cartão que leve a um 404.

### FR-004 — Cabeçalho e ficha do projeto na página

Como visitante, quero ver de imediato o que é o Prosa, o meu papel, quando e com que tecnologias foi feito.

- **Dado** `/{lang}/work/prosa`, **então** a página mostra: um único `<h1>` com o título; introdução; ficha com
  Papel, Período (formato `MMM YYYY – MMM YYYY` ou `– Presente`, via `formatMonthYear`), Plataformas, Estado,
  Tecnologias; e links externos quando definidos. `[campos finais dependem de Q3, Q4, Q5]`
- **Dado** que um campo opcional da ficha não está definido, **então** essa linha não aparece (sem rótulos vazios).

### FR-005 — Imagens e galeria

Como visitante, quero ver capturas do produto com legenda, para perceber a interface.

- **Dado** uma galeria com N imagens (1 ≤ N ≤ 12, BR-005), **então** aparecem por ordem, cada uma com alt e legenda
  no idioma da página.
- **Dado** uma imagem sem alt ou sem legenda num dos idiomas, **então** o build/teste falha.
- **Dado** um utilizador de teclado, **quando** a galeria permite ampliar uma imagem, **então** a ampliação abre em
  `<dialog>` nativo, fecha com Esc e devolve o foco ao elemento que a abriu. `[ampliação depende de Q8]`
- **Dado** capturas de ecrã de telemóvel e de desktop, **então** cada imagem mantém a sua proporção (sem cortes).

### FR-006 — "Como funciona"

Como visitante, quero perceber como o Prosa funciona passo a passo, sem ter de o instalar.

- **Dado** a página, **então** existe uma secção com `<h2>` "How it works" / "Como funciona" com 3 a 6 passos
  numerados (BR-006), cada um com título, texto curto (≤ 280 caracteres) e imagem opcional.
- **Dado** que o formato escolhido em Q7 inclui vídeo, **então** o vídeo não reproduz automaticamente com som, tem
  controlos, legendas/transcrição nos dois idiomas e respeita `prefers-reduced-motion` (sem autoplay). `[Q7]`

### FR-007 — Links externos

Como visitante, quero abrir a demo / loja / repositório do Prosa.

- **Dado** um link definido, **então** abre em novo separador com `rel="noreferrer"` e o nome acessível indica que
  abre externamente (ex.: "Visit project ↗").
- **Dado** que não há link público, **então** nenhum botão de link é mostrado. `[Q5]`

### FR-008 — Metadados, SEO e partilha

- **Dado** a página, **então** tem title, description (= resumo do projeto), canonical, hreflang `en`/`pt` e Open Graph
  via `pageMetadata()` (já existe).
- **Dado** a página, **então** `/sitemap.xml` contém `/en/work/prosa` e `/pt/work/prosa` (já automático).
- **Dado** a partilha numa rede social, **então** a pré-visualização mostra a capa do Prosa ou uma imagem OG gerada
  com o título do projeto (não a imagem genérica da home). `[IMP-004]`

### FR-009 — Voltar

- **Dado** a página, **quando** clico "← Back to all work", **então** vou para `/{lang}#work` (comportamento atual).

## 7. Regras de negócio

- **BR-001 — Ordem.** Os projetos aparecem pela ordem do array `projects`. O Prosa é o **primeiro** cartão
  (é o único com conteúdo real). Ex.: `[prosa, cross-platform, type-safe-web, testing-playbook]`. `[confirmar Q10]`
- **BR-002 — Slug.** Slug do projeto = `prosa` (regex existente `^[a-z0-9-]+$`). URL final: `/en/work/prosa`,
  `/pt/work/prosa`. O nome "Prosa" é nome próprio e não se traduz.
- **BR-003 — Integridade cartão ↔ página.** Um projeto com `caseStudy: true` tem de ter `work.caseStudies[slug]`
  em **todos** os idiomas; caso contrário o build/testes falham. (Hoje o tipo é `Partial`, logo um idioma em falta
  gera um cartão que leva a 404 — corrigir, ver IMP-001.)
- **BR-004 — Imagens.** Ficheiros em `public/work/prosa/`, nomes `kebab-case`, formatos `webp` ou `avif` (fallback
  `png` aceite), largura máxima 2400 px, peso máximo por ficheiro 400 KB. Cada imagem declara largura e altura
  intrínsecas. Sem dados pessoais reais visíveis nas capturas (BR-008).
- **BR-005 — Galeria.** Mínimo 1, máximo 12 imagens. Cada imagem tem `id` único, alt (≤ 150 caracteres) e legenda
  (≤ 200 caracteres) em `en` e `pt`.
- **BR-006 — Como funciona.** 3 a 6 passos; título ≤ 60 caracteres; texto ≤ 280 caracteres; ordem fixa.
- **BR-007 — Desempenho das imagens.** Na home, a capa do cartão é carregada de forma diferida. Na página do estudo de
  caso, só a imagem de capa é prioritária; as restantes são diferidas. Todas têm dimensões reservadas (CLS ≤ 0,1).
- **BR-008 — Privacidade.** Capturas de ecrã não podem mostrar nomes, emails, telefones ou dados de utilizadores reais
  nem segredos (chaves, tokens). Usar dados fictícios. Se o Prosa for de um cliente/empregador, só publicar com
  autorização. `[Q2]`
- **BR-009 — Datas.** Período no formato `MM/YYYY` (schema `monthYear`); `end` nulo = "Presente"; `end ≥ start`
  (mesma validação de `roleSchema`). `year` do cartão deriva do início ou é definido manualmente. `[Q4]`
- **BR-010 — Estado vs estudo de caso.** Um projeto com `status: "planned"` não pode ter `caseStudy: true`
  (validação Zod). Ex.: `{status:"planned", caseStudy:true}` → erro "planned project cannot have a case study".
- **BR-011 — Texto.** Todo o texto visível (incluindo alt, legendas, rótulos da ficha) vem dos dicionários `en.ts` e
  `pt.ts` (português europeu). Nomes de tecnologias não se traduzem.

## 8. Dados

Alterações propostas (o `dev-web-hybrid-senior` decide os nomes exatos; validação Zod em `src/data/schema.ts`).

**Project (`profile.ts`, neutro de idioma)**

| Campo                | Tipo                                                  | Obrig. | Regras                         |
| -------------------- | ----------------------------------------------------- | ------ | ------------------------------ |
| slug                 | string                                                | sim    | `prosa`; BR-002                |
| tags                 | string[]                                              | sim    | tecnologias, 1–10 itens `[Q3]` |
| year                 | string                                                | não    | `YYYY`                         |
| status               | `live`/`in-progress`/`planned`                        | sim    | BR-010 `[Q4]`                  |
| caseStudy            | boolean                                               | sim    | `true`                         |
| href                 | URL                                                   | não    | link principal `[Q5]`          |
| **cover** (novo)     | `{ src, width, height }`                              | não    | BR-004                         |
| **period** (novo)    | `{ start: MM/YYYY, end: MM/YYYY \| null }`            | não    | BR-009                         |
| **platforms** (novo) | (`web`/`ios`/`android`/…)[]                           | não    | `[Q3]`                         |
| **links** (novo)     | `{ kind: live/repo/appStore/playStore/video, url }[]` | não    | URLs válidas `[Q5]`            |
| **media** (novo)     | `{ id, src, width, height, kind: image/video }[]`     | não    | BR-005                         |

**Dicionário (`work.projects.prosa` e `work.caseStudies.prosa`, por idioma)**

| Campo                          | Obrig.              | Regras                                                                                     |
| ------------------------------ | ------------------- | ------------------------------------------------------------------------------------------ |
| projects.prosa.title / summary | sim                 | summary ≤ 160 caracteres (também é a meta description)                                     |
| caseStudies.prosa.intro        | sim                 | 1 parágrafo                                                                                |
| caseStudies.prosa.role         | não                 | texto curto `[Q2]`                                                                         |
| caseStudies.prosa.coverAlt     | sim se houver cover | ≤ 150 caracteres                                                                           |
| caseStudies.prosa.sections[]   | sim                 | `{ heading, body[] }` — sugestão: Problema, Solução, Arquitetura, Resultados/Aprendizagens |
| caseStudies.prosa.howItWorks[] | sim                 | BR-006                                                                                     |
| caseStudies.prosa.media[id]    | sim por média       | `{ alt, caption }`, BR-005                                                                 |
| work.labels (novos rótulos)    | sim                 | "Role", "Period", "Platforms", "How it works", "Gallery", … nos dois idiomas               |

Relação: as chaves de `media[id]` no dicionário têm de cobrir exatamente os `id` de `media` em `profile.ts`
(verificação de compilação/teste, como já é feito para `ProjectSlug`).

## 9. Erros e casos-limite

| Caso                                                    | Comportamento esperado                                                                       |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Conteúdo do estudo de caso falta num idioma             | Build/testes falham (BR-003).                                                                |
| Média sem alt/legenda num idioma                        | Build/testes falham.                                                                         |
| Ficheiro de imagem referenciado não existe em `public/` | Teste falha (verificar existência do ficheiro).                                              |
| Imagem acima de 400 KB                                  | Teste falha (BR-004).                                                                        |
| Imagem não carrega no browser                           | Alt visível, dimensões mantidas.                                                             |
| Projeto sem capa                                        | Cartão com visual atual.                                                                     |
| Slug inexistente                                        | 404 localizado (atual).                                                                      |
| JavaScript desativado                                   | Página e imagens visíveis (Server Components); só a ampliação da galeria deixa de funcionar. |
| Impressão da página                                     | Imagens de galeria visíveis em tamanho reduzido; navegação escondida `[baixa prioridade]`.   |

## 10. Integrações

Nenhuma integração nova. Imagens servidas pelo próprio site (`public/` + `next/image`). Vídeo: se escolhido em Q7,
alojamento próprio (`public/`, MP4/WebM ≤ 8 MB) ou YouTube/Vimeo em modo sem cookies — em falha mostra imagem de
capa + link. `[Q7]`

## 11. Requisitos não funcionais

- **Acessibilidade:** WCAG 2.2 AA; axe sem violações em desktop e mobile; um `<h1>`; secções em `<h2>`; alt em todas
  as imagens informativas, `alt=""` nas decorativas; navegação total por teclado; foco visível.
- **Desempenho:** LCP da página do estudo de caso ≤ 2,5 s em 4G simulado (Lighthouse mobile); CLS ≤ 0,1; peso total
  de imagens carregadas acima da dobra ≤ 500 KB.
- **SEO:** metadados e sitemap (FR-008); página gerada estaticamente (`generateStaticParams`).
- **Idiomas:** `en` e `pt` (europeu), paridade de chaves verificada por `dictionaries.test.ts`.
- **Plataformas:** browsers modernos desktop e mobile (os projetos Playwright existentes).
- **Movimento:** respeitar `prefers-reduced-motion`.

## 12. Pressupostos (a confirmar)

- A1. O Prosa é um projeto pessoal que pode ser mostrado publicamente. `[Q2]`
- A2. O Autor fornece as imagens (capturas) e os textos em inglês; o português europeu pode ser traduzido pelo agente e
  revisto pelo Autor. `[Q11]`
- A3. "Ver o projeto" = galeria de capturas + secção "como funciona" com passos ilustrados (sem demo embebida). `[Q7]`
- A4. O Prosa aparece em primeiro lugar e os 3 projetos atuais mantêm-se. `[Q10]`
- A5. Não é adicionado ao CV nem à paleta de comandos neste âmbito. `[Q12]`

## 13. Ordem de implementação

| Passo   | Título                                                                            | Inclui                                                         | Depende de       | Bloqueado por            | Paralelo    |
| ------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------- | ------------------------ | ----------- |
| STEP-01 | Endurecer o mecanismo de estudo de caso                                           | BR-003, BR-010, IMP-001                                        | —                | —                        | com STEP-02 |
| STEP-02 | Modelo de dados de média + capa no cartão (sem projeto novo)                      | FR-002, BR-004, BR-007                                         | —                | design do cartão         | com STEP-01 |
| STEP-03 | Página de estudo de caso v2 (ficha, galeria, como funciona) com conteúdo de teste | FR-004, FR-005, FR-006, FR-007, FR-009, BR-005, BR-006, BR-009 | STEP-01, STEP-02 | design da página, Q7, Q8 | —           |
| STEP-04 | Publicar o projeto Prosa (dados, textos, imagens)                                 | FR-001, FR-003, FR-008, BR-001, BR-002, BR-008, BR-011         | STEP-03          | Q1–Q6, Q10, Q11          | —           |
| STEP-05 | Imagem de partilha social por estudo de caso (opcional)                           | FR-008 (OG), IMP-004                                           | STEP-04          | aprovação IMP-004        | —           |

### STEP-01 — Endurecer o mecanismo de estudo de caso

- **Inclui:** BR-003 (falha se `caseStudy: true` sem conteúdo em todos os idiomas), BR-010.
- **Agentes:** dev-web-hybrid-senior.
- **O que tem de continuar a funcionar:** home nos dois idiomas, 3 cartões atuais ("em breve"), 404 de `/en/work/x`,
  sitemap, CV, paleta, menu mobile.
- **Como verificar:** testes unitários novos — `caseStudy:true` sem `pt` → erro; `planned + caseStudy` → erro;
  `npm run check` e `npm run test:e2e` verdes.
- **Riscos/rollback:** só validações; reverter o commit.

### STEP-02 — Capa no cartão

- **Inclui:** campo opcional `cover` + alt no dicionário; `ProjectCard` mostra imagem quando existe; `next/image`.
- **Agentes:** ui-designer-senior (visual do cartão com imagem), dev-web-hybrid-senior.
- **O que tem de continuar a funcionar:** cartões sem capa idênticos aos de hoje (snapshot visual/teste), 3 variantes
  do cartão, animações reveal, axe.
- **Como verificar:** teste de componente com e sem `cover` (alt correto, imagem ausente quando não há capa); nenhum
  projeto real usa capa ainda → home inalterada.
- **Riscos/rollback:** configuração de `next/image`; reverter o commit.

### STEP-03 — Página de estudo de caso v2

- **Inclui:** ficha, capa, secções, "como funciona", galeria (+ ampliação se Q8), links externos, Nav/idioma na página
  (se IMP-002 aprovado). Testado com dados fictícios em testes; nenhum projeto real com `caseStudy: true` ainda →
  nada visível em produção.
- **Agentes:** ui-designer-senior, dev-web-hybrid-senior.
- **O que tem de continuar a funcionar:** STEP-01/02, home, 404, sitemap sem entradas novas.
- **Como verificar:** testes de componente do `CaseStudy` (h1 único, h2 por secção, campos opcionais ausentes não
  aparecem, galeria por ordem com alt, dialog fecha com Esc e devolve foco); paridade de dicionários.
- **Riscos/rollback:** página ainda não alcançável; reverter.

### STEP-04 — Publicar o Prosa

- **Inclui:** entrada `prosa` em `projects` (primeira posição), textos `en`/`pt`, imagens otimizadas em
  `public/work/prosa/`.
- **Agentes:** dev-web-hybrid-senior (Autor fornece conteúdos e revê o português).
- **O que tem de continuar a funcionar:** os outros 3 cartões, numeração `01/02/…` dos cartões, home, CV, 404, axe.
- **Como verificar:** e2e novo: `/en` e `/pt` mostram o cartão Prosa → clique → página com h1 "Prosa", imagens
  com alt, voltar a `#work`; `/sitemap.xml` contém as 2 URLs; metadados (title, canonical, hreflang); axe desktop e
  mobile sem violações; Lighthouse mobile LCP ≤ 2,5 s; imagens ≤ 400 KB (teste).
- **Riscos/rollback:** conteúdo/privacidade nas capturas (BR-008); rollback = `caseStudy: false` ou remover entrada.

### STEP-05 — Imagem OG por estudo de caso

- **Inclui:** `opengraph-image` no segmento `work/[slug]` com título/capa.
- **Agentes:** dev-web-hybrid-senior.
- **O que tem de continuar a funcionar:** OG da home e testes e2e de OG existentes.
- **Como verificar:** e2e pede `/en/work/prosa/opengraph-image` → 200, `image/png`, 1200×630.
- **Riscos/rollback:** fontes/tamanho do bundle OG; remover o ficheiro.

## 14. Registo de decisões

| Data       | Pergunta                               | Resposta                                              |
| ---------- | -------------------------------------- | ----------------------------------------------------- |
| 2026-12-12 | Análise inicial do mecanismo existente | Documentado; perguntas Q1–Q12 enviadas ao utilizador. |

## 15. Perguntas em aberto

Ver relatório desta ronda (Q1–Q12): o que é o Prosa, problema, papel, stack, estado/datas, links, imagens, formato de
"ver o projeto", ampliação da galeria, autorização/privacidade, ordem, textos/tradução, CV/paleta.
