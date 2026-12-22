import { expect, test } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// Navega o site todo e salva um print de cada página em prints/,
// junto com um carrossel (prints/index.html) para revisão visual.

interface Pagina {
  nome: string
  rota: string
  titulo: string
}

const PAGINAS: Pagina[] = [
  { nome: 'home', rota: '/', titulo: 'Home' },
  { nome: 'grade', rota: '/grade', titulo: 'Grade curricular' },
  { nome: 'grade-licenciatura', rota: '/grade/licenciatura', titulo: 'Grade · Licenciatura' },
  { nome: 'grade-bacharelado', rota: '/grade/bacharelado', titulo: 'Grade · Bacharelado' },
  { nome: 'fluxograma', rota: '/fluxograma', titulo: 'Fluxograma' },
  { nome: 'referencias', rota: '/referencias', titulo: 'Referências' },
  { nome: 'disciplina', rota: '/disciplina/2FIS117', titulo: 'Disciplina · Física Geral I' },
  { nome: 'tabuas', rota: '/tabuas', titulo: 'Tábuas de cálculo' },
  { nome: 'tabuas-derivadas', rota: '/tabuas/derivadas', titulo: 'Tábuas · Derivadas' },
  { nome: 'glossario', rota: '/glossario', titulo: 'Glossário' },
  { nome: 'exercicios', rota: '/exercicios', titulo: 'Exercícios dos livros' },
  { nome: 'exercicios-listas', rota: '/exercicios/listas', titulo: 'Listas de exercícios' },
  { nome: 'lista-halliday', rota: '/exercicios/lista/halliday-cap2', titulo: 'Lista · Halliday cap. 2' },
  { nome: 'lista-stewart', rota: '/exercicios/lista/stewart-cap2', titulo: 'Lista · Stewart cap. 2' },
  { nome: 'abnt', rota: '/abnt', titulo: 'Guia de ABNT' },
  { nome: 'relatorios', rota: '/relatorios', titulo: 'Modelos de relatório' },
  { nome: 'contato', rota: '/contato', titulo: 'Contato' },
  { nome: 'sugestoes', rota: '/sugestoes', titulo: 'Sugestões' },
  { nome: 'projeto', rota: '/projeto', titulo: 'Projeto' },
  { nome: 'conteudo', rota: '/conteudo', titulo: 'O que já temos' },
  { nome: 'admin', rota: '/admin', titulo: 'Admin (login)' },
  { nome: '404', rota: '/nao-existe', titulo: 'Página 404' },
]

const ESCURO = ['home', 'grade', 'glossario', 'tabuas', 'abnt']
const CELULAR = ['home', 'grade-licenciatura', 'glossario', 'exercicios-listas', 'abnt', 'lista-stewart']

const PASTA = 'prints'

interface Print {
  titulo: string
  rota: string
  arquivo: string
  grupo: string
}

