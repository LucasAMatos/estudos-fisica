# API de conteúdo

Primeiro endpoint da API de conteúdo do site (#85): servir os dados sob demanda em vez de mandar tudo no bundle JS.

## Contrato

### `GET /api/glossario`

Resposta `200`:

```json
{
  "ok": true,
  "termos": [
    {
      "id": "vetor",
      "termo": "Vetor",
      "ingles": "vector",
      "area": "Matemática",
      "definicao": "…",
      "latex": "…",
      "sinonimos": ["…"],
      "verTambem": ["escalar"],
      "disciplinas": ["2FIS117"]
    }
  ]
}
```

Headers da resposta:

| Header | Valor |
|---|---|
| `Content-Type` | `application/json; charset=utf-8` |
| `ETag` | hash do payload (muda só quando o conteúdo muda) |
| `Cache-Control` | `public, max-age=3600` |
| `X-Content-Type-Options` | `nosniff` |

- **Condicional:** com `If-None-Match` igual ao `ETag`, responde `304` sem corpo (mantendo `ETag` e `Cache-Control`).
- **Métodos:** só `GET`; os demais recebem `405` com `Allow: GET`.
- **Erros:** seguem o padrão da API, `{ "ok": false, "erro": "…" }`.

## Decisões

- **Fonte dos dados:** o Worker importa o módulo de dados do site no build. Nada de D1/KV nesta fase: o conteúdo é estático e o banco só entra quando houver escrita ou filtro no servidor (decisão registrada na #85).
- **Cache/versionamento:** `ETag` é o hash FNV-1a do JSON, calculado no Worker. Como depende só do conteúdo, não existe invalidação manual: um deploy com conteúdo novo muda o hash.
- **Offline:** o service worker usa `StaleWhileRevalidate` apenas para `GET /api/glossario` (cache `api-glossario`). As demais rotas `/api/*` continuam `NetworkOnly`.
- **Consumidores:** o drawer do glossário (único ponto de consulta desde a #83) e a busca global usam `carregarGlossario()` (`site/src/api/glossario.ts`), que compartilha uma única requisição por sessão e não guarda erro em cache. O drawer tem estados de carregando, erro (com "tentar de novo") e vazio.
- **Contagem da home:** vem do build (`__GLOSSARIO_TOTAL__`), para o número aparecer sem levar o glossário ao bundle.
- **Depois:** `GET /api/glossario/:id` e a migração dos demais dados (grade, referências, listas, tábuas) seguem o mesmo contrato.
