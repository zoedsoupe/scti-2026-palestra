---
theme: default
title: "RAG não é só um prompt: arquitetura de software pra IA robusta"
info: |
  ## RAG não é só um prompt
  Arquitetura de software pra IA robusta.
  SCTI / UENF, 2026. Zoey de Souza Pessanha (@zoedsoupe).
author: Zoey de Souza Pessanha
colorSchema: dark
highlighter: shiki
lineNumbers: false
drawings:
  enabled: true
transition: slide-left
mdc: true
fonts:
  sans: 'Inter'
  serif: 'Inter'
  mono: 'JetBrains Mono'
  local: 'Space Grotesk'
  provider: google
  fallbacks: true
addons: []
download: true
favicon: ''
record: dev
selectable: true
defaults:
  layout: default
---

<style>
.autocomplete-list {
  display: none !important;
}

:global(#slidev-goto-dialog) {
  display: none !important;
}

.slidev-drawer {
  display: none !important;
}
</style>

# RAG não é só um prompt

### arquitetura de software pra IA robusta

<div class="muted" style="margin-top:2.5em">

**Zoey de Souza Pessanha** - `@zoedsoupe`

SCTI - UENF - 2026

</div>

<!--
Esperar a sala silenciar. Dizer o título devagar, separado do subtítulo. Avisar: 1 hora de conteúdo, perguntas ficam pro Q&A no final. Slides em pt-BR, código em inglês. Tempo: ~30 s.
-->

---
layout: statement
---

# "Conversei com meus documentos."

<div class="muted" style="margin-top:1em">

Poucas linhas. Um fim de semana. Tudo funcionando.

</div>

<!--
O hook. Quase todo mundo já viu essa demo: alguém cola 3 PDFs num script e chama de "assistente inteligente". Parece fácil, parece resolvido. Deixar o slide no ar uns 10 segundos antes de continuar. Tempo: ~1 min 30 s.
-->

---
layout: two-cols
---

# Quem fala com vocês

<v-clicks>

- engenheira de software **Elixir** sênior (fintech: Nubank, Cumbuca, Infinite Pay)
- mantenedora de **código aberto** (bibliotecas Elixir, Supabase)
- co-host do **Elixir em Foco**, o 1º podcast de Elixir do Brasil
- na Dashbit, cuidei do **tidewave.ai**
- construí **duas RAGs em produção**:
  - **JIM**, o assistente financeiro da Infinite Pay
  - **new-gen.ai**, base de conhecimento + RAG + eval

</v-clicks>

::right::

<div style="display:flex; justify-content:center; padding-top:1.5em">

<img src="/zoey.jpg" style="height:19em; border-radius:12px; box-shadow:0 0 0 2px #BD93F9, 0 0 12px rgba(255,121,198,0.12)" />

</div>

<!--
Apresentação curta, não é CV. A linha que importa é "duas RAGs em produção": é delas que sai o resto da palestra. Dashbit fica em linha separada de propósito, porque lá não tinha RAG. Tempo: ~1 min 30 s.
-->

---
layout: statement
---

# O que esta palestra **é** (e o que **não é**)

<div style="margin-top:2em; font-size:1.1em">

<v-clicks>

- <span class="muted">não é</span> tutorial de linguagem nem de framework
- <span class="muted">não é</span> demo de "fale com seus documentos"
- <span class="muted">é</span> a história de **duas RAGs reais**: decisões, trade-offs, desafios
- <span class="muted">é</span> sobre **sistemas distribuídos** que por acaso têm um LLM dentro
- <span class="muted">é</span> sobre o padrão que apareceu nas duas, e que vale pra **qualquer stack**
- <span class="muted">é</span> um marketing disfarçado da linguagem Elixir

</v-clicks>

</div>

<!--
Calibrar expectativa. A plateia é de graduação: tirar a pressão de "preciso saber Python/Elixir". O compromisso: tudo que eu contar aqui aconteceu em sistema rodando de verdade. Tempo: ~1 min.
-->

---

# Atos

<v-clicks>

1. o que é RAG (o suficiente pra entender o resto)
2. **JIM**: 100 mil usuários por dia na Infinite Pay
3. **new-gen**: uma fábrica de bases de conhecimento
4. o padrão em comum
5. conclusões

