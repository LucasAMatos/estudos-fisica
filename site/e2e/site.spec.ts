import { expect, test } from '@playwright/test'

test('home e menu agrupado', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  // A faixa de busca da home abre o mesmo painel do Ctrl+K.
  await page.getByRole('button', { name: /Buscar disciplina, termo/ }).click()
  await expect(page.getByRole('combobox')).toBeVisible()
  await page.keyboard.press('Escape')

  await page.getByRole('button', { name: 'Curso' }).click()
  await page.getByRole('menuitem', { name: 'Grade curricular' }).click()
  await expect(page).toHaveURL(/\/grade$/)
})

test('menu do cabeçalho: abrir pelo teclado foca o primeiro item (#121)', async ({ page }) => {
  await page.goto('/')
  const gatilho = page.getByRole('button', { name: 'Curso' })
  await gatilho.focus()

  await page.keyboard.press('Enter')
  await expect(page.getByRole('menuitem', { name: 'Grade curricular' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(gatilho).toBeFocused()

  await page.keyboard.press('Space')
  await expect(page.getByRole('menuitem', { name: 'Grade curricular' })).toBeFocused()
})

test('rodapé mostra a versão do site', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.footer .versao')).toHaveText(/^v\d+\.\d+\.\d+/)
  // #52 e #53: no desktop o rodapé fica sempre visível, com a licença.
  // No celular ele é static de propósito (#91): só aparece ao rolar.
  if ((page.viewportSize()?.width ?? 0) > 640) {
    await expect(page.locator('.footer')).toBeInViewport()
  } else {
    await page.locator('.footer').scrollIntoViewIfNeeded()
    await expect(page.locator('.footer')).toBeInViewport()
  }
  await expect(page.getByRole('link', { name: 'Licença MIT' })).toBeVisible()
})

test('grade lista disciplinas e botões de exportação', async ({ page }) => {
  await page.goto('/grade/licenciatura')
  await expect(page.getByRole('heading', { name: '1º ano', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: /2FIS117/ })).toBeVisible()
  await expect(page.getByRole('button', { name: 'PDF' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'CSV' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'JSON' })).toHaveCount(0)
  // #119: o seletor de exportação tem nome acessível.
  await expect(page.getByRole('combobox', { name: 'Ano para exportar' })).toBeVisible()
})

test('tábuas renderizam KaTeX e filtram', async ({ page }) => {
  await page.goto('/tabuas/integrais')
  await expect(page.locator('.katex').first()).toBeVisible()
  const antes = await page.locator('.formula').count()
  expect(antes).toBeGreaterThan(1)
  await page.getByLabel('Filtrar fórmulas').fill('gaussiana')
  await expect(page.locator('.formula')).toHaveCount(1)
  await expect(page.getByText('Gaussiana', { exact: true })).toBeVisible()
})

test('busca global (Ctrl+K) navega para o resultado', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: /Abrir busca/ })).toBeVisible()
  await page.keyboard.press('Control+k')
  const input = page.getByRole('combobox')
  await expect(input).toBeVisible()
  await input.fill('gaussiana')
  await expect(page.getByRole('option', { name: /Gaussiana/ })).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/tabuas\/integrais/)
})

test('envia sugestão pelo formulário', async ({ page }) => {
  await page.goto('/sugestoes')
  await page.getByLabel('Sua sugestão *').fill('E2E: sugestão criada por teste automatizado')
  await page.getByRole('button', { name: 'Enviar sugestão' }).click()
  await expect(page.getByText('Recebido!')).toBeVisible()
})

test('envia mensagem pelo formulário de contato', async ({ page }) => {
  await page.goto('/contato')
  await page.getByLabel('Nome *').fill('Teste E2E')
  await page.getByLabel('Seu e-mail *').fill('teste@exemplo.com')
  await page.getByLabel('Assunto *').selectOption('outro')
  await page.getByLabel('Mensagem *').fill('Mensagem criada por teste automatizado do contato')
  await page.getByRole('button', { name: 'Enviar mensagem' }).click()
  await expect(page.getByText('Mensagem recebida!')).toBeVisible()
})

test('formulários de contato e sugestões usam autocomplete (#123)', async ({ page }) => {
  await page.goto('/contato')
  await expect(page.getByLabel('Nome *')).toHaveAttribute('autocomplete', 'name')
  await expect(page.getByLabel('Seu e-mail *')).toHaveAttribute('autocomplete', 'email')

  await page.goto('/sugestoes')
  await expect(page.getByLabel('Contato (opcional)')).toHaveAttribute('autocomplete', 'email')
})

