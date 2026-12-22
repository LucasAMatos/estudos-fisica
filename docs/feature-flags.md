# Feature flags

Funcionalidade pronta mas ainda escondida vive em `site/src/flags.ts`, nunca em constante solta na página.

- Declare a flag em `flags` com nome `camelCase` descritivo e o valor padrão (`as const satisfies Record<string, boolean>`).
- Use sempre `flags.<nome>`; não duplique a constante no arquivo que consome.
- Flag temporária precisa de uma issue de remoção. Quando a funcionalidade vira permanente, remova a flag **e** o código morto do ramo desligado.
- Flag não substitui branch de código nem decisão de produto: se dá para simplesmente não publicar o código, não crie flag.
- Em desenvolvimento (`npm run dev`), `?flag=<nome>` (ou `?flag=uma,outra`) liga flags só naquela sessão, para QA local. Em produção o parâmetro é ignorado.
- `npm test` falha se houver flag declarada fora do módulo.

Ao adicionar uma flag, cubra no e2e que a funcionalidade continua escondida.
