# Movva Admin

Painel web de gestão logística do white label Movva. Um código, **um build por cliente**,
como no app mobile (`apps/movva`).

## Stack

Vite · React 19 · TypeScript · Tailwind 4 · tailwind-variants · React Query · Recharts · React Router · Biome

## Comandos

```bash
pnpm install
CLIENT=jornada pnpm dev                     # dev com o tema/API do cliente (padrão: movva)
CLIENT=cinbal APP_ENV=PROD pnpm build       # gera dist/cinbal
pnpm check                                  # biome + typecheck
```

- `CLIENT`: pasta em `clients/<cliente>/config.json`.
- `APP_ENV` (`DEV` | `HML` | `PROD`): escolhe `api.<APP_ENV>` do cliente. Nunca `NODE_ENV`.

## White label

- O `vite.config.ts` lê o `config.json`, injeta `__BRAND__` (lido por `src/shared/brand`) e
  escreve o tema como CSS variables `--brand-*` no `<head>` do HTML (sem piscar).
- A paleta padrão do Tailwind está desligada (`--color-*: initial`): só existem as cores do tema
  (`bg-primary`, `text-muted`, `border-border`, `bg-surface`...). Opacidade é permitida (`bg-primary/15`).
- Onde `className` não chega (Recharts, SVG): `useTheme()`.
- Comportamento por cliente: `features` do `config.json` + `useFeature` / `<Feature>`. Nunca `if (client === ...)`.
- Chave nova no `config.json`: em **todos** os clientes + tipo `Brand` (`src/shared/brand/brand.ts`).
- Favicon: `clients/<cliente>/favicon.png` (PNG quadrado, 256 px, gerado do `icon.png` do app). O
  `vite.config.ts` serve no dev, copia para `dist/<cliente>/favicon.png` e põe o `<link rel="icon">`
  no HTML. Cliente sem o arquivo não builda. Para gerar: `sips -Z 256 <icon.png> --out clients/<cliente>/favicon.png`.

## Arquitetura (igual ao app)

```txt
shared/interfaces/http (DTO) → modules/<m>/domain/repositories (contrato)
  → modules/<m>/data/repositories (impl) → modules/<m>/domain/use-cases (service)
  → modules/<m>/factories → presentation/hooks (React Query)
  → presentation/view-model → presentation/view → src/app/routes (rota)
```

```txt
src/
├── app/                 providers, router, layouts e rotas (rota só liga ViewModel e View)
├── modules/
│   └── dashboard/
│       ├── domain/      contrato + service (TS puro)
│       ├── data/        repositórios (DashboardRepository → GET /painel/resumo)
│       ├── factories/   escolhe a implementação
│       ├── components/  indicator-card, trips-volume-chart
│       └── presentation/{hooks,view-model,view}
│   ├── motoristas/      lista (GET /motoristas) e cadastro (POST /motoristas/cadastro)
│   └── empresas/        empresas ativas para escolher no cadastro (GET /empresas)
├── shared/              brand, components/ui, data/infra/http, domain/errors, utils
└── styles/index.css     tokens do tema
```

- Erros: o interceptor do `apiClient` converte em `AppError` com a mensagem do backend; o service
  relança; consultas mostram toast pelo `QueryCache`, mutations com `onError: showErrorToast`.
- Componente = pasta com `index.tsx`, `interface.ts`, `<nome>.variants.ts` e `constants.ts` (opcional).
- Caminhos de rota só em `src/shared/presentation/routes/routes.ts` (`ROUTES`, `MENU_ITEMS`).
- A trilha acima do título (Dashboard › Abastecimento › Postos) sai de `MENU_ITEMS`, pelo `PageHeader`:
  página nova no menu já ganha a sua.

## Dashboard

Os dados vêm do backend, em `GET /painel/resumo` (contrato em
`src/shared/interfaces/http/dashboard/dashboard-resumo.ts`), pelo `DashboardRepository`. O service
manda o fuso do navegador (os dias do gráfico) e, se informado, o `empresaId`.
Situações do gráfico, derivadas no backend: cancelada (`ativo = false`) > com alerta
(descumprimento numa atividade da viagem) > concluída (`fimEm`) / em andamento.