test('alterna o tema claro/escuro', async ({ page }) => {
  await page.goto('/')
  const botao = page.getByRole('button', { name: /Tema:/ })
  await botao.click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await botao.click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('progresso de exercícios persiste após reload', async ({ page }) => {
  await page.goto('/exercicios/halliday')
  await page.getByRole('checkbox').first().check()
  await page.reload()
  await expect(page.getByRole('checkbox').first()).toBeChecked()
})

test('listas de exercícios: filtro e gabarito', async ({ page }) => {
  await page.goto('/exercicios/listas')
  await expect(page.getByRole('heading', { name: 'Listas de exercícios' })).toBeVisible()

  await page.locator('#filtro-nivel').selectOption('basico')
  await expect(page.getByRole('link', { name: /Movimento em uma dimensão/ })).toHaveCount(0)

  await page.locator('#filtro-disciplina').selectOption('2MAT165')
  const card = page.getByRole('link', { name: /Limites e derivadas/ })
  await expect(card).toBeVisible()

  await card.click()
  await expect(page.getByRole('heading', { name: 'Limites e derivadas' })).toBeVisible()
  await expect(page.locator('.katex').first()).toBeVisible()

  const primeiro = page.locator('.ex').first()
  await primeiro.getByRole('button', { name: 'Mostrar resposta' }).click()
  await expect(primeiro.getByRole('button', { name: 'Esconder resposta' })).toBeVisible()
  await expect(page.locator('#gabarito-1')).toBeVisible()
  // “Copiar LaTeX” está implementado, mas oculto pela flag (#84).
  await expect(primeiro.getByRole('button', { name: 'Copiar LaTeX' })).toHaveCount(0)

  await page.getByRole('button', { name: 'Mostrar todos os gabaritos' }).click()
  await expect(page.getByRole('button', { name: 'Esconder todos os gabaritos' })).toBeVisible()
  await expect(page.locator('.ex-gabarito .resposta')).toHaveCount(6)

  // #62: a lista só oferece impressão/PDF.
  await expect(page.getByRole('button', { name: 'Imprimir / PDF' })).toBeVisible()
  await expect(page.getByRole('button', { name: /^Baixar / })).toHaveCount(0)
})

test('override de flag não funciona no build de produção (#84)', async ({ page }) => {
  await page.goto('/exercicios/lista/stewart-cap2?flag=copiarLatex')
  await expect(page.locator('.ex').first()).toBeVisible()
  await expect(page.getByRole('button', { name: 'Copiar LaTeX' })).toHaveCount(0)
})

test('lista de exercícios abre com resolução recolhível', async ({ page }) => {
  await page.goto('/exercicios/halliday')
  await page.getByRole('link', { name: /Movimento em uma dimensão/ }).first().click()
  await expect(page.getByRole('heading', { level: 1, name: 'Movimento em uma dimensão' })).toBeVisible()
  const sol = page.locator('details.sol').first()
  await expect(sol).toHaveJSProperty('open', false)
  await sol.locator('summary').click()
  await expect(sol).toHaveJSProperty('open', true)
  await expect(sol.getByText('Estratégia.')).toBeVisible()
})

test('404 amigável', async ({ page }) => {
  await page.goto('/nao-existe')
  await expect(page.getByText('Essa página sumiu no vácuo.')).toBeVisible()
})

test('título da aba muda em todas as rotas (#118)', async ({ page }) => {
  const rotas: [string, string][] = [
    ['/fluxograma', 'Fluxograma · estudos-física'],
    ['/tabuas', 'Tábuas de cálculo · estudos-física'],
    ['/referencias', 'Referências · estudos-física'],
    ['/admin', 'Moderação · estudos-física'],
    ['/conteudo', 'Mapa do site · estudos-física'],
    ['/exercicios', 'Exercícios · estudos-física'],
    ['/grade', 'Grade curricular · estudos-física'],
    ['/nao-existe', 'Página não encontrada · estudos-física'],
  ]
  for (const [rota, titulo] of rotas) {
    await page.goto(rota)
    await expect(page, rota).toHaveTitle(titulo)
  }
})

test('glossário no drawer agrupa, filtra, expande e liga à disciplina (#83)', async ({ page }) => {
  await page.goto('/?glossario=1')
  const drawer = page.getByRole('dialog', { name: 'Glossário' })
  await expect(drawer).toBeVisible()
  await expect(drawer.getByRole('button', { name: /^Momento angular/ })).toBeVisible()
  await expect(drawer.getByRole('button', { name: /^Vetor/ })).toBeVisible()

  const busca = drawer.getByLabel('Buscar termo, definição ou sinônimo')
  await busca.fill('momento angular')
  await expect(drawer.getByRole('button', { name: /^Momento angular/ })).toBeVisible()
  await expect(drawer.getByRole('button', { name: /^Vetor/ })).toHaveCount(0)

  await busca.fill('zzzznada')
  await expect(drawer.getByText('Nada encontrado. Tente um termo mais curto.')).toBeVisible()

  await busca.fill('')
  await drawer.getByRole('button', { name: /^Vetor/ }).click()
  await expect(drawer.getByRole('button', { name: /^Vetor/ })).toHaveAttribute(
    'aria-expanded',
    'true',
  )
  await drawer.getByRole('link', { name: 'Física Geral I' }).click()
  await expect(page).toHaveURL(/\/disciplina\/2FIS117/)

  // A busca global leva ao termo certo no drawer.
  await page.goto('/')
  await expect(page.getByRole('button', { name: /Abrir busca/ })).toBeVisible()
  await page.keyboard.press('Control+k')
  await page.getByRole('combobox').fill('momento angular')
  await page.getByRole('option', { name: /Momento angular/ }).click()
  await expect(page).toHaveURL(/\?glossario=momento-angular$/)
  await expect(
    page
      .getByRole('dialog', { name: 'Glossário' })
      .getByRole('button', { name: /^Momento angular/ }),
  ).toHaveAttribute('aria-expanded', 'true')
})

test('/glossario redireciona para o drawer no termo (#83)', async ({ page }) => {
  await page.goto('/glossario#vetor')
  await expect(page).toHaveURL(/\/\?glossario=vetor$/)
  const drawer = page.getByRole('dialog', { name: 'Glossário' })
  await expect(drawer).toBeVisible()
  await expect(drawer.getByRole('button', { name: /^Vetor/ })).toHaveAttribute(
    'aria-expanded',
    'true',
  )

  await page.goto('/glossario')
  await expect(page).toHaveURL(/\/\?glossario=1$/)
  await expect(page.getByRole('dialog', { name: 'Glossário' })).toBeVisible()
})

test('API de conteúdo serve o glossário com ETag e 304 (#85)', async ({ request }) => {
  const resposta = await request.get('/api/glossario')
  expect(resposta.status()).toBe(200)
  expect(resposta.headers()['cache-control']).toContain('public')
  const etag = resposta.headers()['etag']
  expect(etag).toBeTruthy()
  const corpo = await resposta.json()
  expect(corpo.ok).toBe(true)
  expect(corpo.termos.length).toBeGreaterThan(0)
  expect(corpo.termos[0]).toMatchObject({ id: expect.any(String), termo: expect.any(String) })

  const segunda = await request.get('/api/glossario', { headers: { 'If-None-Match': etag } })
  expect(segunda.status()).toBe(304)
})

test('drawer mostra erro da API e permite tentar de novo (#85)', async ({ page }) => {
  let falhas = 1
  await page.route('**/api/glossario', (route) => {
    if (falhas-- > 0) return route.fulfill({ status: 500, body: 'erro' })
    return route.continue()
  })

  await page.goto('/?glossario=1')
  const drawer = page.getByRole('dialog', { name: 'Glossário' })
  await expect(drawer.getByText('Não foi possível carregar o glossário.')).toBeVisible()
  await drawer.getByRole('button', { name: 'Tentar de novo' }).click()
  await expect(drawer.getByRole('button', { name: /^Vetor/ })).toBeVisible()
})

const noticiasFake = {
  ok: true,
  atualizadoEm: '2026-12-22T00:00:00.000Z',
  noticias: [
    {
      titulo: 'Buracos negros se fundem',
      fonte: 'Physics World',
      data: '2026-12-22T12:00:00.000Z',
      resumo: 'Um resumo de teste.',
      link: 'https://exemplo.com/a',
    },
    {
      titulo: 'Qubits mais estáveis',
      fonte: 'Quanta Magazine',
      data: '2026-12-21T12:00:00.000Z',
      resumo: 'Outro resumo.',
      link: 'https://exemplo.com/b',
    },
    {
      titulo: 'Fusão nuclear avança',
      fonte: 'ScienceDaily',
      data: '2026-12-20T12:00:00.000Z',
      resumo: '',
      link: 'https://exemplo.com/c',
    },
  ],
}

test('notícias na home: ocultar sem salto e reexibir volta à seção (#86, #110)', async ({ page }) => {
  await page.route('**/api/noticias', (route) => route.fulfill({ json: noticiasFake }))
  await page.goto('/')

  const secao = page.locator('.home-noticias')
  await expect(secao.getByRole('heading', { name: 'Notícias de física' })).toBeVisible()
  const link = secao.getByRole('link', { name: 'Buracos negros se fundem' })
  await expect(link).toBeVisible()
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(link).toHaveAttribute('rel', /noopener/)

  const ocultar = page.getByRole('button', { name: 'Ocultar notícias da home' })
  await ocultar.scrollIntoViewIfNeeded()
  await ocultar.click()
  const mostrar = secao.getByRole('button', { name: 'Mostrar', exact: true })
  await expect(mostrar).toBeVisible()
  // O foco vai para o Mostrar sem rolar a página: a seção continua na tela.
  await expect(mostrar).toBeFocused()
  await expect(secao).toBeInViewport()

  await page.reload()
  await expect(page.getByText('Notícias ocultas.')).toBeVisible()

  await page.locator('.footer').scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: 'Mostrar notícias' }).click()
  await expect(page.getByRole('heading', { name: 'Notícias de física' })).toBeInViewport()
  await expect(page.getByRole('button', { name: 'Mostrar notícias' })).toHaveCount(0)
})