function galeria(prints: Print[]): string {
  const grupos = [...new Set(prints.map((p) => p.grupo))]
  const abas = grupos
    .map(
      (g, i) =>
        `<button type="button" aria-pressed="${i === 0}" data-grupo="${g}">${g} (${prints.filter((p) => p.grupo === g).length})</button>`,
    )
    .join('\n    ')

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Prints do site · estudos-física</title>
<style>
  :root { --bg:#f7f6f1; --card:#fff; --ink:#141419; --muted:#6f6f79; --line:#e6e3dc; --accent:#0e7490; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--ink); font:400 15px/1.5 system-ui, sans-serif; }
  header { padding: 1.6rem 1.5rem .6rem; max-width: 1200px; margin: 0 auto; display:flex; align-items:baseline; gap: 1rem; flex-wrap:wrap; }
  h1 { margin:0; font-size: 1.5rem; letter-spacing: -.02em; }
  header p { margin:0; color: var(--muted); font-size: .85rem; }
  main { max-width: 1200px; margin: 0 auto; padding: 0 1.5rem 2.5rem; }
  .abas { display:flex; gap:6px; flex-wrap:wrap; margin: 1rem 0; }
  .abas button { font: inherit; font-size: .85rem; border:1px solid var(--line); background: var(--card); color: var(--muted); border-radius: 999px; padding: .35rem .9rem; cursor:pointer; }
  .abas button[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color:#fff; }
  .barra { display:flex; justify-content:space-between; align-items:baseline; gap: 1rem; margin: 0 0 .6rem; flex-wrap:wrap; }
  .barra b { font-size: 1.05rem; }
  .barra code { color: var(--muted); font-size: .78rem; margin-left: .5rem; }
  .contador { font-family: ui-monospace, monospace; font-size: .8rem; color: var(--muted); }
  .quadro { background: var(--card); border:1px solid var(--line); border-radius: 14px; overflow: auto; max-height: 72vh; }
  .quadro img { display:block; width:100%; height:auto; }
  .controles { display:flex; align-items:center; gap: 8px; margin-top: .7rem; flex-wrap:wrap; }
  .controles button, .controles a { font: inherit; font-size: .85rem; border:1px solid var(--line); background: var(--card); border-radius: 8px; padding: .45rem .8rem; cursor:pointer; text-decoration:none; color: var(--ink); }
  .controles button:hover, .controles a:hover { border-color: var(--accent); color: var(--accent); }
  .controles a { margin-left:auto; }
  .miniaturas { display:flex; gap:8px; overflow-x:auto; padding: 4px 2px 10px; list-style:none; margin: 1rem 0 0; }
  .miniaturas button { border:2px solid transparent; border-radius: 8px; overflow:hidden; padding:0; background:none; cursor:pointer; flex: 0 0 auto; }
  .miniaturas img { display:block; width: 120px; height: 74px; object-fit: cover; object-position: top; background:#eee; }
  .miniaturas button[aria-current="true"] { border-color: var(--accent); }
  @media (max-width: 640px) { .quadro { max-height: 60vh; } .controles a { margin-left: 0; } }
</style>
</head>
<body>
<header>
  <h1>Prints do site</h1>
  <p>${prints.length} capturas · navegue com ← → · a imagem rola dentro do quadro</p>
</header>
<main>
  <div class="abas" aria-label="Grupos">
    ${abas}
  </div>

  <div class="barra">
    <span><b id="titulo"></b><code id="rota"></code></span>
    <span class="contador" id="contador"></span>
  </div>

  <div class="quadro" id="quadro">
    <a id="abrir-img" href="#" target="_blank" rel="noopener"><img id="imagem" alt=""></a>
  </div>

  <div class="controles">
    <button type="button" id="anterior">← anterior</button>
    <button type="button" id="proximo">próximo →</button>
    <a id="abrir" href="#" target="_blank" rel="noopener">abrir em tamanho real ↗</a>
  </div>

  <ol class="miniaturas" id="miniaturas"></ol>
</main>
<script>
  const prints = ${JSON.stringify(prints)};
  const grupos = ${JSON.stringify(grupos)};
  let grupo = grupos[0];
  let lista = [];
  let atual = 0;

  const el = (id) => document.getElementById(id);

  function mostrar(i) {
    atual = (i + lista.length) % lista.length;
    const p = lista[atual];
    el('titulo').textContent = p.titulo;
    el('rota').textContent = p.rota;
    el('contador').textContent = (atual + 1) + ' / ' + lista.length;
    const img = el('imagem');
    img.src = p.arquivo;
    img.alt = p.titulo;
    el('abrir-img').href = p.arquivo;
    el('abrir').href = p.arquivo;
    el('quadro').scrollTop = 0;
    const miniaturas = el('miniaturas').children;
    for (let j = 0; j < miniaturas.length; j++) {
      miniaturas[j].firstChild.setAttribute('aria-current', String(j === atual));
    }
    try {
      history.replaceState(null, '', '#' + p.arquivo.replace('.png', ''));
    } catch (e) {
      // file:// em alguns navegadores bloqueia replaceState; o carrossel funciona sem.
    }
  }

  function trocarGrupo(g, indice) {
    grupo = g;
    lista = prints.filter((p) => p.grupo === grupo);
    document.querySelectorAll('.abas button').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.grupo === g));
    });
    el('miniaturas').innerHTML = '';
    lista.forEach((p, i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', p.titulo);
      b.addEventListener('click', () => mostrar(i));
      const im = document.createElement('img');
      im.src = p.arquivo;
      im.alt = '';
      im.loading = 'lazy';
      b.appendChild(im);
      li.appendChild(b);
      el('miniaturas').appendChild(li);
    });
    mostrar(indice || 0);
  }

  document.querySelectorAll('.abas button').forEach((b) => {
    b.addEventListener('click', () => trocarGrupo(b.dataset.grupo));
  });
  el('anterior').addEventListener('click', () => mostrar(atual - 1));
  el('proximo').addEventListener('click', () => mostrar(atual + 1));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
    if (e.key === 'ArrowRight') mostrar(atual + 1);
  });

  const inicial = prints.findIndex((p) => p.arquivo.replace('.png', '') === location.hash.slice(1));
  if (inicial >= 0) {
    const alvo = prints[inicial];
    trocarGrupo(alvo.grupo, lista.findIndex((p) => p.arquivo === alvo.arquivo));
  } else {
    trocarGrupo(grupo);
  }
</script>
</body>
</html>
`
}

test('navega o site todo e gera os prints', async ({ page }) => {
  mkdirSync(PASTA, { recursive: true })
  const geradas: Print[] = []

  async function capturar(p: Pagina, grupo: string, arquivoNome: string, escuro = false) {
    await page.goto(p.rota)
    await page.waitForLoadState('networkidle')
    await page.evaluate((tema) => {
      if (tema) document.documentElement.setAttribute('data-theme', 'dark')
      else document.documentElement.removeAttribute('data-theme')
    }, escuro)
    // deixa a matemática e as fontes assentarem antes do print
    await page.waitForTimeout(500)
    await page.screenshot({ path: join(PASTA, `${arquivoNome}.png`), fullPage: true })
    geradas.push({ titulo: p.titulo, rota: p.rota, arquivo: `${arquivoNome}.png`, grupo })
  }

  await page.setViewportSize({ width: 1280, height: 800 })
  for (const p of PAGINAS) await capturar(p, 'Desktop · claro', p.nome)
  for (const nome of ESCURO) {
    const p = PAGINAS.find((x) => x.nome === nome)!
    await capturar(p, 'Desktop · escuro', `${nome}-escuro`, true)
  }

  await page.setViewportSize({ width: 390, height: 844 })
  for (const nome of CELULAR) {
    const p = PAGINAS.find((x) => x.nome === nome)!
    await capturar(p, 'Celular · claro', `${nome}-celular`)
  }

  writeFileSync(join(PASTA, 'index.html'), galeria(geradas))
  expect(geradas.length).toBe(PAGINAS.length + ESCURO.length + CELULAR.length)
})
