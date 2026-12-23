# Notícias de física na home (#86)

A home mostra as notícias mais recentes de física num bloco que o estudante pode ocultar.

## Fonte

O Worker agrega feeds RSS de fontes conhecidas (`site/worker/noticias.js`):

| Fonte | Feed |
|---|---|
| Physics World | `https://physicsworld.com/feed/` |
| ScienceDaily (Physics) | `https://www.sciencedaily.com/rss/matter_energy/physics.xml` |
| Phys.org (Physics) | `https://phys.org/rss-feed/physics-news/` |
| Quanta Magazine | `https://www.quantamagazine.org/feed/` (só itens da categoria Physics) |

- Cada feed é buscado em paralelo, com timeout de 8 s. Fonte fora do ar é ignorada; as outras continuam.
- Os itens são normalizados para título, fonte, data (ISO), resumo curto (180 caracteres, sem HTML) e link `http(s)`. A home seleciona até 6, alternando as fontes para uma não ocupar todos os espaços e removendo links repetidos.
- Texto vindo de fora é tratado como texto puro no cliente (React escapa); nenhum HTML do feed é renderizado.

## API

### `GET /api/noticias`

Resposta `200`:

```json
{
  "ok": true,
  "atualizadoEm": "2026-12-22T21:00:00.000Z",
  "noticias": [
    {
      "titulo": "…",
      "fonte": "Physics World",
      "data": "2026-12-22T12:00:03.000Z",
      "resumo": "…",
      "link": "https://physicsworld.com/a/…"
    }
  ]
}
```

- **Cache:** Cache API do Worker por 15 minutos (`Cache-Control: public, max-age=900`). A agregação roda no máximo uma vez por janela, não a cada visita.
- **Métodos:** só `GET`; os demais recebem `405` com `Allow: GET`.
- **Erros:** se nenhuma fonte responder, `502` com `{ "ok": false, "erro": "…" }`.
- **Offline:** no service worker, `/api/*` é `NetworkOnly`; sem rede a seção mostra erro (com "tentar de novo") e a home continua funcionando.

## No celular

- Até 640px de largura, só as 3 primeiras notícias aparecem, com o resumo cortado em 2 linhas. O botão **Ver mais notícias (N)** expande a lista (`aria-expanded`) e vira **Ver menos notícias**.
- Em telas maiores todas as notícias carregadas aparecem de uma vez.

## Ocultar e reexibir

- O botão **Ocultar** na seção grava a preferência `estudos-fisica-noticias-ocultas=1` no `localStorage` (mesmo padrão do tema e do curso escolhido).
- Ocultada, a seção continua no lugar com a mensagem **Notícias ocultas** e um botão **Mostrar** (e nem busca a API); o rodapé também mostra o link **Mostrar notícias**.
- Ao ocultar, o foco vai para o **Mostrar** da seção com `preventScroll`: a página não salta para o rodapé.
- **Mostrar** (ou **Mostrar notícias** no rodapé) limpa a preferência e rola de volta até a seção. Em outra página o link só reativa a seção (ela existe apenas na home); ao voltar para a home as notícias aparecem de novo.