test('card de notícia é clicável no card inteiro pelo link do título (#109)', async ({ page }) => {
  await page.route('**/api/noticias', (route) => route.fulfill({ json: noticiasFake }))
  await page.goto('/')

  const card = page.locator('.noticia-card').first()
  // Centraliza o card: o rodapé fixo do desktop/tablet não pode cobrir o ponto.
  await card.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
  // Um único link por card.
  await expect(card.getByRole('link')).toHaveCount(1)

  const caixa = await card.boundingBox()
  expect(caixa).not.toBeNull()
  const alvo = await page.evaluate(
    ({ x, y }) => {
      const el = document.elementFromPoint(x, y)
      return el?.closest('a')?.className ?? null
    },
    { x: caixa!.x + caixa!.width / 2, y: caixa!.y + caixa!.height / 2 },
  )
  expect(alvo).toContain('noticia-titulo')
})

test('notícias: erro não quebra a home e o retry carrega (#86)', async ({ page }) => {
  let falhas = 1
  await page.route('**/api/noticias', (route) => {
    if (falhas-- > 0) return route.fulfill({ status: 502, json: { ok: false } })
    return route.fulfill({ json: noticiasFake })
  })

  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByText('Não foi possível carregar as notícias.')).toBeVisible()
  await page.getByRole('button', { name: 'Tentar de novo' }).click()
  await expect(page.getByRole('link', { name: 'Buracos negros se fundem' })).toBeVisible()
})

