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

test('rodapé mostra a versão do site', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.footer .versao')).toHaveText(/^v\d+\.\d+\.\d+/)
  // #52 e #53: o rodapé fica sempre visível, com a licença.
  await expect(page.locator('.footer')).toBeInViewport()
  await expect(page.getByRole('link', { name: 'Licença MIT' })).toBeVisible()
})

test('grade lista disciplinas e botões de exportação', async ({ page }) => {
  await page.goto('/grade/licenciatura')
  await expect(page.getByRole('heading', { name: '1º ano', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: /2FIS117/ })).toBeVisible()
  await expect(page.getByRole('button', { name: 'PDF' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'CSV' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'JSON' })).toHaveCount(0)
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

test('listas de exercícios: filtro, gabarito e download', async ({ page }) => {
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
  // “Copiar LaTeX” está implementado, mas oculto por enquanto (#63).
  await expect(primeiro.getByRole('button', { name: 'Copiar LaTeX' })).toHaveCount(0)

  await page.getByRole('button', { name: 'Mostrar todos os gabaritos' }).click()
  await expect(page.getByRole('button', { name: 'Esconder todos os gabaritos' })).toBeVisible()
  await expect(page.locator('.ex-gabarito .resposta')).toHaveCount(6)

  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Baixar .md' }).click()
  expect((await download).suggestedFilename()).toBe('stewart-cap2.md')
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

test('glossário agrupa por letra, filtra e liga à disciplina', async ({ page }) => {
  await page.goto('/glossario')
  await expect(page.getByRole('heading', { name: 'Glossário de Física' })).toBeVisible()
  await expect(page.getByRole('heading', { name: /Momento angular/ })).toBeVisible()
  await expect(page.getByRole('heading', { name: /^Vetor/ })).toBeVisible()

  const busca = page.getByLabel('Buscar termo, definição ou sinônimo')
  await busca.fill('momento angular')
  await expect(page.getByRole('heading', { name: /Momento angular/ })).toBeVisible()
  await expect(page.getByRole('heading', { name: /^Vetor/ })).toHaveCount(0)

  await busca.fill('')
  await page.locator('#vetor').getByRole('link', { name: 'Física Geral I' }).click()
  await expect(page).toHaveURL(/\/disciplina\/2FIS117/)

  // A busca global leva ao termo certo dentro do glossário.
  await page.goto('/')
  await expect(page.getByRole('button', { name: /Abrir busca/ })).toBeVisible()
  await page.keyboard.press('Control+k')
  await page.getByRole('combobox').fill('momento angular')
  await page.getByRole('option', { name: /Momento angular/ }).click()
  await expect(page).toHaveURL(/\/glossario#momento-angular/)
  await expect(page.locator('#momento-angular')).toBeInViewport()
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
