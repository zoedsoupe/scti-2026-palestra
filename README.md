# RAG não é só um prompt: arquitetura de software pra IA robusta

Palestra da **SCTI / UENF, 2026**, por Zoey de Souza Pessanha ([@zoedsoupe](https://zoedsoupe.zeetech.io)). Deck em Slidev, slides em pt-BR, código em inglês.

A tese: RAG não é um prompt, é um sistema. O que faz sobreviver à produção é arquitetura — núcleo puro, casca de efeitos. Tudo que é contado aqui aconteceu em dois sistemas reais:

- **JIM**, o assistente financeiro dentro do app da Infinite Pay (100 mil+ usuários por dia). Backend Elixir/BEAM, embeddings locais via Bumblebee (nenhuma API externa de embedding, texto interno não sai da infra), e orquestração das features dos outros times expostas via MCP.
- **new-gen.ai**, plataforma de base de conhecimento + RAG + eval. Aqui o problema vem um passo antes de responder: a base precisa nascer do zero. Um ciclo de 3 fases (proposer, writer, reviewer) com aprovação humana, onde cada afirmação gerada carrega uma **lineage edge** apontando pro chunk fonte, conferida por um validador determinístico entre duas chamadas de LLM.

Os atos: (1) o que é RAG, o suficiente pra entender o resto; (2) JIM; (3) new-gen; (4) o padrão em comum, **Functional Core, Imperative Shell**, no código e no sistema; (5) o que fica.

## Minicurso

A sequela prática é o **Slimes**: protocolos, parsers e funções puras na prática. Uma arena de colônias onde cada participante escreve um cliente pra um servidor WebSocket em Elixir. Mesma tese FCIS, mais parse-don't-validate e semântica de RPC (refs, acks, retry, idempotência). Repositório: [scti-2026-slimes](https://github.com/zoedsoupe/scti-2026-slimes).

## Rodar

```bash
npm install
npm run dev
```

Abre em http://localhost:3030. `o` pra visão geral, `d` pra dark, `p` pro modo apresentador. O modo apresentador também fica em http://localhost:3030/presenter (notas, próximo slide, timer).

## Exportar pra PDF

`playwright-chromium` já tá declarado como dep (o `slidev export` precisa dele).

```bash
npm run export        # ou: npm run export:pdf
```

Gera `slides-export.pdf`.

## Arquivos

- `slides.md` — conteúdo do deck (pt-BR), todos os atos, notas de apresentação, diagramas SVG inline, blocos de código.
- `style.css` — paleta nyxvamp "veil" via variáveis CSS, aplicada nas vars do tema do Slidev.
- `setup/shiki.ts` — carrega o tema TextMate nyxvamp-veil pros blocos de código.
- `setup/shiki/nyxvamp-veil.tmTheme.json` — vindo de [nyxvamp-theme/vscode](https://github.com/nyxvamp-theme/vscode), comentários JSONC removidos.
- `public/` — foto e QR code do slide final.

## Tema de código

Os blocos usam **nyxvamp-veil** (o tema de VS Code da palestrante) como tema do Shiki. Pra trocar por um embutido, edita `setup/shiki.ts` e coloca `'catppuccin-mocha'` ou `'dracula'`.

## Fontes

Corpo **Inter**, títulos **Space Grotesk**, mono **JetBrains Mono**. Carregadas automaticamente pelo `fonts:` no headmatter do `slides.md`.

## Notas

- Ritmo alvo: ~100 min de conteúdo + ~20 min de Q&A, num slot de 2h. Sem intervalo, sem demo ao vivo.
- Diagramas são SVG inline. Rótulos em pt-BR.