test('notícias: estado vazio (#86)', async ({ page }) => {
  await page.route('**/api/noticias', (route) =>
    route.fulfill({ json: { ok: true, noticias: [] } }),
  )
  await page.goto('/')
  await expect(page.getByText('Nenhuma notícia agora.')).toBeVisible()
})

test('guia de ABNT copia exemplo e mantém o checklist', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/abnt')
  await expect(page.getByRole('heading', { name: 'Guia de ABNT' })).toBeVisible()

  await page.getByRole('button', { name: 'Copiar exemplo de Livro' }).click()
  await expect(page.getByRole('button', { name: 'Copiar exemplo de Livro' })).toHaveText('copiado!')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('HALLIDAY, David')

  const primeiro = page.locator('.abnt-checklist input').first()
  await primeiro.check()
  await page.reload()
  await expect(page.locator('.abnt-checklist input').first()).toBeChecked()
})

test('modelos de relatório: abas, cópia, download e checklist', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/relatorios')
  await expect(page.getByRole('heading', { name: 'Modelos de relatório' })).toBeVisible()

  await page.getByRole('button', { name: 'LaTeX' }).click()
  await expect(page.locator('.modelo-codigo')).toContainText('\\documentclass')

  await page.getByRole('button', { name: 'Copiar', exact: true }).click()
  await expect(page.getByRole('button', { name: 'copiado!' })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('\\documentclass')

  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Baixar relatorio.tex' }).click()
  expect((await download).suggestedFilename()).toBe('relatorio.tex')

  const primeiro = page.locator('.relatorios-checklist input').first()
  await primeiro.check()
  await page.reload()
  await expect(page.locator('.relatorios-checklist input').first()).toBeChecked()
})

test('pwa registra service worker e manifest', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', /manifest/)
  await expect
    .poll(
      async () =>
        page.evaluate(async () => {
          const reg = await navigator.serviceWorker.ready
          return reg.active?.state ?? null
        }),
      { timeout: 10_000 },
    )
    .toBe('activated')
})

test('toast do PWA fica acima do rodapé fixo (#120)', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() =>
    window.dispatchEvent(new Event('beforeinstallprompt', { cancelable: true })),
  )
  const toast = page.locator('.pwa-toast')
  await expect(toast).toBeVisible()

  const caixas = await page.evaluate(() => {
    const toast = document.querySelector('.pwa-toast')!.getBoundingClientRect()
    const rodape = document.querySelector('.footer')!.getBoundingClientRect()
    return {
      toastBottom: toast.bottom,
      rodapeTop: rodape.top,
      rodapePosicao: getComputedStyle(document.querySelector('.footer')!).position,
    }
  })
  // Acima de 640px o rodapé é sticky; abaixo é static e o toast pode ficar no chão.
  if ((page.viewportSize()?.width ?? 0) > 640) {
    expect(caixas.rodapePosicao).toBe('sticky')
    expect(caixas.toastBottom).toBeLessThanOrEqual(caixas.rodapeTop + 0.5)
  } else {
    expect(caixas.rodapePosicao).toBe('static')
  }
})

test('navega offline depois de visitar', async ({ page, context }) => {
  await page.goto('/tabuas/derivadas')
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
  })
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Tábuas de cálculo' })).toBeVisible()
  await context.setOffline(true)
  await page.goto('/tabuas/derivadas')
  await expect(page.getByRole('heading', { name: 'Tábuas de cálculo' })).toBeVisible()
  await context.setOffline(false)
})

test('glossário abre offline depois de visitado (#85)', async ({ page, context }) => {
  const drawer = page.getByRole('dialog', { name: 'Glossário' })
  const vetor = drawer.getByRole('button', { name: /^Vetor/ })

  await page.goto('/?glossario=1')
  await expect(vetor).toBeVisible()
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
  })
  await page.reload()
  await expect(vetor).toBeVisible()

  await context.setOffline(true)
  await page.goto('/?glossario=1')
  await expect(vetor).toBeVisible()
  await context.setOffline(false)
})