</v-clicks>

<!--
Mostrar a estrutura: dois sistemas, um padrão. Reforçar que perguntas ficam pro final. Tempo: ~30 s.
-->

---
layout: section
---

# ATO 1

## O que é RAG

<div class="muted" style="margin-top:1em">o suficiente pra entender o resto</div>

<!--
Transição: agora começa o conteúdo. Tempo: ~30 s.
-->

---
layout: statement
---

# **RAG** == dar **contexto real** ao modelo via **consulta**.

<div class="muted" style="margin-top:1em">
Retrieval-Augemented Generation: Geração Aumentada via Recuperação
</div>

---

# O problema

<v-clicks>

- LLMs **não conhecem** as suas coisas: seus documentos, sua wiki
- LLMs **inventam**: "alucinação" é o nome bonito pra mentira plausível
- LLMs **ficam desatualizados**: o corte de treino é fixo

</v-clicks>

<!--
Definir o problema antes da solução. Um exemplo curto de cada ponto: pergunta sobre o regulamento interno de uma empresa, modelo inventando um CNPJ, modelo que não sabe quem ganhou o último campeonato. Tempo: ~3 min.
-->

---

# RAG em uma imagem

<div class="diag">
<svg viewBox="0 0 920 240" role="img" aria-label="Fluxo RAG: preparação off-line e resposta on-line">
  <defs>
    <marker id="d1-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#9393A8"/>
    </marker>
    <marker id="d1-arrp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#BD93F9"/>
    </marker>
  </defs>

  <text class="dg-lane" x="24" y="20">preparar - off-line</text>

  <rect class="dg-node" x="24" y="34" width="140" height="56" rx="12"/>
  <text class="dg-title" x="94" y="60">documentos</text>
  <text class="dg-sub" x="94" y="76">pdf - wiki - tickets</text>

  <line class="dg-edge" x1="164" y1="62" x2="220" y2="62" marker-end="url(#d1-arr)"/>
  <text class="dg-edge-label" x="192" y="50">chunking</text>

  <rect class="dg-node dg-green" x="224" y="34" width="140" height="56" rx="12"/>
  <text class="dg-title" x="294" y="60">chunks</text>
  <text class="dg-sub" x="294" y="76">pedaços de texto</text>

  <line class="dg-edge" x1="364" y1="62" x2="420" y2="62" marker-end="url(#d1-arr)"/>
  <text class="dg-edge-label" x="392" y="50">embedding</text>

  <rect class="dg-node dg-purple" x="424" y="34" width="150" height="56" rx="12"/>
  <text class="dg-title" x="499" y="60">embeddings</text>
  <text class="dg-sub" x="499" y="76">vetores</text>

  <line class="dg-edge dg-optional" x1="574" y1="62" x2="632" y2="62" marker-end="url(#d1-arr)"/>

  <rect class="dg-node dg-purple dg-optional" x="640" y="34" width="180" height="56" rx="12"/>
  <text class="dg-title" x="730" y="60">banco vetorial</text>
  <text class="dg-sub" x="730" y="76">opcional</text>

  <text class="dg-lane" x="24" y="146">responder - on-line - a cada pergunta</text>

  <rect class="dg-node" x="24" y="158" width="140" height="56" rx="12"/>
  <text class="dg-title" x="94" y="184">pergunta</text>
  <text class="dg-sub" x="94" y="200">do usuário</text>

  <line class="dg-edge" x1="164" y1="186" x2="220" y2="186" marker-end="url(#d1-arr)"/>
  <text class="dg-edge-label" x="192" y="174">embedding</text>

  <rect class="dg-node dg-green" x="224" y="158" width="160" height="56" rx="12"/>
  <text class="dg-title" x="304" y="184">busca vetorial</text>
  <text class="dg-sub" x="304" y="200">top-k chunks</text>

  <line class="dg-edge" x1="384" y1="186" x2="440" y2="186" marker-end="url(#d1-arr)"/>
  <text class="dg-edge-label" x="412" y="174">contexto</text>

  <rect class="dg-node dg-pink" x="444" y="158" width="120" height="56" rx="12"/>
  <text class="dg-title" x="504" y="184">LLM</text>
  <text class="dg-sub" x="504" y="200">prompt + chunks</text>

  <line class="dg-edge" x1="564" y1="186" x2="620" y2="186" marker-end="url(#d1-arr)"/>

  <rect class="dg-node" x="624" y="158" width="140" height="56" rx="12"/>
  <text class="dg-title" x="694" y="184">resposta</text>
  <text class="dg-sub" x="694" y="200">com contexto real</text>

  <path class="dg-edge dg-optional" d="M 730 92 C 700 150, 340 120, 304 154" stroke="#BD93F9" marker-end="url(#d1-arrp)"/>
  <text class="dg-edge-label" x="540" y="118" fill="#BD93F9">chunks parecidos</text>
