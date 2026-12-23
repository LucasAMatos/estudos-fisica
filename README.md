# estudos-física

Material de apoio para estudantes de Física.

**Site:** https://phisics.peeoh.workers.dev

## O que é

Um site para concentrar o conteúdo que um estudante de Física precisa durante o curso: ementas, notas de aula, exercícios, referências e orientações de estudo.

## Foco atual

Curso de Física da **UEL** (Universidade Estadual de Londrina). Outras instituições poderão ser adicionadas depois, mas a estrutura é pensada para começar pela grade e pela cultura de ensino da UEL.

## Público

- Calouros que querem saber o que esperar de cada disciplina.
- Estudantes em andamento procurando material organizado por tema.
- Quem está se preparando para provas, monitorias ou iniciação científica.

## Tom

Mentor informal: fala de estudante para estudante, direto ao ponto, honesto sobre dificuldade e rigoroso no conteúdo. O guia completo está em [`docs/guia-de-tom.md`](docs/guia-de-tom.md).

## Estrutura

```
estudos-fisica/
├── README.md
├── LICENSE
├── docs/                  # conteúdo (fonte da verdade, em Markdown)
│   ├── index.md
│   ├── guia-de-tom.md
│   ├── grade-curricular.md
│   ├── noticias.md
│   └── disciplinas/
│       └── _template.md
└── site/                  # SPA + API (Vite + React + TypeScript)
    ├── scripts/
    │   └── build-grade.mjs   # markdown da grade -> grade.json
    ├── src/
    ├── worker/              # API do Worker (sugestões e contato) + migrações D1
    │   ├── index.js
    │   └── migrations/
    └── wrangler.jsonc       # deploy no Cloudflare Workers (assets + D1)
```

## Stack

- **Conteúdo:** Markdown em `docs/`.
- **Site:** SPA em Vite + React + TypeScript (`site/`), lendo o Markdown em build.
- **Deploy:** Cloudflare Workers com assets estáticos.

```bash
cd site
npm install
npm run dev      # desenvolvimento local
npm run deploy   # build + deploy no Cloudflare
```

### Banco (D1)

As sugestões e as mensagens de contato do site ficam no D1 `estudos-fisica-db`:

```bash
cd site
npx wrangler d1 migrations apply estudos-fisica-db --local   # banco local (dev)
npx wrangler d1 migrations apply estudos-fisica-db --remote  # produção
```

A API fica em `site/worker/index.js` e responde em `/api/sugestoes`, `/api/contato`, `/api/glossario` e `/api/noticias` (notícias de física agregadas de feeds RSS, com cache de 15 minutos; detalhes em [`docs/noticias.md`](docs/noticias.md)). Para desenvolver com a API, rode `npx wrangler dev` (porta 8787) em um terminal e `npm run dev` em outro — o Vite faz proxy de `/api`.

### Moderação

As sugestões recebidas são moderadas em `/admin`, protegida pela senha do secret `ADMIN_PASSWORD` do Worker:

```bash
npx wrangler secret put ADMIN_PASSWORD   # define ou troca a senha
```

Endpoints autenticados (Bearer): `GET /api/sugestoes`, `PATCH /api/sugestoes/:id` (status: nova, lida, resolvida, arquivada) e `DELETE /api/sugestoes/:id`.

### Contato por e-mail

`POST /api/contato` valida os campos, aplica honeypot e rate limit, grava a mensagem em `contatos` e tenta encaminhar por e-mail. O envio usa o [Resend](https://resend.com) quando configurado:

```bash
npx wrangler secret put RESEND_API_KEY     # chave da API do Resend
npx wrangler secret put CONTATO_EMAIL      # endereço que recebe as mensagens
npx wrangler secret put CONTATO_REMETENTE  # opcional: remetente verificado (padrão: onboarding@resend.dev)
```

Sem essa configuração a mensagem continua guardada no D1 (tabela `contatos`, `enviado = 0`), mas não é encaminhada.

Deploy automático: o workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) roda a cada 15 minutos (e em push na `main`) e só publica se o site no ar estiver em outro commit. O build grava `version.json` com a versão, o SHA publicado e a data do build, então nada é re-publicado sem mudança.

Para ativar, configure os secrets do repositório (Settings → Secrets and variables → Actions):

- `CLOUDFLARE_API_TOKEN` — API token da Cloudflare com permissão de Workers
- `CLOUDFLARE_ACCOUNT_ID`

### Versionamento e release

O site segue [SemVer](https://semver.org/lang/pt-BR/). A versão fica em `site/package.json` e aparece no rodapé do site (`v0.1.0 · 0a69400`, com link para o commit); builds locais mostram `v0.1.0-dev`. O aviso de atualização do PWA também identifica a versão nova.

Para publicar uma release:

1. Crie a branch de release a partir da `main`, com o SemVer no nome: `git switch -c chore/release-0.5.0 main`.
2. Suba a versão em `site/package.json` (ex.: `npm version minor --no-git-tag-version` dentro de `site/`).
3. Abra o pull request e faça o merge na `main`: a versão na `main` fica atualizada e o deploy publica automaticamente.
4. Com o deploy no ar, crie a tag e a release no commit da `main`:
   ```bash
   gh release create v0.5.0 --target main --generate-notes
   ```
5. A branch de release é excluída no merge.

As regras completas de branches estão em [`CONTRIBUTING.md`](CONTRIBUTING.md).

### PWA

O site é instalável e funciona offline (os assets do build ficam em cache; `/api/*` nunca é cacheado).

- **Chrome/Android**: aparece o convite de instalação quando o navegador permite.
- **iOS/Safari**: a instalação é manual (Compartilhar → Adicionar à Tela de Início), o cache é mais agressivo e o aviso de "nova versão" pode demorar mais para aparecer. Quando aparecer, use o botão Recarregar.
- Atualização: uma nova versão mostra um aviso "Nova versão disponível" com o botão Recarregar.

## Próximos passos

- [x] Definir o tom e a identidade do projeto
- [x] Definir a organização do conteúdo
- [x] Mapear a grade curricular do curso
- [x] Publicar o MVP do site (grade navegável por disciplina)
- [x] Campo de sugestões (API + D1)
- [x] Formulário de contato (API + D1 + envio por e-mail)
- [x] Primeira lista de exercícios resolvida (Halliday, cap. 2)
- [ ] Preencher as páginas de disciplina
- [ ] Domínio próprio (opcional)
- [ ] App (futuro)

## Licença

[MIT](LICENSE) © 2026 Lucas Matos. O conteúdo textual e o código do site seguem a mesma licença.