test.describe('mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('sem overflow horizontal no fluxograma, /sugestoes e grades (#88, #93, #106)', async ({
    page,
  }) => {
    for (const largura of [320, 360, 390]) {
      await page.setViewportSize({ width: largura, height: 844 })
      for (const rota of [
        '/fluxograma',
        '/sugestoes',
        '/grade/licenciatura',
        '/grade/bacharelado',
      ]) {
        await page.goto(rota)
        const medidas = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          cliente: document.documentElement.clientWidth,
        }))
        expect(medidas.scroll, `${rota} em ${largura}px`).toBe(medidas.cliente)
      }
    }
  })

  test('alvos de toque com pelo menos 44px (#90, #112)', async ({ page }) => {
    const seletor = [
      'button:not(.busca-item)',
      'summary',
      '.tab',
      '.header a',
      '.header button',
      '.footer a',
      '.abnt-indice a',
      '.glossario-letras button',
      '.sumario a',
      'a.chip-link',
      '.ex-link',
    ].join(', ')
    for (const rota of [
      '/',
      '/tabuas/derivadas',
      '/abnt',
      '/referencias/licenciatura',
      '/exercicios/lista/stewart-cap2',
      '/?glossario=1',
    ]) {
      await page.goto(rota)
      const pequenos = await page.evaluate((sel) => {
        const achados: string[] = []
        for (const el of document.querySelectorAll<HTMLElement>(sel)) {
          const r = el.getBoundingClientRect()
          if (!r.width || !r.height) continue
          if (r.width < 43.5 || r.height < 43.5) {
            achados.push(
              `${el.tagName.toLowerCase()}.${el.className} ${Math.round(r.width)}x${Math.round(r.height)}`,
            )
          }
        }
        return achados
      }, seletor)
      expect(pequenos, rota).toEqual([])
    }
  })

  test('rodapé não fica fixo no celular (#91)', async ({ page }) => {
    await page.goto('/grade/licenciatura')
    await expect(page.locator('.footer')).toHaveCSS('position', 'static')
  })

  test('toast do PWA some quando o drawer do glossário abre (#89)', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('button', { name: 'Abrir glossário' })).toBeVisible()
    await page.evaluate(() =>
      window.dispatchEvent(new Event('beforeinstallprompt', { cancelable: true })),
    )
    const toast = page.locator('.pwa-toast')
    await expect(toast).toBeVisible()
    await page.getByRole('button', { name: 'Abrir glossário' }).click()
    await expect(page.getByRole('dialog', { name: 'Glossário' })).toBeVisible()
    await expect(toast).toBeHidden()
  })

  test('cabeçalho do celular compacto, no máximo duas linhas (#104)', async ({ page }) => {
    await page.goto('/')
    const altura = await page.locator('.header').evaluate((el) => el.getBoundingClientRect().height)
    expect(altura).toBeLessThan(120)
    // Nada escondido: marca, busca, glossário, curso, ferramentas, sobre e tema.
    const cabecalho = page.locator('.header')
    await expect(cabecalho.getByRole('link', { name: /estudos-física/ })).toBeVisible()
    await expect(cabecalho.getByRole('button', { name: 'Abrir busca (Ctrl+K)' })).toBeVisible()
    await expect(cabecalho.getByRole('button', { name: 'Abrir glossário' })).toBeVisible()
    for (const grupo of ['Curso', 'Ferramentas', 'Sobre']) {
      await expect(cabecalho.getByRole('button', { name: grupo })).toBeAttached()
    }
    await expect(cabecalho.getByRole('button', { name: /Tema:/ })).toBeVisible()
  })

  test('âncora interna fica abaixo do cabeçalho fixo (#107)', async ({ page }) => {
    await page.goto('/abnt')
    const sumario = page.locator('details.sumario')
    await sumario.locator('summary').click()
    await sumario.getByRole('link', { name: /Erros comuns/ }).click()

    await expect
      .poll(() =>
        page.evaluate(() => {
          const cabecalho = document.querySelector('.header')!.getBoundingClientRect()
          const titulo = [...document.querySelectorAll<HTMLElement>('#conteudo h2')].find((h) =>
            h.textContent?.includes('Erros comuns'),
          )
          if (!titulo) return false
          return titulo.getBoundingClientRect().top >= cabecalho.bottom
        }),
      )
      .toBe(true)
  })

  test('44px e 16px valem em paisagem e tablet (#105)', async ({ page }) => {
    for (const tela of [
      { width: 851, height: 393 },
      { width: 768, height: 1024 },
    ]) {
      const nome = `${tela.width}x${tela.height}`
      await page.setViewportSize(tela)
      await page.goto('/contato')
      await expect(page.locator('.field input').first()).toBeVisible()
      const medida = await page.evaluate(() => {
        const tamanho = (sel: string) => {
          const el = document.querySelector<HTMLElement>(sel)
          if (!el) return null
          const r = el.getBoundingClientRect()
          return { w: r.width, h: r.height }
        }
        const campo = document.querySelector<HTMLElement>('.field input')
        return {
          tema: tamanho('.tema-botao'),
          nav: tamanho('.nav-grupo-botao'),
          busca: tamanho('.busca-botao'),
          fonte: campo ? parseFloat(getComputedStyle(campo).fontSize) : 0,
        }
      })
      for (const [alvo, tamanho] of [
        ['tema', medida.tema],
        ['nav', medida.nav],
        ['busca', medida.busca],
      ] as const) {
        expect(tamanho, `${alvo} em ${nome}`).not.toBeNull()
        expect(tamanho!.w, `${alvo} em ${nome}`).toBeGreaterThanOrEqual(43.5)
        expect(tamanho!.h, `${alvo} em ${nome}`).toBeGreaterThanOrEqual(43.5)
      }
      expect(medida.fonte, `input em ${nome}`).toBeGreaterThanOrEqual(16)

      await page.goto('/?glossario=1')
      for (const [alvo, seletor] of [
        ['fechar do glossário', '.glossario-drawer-fechar'],
        ['letra do glossário', '.glossario-letras button'],
      ] as const) {
        const caixa = await page.locator(seletor).first().boundingBox()
        expect(caixa, `${alvo} em ${nome}`).not.toBeNull()
        expect(caixa!.width, `${alvo} em ${nome}`).toBeGreaterThanOrEqual(43.5)
        expect(caixa!.height, `${alvo} em ${nome}`).toBeGreaterThanOrEqual(43.5)
      }

      await page.goto('/exercicios/lista/stewart-cap2')
      const exLink = await page.locator('.ex-link').first().boundingBox()
      expect(exLink, `ex-link em ${nome}`).not.toBeNull()
      expect(exLink!.width, `ex-link em ${nome}`).toBeGreaterThanOrEqual(43.5)
      expect(exLink!.height, `ex-link em ${nome}`).toBeGreaterThanOrEqual(43.5)
    }
  })

  test('notícias: 3 no celular com ver mais (#108)', async ({ page }) => {
    const muitas = {
      ...noticiasFake,
      noticias: [
        ...noticiasFake.noticias,
        {
          titulo: 'Nova descoberta',
          fonte: 'Phys.org',
          data: '2026-12-19T12:00:00.000Z',
          resumo: 'Mais um resumo.',
          link: 'https://exemplo.com/d',
        },
        {
          titulo: 'Outra notícia',
          fonte: 'Physics World',
          data: '2026-12-18T12:00:00.000Z',
          resumo: 'Resumo final.',
          link: 'https://exemplo.com/e',
        },
      ],
    }
    await page.route('**/api/noticias', (route) => route.fulfill({ json: muitas }))
    await page.goto('/')

    const secao = page.locator('.home-noticias')
    await expect(secao.locator('.noticia-card')).toHaveCount(3)
    const verMais = secao.getByRole('button', { name: 'Ver mais notícias (2)' })
    await expect(verMais).toHaveAttribute('aria-expanded', 'false')

    // O resumo fica limitado a 2 linhas no celular.
    await expect
      .poll(() =>
        secao
          .locator('.noticia-resumo')
          .first()
          .evaluate((el) => getComputedStyle(el).getPropertyValue('-webkit-line-clamp').trim()),
      )
      .toBe('2')

    await verMais.click()
    await expect(secao.locator('.noticia-card')).toHaveCount(5)
    await expect(secao.getByRole('button', { name: 'Ver menos notícias' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })

  test('drawer do glossário sobra lista em paisagem (#111)', async ({ page }) => {
    await page.setViewportSize({ width: 851, height: 393 })
    await page.goto('/?glossario=1')
    const drawer = page.getByRole('dialog', { name: 'Glossário' })
    await expect(drawer.locator('.glossario-drawer-item').first()).toBeVisible()

    const altura = await drawer
      .locator('.glossario-drawer-lista')
      .evaluate((el) => el.getBoundingClientRect().height)
    expect(altura).toBeGreaterThan(180)
    await expect(drawer.locator('.glossario-drawer-rodape')).toBeHidden()
    // As letras ficam numa fileira rolável.
    await expect
      .poll(() =>
        drawer
          .locator('.glossario-letras')
          .evaluate((el) => getComputedStyle(el).flexWrap),
      )
      .toBe('nowrap')
  })

  test('busca global no celular: fechar e sem atalhos de teclado (#113)', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /Abrir busca/ }).click()
    const modal = page.getByRole('dialog', { name: 'Busca global' })
    await expect(modal).toBeVisible()
    await expect(modal.getByRole('combobox', { name: 'Buscar no site' })).toBeVisible()

    const fechar = modal.getByRole('button', { name: 'Fechar busca' })
    const caixa = await fechar.boundingBox()
    expect(caixa).not.toBeNull()
    expect(caixa!.width).toBeGreaterThanOrEqual(43.5)
    expect(caixa!.height).toBeGreaterThanOrEqual(43.5)

    await expect(modal.locator('.busca-rodape')).toBeHidden()
    await fechar.click()
    await expect(modal).toBeHidden()
  })

  test('home em paisagem mostra o h1 na primeira dobra (#115)', async ({ page }) => {
    await page.setViewportSize({ width: 851, height: 393 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport({ ratio: 1 })
  })
})

