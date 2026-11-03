import { test, expect } from '@playwright/test'
test('personal data survives reload and snippets are inert', async ({ page: p }) => {
  await p.goto('/components')
  const button = (name: string) => p.getByRole('button', { name, exact: true }).first()
  await button('Save Magnetic Button').click()
  await p.getByRole('tab', { name: 'Notes' }).click()
  await p.getByLabel('Personal notes').fill('Use on next project')
  const references = p.getByRole('button', { name: /My references/ })
  await references.click()
  await button('Add reference').click()
  await p.getByLabel('Title', { exact: true }).fill('Test record')
  await p.getByLabel('URL', { exact: true }).fill('javascript:alert(1)')
  await button('Save reference').click()
  await expect(p.getByText(/HTTP or HTTPS/)).toBeVisible()
  await p.getByLabel('URL', { exact: true }).fill('https://example.org')
  await p.getByLabel('Code snippet').fill('<script>alert(1)</script>')
  await button('Save reference').click()
  await p.reload()
  await references.click()
  await expect(p.locator('dialog pre')).toHaveText('<script>alert(1)</script>')
  await button('Edit').click()
  await p.getByLabel('Title', { exact: true }).fill('Updated')
  await button('Save reference').click()
  await expect(p.getByRole('link', { name: /Updated/ })).toBeVisible()
  p.once('dialog', (d) => d.accept())
  await button('Delete').click()
  await expect(p.locator('dialog pre')).toHaveCount(0)
  await button('Close references').click()
  await p.getByRole('link', { name: 'Saved' }).click()
  await expect(p.locator('article')).toHaveCount(1)
  await p.getByRole('tab', { name: 'Notes' }).click()
  await expect(p.getByLabel('Personal notes')).toHaveValue('Use on next project')
})
test('catalog selection, filters and copy', async ({ page: p, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await p.goto('/components')
  await p.getByRole('button', { name: 'List', exact: true }).click()
  await p.getByLabel('Search effects').fill('grid')
  await p.getByLabel('Technology').selectOption('Canvas')
  await p.getByLabel('Difficulty').selectOption('Intermediate')
  await p.locator('article').filter({ hasText: 'Cursor Dot Grid' }).locator('strong').click()
  await expect(p).toHaveURL(/effect=cursor-dot-grid/)
  await p.reload()
  await expect(p.locator('h2', { hasText: 'Cursor Dot Grid' })).toBeVisible()
  await p.getByRole('slider').first().press('ArrowRight')
  await p.getByRole('button', { name: 'Copy config' }).click()
  await expect.poll(() => p.evaluate(() => navigator.clipboard.readText())).toContain('96')
  await p.getByRole('button', { name: 'Reset', exact: true }).click()
  await p.getByRole('tab', { name: 'Code' }).click()
  await p.getByRole('button', { name: 'Copy file', exact: true }).click()
  await expect.poll(() => p.evaluate(() => navigator.clipboard.readText())).toContain('function DotGrid')
  await p.getByRole('button', { name: 'Copy all files' }).click()
  await expect.poll(() => p.evaluate(() => navigator.clipboard.readText())).toContain('function Surface')
  await p.getByRole('tab', { name: 'Guide' }).click()
  await expect(p.getByText('How it works')).toBeVisible()
})

test('every module mounts with its source and parameter controls', async ({ page: p }) => {
  test.setTimeout(120000)
  const errors: string[] = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await p.goto('/components')
  await p.getByRole('button', { name: 'List', exact: true }).click()
  const cards = p.locator('article')
  await expect(cards).toHaveCount(38)
  for (const card of await cards.all()) {
    const label = card.locator('strong')
    const name = await label.innerText()
    await label.click()
    const frame = p.locator('[data-live]')
    await expect(p.locator('h2', { hasText: name })).toBeVisible()
    await expect(frame.locator(':scope > div > *').first()).toBeVisible()
    const slider = p.getByRole('slider').first()
    if (await slider.count()) await slider.press('ArrowRight')
    await frame.hover()
    await p.getByRole('tab', { name: 'Code' }).click()
    await expect(p.locator('[role=tabpanel] code')).toContainText('export default')
    await p.getByRole('tab', { name: 'Preview' }).click()
    expect(errors, name).toEqual([])
  }
})
test('mobile drawer restores keyboard focus and history', async ({ page: p }) => {
  await p.setViewportSize({ width: 390, height: 844 })
  await p.goto('/components')
  const button = p.locator('article button').first()
  await button.focus()
  await button.press('Enter')
  await expect(p.getByRole('dialog')).toBeVisible()
  await p.keyboard.press('Escape')
  await expect(p.getByRole('dialog')).toHaveCount(0)
  await expect(button).toBeFocused()
  await p.goBack()
  await expect(p.getByRole('dialog')).toBeVisible()
})
test('reduced motion and WebGL fallback retain navigation and artwork', async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await p.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function (type: string, ...args: unknown[]) {
        return type.startsWith('webgl') ? null : Reflect.apply(get, this, [type, ...args])
      },
    })
  })
  await p.goto('/')
  const change = p.getByRole('button', { name: 'Change', exact: true })
  for (const slug of ['particle-tide', 'lunar-relief', 'iris-torus']) {
    await expect(p.locator(`[data-art="${slug}"] [style*="${slug}.jpg"]`)).toBeVisible()
    await change.click()
  }
  await expect(p.locator('canvas[width="1200"]').first()).toBeVisible()
  await expect(p.locator('.pin-spacer')).toHaveCount(0)
  await expect(p.getByText('003 / Scroll lab')).toHaveCount(4)
  await p.getByRole('link', { name: /Wireframe morph/i }).click()
  await expect(p.locator('[data-live] canvas[width="1200"]')).toBeVisible()
})

