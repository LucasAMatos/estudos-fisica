# Referências de UX e modelos de site

Avaliação feita para a issue #13. Cada referência foi aberta e comparada com o que o estudos-física já tem. O objetivo não é copiar visual, e sim padrões. Revisado em 22 dez 2026.

## Modelos avaliados

### 1. [Physics step by step](https://pratikbhanuse.github.io/courses/physics/phy-ug-1/index.html) (Pratik Bhanuse)

- **Modelo:** curso em notas, capítulo a capítulo.
- **O que tem:** 24 capítulos, exemplos resolvidos, problemas em níveis A/B/C, PDF por capítulo e soluções em PDF separado.
- **Prós:** ritmo didático; enunciado e solução em arquivos separados; níveis de dificuldade explícitos.
- **Contras:** paywall nos capítulos avançados (não seguimos); conteúdo em inglês.
- **Aproveitar:** nível de dificuldade por exercício e exportação “aluno × completo”.

### 2. [The Physics Classroom](https://www.physicsclassroom.com/)

- **Modelo:** tutorial em unidades → lições → sublições.
- **O que tem:** “Check Your Understanding” ao fim das lições, módulos interativos, revisão para prova, banco de exercícios com explicações.
- **Prós:** checks curtos e frequentes; o conteúdo é curto e visual.
- **Contras:** pensado para ensino médio; muita coisa é interativa e exige JS.
- **Aproveitar:** ideia de checagem curta (avaliada, mas não adotada por ora) e organização em unidades pequenas.

### 3. [HyperPhysics](http://hyperphysics.phy-astr.gsu.edu/)

- **Modelo:** enciclopédia de conceitos em cartões interligados.
- **O que tem:** mapa conceitual navegável por milhares de links, cada página curta e densamente conectada.
- **Prós:** navegação por associação, sem hierarquia rígida; ótimo para “o que é isso mesmo?”.
- **Contras:** visual datado; fácil se perder; sem exercícios.
- **Aproveitar:** o “ver também” do glossário e os backlinks automáticos por disciplina.

### 4. [Isaac Physics](https://isaacscience.org/physics)

- **Modelo:** banco de problemas com dicas progressivas.
- **O que tem:** perguntas interativas, dicas reveladas uma a uma, níveis de dificuldade, “practice” × “challenge”, decks de questões, ambiente de baixa pressão (não mostra quantas dicas você usou).
- **Prós:** ensina a persistir sem entregar a resposta; ótimo para estudo autônomo.
- **Contras:** exige conta e backend para corrigir respostas; é um produto, não um site de conteúdo.
- **Aproveitar:** dicas progressivas no lugar de um bloco único de resolução e a distinção prática/desafio.

### 5. [LibreTexts](https://phys.libretexts.org/) / [OpenStax](https://openstax.org/)

- **Modelo:** livro aberto, modular e remixável.
- **O que tem:** capítulos em página web, exercícios por seção com respostas, download em PDF/ZIP/LMS, várias licenças por coleção.
- **Prós:** conteúdo de qualidade revisado por pares; cada seção tem exercícios; exportação em vários formatos.
- **Contras:** é um livro-texto, não um guia do curso local; navegação pesada.
- **Aproveitar:** exercícios ao fim de cada seção e botão de download por conteúdo.

### 6. [Physics Stack Exchange](https://physics.stackexchange.com/)

- **Modelo:** comunidade de perguntas e respostas.
- **O que tem:** tags, votos, resposta aceita, reputação e privilégios, filas de revisão.
- **Prós:** respostas sobem por mérito; tags funcionam como mapa cruzado do conteúdo.
- **Contras:** exige contas, moderação e massa de usuários; respostas podem ser erradas.
- **Aproveitar:** tags (nossos tópicos) como ligação entre páginas; “resposta aceita” como selo de gabarito confiável.

### 7. [Obsidian Publish](https://obsidian.md/publish)

- **Modelo:** wiki de notas publicadas.
- **O que tem:** backlinks, grafo, hover preview de links, sumário lateral, busca simples, tema claro/escuro.
- **Prós:** ligação entre notas é o coração; preview de link reduz idas e voltas.
- **Contras:** pago; sem estrutura de curso (não há progresso, exercícios, gabarito).
- **Aproveitar:** backlinks e sumário “nesta página”.

### 8. [Andy Matuschak's notes](https://notes.andymatuschak.org/) / [Gwern.net](https://gwern.net/)

- **Modelo:** jardim digital (notas eternas, não artigos).
- **O que tem:** notas atômicas e densamente ligadas, backlinks com contexto, status epistemológico, changelog por página.
- **Prós:** honestidade sobre o que está incompleto; cada página evolui no lugar.
- **Contras:** pensado para um autor, não para um curso; leitura sem sequência.
- **Aproveitar:** status de página (“em construção”, última revisão) e backlinks.

### 9. [DU Physics Mentor](https://quantadu.org/)

- **Modelo:** hub de curso com ferramentas.
- **O que tem:** notas por semestre, flashcards, banco de provas antigas, laboratório, corretor com IA.
- **Prós:** reúne estudo, prática e revisão no mesmo lugar; bom exemplo de “hub por disciplina”.
- **Contras:** corretor com IA está fora do nosso escopo; provas antigas têm copyright.
- **Aproveitar:** hub por disciplina (#41) e flashcards (#42).

### 10. PET-Física [UFPB](http://fisica.ufpb.br/PET-Fisica) / [UNIFAP](https://www2.unifap.br/pet-fisica) / [UFPel](https://wp.ufpel.edu.br/petfisica/)

- **Modelo:** grupo tutorial publicando material de apoio.
- **O que tem:** apostilas por tópico, resoluções, banco de experimentos, listas em Drive, atendimento.
- **Prós:** é o mais parecido com a nossa realidade (curso de Física, material de apoio, grupo de estudantes).
- **Contras:** muito material em PDF/Drive, sem navegação nem filtro; difícil de manter.
- **Aproveitar:** banco de experimentos de laboratório e a ideia de atendimento/monitoria.

## O que já temos e não precisa copiar

- Busca global com atalho (Ctrl+K), agrupada por tipo.
- Tema claro/escuro e PWA offline.
- Estados de carregando, vazio, erro e sucesso.
- Download de tábuas e listas (.tex/.md/PDF).
- Glossário com “ver também” e links para disciplinas.

## Padrões priorizados

| Prioridade | Padrão | Issue |
| --- | --- | --- |
| P0 | Hub por disciplina reunindo tudo o que já existe | #41 |
| P0 | Flashcards do glossário | #42 |
| P1 | Dificuldade por exercício | #43 |
| P1 | Exportação da lista: só enunciados ou com gabarito | #44 |
| P1 | Backlinks automáticos nas disciplinas | #45 |
| P2 | Sumário lateral nas páginas longas | #47 |
| P2 | Guia de como estudar Física | #48 |

## Avaliados e descartados

- **Mini-quiz do glossário:** não adotado por ora (issue #46 cancelada).
- **Grafo visual de notas:** bonito, mas não resolve dor de estudante; os links já existem em texto.
- **Reputação e votação:** exigiria contas, moderação e massa de usuários.
- **Paywall/assinatura:** contra o ethos aberto do projeto.
- **Corretor com IA:** fora do tom e exigiria backend de IA.
- **Banco de provas antigas:** copyright dos professores; no máximo links oficiais ou um guia de preparação.
- **Simulações embutidas (PhET, Physics Classroom):** iframes externos quebram o offline e podem sair do ar; preferir links curados.
