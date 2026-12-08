---
name: JB Soluções
description: Quadro de Status — um painel split-flap vivo na paleta oficial da JB.
colors:
  jb-blue: "#004AAD"
  jb-sky: "#17A1FE"
  black: "#000000"
  white: "#FFFFFF"
  ground: "#040507"
  cell: "#0E1117"
  cell-top: "#12161E"
  rule: "#1C222C"
  ink: "#FFFFFF"
  ink-2: "#B9C3D1"
  ink-3: "#8A95A6"
  ice: "#DBE8FB"
  blue-cell: "#003F94"
  blue-cell-top: "#0A47A0"
  blue-rule: "#2A68C0"
  blue-ink-2: "#D3E5FF"
  paper: "#FFFFFF"
  paper-ink: "#000000"
  paper-ink-2: "#3B4352"
  paper-rule: "#DFE4EC"
typography:
  display:
    fontFamily: "Manrope, 'Manrope Fallback', system-ui, sans-serif"
    fontSize: "clamp(3rem, 9vw, 8rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.05em"
  hero:
    fontFamily: "Manrope, 'Manrope Fallback', system-ui, sans-serif"
    fontSize: "clamp(2rem, 5.2vw, 4.75rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope, 'Manrope Fallback', system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 4.6vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  statement:
    fontFamily: "Manrope, 'Manrope Fallback', system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.4vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Manrope, 'Manrope Fallback', system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  section-title:
    fontFamily: "Manrope, 'Manrope Fallback', system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.7vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Manrope, 'Manrope Fallback', system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.45vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Manrope, 'Manrope Fallback', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Manrope, 'Manrope Fallback', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.35
  status:
    fontFamily: "Manrope, 'Manrope Fallback', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    letterSpacing: "0.06em"
  label:
    fontFamily: "Manrope, 'Manrope Fallback', system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.1em"
  flap:
    fontFamily: "Manrope, 'Manrope Fallback', system-ui, sans-serif"
    fontSize: "calc(var(--cell-w) * 0.9)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0em"
    fontFeature: "'tnum' 0"
rounded:
  hairline: "1px"
  base: "2px"
spacing:
  cell-gap-sm: "2px"
  cell-gap: "4px"
  row: "16px"
  row-lg: "22px"
  gutter: "clamp(20px, 4.2vw, 64px)"
  section: "clamp(104px, 13vw, 200px)"
  header: "64px"
  max: "1440px"
components:
  button-primary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    typography: "{typography.body}"
    rounded: "{rounded.base}"
    padding: "0 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.ice}"
    textColor: "{colors.black}"
  button-compact:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "{rounded.base}"
    padding: "0 16px"
    height: "40px"
  flap-cell:
    backgroundColor: "{colors.cell}"
    textColor: "{colors.ink}"
    typography: "{typography.flap}"
    rounded: "{rounded.base}"
  flap-cell-on-blue:
    backgroundColor: "{colors.blue-cell}"
    textColor: "{colors.white}"
    rounded: "{rounded.base}"
  status-lamp:
    backgroundColor: "{colors.jb-sky}"
    rounded: "{rounded.hairline}"
    size: "8px"
  nav-link:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.base}"
    padding: "10px 12px"
  nav-link-active:
    textColor: "{colors.white}"
  board-row:
    textColor: "{colors.ink-2}"
    padding: "16px 0"
  column-label:
    textColor: "{colors.ink-3}"
    typography: "{typography.label}"
  link-row-on-blue:
    backgroundColor: "{colors.jb-blue}"
    textColor: "{colors.white}"
    padding: "22px 0"
---

# Design System: JB Soluções

## Overview

**Creative North Star: "O Quadro de Status"**

A JB Soluções se apresenta como um painel de partidas que nunca para de se atualizar: cada produto, competência e princípio é uma linha com nome, função e status verdadeiro. O chão é preto quase absoluto; sobre ele, células escuras com uma linha de dobra ao meio viram letra por letra até assentar na palavra certa. O resto da página é editorial e calmo: Manrope branca em caixa normal, réguas finas de 1px separando linhas como numa tabela, e muito ar entre seções.

