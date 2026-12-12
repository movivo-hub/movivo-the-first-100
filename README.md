<div align="center">

<img src="public/brand/movivo-symbol.svg" alt="MOVIVO" width="56" />

# MOVIVO · The First 100

**Convite digital da campanha de Founding Members da MOVIVO.**

Uma experiência editorial, sem menu e sem cabeçalho, que abre a partir de um envelope 3D e conduz a pessoa convidada, capítulo a capítulo, até o pedido de acesso aos 100 primeiros lugares.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![GSAP](https://img.shields.io/badge/GSAP-3-0AE448?logo=greensock&logoColor=black)](https://gsap.com)
[![Playwright](https://img.shields.io/badge/Playwright-testes-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev)
![Exportação estática](https://img.shields.io/badge/deploy-100%25%20est%C3%A1tico-03110E)

<br />

<img src="docs/screenshots/02-abertura.jpg" alt="Abertura do convite: Você está entre os primeiros." width="100%" />

</div>

---

## Sumário

- [Visão geral](#visão-geral)
- [Galeria](#galeria)
- [A experiência](#a-experiência)
- [Tecnologia](#tecnologia)
- [Arquitetura](#arquitetura)
- [Como rodar](#como-rodar)
- [Configuração](#configuração)
- [Pedido de acesso e planilha](#pedido-de-acesso-e-planilha)
- [Qualidade](#qualidade)
- [Mobile first](#mobile-first)
- [Acessibilidade e movimento](#acessibilidade-e-movimento)
- [Deploy](#deploy)
- [Marca e mídia](#marca-e-mídia)
- [Licença](#licença)

## Visão geral

A MOVIVO monta o treino e o plano alimentar de cada pessoa e faz o acompanhamento diário pelo WhatsApp, com musculação, corrida, HYROX ou qualquer combinação entre elas. **The First 100** é a campanha que abre a plataforma para a primeira geração de membros antes do lançamento público.

Este repositório contém somente a página do convite. Ela é:

| | |
| --- | --- |
| **Exclusiva** | Abre atrás de um envelope, sem navegação, sem rodapé institucional e sem links para outras páginas. |
| **Editorial** | Sete capítulos numerados, com trilha de progresso lateral, tipografia de display e ritmo de leitura controlado. |
| **Fiel ao produto** | Mockups realistas de WhatsApp, iPhone e Safari mostram a conversa, os PDFs do plano e os ajustes do dia a dia. |
| **Estática** | O build gera HTML, CSS e JS puros na pasta `out/`. Não há servidor de aplicação nem banco de dados. |
| **Leve na coleta** | O pedido de acesso pede só nome, data de nascimento e WhatsApp, e grava direto numa planilha Google. |

## Galeria

### Desktop

| Envelope | Abertura |
| --- | --- |
| <img src="docs/screenshots/01-envelope.jpg" alt="Envelope do convite antes da abertura" /> | <img src="docs/screenshots/02-abertura.jpg" alt="Primeiro capítulo do convite" /> |
| **A essência** | **A experiência** |
| <img src="docs/screenshots/04-essencia.jpg" alt="Capítulo Movimento + vivo" /> | <img src="docs/screenshots/03-experiencia.jpg" alt="Mockups de WhatsApp com treino e dieta" /> |
| **A primeira geração** | **Pedido de acesso** |
| <img src="docs/screenshots/05-founding.jpg" alt="Founding Member Pass" /> | <img src="docs/screenshots/06-pedido.jpg" alt="Formulário de pedido de acesso" /> |

### Mobile

<table>
  <tr>
    <td align="center" width="33%"><img src="docs/screenshots/07-mobile-envelope.jpg" alt="Envelope no celular" width="260" /><br /><sub>Envelope</sub></td>
    <td align="center" width="33%"><img src="docs/screenshots/08-mobile-abertura.jpg" alt="Abertura no celular" width="260" /><br /><sub>Abertura</sub></td>
    <td align="center" width="33%"><img src="docs/screenshots/09-mobile-pedido.jpg" alt="Formulário no celular" width="260" /><br /><sub>Pedido de acesso</sub></td>
  </tr>
</table>

> As capturas usam 1440 × 900 no desktop e 390 × 844 no celular, a partir do build de produção.

## A experiência

```
Envelope 3D  ──►  Papel do convite  ──►  Capítulos  ──►  Pedido de acesso  ──►  Confirmação
```

1. **Envelope.** A pessoa pode girar o envelope com o mouse ou o dedo e o abre por clique, toque ou teclado. Uma timeline GSAP tira o papel do envelope e o transforma no primeiro capítulo.
2. **Capítulos.** Cada seção tem um número, um título de display e uma ideia central:

   | # | Capítulo | Mensagem |
   | --- | --- | --- |
   | 01 | O começo | Você está entre os primeiros. |
   | 02 | O que nos move | Potencial não muda nada parado. |
   | 03 | A essência | Movimento + vivo: treino, plano alimentar e acompanhamento no WhatsApp. |
   | 04 | A experiência | Treino e dieta na conversa, com a jornada da anamnese aos ajustes. |
   | 05 | A base de tudo | Tecnologia × Ciência × Humano, com o profissional responsável e o CREF. |
   | 06 | A primeira geração | O Founding Member Pass e os benefícios de quem entra primeiro. |
   | 07 | O seu próximo movimento | Pedido de acesso em três passos. |

3. **Pedido de acesso.** Formulário com validação em tempo real. Ao confirmar a gravação, a página esconde os capítulos e mostra a confirmação com o botão para o grupo oficial no WhatsApp.
4. **Assinatura.** O fechamento "Eu sou MOVIVO." encerra a leitura.

A trilha de progresso fixa à direita (a partir de 1280 px) mostra o capítulo atual. No celular, uma barra fina no topo cumpre o mesmo papel.

## Tecnologia

| Camada | Escolha | Por quê |
| --- | --- | --- |
| Framework | **Next.js 16** (App Router, `output: "export"`) | Renderização no build e exportação 100% estática. |
| Interface | **React 19** + **TypeScript 5.9** | Componentes tipados de ponta a ponta. |
| Estilo | **CSS Modules** + **Tailwind CSS 4** | Módulos para o layout editorial, Tailwind para utilitários pontuais. |
| Movimento | **GSAP 3** + **ScrollTrigger** | Abertura do envelope, revelações por rolagem e trilha de progresso. |
| Rolagem | **Lenis** | Rolagem suave, desligada quando o sistema pede menos movimento. |
| Componentes acessíveis | **Radix UI** (Dialog, Popover, Checkbox) | Foco, teclado e ARIA corretos no seletor de data e no consentimento. |
| Validação | **Zod** | Mesmas regras de nome, idade e WhatsApp no navegador e no servidor do formulário. |
| Ícones | **lucide-react** | Ícones leves e consistentes. |
| Tipografia | **Cabinet Grotesk** e **Satoshi** via `next/font/local` | Fontes servidas pelo próprio site, sem requisições externas. |
| Cadastro | **Google Apps Script** + **Google Sheets** | Gravação sem backend próprio, com trava contra envios simultâneos. |
| Testes | **Playwright** | Testes de unidade da física do envelope e testes ponta a ponta da página. |

## Arquitetura

```
movivo-the-first-100/
├── app/                        Rotas do App Router
│   ├── layout.tsx              Metadados, fontes, trava do envelope e fallback sem JavaScript
│   ├── page.tsx                Envelope + convite
│   ├── not-found.tsx           Página 404 no padrão do convite
│   ├── robots.ts               Indexação controlada por variável de ambiente
│   └── globals.css             Base, envelope, seletor de data e estados globais
├── components/
│   ├── envelope/               Envelope 3D, rotação por arraste e abertura
│   ├── invite/                 Capítulos, formulário, manifesto final e orquestração de movimento
│   ├── mockups/                iPhone, Safari, WhatsApp e conversas roteirizadas
│   ├── brand/                  Logo e Founding Member Pass
│   ├── theme/                  Tokens de design, temas claro e escuro, fontes locais
│   └── ui/                     Botão, checkbox e campo de data
├── lib/
│   ├── config.ts               Campanha, links oficiais e endpoint do cadastro (com validação de origem)
│   ├── validation.ts           Esquema Zod do pedido de acesso
│   ├── phone.ts                Máscara e normalização do WhatsApp para E.164
│   ├── google-sheets.ts        Envio do formulário ao Apps Script e leitura da resposta
│   ├── envelope-motion.ts      Física da rotação do envelope (funções puras, testadas)
│   ├── events.ts · motion.ts   Evento de abertura e preferência de movimento
│   └── assets.ts · pricing.ts · professional.ts
├── google-apps-script/Code.gs  Web App que valida e grava os pedidos na planilha
├── public/                     Marca, favicon, imagem de compartilhamento e fotos
├── tests/                      Testes Playwright
├── docs/screenshots/           Capturas usadas neste README
└── secrets/                    Variáveis por ambiente (apenas o modelo é versionado)
```

### Fluxo de abertura

```
<body class="invitation-gated">
   │  O conteúdo fica oculto e o envelope ocupa a tela.
   ▼
InvitationEnvelope.finish()
   │  Remove a trava, leva o foco ao título do primeiro capítulo
   │  e dispara o evento "movivo:invitation-opened".
   ▼
InviteMotion
   │  Só então inicia GSAP, ScrollTrigger, Lenis e a trilha de progresso.
   ▼
Capítulos ──► Pedido de acesso ──► <html class="application-done">
```

## Como rodar

**Requisitos:** Node.js 22.13 ou superior e npm.

```bash
npm ci
npm run dev
```

A página fica em [http://localhost:5173](http://localhost:5173).

| Script | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento na porta 5173. |
| `npm run build` | Gera a exportação estática em `out/`. |
| `npm run lint` | ESLint com as regras do Next.js. |
| `npm run typecheck` | Checagem de tipos do TypeScript, sem emitir arquivos. |
| `npm test` | Suíte Playwright (exige a página rodando em `TEST_URL` ou na porta 5173). |

## Configuração

As variáveis ficam em `secrets/`, separadas por ambiente. O `next.config.ts` carrega a pasta certa de acordo com o comando:

| Comando | Arquivo carregado |
| --- | --- |
| `npm run dev` | `secrets/desenvolvimento/.env` |
| `npm run build` | `secrets/producao/.env` |

Somente `secrets/.env.example` é versionado. Para começar, copie o modelo para as duas pastas e preencha:

| Variável | Uso | Padrão quando vazia |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Origem usada nos metadados e na imagem de compartilhamento. | `https://movivo.com.br` |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` libera a indexação. Qualquer outro valor bloqueia no `robots.txt`. | Bloqueada |
| `NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL` | URL `/exec` do Web App do cadastro. | Implantação atual |
| `NEXT_PUBLIC_WHATSAPP_GROUP_URL` | Grupo oficial exibido após a confirmação. | Grupo atual |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Perfil oficial da marca. | `@movivo.club` |

As URLs externas passam por uma lista de domínios permitidos em `lib/config.ts`. Um valor fora do esperado é descartado e o padrão seguro entra no lugar. Como toda variável `NEXT_PUBLIC_*` vai para o navegador, nenhuma delas pode conter segredo, e qualquer alteração exige um novo build.

Constantes da campanha, como total de lugares, nome, turma e versão do consentimento, também ficam em `lib/config.ts`.

## Pedido de acesso e planilha

```
Navegador ──(POST via iframe oculto)──► Apps Script /exec ──► Google Sheets
    ▲                                         │
    └──────────── postMessage ◄───────────────┘
```

O site não tem backend. O formulário é enviado para um Google Apps Script publicado como Web App e vinculado à planilha de cadastros. A resposta volta por `postMessage`, identificada pela origem `movivo-first-100`.

**Validação nas duas pontas.** O navegador e o script conferem as mesmas regras:

- nome completo, com pelo menos nome e sobrenome;
- idade inteira entre 18 e 120 anos, calculada a partir da data de nascimento;
- WhatsApp móvel brasileiro com DDD válido, normalizado para E.164;
- consentimento explícito para contato.

**Proteções.** O script grava com `LockService`, ignora pedidos repetidos pelo WhatsApp normalizado e descarta envios que preenchem o campo armadilha (honeypot). Nenhuma credencial do Google chega ao navegador.

**Campos gravados.** Data e hora, nome, idade, WhatsApp original e normalizado, consentimento e versão, UTMs (origem, mídia, campanha, conteúdo), referência e status.

### Publicar o script

1. Na planilha, abra **Extensões → Apps Script** e cole o conteúdo de `google-apps-script/Code.gs`.
2. Em **Implantar → Nova implantação**, escolha **Aplicativo da Web**.
3. Configure **Executar como: eu** e **Quem pode acessar: qualquer pessoa**.
4. Copie a URL terminada em `/exec` para `NEXT_PUBLIC_GOOGLE_APPS_SCRIPT_URL` e gere um novo build.

## Qualidade

Cada pull request e cada push na `main` passam pelo **Movivo - CI**. Qualidade e Segurança rodam em paralelo, depois vêm os Testes, e o check **Movivo - Resultado** resume tudo:

| Etapa | Verificações |
| --- | --- |
| Qualidade | ESLint, TypeScript, build estático conferido (arquivos, URL, `robots.txt`, texto sem travessão) e actionlint nos workflows. |
| Segurança | gitleaks em todo o histórico, Semgrep (OWASP, TypeScript e segredos) e `npm audit` sem vulnerabilidade alta ou crítica. A Segurança também roda toda segunda-feira. |
| Testes | Playwright no build de produção, em Chromium desktop, Chromium Android e WebKit iPhone. |

O Dependabot abre PRs semanais de dependências e de actions.

Para rodar localmente:

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

A suíte Playwright cobre:

| Área | O que é verificado |
| --- | --- |
| Física do envelope | Rotação controlável, retorno suave sem ultrapassar o repouso, toque curto não conta como arraste. |
| Regras do formulário | Normalização do WhatsApp e elegibilidade por idade. |
| Abertura | Arraste com o ponteiro e abertura pelo teclado com foco no primeiro capítulo. |
| Responsividade | Larguras de celular a desktop sem rolagem horizontal, com movimento reduzido. |
| Telas pequenas e deitadas | De 280 px a tablet, inclusive celular na horizontal: o selo do envelope fica na tela e nenhum texto sai pelas laterais. |
| Pedido de acesso | Erro mantém os dados preenchidos e o sucesso mostra a confirmação. A planilha é simulada, então nenhum teste grava dados reais. |
| Sem JavaScript | O conteúdo continua legível sem o envelope. |

Os testes rodam em três projetos: Chromium no desktop (1440 × 1000), Chromium no Android (Pixel 7) e WebKit no iPhone 13. Na primeira execução, instale os navegadores com `npx playwright install chromium webkit`.

## Mobile first

A maior parte do acesso vem do celular, então o CSS parte da tela pequena e só acrescenta regras a partir de 400, 640, 768, 1024 e 1280 px. Não há consultas `max-width` no projeto.

- **Altura visível.** O envelope usa `svh` e se ajusta à altura real da tela, com a barra do navegador aberta. Em celular deitado, uma regra própria reduz o envelope e esconde o que é secundário.
- **Proporção do envelope.** Logo, textos, selo e papel usam unidades de contêiner (`cqi`) e mantêm a proporção em qualquer tamanho.
- **Grades fluidas.** Toda grade começa em uma coluna `minmax(0, 1fr)`, então nenhum conteúdo empurra a página para os lados.
- **Toque.** Alvos com pelo menos 44 px, teclado numérico no WhatsApp e na data, campos com 17 px para o iPhone não aplicar zoom.
- **Rolagem livre.** As conversas animadas nos celulares de demonstração não prendem o dedo: no toque, a página sempre rola.

## Acessibilidade e movimento

- **Movimento reduzido.** Com `prefers-reduced-motion`, a abertura é instantânea, Lenis fica desligado e as revelações aparecem sem animação.
- **Teclado.** O envelope abre com Enter ou Espaço, o foco vai direto ao título do primeiro capítulo e há um link para pular ao pedido de acesso.
- **Sem JavaScript.** Um estilo em `<noscript>` esconde o envelope e mostra o conteúdo completo.
- **Formulário.** Rótulos visíveis, mensagens de erro anunciadas por leitores de tela e seletor de data acessível pelo teclado.
- **Contraste.** Paleta e tamanhos de texto seguem os mesmos tokens da landing da MOVIVO.

## Deploy

O deploy é automático. Todo merge na `main` com o **Movivo - CI** verde dispara o workflow **Movivo - Deploy**, que:

1. confere se o check "Movivo - Resultado" daquele commit passou;
2. gera o build de produção com `NEXT_PUBLIC_SITE_URL=https://convite.movivo.com.br` e indexação bloqueada;
3. confere `index.html`, `404.html`, `robots.txt` e `favicon.svg`;
4. sincroniza `out/` com `/opt/movivo/sites/convite` na VPS por `rsync` sobre SSH;
5. faz um teste de fumaça pelo Cloudflare e confirma que a página no ar é a do commit publicado.

O workflow usa três segredos do repositório: `VPS_HOST`, `VPS_SSH_KEY` e `VPS_KNOWN_HOSTS`. Sem eles, o deploy é pulado com aviso. Também é possível publicar a `main` pelo botão **Run workflow** do Movivo - Deploy.

Depois do build, não há Node.js, banco de dados nem processo de aplicação em execução. O Nginx da VPS só entrega os arquivos estáticos.

## Marca e mídia

| Arquivo | Uso |
| --- | --- |
| `public/brand/movivo-logo-white.svg` | Logo horizontal oficial sobre fundo escuro. |
| `public/brand/movivo-symbol.svg` | Símbolo oficial. |
| `public/favicon.svg` | Ícone da aba. |
| `public/og.png` | Imagem de compartilhamento, 1200 × 630. |
| `public/images/*.webp` | Fotos das modalidades e do prato usadas nos capítulos. |
| `public/images/leonardo-rodrigues.png` | Foto do profissional responsável. |
| `components/theme/fonts/` | Cabinet Grotesk e Satoshi, servidas localmente. |

Os ativos de marca são os mesmos da plataforma MOVIVO e não devem ser alterados neste repositório.

## Licença

Software proprietário. © 2026 MOVIVO. Todos os direitos reservados. O uso, a cópia e a distribuição dependem de autorização por escrito.