test('landing scrub reverses, links resolve, and navigation cleans up pins', async ({ page: p }) => {
  const errors: string[] = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.goto('/')
  await expect(p.locator('.pin-spacer')).toHaveCount(1)
  await p.mouse.move(1100, 420)
  await expect(p.getByText(/X 1100/)).toBeVisible()
  const pin = p.locator('.pin-spacer')
  const bounds = await pin.boundingBox()
  const lab = pin.getByRole('link')
  const names = ['Cursor Dot Grid', 'Interactive Cube Lattice', 'Particle Field', 'Dither Field']
  for (const i of [0, 1, 2, 3, 2, 1, 0]) {
    await p.evaluate((y) => scrollTo(0, y), bounds!.y + (900 * 2.55 * (i + 0.5)) / 4 - 76)
    await expect(lab).toContainText(names[i])
  }
  const links = p.locator('main a[href*="?effect="]')
  for (const a of await links.all()) {
    const slug = (await a.getAttribute('href'))!.split('=')[1]
    const response = await p.request.get('/source/' + slug + '.json')
    expect((await response.json())[0].name).toBe(slug + '.tsx')
  }
  await lab.click()
  await expect(p.locator('h2', { hasText: 'Cursor Dot Grid' })).toBeVisible()
  await p.getByRole('link', { name: 'Index', exact: true }).first().click()
  await expect(pin).toHaveCount(1)
  expect(errors).toEqual([])
})

test('preview controls, keyboard tabs and scroll preservation', async ({ page: p }) => {
  await p.goto('/components')
  const button = (name: string) => p.getByRole('button', { name, exact: true })
  await button('List').click()
  const list = p.getByRole('region', { name: 'Effect catalog' })
  const item = list.getByText('Text Scramble', { exact: true })
  await item.scrollIntoViewIfNeeded()
  const before = await list.evaluate((el) => el.scrollTop)
  await item.click()
  await expect(p.locator('h2', { hasText: 'Text Scramble' })).toBeVisible()
  expect(await list.evaluate((el) => el.scrollTop)).toEqual(before)
  await button('Pause').click()
  await expect(button('Play')).toBeVisible()
  await button('Restart').click()
  await button('Expand').click()
  await expect(p.getByRole('dialog')).toBeVisible()
  await p.keyboard.press('Escape')
  await expect(button('Expand')).toBeFocused()
  await p.getByRole('tab', { name: 'Preview' }).press('ArrowRight')
  await expect(p.locator('[role=tabpanel] code')).toBeVisible()
  await p.keyboard.press('ArrowLeft')
  await expect(p.locator('[data-live]')).toBeVisible()
})

