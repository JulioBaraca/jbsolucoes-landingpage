# Landing page — JB Soluções

Página estática (HTML, CSS e JS puros, sem dependências nem build), criada em 2026-12-06 pela Demanda Executiva #3.

## Como ver localmente

```bash
cd /home/jbdev/jb-solucoes/projects/landing-page/site
python3 -m http.server 8080
# abrir http://localhost:8080
```

## Estrutura

```
site/
├── index.html            # seções: topo, serviços, projetos, sobre o CEO, contato, rodapé
├── assets/css/styles.css # tokens da marca, layout responsivo, animações (respeita "reduzir movimento")
├── assets/js/main.js     # menu mobile, cabeçalho ao rolar, seção ativa, revelação ao rolar
├── assets/img/           # logos (derivados de ../final/) e foto do CEO recortada em quadrado
└── assets/fonts/         # Manrope (OFL), hospedada localmente, sem chamada ao Google
```

Os arquivos originais de marca na raiz de `landing-page/` não foram alterados.

## Identidade usada

- Cores: Azul Primário `#004AAD` (texto e botões), Azul Secundário `#17A1FE` (destaques e decoração), preto e branco. Neutros de apoio derivados.
- Fonte: Manrope 400–800.
- Logo: `JBSolucoes_Logo_Nome.png` no cabeçalho, `JBSolucoes_Logo.svg` no destaque e no favicon, `JBSolucoes_Logo_Branco.png` no rodapé. Sem sombra, contorno ou distorção.
- Foto do CEO: recorte quadrado de `CEO.jpg` (rosto centralizado), exibida em círculo; metadados EXIF removidos.

## Publicação

- Repositório: `JulioBaraca/jbsolucoes-landingpage` (público). A Vercel importa o repositório; não há build (Framework Preset: Other, diretório raiz `/`).
- Domínio: `jbsolucoesti.com` (DNS no UOL Host): registro A `@` → `216.198.79.1` e CNAME `www` → `cname.vercel-dns.com`, ou os valores que a Vercel indicar ao adicionar o domínio. Não alterar os registros MX e TXT do e-mail.
- `vercel.json` aplica cabeçalhos de segurança (CSP restrita a `'self'`, nosniff, Referrer-Policy, Permissions-Policy, COOP). HSTS vem da própria Vercel.
- Dados do CEO e contato confirmados pelo fundador em 2026-12-06 (+4 anos em T.I., 3 anos em dados numa multinacional, LinkedIn e WhatsApp).

Melhorias futuras: e-mail de contato no domínio, aviso de privacidade se entrar formulário ou analytics (LGPD).

## Validação feita (2026-12-06)

- axe-core (WCAG 2.0/2.1/2.2 A e AA + boas práticas): 0 violações, 37 regras aprovadas; contraste com gradiente conferido manualmente.
- Desktop 1265 px e celular 360 px: sem rolagem horizontal; menu mobile abre e fecha (também com Esc).
- Fonte Manrope carregada localmente; todas as imagens carregam.