Abaixo do gráfico, a **linha do tempo** (`GET /painel/linha-do-tempo`, contrato em
`src/shared/interfaces/http/dashboard/linha-do-tempo.ts`): o que os motoristas da empresa da
sessão fizeram (atividade, abastecimento, assinatura/contestação de jornada, manutenção, início e
fim de viagem, entrega), do mais recente ao mais antigo. `useInfiniteQuery` com cursor
(`antesDe` + `antesDoEvento` ← `proximoCursor`), cards estilo post, um abaixo do outro na largura toda (fundo suave na cor da ação, sem foto), "Carregar mais" e polling a cada 1 min; o cache é só em memória,
então o F5 sempre busca de novo. Ícone e cor por ação em `components/operations-timeline/constants.ts`.

## Motoristas

- `/motoristas`: lista paginada. Gestor (sessão com empresa) vê só os da empresa dele; admin sem
  empresa vê todos.
- `/motoristas/novo`: cria o acesso ao app e os dados de motorista numa chamada só
  (`POST /motoristas/cadastro`, transação no backend). A empresa vem da sessão; sem empresa na
  sessão, o usuário escolhe entre as ativas. CPF, telefone e CNH aceitam máscara: o service manda
  só os dígitos.

## Viagens

- `/viagens`: lista paginada da empresa (`GET /viagens`), com filtro por andamento. Gestor vê a própria
  empresa; admin sem empresa escolhe entre as ativas.
- `/viagens/nova`: motorista, veículo, entregas em ordem e documentos numa página só. A viagem **começa ao
  salvar** (`POST /viagens`, com as entregas na mesma gravação); os PDFs sobem logo depois, um a um. Um
  documento que falha não desfaz a viagem: o painel avisa e abre o detalhe para anexar de novo.
- `/viagens/:id`: dados, entregas, documentos (anexar e excluir) e o cancelamento da viagem.
- Seções de entregas e documentos seguem as features `delivery` e `tripDocuments` do cliente.
- O app desenha o trajeto quando há coordenadas em pelo menos dois pontos (saída e entregas).

## Tipos de atividade

- `/tipos-atividades`: liga e desliga, por empresa, os tipos de atividade que o motorista pode marcar
  no app (`GET /tipos-atividades/empresa` e `PATCH /tipos-atividades/:id/empresa`). Gestor (sessão com
  empresa) gerencia a própria; admin sem empresa escolhe entre as ativas.
- Desligado, o tipo some do app depois que ele sincroniza; o que já foi marcado continua valendo. Tipo
  desativado no sistema aparece com o interruptor travado ("Desativado no sistema").

## Notificações

- `/notificacoes`: o que foi enviado aos motoristas da empresa (`GET /notificacoes`), uma linha por
  motorista, com a leitura ou a ciência. Gestor vê a própria empresa; admin sem empresa escolhe entre as ativas.
- `/notificacoes/:id`: abre ao clicar na linha (`GET /notificacoes/:id`). Mostra a mensagem inteira, a leitura, a
  ciência e os anexos, com foto (amplia em modal), vídeo e áudio na própria página; o PDF abre em outra aba. Se a ciência
  foi confirmada, mostra também a foto do reconhecimento facial (`fotoCienciaUrl`, que só vem no detalhe). Não marca como lida.
- Reenvio, no detalhe (**Quem não recebeu**): lista os motoristas ativos sem aquela notificação (cadastrados depois,
  não escolhidos ou afastados no envio) e manda a mesma, com os mesmos anexos, aos marcados
  (`GET /notificacoes/:id/motoristas-fora-do-envio` e `POST /notificacoes/:id/reenvio`). Quem recebeu e não leu não entra.
- `/notificacoes/nova`: título, assunto, mensagem, ciência com reconhecimento facial e até 5 anexos de 25 MB
  (foto, vídeo, áudio ou PDF), para todos os motoristas ativos ou os escolhidos. Vai tudo numa chamada só
  (`POST /notificacoes`, multipart): ou todos recebem com os anexos, ou ninguém recebe.
- A duração de vídeo e áudio é lida no navegador (`src/shared/utils/midia`). Se ele não souber abrir o
  arquivo, o anexo vai sem a duração.
- O app não tem push: a notificação aparece quando ele sincroniza. Depois de enviada, não dá para editar nem apagar.