</svg>
</div>

<!--
Andar devagar pelos dois fluxos. Off-line: pega texto, quebra em pedaços, vira vetor, guarda. On-line: pergunta vira vetor, busca os pedaços parecidos, monta o prompt com eles, chama o modelo. Aqui saem de bandeja três palavras do glossário: chunk (o pedaço de texto, unidade da busca), embedding (vetor que representa significado: textos parecidos viram vetores próximos) e LLM. Nomear as três em um fôlego cada, sem slide próprio. Provider, MCP e BEAM ficam pra quando aparecerem (JIM e Ato 4). Tempo: ~4 min.
-->

---

# A versão ingênua

<div class="muted">pseudocódigo, qualquer linguagem</div>

```python {all|1-3|5-7|9-12|all}
docs   = load_pdfs("./docs")
chunks = [c for d in docs for c in split(d, 500)]
index  = vector_store(embed(chunks))

def answer(question):
    hits   = index.search(embed(question), k=4)
    prompt = build_prompt(question, hits)
    return llm(prompt)

# pronto, "fala com seus documentos"
print(answer("qual a política de férias?"))
```

<!--
O caminho feliz cabe numa tela. É exatamente isso que todo tutorial mostra. A pergunta que fica no ar: se é só isso, por que existe essa palestra? Tempo: ~4 min.
-->

---
layout: fact
---

# Parece resolvido.

<div class="muted" style="margin-top:1em">É aqui que quase todo mundo para.</div>

<!--
Slide curto. Pausa proposital antes de virar. Tempo: ~1 min.
-->

---

# O que ninguém te conta

<v-clicks>

- a consulta traz o chunk errado, e o modelo responde **com confiança**
- o chunking corta o contexto no meio da frase que importava
- o modelo inventa **mesmo com** o contexto garantido
- provedor do LLM cai, demora

</v-clicks>

<v-click>

<div style="margin-top:1.5em">

> cada um desses eu vi acontecer. os próximos dois atos são sobre como duas RAGs reais lidaram com eles.

</div>

</v-click>

<!--
Um item por vez. Sem estatística inventada: cada bullet ganha 15 segundos de "onde isso apareceu". Recuperação errada e alucinação voltam no ato da new-gen; provider e custo voltam no JIM e no padrão. Tempo: ~3 min.
-->

---
layout: statement
---

# 5 PDFs ≠ 50 mil documentos

<div class="muted" style="margin-top:1em">usuários reais, casos de borda.</div>

<!--
O golpe antes de entrar nos sistemas. Deixar no ar. Tempo: ~1 min.
-->

---
layout: section
---

# ATO 2

## JIM: o assistente financeiro da Infinite Pay

<div class="muted" style="margin-top:1em">Elixir/BEAM/Embeddings locais</div>

<!--
Primeiro sistema. Contexto em uma frase antes do próximo slide: o JIM é o assistente financeiro dentro do app da Infinite Pay, falando direto com o usuário final. Tempo: ~30 s.
-->

---

# O cenário

<v-clicks>

- cliente abre o app da Infinite Pay e pergunta, o JIM responde
- "como faço uma transferência?", "como vendo mais?"
- cliente pede pra realizar operações financeiras, PIX
- **100 mil+ usuários por dia**
- o time **specialist**: um app backend Elixir falando direto com o app mobile
- a app consistia em:
  - construção da RAG (documentação oficial interna da empresa + aprendizado)
  - ser **intermediário** de todas as funcionalidades dos outros setores via MCP (PIX, Empréstimo)
  - orquestração de múltiplas LLMs

