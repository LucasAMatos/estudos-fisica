import { expect, test } from '@playwright/test'

test('home e menu agrupado', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.getByRole('button', { name: 'Curso' }).click()
  await page.getByRole('link', { name: 'Grade curricular' }).click()
  await expect(page).toHaveURL(/\/grade$/)
})

test('rodapé mostra a versão do site', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.footer .versao')).toHaveText(/^v\d+\.\d+\.\d+/)
})

test('grade lista disciplinas e botões de exportação', async ({ page }) => {
  await page.goto('/grade/licenciatura')
  await expect(page.getByRole('heading', { name: '1º ano', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: /2FIS117/ })).toBeVisible()
  await expect(page.getByRole('button', { name: 'CSV' })).toBeVisible()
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

  await page.getByLabel('Disciplina').selectOption('2MAT165')
  const card = page.getByRole('link', { name: /Limites e derivadas/ })
  await expect(card).toBeVisible()
  await expect(page.getByRole('link', { name: /Movimento em uma dimensão/ })).toHaveCount(0)

  await card.click()
  await expect(page.getByRole('heading', { name: 'Limites e derivadas' })).toBeVisible()
  await expect(page.locator('.katex').first()).toBeVisible()

  const primeiro = page.locator('.ex').first()
  await primeiro.getByRole('button', { name: 'Mostrar resposta' }).click()
  await expect(primeiro.getByRole('button', { name: 'Esconder resposta' })).toBeVisible()
  await expect(page.locator('#gabarito-1')).toBeVisible()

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