A cor trabalha por campos, não por enfeites. O preto é o painel; o Azul Primário (#004AAD) ocupa seções inteiras (Filosofia, Contato) como um segundo chão; uma folha branca impressa recebe o Fundador. O Azul Secundário é luz de painel: só acende o que está vivo. Não há sombras de profundidade, gradientes nem ícones decorativos; a única ornamentação é o próprio mecanismo do quadro.

O movimento explica estado. Viradas curtas e em sequência anunciam que um valor mudou; seções fixadas fazem o quadro trocar a linha ativa conforme a rolagem; campos de cor entram por máscara. Com `prefers-reduced-motion`, tudo aparece no estado final, sem perder conteúdo.

**Key Characteristics:**
- Chão preto (#040507) com células de dobra ao meio como assinatura.
- Manrope em toda a página; caixa-alta só dentro das células, nos status e nos rótulos de coluna.
- Campos inteiros de cor: preto, azul oficial, folha branca.
- Réguas de 1px e linhas de tabela no lugar de cartões.
- Cantos de 2px, sem sombras, sem gradientes.
- Azul Secundário reservado a indicadores vivos, foco e seleção.

## Colors

Paleta oficial de quatro cores, estendida apenas com derivados tonais para o painel, o campo azul e a folha branca.

### Primary
- **Azul JB** (jb-blue): o campo azul. Fundo de seções inteiras (Filosofia, Contato), fundo da moldura do retrato do fundador e marcador quadrado entre repetições da faixa "Evolução contínua". Também a cor de hover dos valores na folha branca. Nunca usado como cor de texto sobre o chão preto.

### Secondary
- **Azul Lâmpada** (jb-sky): luz de painel. Só aparece nas lâmpadas de status ativas, no ponto do relógio de Brasília, no sublinhado de 2px da navegação ativa, no anel de foco, na seleção de texto e no cursor de digitação.

### Neutral
- **Chão do Painel** (ground): fundo da página, do cabeçalho e do menu móvel; também o `theme-color`.
- **Preto Oficial** (black): fundo do rodapé, tinta da folha branca, tinta do botão primário e a fenda de 1px que divide cada célula.
- **Célula** (cell) e **Topo da Célula** (cell-top): as duas metades da célula de virar; a metade de cima é um tom mais clara, sem gradiente.
- **Régua** (rule): todas as linhas de 1px sobre o preto (linhas do quadro, bordas de seção, borda do cabeçalho rolado).
- **Tinta** (ink), **Tinta Secundária** (ink-2), **Tinta Terciária** (ink-3): títulos e valores; texto corrido e frases de apoio; rótulos de coluna, metadados e o estado "em concepção".
- **Gelo** (ice): hover do botão branco. Um branco levemente azulado, sem trocar de família.

### Campo azul e folha branca
- **Célula Azul** (blue-cell / blue-cell-top) e **Régua Azul** (blue-rule): as mesmas peças do painel recalibradas para o campo #004AAD. A fenda da célula no azul é um azul profundo fixo (#002a66) definido junto da célula.
- **Tinta Azul Clara** (blue-ink-2): texto secundário e rótulos sobre o campo azul.
- **Papel** (paper), **Tinta do Papel** (paper-ink, paper-ink-2), **Régua do Papel** (paper-rule): a folha branca impressa do Fundador. A régua que abre a lista de contatos nessa folha é preta cheia.

### Ilha de produto
A seção do CaderLink assume a marca do produto em vez da da JB: fundo verde-petróleo (#173b36), menta (#a6e3cb) para lâmpada, rótulos, foco e o botão do produto, tinta secundária #c3dcd4 e réguas #2c5650. Essas cores vivem escopadas no bloco do produto e não entram nos tokens da JB.

### Named Rules
**The Live Light Rule.** O Azul Lâmpada só marca o que está vivo ou em foco: lâmpadas ativas, ponto do relógio, navegação ativa, foco e seleção. Nunca em botões, títulos, ícones ou fundos.

**The Whole Field Rule.** O Azul JB entra como campo inteiro de seção ou não entra. Nada de faixas, selos ou cartões azuis soltos sobre o preto.

**The Product Island Rule.** Um produto com marca própria pode tomar a sua seção inteira com a própria paleta, escopada no bloco; fora dele, só a paleta da JB.

## Typography

**Display Font:** Manrope (com 'Manrope Fallback' métrico sobre Arial, depois system-ui)
**Body Font:** Manrope
**Label Font:** Manrope (pesos 600–700, caixa-alta espaçada)

**Character:** Uma família só, servida localmente em eixo variável 200–800. Títulos grandes e apertados (tracking negativo até -0.05em) contra rótulos pequenos e abertos (+0.1em): a tensão entre placa de painel e editorial.

### Hierarchy
- **Display** (700, clamp 3–8rem, 0.92): títulos de seção que ocupam a largura, como "Produtos" e "Vamos conversar."; entram caractere a caractere por máscara.
- **Hero** (600, clamp 2–4.75rem, 1): a linha "Transformamos ideias em", acima da palavra em células.
- **Headline** (700, clamp 2.125–4.25rem, 1.02): títulos de seção padrão; os nomes grandes (Fundador, CaderLink, princípios) usam a mesma voz em escalas próximas.
- **Statement** (600, clamp 1.75–3.25rem, 1.12): declaração editorial que acende palavra a palavra com a rolagem.
- **Title** (700, clamp 1.5–2.25rem): títulos de linhas de lista, como as competências.
- **Section title** (700, clamp 1.25–1.5rem): título curto de seção quando o conteúdo grande vem abaixo dele, sempre com régua de 1px encostada.
- **Lead** (400, clamp 1.125–1.375rem, 1.5): frases de apoio, 34–46ch.
- **Body** (400, 1.0625rem, 1.6): texto corrido, até ~58ch.
- **Status** (700, 0.8125rem, +0.06em, caixa-alta): texto ao lado das lâmpadas.
- **Label** (700, 0.75rem, +0.1em, caixa-alta): cabeçalhos de coluna do quadro e rótulos de linha (E-mail, WhatsApp, LinkedIn).
- **Flap** (700, 0.84–0.9 × largura da célula, caixa-alta, tracking 0): o caractere dentro da célula; o tamanho deriva da célula, nunca o contrário.

### Named Rules
**The Cell Caps Rule.** Caixa-alta só dentro de células, status e rótulos de coluna. Títulos e texto editorial ficam em caixa normal.

**The Column Header Rule.** Rótulo pequeno em caixa-alta só existe como cabeçalho de coluna ou rótulo de linha dentro de uma tabela/quadro. Nunca como sobretítulo acima de um título.

## Layout

Contêiner único de até 1440px com margens laterais fluidas (gutter) e respiro vertical de seção generoso. A grade dominante é assimétrica 5/7 (texto à esquerda, quadro ou lista à direita), com variações 4/8 e 7/5; colapsa para uma coluna entre 860px e 1080px conforme a seção. O cabeçalho é uma régua fixa de 64px.

O conteúdo se organiza como linhas de tabela, não como cartões: cada item é uma linha com réguas de 1px em cima e embaixo, padding vertical de 16–22px (até 28–48px nas listas editoriais) e colunas alinhadas em grade. Em telas estreitas as colunas se reorganizam em áreas (código/status em cima, função embaixo) em vez de encolher.

Seções com movimento fixam a tela: o CaderLink corre em trilho horizontal enquanto a seção fica parada; a Filosofia mostra um princípio por vez com o quadro trocando a palavra-chave; as Competências mantêm um painel fixo à esquerda. Sem movimento, todas voltam a ser listas verticais completas.

**The Row Not Card Rule.** Conteúdo repetido vira linha de quadro separada por réguas, nunca grade de cartões iguais.

## Elevation & Depth

Sistema plano. A profundidade vem de campos de cor inteiros (preto, azul, papel) e da metade superior mais clara de cada célula. Não existem sombras de profundidade; `box-shadow` aparece só como traço interno de 1–2px (lâmpada vazada, sublinhado da navegação ativa), que é linha, não elevação. O cabeçalho ganha apenas uma régua inferior ao rolar.

**The No Lift Rule.** Nada flutua. Estados se mostram por troca de cor, régua ou deslocamento horizontal, nunca por sombra.

## Shapes

Cantos de 2px em tudo que é peça (células, botões, foco, moldura do retrato) e 1px nas lâmpadas quadradas. A célula tem proporção fixa 0.74 e uma fenda horizontal de 1px exatamente no meio: é a silhueta da marca. Réguas de 1px fazem a estrutura; o único traço mais grosso é o sublinhado de 2px da navegação ativa. Telas reais de produto mantêm os cantos do próprio aparelho ou painel e não são redesenhadas.

**The Fold Line Rule.** Toda célula do quadro tem a dobra ao meio. Sem a dobra, é só um retângulo e não pertence ao sistema.

## Components

### Buttons
Firmes e diretos, uma placa branca.
- **Shape:** quase reto (2px).
- **Primary:** fundo branco, tinta preta, 700 1rem, altura 52px, padding 0 22px, seta de 18px com 14px de gap.
- **Hover / Focus:** fundo vira Gelo e a seta anda 4px para a direita (0.25–0.35s, ease-out); foco com anel Azul Lâmpada de 2px, afastado 3px; `:active` desce 1px.
- **Compact:** a mesma placa no cabeçalho, altura 40px, padding 0 16px, 0.9375rem.
- **Text link:** "Ver os produtos" ao lado do primário: 700, sublinhado de 1px em `border-bottom`, seta diagonal que sobe 2px no hover.
- **Product button:** dentro da ilha de produto, a placa toma a cor do produto (menta no CaderLink).

### Quadro (board)
Assinatura da página. Cabeçalho de colunas em Label (PRODUTO / FUNÇÃO / STATUS), linhas com código em células pequenas (22px; 18px no celular), função em Tinta Secundária e status com lâmpada. Hover da linha escurece levemente o fundo e acende a função em branco.

### Célula de virar (flap)
Fileira de células com gap de 2–5px. Cada célula: metade de cima em cell-top, de baixo em cell, fenda preta de 1px no meio, caractere em Flap. No campo azul usa as células azuis. É sempre `aria-hidden`; o texto acessível vem ao lado. Animação: cada caractere passa por até 6–9 plaquetas de 45–60ms, com 30–50ms de atraso entre células, e cada troca escala o caractere de 0.12 a 1 em Y.

### Lâmpada de status
Quadrado de 8px, canto de 1px. **Ativa:** Azul Lâmpada cheio, pisca brevemente a cada 2.4s em degraus (sem fade). **Em concepção:** vazada, traço interno de 1.5px em Tinta Terciária, parada. O texto do status vai ao lado em Status, nunca só a cor.

### Navigation
Links 500 0.9375rem em Tinta Secundária, padding 10px 12px; hover e ativo em branco; ativo ganha sublinhado interno de 2px em Azul Lâmpada. Relógio de Brasília em números tabulares com lâmpada ativa, separado por régua vertical. Abaixo de 1080px a navegação some; abaixo de 760px entra o menu em folha cheia, com itens grandes (700, até 2.5rem) numerados 01–06 em Tinta Terciária e separados por réguas.

### Linhas de contato
Grade rótulo / valor / seta: rótulo em Label, valor em 700 grande, seta de 20–22px. No azul, réguas Azul Régua e hover sublinha o valor; na folha branca, a linha recua 8px para a direita e o valor vira Azul JB. O e-mail de contato é uma linha gigante entre réguas brancas cujo texto embaralha e se reorganiza no hover/foco.

## Do's and Don'ts

### Do:
- **Do** usar o chão preto (#040507) como base e réguas de 1px (rule) para separar linhas.
- **Do** colocar o Azul JB (#004AAD) como campo inteiro de seção, com as células e réguas azuis correspondentes.
- **Do** reservar o Azul Lâmpada (#17A1FE) para lâmpadas ativas, ponto do relógio, navegação ativa, foco e seleção.
- **Do** usar o botão primário branco com tinta preta, 52px de altura e cantos de 2px.
- **Do** mostrar status com lâmpada + texto: ativa (cheia) para em desenvolvimento/contínuo, vazada para em concepção.
- **Do** manter as células `aria-hidden` e o texto real disponível para leitores de tela.
- **Do** entregar o estado final completo quando `prefers-reduced-motion` estiver ativo.

### Don't:
- **Don't** usar o Azul Lâmpada em botões, títulos, ícones, fundos ou texto corrido.
- **Don't** pôr sobretítulos (rótulos pequenos em caixa-alta) acima de títulos; rótulos só como cabeçalho de coluna ou de linha.
- **Don't** usar sombras de profundidade, gradientes ou ícones decorativos; ícones são só setas e menu, traço 1.75 em grade de 24px.
- **Don't** montar grades de cartões iguais; conteúdo repetido é linha de quadro.
- **Don't** desenhar células sem a dobra ao meio nem arredondar além de 2px.
- **Don't** distorcer, recolorir, contornar ou sombrear o monograma JB; sobre o preto ele aparece na versão branca oficial.
- **Don't** levar a paleta de um produto para fora da sua ilha.