</v-clicks>

<v-click>

<div style="margin-top:1.2em" class="muted">

MCP (Model Context Protocol): o contrato pelo qual um setor da empresa expunha uma funcionalidade como "ferramenta" que a IA (JIM) podia chamar.

</div>

</v-click>

<!--
Situar sem entrar em detalhe interno: usuário final de verdade, volume de verdade. O JIM ajudava o lojista a fazer transações, melhorar as vendas, pensar o negócio. E o specialist não era "o time do chatbot": era a camada Elixir entre o app e todo o resto - os outros times expunham as features por MCP, e o specialist orquestrava isso com a RAG e os modelos. Explicar MCP em uma frase pra quem nunca ouviu, sem jargão de spec. Tempo: ~4 min.
-->

---

# O diferencial: Embedding local, não como serviço

<v-clicks>

- vetorizar = rodar um modelo de embedding sobre cada chunk
- o caminho comum: mandar o texto pra uma API externa e pagar por token
- o que a gente fez: rodar um modelo localmente graças à **BEAM**
- nenhuma chamada externa na ingestão nem vetorização
- texto interno não sai da infraestrutura

</v-clicks>

<v-click>

<div style="margin-top:1.5em" class="muted">

De quebra economizava milhares de dólares por mês!

</div>

</v-click>


<!--
Explicar Bumblebee em uma frase: modelos de ML rodando como código Elixir, sem serviço separado. O argumento principal é dependência: cada API externa na pipeline é um ponto de falha, um custo variável e um lugar pra onde seus dados vazam. A economia é nota de rodapé, não o tema. Fechar com o bônus: re-vetorizar a base inteira custava nada, então experimentar chunking virou barato - experimento grátis = mais experimentos, e foi assim que o chunking ficou bom. Tempo: ~5 min.
-->

---
layout: section
---

# ATO 3

## new-gen.ai: bases de conhecimento sob demanda

<div class="muted" style="margin-top:1em">o problema não é responder. é construir a base de conhecimento da RAG.</div>

<!--
Segundo sistema, mais recente. A virada de problema: no JIM a base já existia (Confluence); aqui a base precisa nascer. Tempo: ~30 s.
-->

---

# O cenário

<v-clicks>

- produto: white-label de loja virtual com total integração com LLMs
- necessidade: base de conhecimento + RAG sob demanda para clientes
- cada cliente novo = uma base de fontes nova, **escrita do zero**
- uma etapa **antes** da RAG
- a pergunta muda. não é mas "como responder bem?"
- é **"como construir o conhecimento?"**

</v-clicks>

<v-click>

<div style="margin-top:1.5em">

resposta: um ciclo de 3 fases, com gente no meio de propósito.

</div>

</v-click>

<!--
Bootstrap é o problema escondido de quem vende RAG como produto: o cliente chega sem base, e a qualidade da RAG é a qualidade da base. Tempo: ~3 min.
-->

---

# O ciclo de 3 fases

