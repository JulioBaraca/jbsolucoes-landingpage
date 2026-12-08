# Site institucional — JB Soluções

Versão 2.0 (2026-12-08). Site de uma página construído com **Astro** (saída estática) + TypeScript, **GSAP** (ScrollTrigger e SplitText) e **Lenis**. Substitui a versão 1.0 (HTML/CSS/JS sem build, 2026-12-06), que continua no histórico do git.

## Direção visual: "Quadro de Status"

A empresa apresentada como um painel vivo: cada produto, competência e princípio é uma linha com nome, função e status verdadeiro, e o painel não para de se atualizar.

- **Cores (oficiais):** chão preto, campos inteiros em Azul Primário `#004AAD` (Filosofia, Contato), Azul Secundário `#17A1FE` só para indicadores vivos, foco e seleção (a ação primária é branca com texto preto); folha branca na seção do fundador. O CaderLink aparece com a paleta da marca dele (verde-petróleo e menta).
- **Tipo (oficial):** Manrope variável, auto-hospedada (`public/fonts/`), com fallback de métricas ajustadas para não haver salto de layout.
- **Assinatura:** a célula com dobra ao meio (`src/components/Flap.astro`) que "vira" caractere por caractere, como um painel split-flap.
- **Logotipo:** monograma oficial inline (`src/components/Logo.astro`, caminhos idênticos a `final/JBSolucoes_Logo.svg`), versão branca sobre fundos escuros e azuis, conforme o guia de marca.

Contrato de direção completo: `.impeccable/surfaces/src-pages-index-astro.md`. Fatos do produto: `PRODUCT.md`. Sistema visual: `DESIGN.md`.

## Movimento

Cada seção tem um movimento próprio, todos desligados com `prefers-reduced-motion` (sem Lenis, sem seções fixadas, conteúdo visível e estático):

| Seção | Movimento |
| --- | --- |
| Abertura | O título vira SISTEMAS → AUTOMAÇÕES → SOLUÇÕES → PRODUTOS; os códigos do quadro acendem em sequência; relógio de Brasília ao vivo no cabeçalho |
| Sobre | A declaração acende palavra a palavra com a rolagem; faixa de pilares corre de lado conforme a rolagem |
| O que desenvolvemos | Painel fixo cujo código (SAAS, WEB, IA…) vira conforme a linha ativa |
| Produtos | Título sobe de dentro de máscara (SplitText); CaderLink fixado com trilho horizontal e telas que crescem ao chegar ao centro (desktop); revelação por máscara no celular; LIGANZA vira ao entrar |
| Filosofia | O campo azul se abre (clip-path) e fica fixado; quatro princípios em sequência com a palavra-chave virando no painel |
| Fundador | Foto revelada de baixo para cima + paralaxe dentro da moldura |
| Futuro | "Evolução contínua" corre de lado com a rolagem; linhas se desenham da esquerda |
| Contato | O e-mail embaralha e se reorganiza no hover/foco |
| Rodapé | Assinatura "JB SOLUÇÕES" vira ao chegar |

## Como rodar

Requer Node 22.12+.

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # gera dist/
npm run preview    # serve dist/
```

## Verificações

| Comando | O que faz |
| --- | --- |
| `npm run typecheck` | `astro check` (TypeScript estrito) |
| `npm run lint` | ESLint + html-validate sobre `dist/` (proíbe estilo inline, por causa da CSP) |
| `npm test` | Testes unitários da lógica do painel e do relógio (`node --test`) |
| `npm run test:e2e` | Playwright sobre `dist/` servido **com os cabeçalhos do `vercel.json`**: violações de CSP, erros de console, axe-core (WCAG 2.2 AA) em desktop e celular, rolagem horizontal de 320 a 2560 px, âncoras, links de contato, links externos, menu móvel por teclado, modo de movimento reduzido. `CHECK_EXTERNAL=0` pula os links externos |
| `npm run check` | Tudo acima, em sequência |
| `npm run shots` | Capturas em 5 larguras + telas sucessivas com movimento em `.impeccable/review/` |

Os scripts com navegador usam o Chromium do Playwright em `~/.cache/ms-playwright` (ou `CHROME_PATH`).

## Estrutura

```
src/
├── pages/index.astro          # composição da página
├── layouts/Base.astro         # <head>: SEO, Open Graph, JSON-LD (Organization, Person, WebSite)
├── components/                # Header, Hero, About, Capabilities, Products, Philosophy, Founder, Future, Contact, Footer, Flap, Logo, Icon
├── data/site.ts               # todo o conteúdo institucional e links (fonte única)
├── scripts/main.ts            # Lenis, ScrollTrigger, interações por seção
├── scripts/flap-dom.ts        # animação das células
├── scripts/lib/               # lógica pura testada (painel, relógio)
├── styles/global.css          # tokens e base
└── assets/                    # imagens processadas pelo Astro (AVIF/WebP responsivos)
public/                        # fontes, favicon, monograma, og.png, apple-touch-icon.png
scripts/                       # e2e, capturas, geração de imagens
```

## Imagens e proveniência

- `src/assets/img/julio-baraca-duotom.jpg`: gerada por `scripts/prepare-images.mjs` a partir de `src/assets/source/ceo-original.jpg` (foto real do fundador, `CEO.jpg` do pacote de marca), com recorte justo e duotom azul aprovado pelo fundador. **Recomendado substituir por uma foto profissional** quando houver; basta trocar o original e rodar o script.
- `src/assets/img/caderlink-*.png`: telas reais do CaderLink capturadas da landing pública (`https://cader-link.vercel.app`) por `node scripts/prepare-images.mjs --caderlink`; dados fictícios da "Barbearia Demo", rotulados no site.
- `public/og.png` e `public/apple-touch-icon.png`: gerados por `scripts/og.mjs` (Manrope + monograma oficial).
- O arquivo `Retrato profissional com halo neon-verde.png` do pacote de marca **não** retrata o fundador e não é usado.

## Publicação (Vercel)

- Repositório `JulioBaraca/jbsolucoes-landingpage`; domínio `jbsolucoesti.com` (DNS no UOL Host — não alterar MX/TXT do e-mail).
- O `vercel.json` agora declara `framework: astro`, `npm ci`, `npm run build` e saída `dist/`. **Antes de publicar em produção**, confira em *Project Settings → Build & Development* que nenhuma configuração do painel sobrescreve esses valores (o projeto estava com o preset "Other").
- Cabeçalhos de segurança preservados: CSP restrita a `'self'` (o build não gera CSS nem JS embutido; o JSON-LD é bloco de dados, não script executável), nosniff, Referrer-Policy, Permissions-Policy, COOP. Arquivos com hash em `/_astro/` e fontes recebem cache imutável de 1 ano.

## Conteúdo: regras

- Nada de métricas, clientes, depoimentos, prêmios, datas de lançamento, CNPJ ou endereço inventados.
- CaderLink: "em desenvolvimento, demonstração pública". Liganza: só o nome e "em concepção".
- Contatos: e-mail `julio.baraca@jbsolucoesti.com`, WhatsApp `(16) 99702-8420`, LinkedIn `linkedin.com/in/julio-baraca`.