test('scroll previews advance for one second and hold for two before repeating', async ({ page }) => {
  await page.goto('/components?effect=scroll-progress-line')
  const slider = page.getByRole('slider', { name: 'Scroll progress' })
  const line = page.locator('[data-live] [data-fill]')
  await expect(slider).toBeVisible()
  await expect(line).toBeAttached()
  await page.getByRole('button', { name: 'Restart' }).click()
  const samples = await slider.evaluate(async (el) => {
    const start = performance.now()
    const frames: { time: number; value: number; width: number; text: string }[] = []
    while (performance.now() - start < 3450) {
      await new Promise(requestAnimationFrame)
      const bar = document.querySelector<HTMLElement>('[data-live] [data-fill]')
      if (!bar) continue
      frames.push({
        time: performance.now() - start,
        value: (el as HTMLInputElement).valueAsNumber,
        width: bar.getBoundingClientRect().width / bar.parentElement!.getBoundingClientRect().width,
        text: el.parentElement!.querySelector('output')!.value,
      })
    }
    return frames
  })
  const end = samples.find((s) => s.value === 1)!
  const next = samples.find((s) => s.time > end.time && s.value < 0.5)!
  expect(end.time).toBeGreaterThan(800)
  expect(end.time).toBeLessThan(1200)
  expect(next.time - end.time).toBeGreaterThan(1850)
  expect(next.time - end.time).toBeLessThan(2150)
  expect(
    samples.filter((s) => s.time >= end.time && s.time < next.time).every((s) => s.text === '1.00'),
  ).toBe(true)
  expect(samples.some((s) => s.value > 0.4 && s.value < 0.6)).toBe(true)
  expect(samples.every((s) => Math.abs(s.value - s.width) < 0.012)).toBe(true)
  await slider.fill('0.37')
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible()
  await page.waitForTimeout(300)
  await expect(slider).toHaveValue('0.37')
  await page.getByRole('button', { name: 'Play', exact: true }).click()
  await expect(slider).toHaveValue('1')
})

test('hero cycles through live scenes, carries pause across switches and opens the selected study', async ({
  page,
}) => {
  await page.goto('/')
  const change = page.getByRole('button', { name: 'Change', exact: true })
  await expect(page.locator('[data-art=particle-tide] canvas[data-engine]')).toBeInViewport()
  await page.getByRole('button', { name: 'Pause animation' }).click()
  await change.click()
  await expect(page.locator('[data-art=lunar-relief] canvas[data-engine]')).toBeVisible()
  await page.getByRole('button', { name: 'Play animation' }).click()
  for (const slug of ['iris-torus', 'wireframe-morph', 'particle-tide']) {
    await change.press('Enter')
    await expect(page.locator(`[data-art="${slug}"] canvas[data-engine]`)).toBeVisible()
    await expect(change).toBeFocused()
  }
  const featured = page.getByRole('region', { name: 'Featured effects' })
  await featured.getByRole('heading', { name: 'Featured effects' }).scrollIntoViewIfNeeded()
  for (const slug of ['lunar-relief', 'iris-torus']) {
    const card = featured.locator('a[href="/components?effect=' + slug + '"]')
    await expect(card.locator('canvas[data-engine]')).toBeInViewport()
  }
  await featured.getByRole('link', { name: /Iris Torus/i }).click()
  await expect(page.locator('h2', { hasText: 'Iris Torus' })).toBeVisible()
  await expect(page.locator('[data-live] canvas[data-engine]')).toBeVisible()
})

test('Change stays on screen on a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 650 })
  await page.goto('/')
  const change = page.getByRole('button', { name: 'Change', exact: true })
  for (const slug of ['particle-tide', 'lunar-relief', 'iris-torus', 'wireframe-morph']) {
    await expect(page.locator(`[data-art="${slug}"] canvas[data-engine]`)).toBeInViewport()
    await expect(change).toBeInViewport({ ratio: 1 })
    await change.click()
  }
})

test('the featured link lands on both scenes after the scroll lab pins', async ({ page }) => {
  await page.goto('/#featured')
  await expect(page.locator('.pin-spacer')).toHaveCount(1)
  const featured = page.getByRole('region', { name: 'Featured effects' })
  for (const title of ['Lunar Relief', 'Iris Torus']) {
    await expect(featured.getByRole('heading', { name: title })).toBeInViewport()
  }
})

test('ASCII and realism collections filter the catalog', async ({ page }) => {
  await page.goto('/components')
  await page.getByRole('button', { name: /^ASCII/ }).click()
  await expect(page.locator('article strong')).toHaveText([
    'ASCII Renderer',
    'ASCII Saturn',
    'ASCII Butterfly',
    'ASCII Helix',
  ])
  await page.getByRole('button', { name: /^Realism/ }).click()
  await expect(page.locator('article strong')).toHaveText([
    'Iris Torus',
    'Chrome Bloom',
    'Crystal Lens',
    'Lunar Relief',
  ])
  await page.locator('article').getByText('Lunar Relief', { exact: true }).click()
  await expect(page.locator('[data-live] canvas[data-engine]')).toBeVisible()
})
