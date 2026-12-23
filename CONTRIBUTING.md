# Contribuindo

Regras de branches, releases e merge do estudos-física.

## Branches

- `main` é a única branch permanente e a fonte da verdade da versão publicada.
- Toda issue é corrigida em uma branch própria, criada a partir da `main` atualizada. Não commite direto na `main`.
- Nome da branch: `<tipo>/<issue>-<slug-curto>`, com o número da issue quando existir:
  - `feat/64-404-buraco-negro`
  - `fix/70-menu-mobile`
  - `docs/45-guia-de-tom`
  - `chore/72-atualiza-dependencias`
- Tipos: `feat`, `fix`, `docs`, `chore`, `refactor` e `test`.
- Uma branch resolve uma issue (ou um assunto coeso). Não misture correções independentes.
- Abra um pull request para a `main` e referencie a issue (`Closes #64`).

## Releases (subidas)

- Toda subida usa uma branch de release com o marcador SemVer no nome: `chore/release-X.Y.Z` (`MAJOR.MINOR.PATCH`).
- A versão em `site/package.json` é atualizada nessa branch e chega à `main` pelo merge do pull request. A `main` nunca fica atrás da última release.
- SemVer: `MAJOR` para mudança incompatível, `MINOR` para funcionalidade nova, `PATCH` para correção.
- Depois do merge e do deploy no ar, crie a tag e a release no commit da `main`:

  ```bash
  gh release create v0.5.0 --target main --generate-notes
  ```

## Depois do merge

- Exclua a branch assim que o pull request for mergeado na `main` (remota e local). O repositório está configurado para excluir a branch remota automaticamente no merge.
- Para limpar as branches locais:

  ```bash
  git switch main
  git pull
  git branch -d <branch>
  git fetch --prune
  ```

- Tags de release (`vX.Y.Z`) não são branches: elas ficam.
