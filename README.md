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
│   └── disciplinas/
│       └── _template.md
└── site/                  # SPA (Vite + React + TypeScript)
    ├── scripts/
    │   └── build-grade.mjs   # markdown da grade -> grade.json
    ├── src/
    └── wrangler.jsonc       # deploy no Cloudflare Workers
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

## Próximos passos

- [x] Definir o tom e a identidade do projeto
- [x] Definir a organização do conteúdo
- [x] Mapear a grade curricular do curso
- [x] Publicar o MVP do site (grade navegável por disciplina)
- [ ] Preencher as páginas de disciplina
- [ ] Domínio próprio (opcional)
- [ ] App (futuro)

## Licença

[MIT](LICENSE) © 2026 Lucas Matos. O conteúdo textual e o código do site seguem a mesma licença.