<div class="diag">
<svg viewBox="0 0 460 360" role="img" aria-label="Loop de 3 fases: proposer, writer, reviewer, com aprovação humana">
  <defs>
    <marker id="d2-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#9393A8"/>
    </marker>
    <marker id="d2-back" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#BD93F9"/>
    </marker>
  </defs>

  <rect class="dg-node dg-cyan" x="140" y="10" width="220" height="44" rx="12"/>
  <text class="dg-title" x="250" y="29">fontes</text>
  <text class="dg-sub" x="250" y="43">pdf - markdown - links</text>

  <line class="dg-edge" x1="250" y1="54" x2="250" y2="64" marker-end="url(#d2-arr)"/>

  <rect class="dg-node dg-pink" x="140" y="68" width="220" height="44" rx="12"/>
  <text class="dg-title" x="250" y="87">proposer</text>
  <text class="dg-sub" x="250" y="101">propõe seções e documentos</text>

  <line class="dg-edge" x1="250" y1="112" x2="250" y2="122" marker-end="url(#d2-arr)"/>

  <rect class="dg-node dg-pink" x="140" y="126" width="220" height="44" rx="12"/>
  <text class="dg-title" x="250" y="145">writer</text>
  <text class="dg-sub" x="250" y="159">escreve o conteúdo + cita fontes</text>

  <line class="dg-edge" x1="250" y1="170" x2="250" y2="180" marker-end="url(#d2-arr)"/>

  <rect class="dg-node dg-pink" x="140" y="184" width="220" height="44" rx="12"/>
  <text class="dg-title" x="250" y="203">reviewer</text>
  <text class="dg-sub" x="250" y="217">confere conteúdo + fontes</text>

  <line class="dg-edge" x1="250" y1="228" x2="250" y2="238" marker-end="url(#d2-arr)"/>

  <rect class="dg-node dg-cyan" x="140" y="242" width="220" height="44" rx="12"/>
  <text class="dg-title" x="250" y="261">aprovação humana</text>
  <text class="dg-sub" x="250" y="275">aprova ou pede reescrita</text>

  <line class="dg-edge" x1="250" y1="286" x2="250" y2="296" marker-end="url(#d2-arr)"/>

  <rect class="dg-node dg-purple" x="140" y="300" width="220" height="44" rx="12"/>
  <text class="dg-title" x="250" y="319">base da RAG</text>
  <text class="dg-sub" x="250" y="333">só o aprovado entra</text>

  <path class="dg-back" d="M 140 206 C 60 206, 60 148, 136 148" marker-end="url(#d2-back)"/>
  <text class="dg-back-label" x="70" y="180" text-anchor="end">retrabalho</text>
</svg>
</div>

<div class="muted" style="margin-top:0.8em">

<span class="pink">rosa</span> = agente LLM / <span class="cyan">azul</span> = humano

</div>

<!--
O slide central do ato. Andar fase por fase. Fontes: pdf, markdown, links - sobem pela mão de alguém, nada entra sozinho. Proposer: propõe os nomes das seções e documentos da base. Writer: preenche essas seções e cria as lineage edges. Reviewer: revisa o conteúdo contra a fonte. A seta de volta importa: erro não derruba o documento inteiro. Nos bullets: o validador determinístico entre writer e reviewer (guarda esse formato, ele volta no Ato 4), regeneração por chunk, e a aprovação humana no final. Cravar: humano no loop não é falta de automação, é como você compra confiança enquanto o sistema amadurece. Tempo: ~6 min.
-->

---

# Cada afirmação carrega a origem

Técnica **lineage edges**

O *writer* não só escreve: cada fato ganha uma **aresta** apontando pro chunk fonte

Exemplo ilustrativo: um chunk gerado e suas arestas de similaridades

```text
"O prazo de reembolso é de 30 dias."
   └── edge -> faq.pdf, seção 2.3

"Reembolsos exigem nota fiscal."
   └── edge -> politica-interna.md, linha 88
```

<!--
Lineage edge é o conceito-chave: proveniência como estrutura de dados, não como boa intenção. Alucinação vira um problema verificável, porque cada afirmação tem um link que dá pra checar. Tempo: ~4 min.
-->

---

# O reviewer: um agente e um algoritmo

<v-clicks>

- um **algoritmo** valida cada lineage edge: o link é verídico? faz sentido? (**determinístico**)
- um **agente** questiona o conteúdo gerado (LLM, efeito)
- falhou: aquele **chunk** volta pra regeneração, ou é descartado
- o erro custa um pedaço, não o documento inteiro

</v-clicks>

<v-click>

<div style="margin-top:1.5em">

note o formato: **LLM -> código determinístico -> LLM**

</div>

</v-click>

<!--
O formato importa mais que as peças: entre duas chamadas de modelo existe código que você consegue testar, rodar mil vezes, confiar. Esse formato volta nomeado no Ato 4. Tempo: ~4 min.
-->

---
layout: section
---

# ATO 4

## O padrão que apareceu nas duas

<!--
Agora a gente nomeia o que viu. Nada aqui é específico de Elixir, de RAG ou de IA. Tempo: ~30 s.
-->