test('falha ao carregar uma rota lazy mostra erro amigável (#68)', async ({ page }) => {
  await page.route(/\/assets\/Grade-.*\.js$/, (route) => route.abort())
  await page.goto('/grade')
  await expect(page.getByText('Não foi possível carregar esta página.')).toBeVisible()
  // Header e footer continuam no lugar.
  await expect(page.locator('.header')).toBeVisible()
  await expect(page.locator('.footer')).toBeVisible()
  await page.getByRole('link', { name: 'Voltar ao início' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('impressão força tema claro mesmo no tema escuro (#69)', async ({ page }) => {
  await page.goto('/exercicios/lista/stewart-cap2')
  const botao = page.getByRole('button', { name: /Tema:/ })
  while ((await page.locator('html').getAttribute('data-theme')) !== 'dark') await botao.click()

  await page.locator('details.sol').first().locator('summary').click()
  await expect(page.locator('.estrategia').first()).toBeVisible()
  await expect(page.locator('.passos > li').first()).toBeVisible()
  await page.locator('.ex').first().getByRole('button', { name: 'Mostrar resposta' }).click()
  await expect(page.locator('.resposta').first()).toBeVisible()
  await page.emulateMedia({ media: 'print' })

  const luminancias = await page.evaluate(() => {
    const lum = (cor: string) => {
      const [r, g, b] = (cor.match(/\d+/g) ?? ['0', '0', '0']).map(Number)
      const lin = (v: number) => {
        v /= 255
        return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
      }
      return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
    }
    const estrategia = document.querySelector('.estrategia') as HTMLElement
    const passo = document.querySelector('.passos > li') as HTMLElement
    const resposta = document.querySelector('.resposta') as HTMLElement
    return {
      estrategia: lum(getComputedStyle(estrategia).backgroundColor),
      passo: lum(getComputedStyle(passo, '::before').backgroundColor),
      resposta: lum(getComputedStyle(resposta).backgroundColor),
    }
  })
  expect(luminancias.estrategia).toBeGreaterThan(0.5)
  expect(luminancias.passo).toBeGreaterThan(0.5)
  expect(luminancias.resposta).toBeGreaterThan(0.5)
})

test('grade: trocar de curso reseta o ano da exportação (#70)', async ({ page }) => {
  await page.goto('/grade/licenciatura')
  const select = page.locator('.grade-export select')
  await select.selectOption('5º ano')
  await page.getByRole('link', { name: 'Bacharelado' }).click()
  await expect(page).toHaveURL(/\/grade\/bacharelado/)
  await expect(select).toHaveValue('todos')
})

test('busca: setas mantêm a opção ativa visível (#71)', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: /Abrir busca/ })).toBeVisible()
  await page.keyboard.press('Control+k')
  const input = page.getByRole('combobox')
  await input.fill('de')
  await expect(page.getByRole('option').first()).toBeVisible()
  await expect
    .poll(() =>
      page.evaluate(() => {
        const lista = document.getElementById('busca-lista') as HTMLElement
        return lista.scrollHeight > lista.clientHeight
      }),
    )
    .toBe(true)
  for (let i = 0; i < 15; i++) await page.keyboard.press('ArrowDown')
  // A rolagem acontece no efeito do React depois do último ArrowDown: espera
  // o item ativo entrar nos limites da lista em vez de ler na hora. A
  // tolerância de 1px cobre o arredondamento do scrollTop (sobra < 1px físico).
  await expect
    .poll(() =>
      page.evaluate(() => {
        const ativo = document.querySelector('.busca-item.ativo') as HTMLElement
        const lista = document.getElementById('busca-lista') as HTMLElement
        const a = ativo.getBoundingClientRect()
        const l = lista.getBoundingClientRect()
        return a.top >= l.top - 1 && a.bottom <= l.bottom + 1
      }),
    )
    .toBe(true)
})

