# Guia de tom

O tom do estudos-física é o de um **mentor informal**: alguém que já passou pelas disciplinas e avisa o que importa, sem enrolação e sem arrogância.

## Princípios

1. **Direto ao ponto.** O estudante chega com uma dúvida; entregue a resposta primeiro, o contexto depois.
2. **Estudante para estudante.** Pode falar "olha, isso aqui cobra muito na prova", mas nunca substitui rigor por achismo.
3. **Honesto sobre dificuldade.** Diga quando algo é pesado e por quê. Nada de "é fácil, basta estudar".
4. **Concreto.** Exemplos, números, o que caiu, o que o professor costuma cobrar — em vez de definições soltas.
5. **Localizado na UEL.** Cite a grade, os laboratórios, a cultura do curso. Sem soar exclusivista.
6. **Sem terror.** Informal não é piadista. Uma piada pontual, nunca em cima de quem está perdido.

## Faça

- "Pré-requisito de verdade: saber derivar e integrar com confiança. Se você travou em Cálculo I, resolve isso antes."
- "Essa matéria tem laboratório obrigatório toda semana. Falta custa presença, não só nota."

## Evite

- "É uma disciplina fascinante que explora os limites do conhecimento humano."
- "Basta estudar com dedicação e tudo dará certo."
- Parágrafos longos de introdução antes de chegar ao conteúdo.

## Formatação

- Markdown puro, uma página por disciplina.
- Título com o nome da disciplina e o código, se houver.
- Seções na ordem do [`_template.md`](disciplinas/_template.md).

## Links

- **Link para site externo abre em nova aba.** No site, use o componente `LinkExterno` (que aplica `target="_blank"` e `rel="noopener noreferrer"`), nunca um `<a href="https://...">` cru.
- Links internos usam o `Link` do react-router; âncoras da mesma página podem ser `<a href="#...">`.
- `mailto:` fica como link normal (não é uma aba nova).