---

# Functional Core, Imperative Shell

<v-clicks>

- **núcleo puro**: chunking, montagem de prompt, validador de arestas
  - mesma entrada, mesma saída, ex: `soma(2, 2) == 4`
  - determinístico, não depende de rede, sem mock, sem LLM
- **casca**: chamadas de LLM, banco de dados, HTTP, arquivos
  - efeitos que mutáveis, mesma entrada, saídas diferentes
  - podem, e vão, dar erro
  - nas bordas da aplicação, onde o mundo bagunçado mora

</v-clicks>

<!--
O nome é de Gary Bernhardt, ideia antiga e estável, não é hype de IA. O validador de lineage edges é o exemplo que a plateia já conhece: puro, entre duas chamadas de LLM. Tempo: ~4 min.
-->

---

# O mesmo formato, uma escala acima

<v-clicks>

- no **código**: núcleo puro, efeitos/comunicação na borda
- no **sistema**: a mesma ideia entre serviços
  - ingestão de documentos separada da API: reindexar não derruba o atendimento
  - **MCP** como contrato: dentro da fronteira, cada time faz o que quiser

</v-clicks>

<v-click>

<div style="margin-top:1.5em">

fronteira boa = falha localizada. em sistema distribuído, esse é o segredo.

</div>

</v-click>

<!--
O slide que sobe o padrão de nível. MCP entre times e regeneração por chunk a plateia já viu; a separação ingestão/API é nova, explicar em uma frase (reindexar não pode derrubar o atendimento). O argumento: núcleo puro/casca não é truque de código limpo, é o mesmo instinto que separa serviços, define contratos e limita o raio da explosão. Tempo: ~5 min.
-->

---

# A casca existe pra falhar

<v-clicks>

- o provedor **vai** dar 429, 500, timeout. regra, não exceção
- e não é só o LLM: no JIM, cada feature via MCP era um serviço de outro time que podia cair
- **retry** com backoff/**timeout** sempre/**fallback** quando der
- falha vira **dado** pra tratar, não exceção voando pela stack

</v-clicks>

<v-click>

<div style="margin-top:1.5em" class="muted">

na BEAM, supervisão torna isso natural. em qualquer stack, o princípio é o mesmo.

</div>

</v-click>

<!--
Operação condensada. O ponto não é a lista, é o lugar: tudo isso mora na casca, porque é na casca que o mundo falha. O núcleo continua puro e simples. Tempo: ~4 min.
-->

---
layout: section
---

# ATO 5

## O que fica

<!--
Fechamento. Tempo: ~30 s.
-->

---
layout: statement
---

# A única coisa pra lembrar

<div style="margin-top:1.5em; font-size:1.1em">

RAG **não é um prompt**. É um **sistema**.

O que faz sobreviver à produção é **arquitetura**: núcleo puro, casca de efeitos.

E isso vale pra qualquer linguagem.

</div>

<!--
O takeaway. Devagar, com pausa entre as três linhas. Se a plateia levar uma coisa só, é essa. Tempo: ~2 min.
-->

---
layout: end
---

# Obrigada

<div style="display:flex; align-items:center; justify-content:center; gap:3em; margin-top:2em">

<div style="font-size:1.2em; text-align:left">

em todo lugar: <strong class="cyan">@zoedsoupe</strong>

<div class="muted" style="font-size:0.8em; margin-top:0.5em">zoedsoupe.zeetech.io - slides + referências</div>

</div>

<img src="/qr-zoey.svg" style="width:8.5em; border-radius:6px" />

</div>

<div style="margin-top:1.5em; font-size:1.5em">

**Perguntas?**

</div>

<!--
Antes de abrir: avisar que os slides ficam disponíveis e citar 3 ponteiros pra quem quiser ir além ("Boundaries" do Gary Bernhardt, Eugene Yan e Hamel Husain pra evals, Bumblebee/Nx pra ML no BEAM). Q&A. Se ninguém perguntar nos primeiros 20 segundos, jogar a isca: "quem aqui já viu um chatbot responder besteira com confiança total?" Quase todo mundo levanta a mão, e dá pra puxar daí pro reviewer e pras lineage edges.
-->