test('troca de rota move o foco para o conteúdo (#72)', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Curso' }).click()
  await page.getByRole('menuitem', { name: 'Grade curricular' }).click()
  await expect(page).toHaveURL(/\/grade$/)
  await expect(page.locator('#conteudo')).toBeFocused()
})

test('home pergunta o curso e a escolha é lembrada (#54, #55)', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'De qual curso você é?' })).toBeVisible()

  await page.locator('.home-cursos').getByRole('link', { name: /Bacharelado/ }).click()
  await expect(page).toHaveURL(/\/grade\/bacharelado/)
  await expect(page.locator('.tabs .tab.active')).toHaveText('Bacharelado')

  // Persiste: /grade sem curso abre no curso respondido.
  await page.goto('/grade')
  await expect(page.locator('.tabs .tab.active')).toHaveText('Bacharelado')

  // Referências usam a mesma escolha.
  await page.goto('/referencias')
  await expect(page.locator('.tabs .tab.active')).toHaveText('Bacharelado')

  // Esquecer volta ao estado inicial.
  await page.goto('/')
  await page.getByRole('button', { name: 'Esquecer escolha' }).click()
  await page.goto('/grade')
  await expect(page.locator('.cards')).toBeVisible()
})

test('grade semestral com tabela de anuais (#57)', async ({ page }) => {
  await page.goto('/grade/bacharelado')
  await expect(page.getByRole('heading', { name: '1º semestre' }).first()).toBeVisible()
  await expect(page.getByRole('heading', { name: '2º semestre' }).first()).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Disciplinas anuais' }).first()).toBeVisible()
  await expect(page.locator('.grade-anuais table').first()).toBeVisible()

  // No celular, os semestres empilham.
  await page.setViewportSize({ width: 390, height: 800 })
  const colunas = await page
    .locator('.grade-semestres')
    .first()
    .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length)
  expect(colunas).toBe(1)
})

test('fluxograma: dica embaixo e painel só com seleção (#58, #116)', async ({ page }) => {
  await page.goto('/fluxograma')
  await expect(page.locator('.fluxo-panel')).toHaveCount(0)
  const dica = page.locator('.fluxo-dica')
  await expect(dica).toBeVisible()

  // A dica vem depois do diagrama no DOM.
  const depois = await page.evaluate(() => {
    const scroll = document.querySelector('.fluxo-scroll')!
    const p = document.querySelector('.fluxo-dica')!
    return !!(scroll.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING)
  })
  expect(depois).toBe(true)

  await page.locator('.fluxo-node').first().click()
  await expect(page.locator('.fluxo-panel')).toBeVisible()
  await expect(page.getByRole('heading', { name: /Exige antes/ })).toBeVisible()

  // #116: com a seleção a dica some e o painel fica na coluna da direita.
  await expect(dica).toHaveCount(0)
  if ((page.viewportSize()?.width ?? 0) > 900) {
    const caixas = await page.evaluate(() => {
      const layout = document.querySelector('.fluxo-layout')!.getBoundingClientRect()
      const diagrama = document.querySelector('.fluxo-diagrama')!.getBoundingClientRect()
      const painel = document.querySelector('.fluxo-panel')!.getBoundingClientRect()
      return {
        layout: { top: layout.top, width: layout.width },
        diagrama: { right: diagrama.right, width: diagrama.width },
        painel: { left: painel.left, top: painel.top },
      }
    })
    // Mesma linha do diagrama, à direita, e o board fica com o 1fr do layout.
    expect(Math.abs(caixas.painel.top - caixas.layout.top)).toBeLessThan(2)
    expect(caixas.painel.left).toBeGreaterThanOrEqual(caixas.diagrama.right)
    expect(caixas.diagrama.width).toBeGreaterThan(caixas.layout.width / 2)
  }

  await page.getByRole('button', { name: 'Limpar seleção' }).click()
  await expect(page.locator('.fluxo-panel')).toHaveCount(0)
  await expect(dica).toBeVisible()
})

test.describe('desktop', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('fluxograma usa a largura do desktop, sem overflow e com dica (#117)', async ({ page }) => {
    await page.goto('/fluxograma')
    const scroll = page.locator('.fluxo-scroll')
    await expect(scroll).toBeVisible()

    const medidas = await scroll.evaluate((el) => ({
      cliente: el.clientWidth,
      conteudo: el.scrollWidth,
    }))
    // O fluxograma usa o container largo (1400px), não os 980px do resto do site.
    expect(medidas.cliente).toBeGreaterThan(1100)
    expect(medidas.conteudo).toBeGreaterThan(medidas.cliente)

    // A dica de arrastar aparece no desktop também quando há colunas fora da tela.
    await expect(page.locator('.dica-scroll')).toBeVisible()

    // A página em si não ganha rolagem horizontal.
    const pagina = await page.evaluate(() => ({
      conteudo: document.documentElement.scrollWidth,
      cliente: document.documentElement.clientWidth,
    }))
    expect(pagina.conteudo).toBe(pagina.cliente)

    // Na visão por ano tudo cabe: a dica some.
    await page.getByRole('button', { name: 'Por ano' }).click()
    await expect(page.locator('.dica-scroll')).toHaveCount(0)
  })
})

test('glossário abre em drawer em qualquer página (#61)', async ({ page }) => {
  await page.goto('/grade')
  await page.getByRole('button', { name: 'Abrir glossário' }).click()
  const drawer = page.getByRole('dialog', { name: 'Glossário' })
  await expect(drawer).toBeVisible()
  await expect(page).toHaveURL(/\/grade\?glossario=1$/)

  await drawer.getByLabel('Buscar termo, definição ou sinônimo').fill('momento')
  await expect(drawer.getByRole('button', { name: /^Momento angular/ })).toBeVisible()

  // Filtro por letra.
  await drawer.getByRole('button', { name: 'V', exact: true }).click()
  await expect(drawer.getByRole('button', { name: /^Momento angular/ })).toHaveCount(0)
  await drawer.getByRole('button', { name: 'V', exact: true }).click()

  // O termo expande no próprio drawer (#83).
  await drawer.getByRole('button', { name: /^Momento angular/ }).click()
  await expect(drawer.getByRole('button', { name: /^Momento angular/ })).toHaveAttribute(
    'aria-expanded',
    'true',
  )
  await expect(drawer.locator('#detalhe-momento-angular')).toBeVisible()

  // Esc fecha e limpa a URL.
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: 'Glossário' })).toHaveCount(0)
  await expect(page).toHaveURL(/\/grade$/)
})

test('drawer do glossário é modal e prende o foco (#122)', async ({ page }) => {
  await page.goto('/grade')
  await page.getByRole('button', { name: 'Abrir glossário' }).click()
  const drawer = page.getByRole('dialog', { name: 'Glossário' })
  await expect(drawer).toHaveAttribute('aria-modal', 'true')
  // O fundo sai da árvore de acessibilidade enquanto o drawer está aberto.
  await expect(page.locator('#root')).toHaveAttribute('aria-hidden', 'true')

  // Tab percorre o drawer e não escapa para o fundo.
  for (let i = 0; i < 30; i++) await page.keyboard.press('Tab')
  expect(await drawer.evaluate((el) => el.contains(document.activeElement))).toBe(true)

  await page.keyboard.press('Escape')
  await expect(page.locator('#root')).not.toHaveAttribute('aria-hidden', 'true')
  await expect(page.getByRole('button', { name: 'Abrir glossário' })).toBeFocused()
})

test('sumário "Nesta página" acompanha a rolagem (#47)', async ({ page }) => {
  await page.goto('/abnt')
  const sumario = page.locator('details.sumario')
  await expect(sumario).toBeVisible()
  await sumario.locator('summary').click()

  const link = sumario.getByRole('link', { name: /Erros comuns/ })
  await expect(link).toBeVisible()
  await link.click()
  await expect(page.getByRole('heading', { name: 'Erros comuns' })).toBeInViewport()
  await expect(link).toHaveAttribute('aria-current', 'location')
})
