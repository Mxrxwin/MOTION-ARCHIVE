import { expect, test } from '@playwright/test'
import { registry } from '../src/effects/registry'
import { origin, reference, source, repo } from '../src/site'

test('crawlers can follow every guide from HTML, sitemap and plain text', async ({ request }) => {
  const html = async (path: string) => {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
    return response.text()
  }
  expect(await html('/robots.txt')).toContain('Sitemap: ' + origin + '/sitemap.xml')
  const sitemap = await html('/sitemap.xml')
  const index = await html('/llms.txt')
  const directory = await html('/effects')
  const home = await html('/')
  expect(home).toContain('href="/effects"')
  expect(home).toContain(repo + '#contributing')
  for (const effect of registry) {
    const path = reference(effect.slug)
    expect(sitemap).toContain('<loc>' + origin + path + '</loc>')
    expect(index).toContain('](' + origin + path + ')')
    expect(directory).toContain('href="' + path + '"')
    const document = await html(path)
    expect(document).toContain('<h1>' + effect.title + '</h1>')
    expect(document).toContain('rel="canonical" href="' + origin + path + '"')
    expect(document).toContain('href="' + source(effect.slug) + '"')
    const json = document.match(/<script type="application\/ld\+json">(.+?)<\/script>/)
    expect(JSON.parse(json![1])).toMatchObject({
      '@type': 'SoftwareSourceCode',
      name: effect.title,
      url: origin + path,
      codeRepository: repo,
    })
  }
  expect((await request.get('/effects/not-an-effect')).status()).toBe(404)
  expect((await request.get('/share')).headers()['content-type']).toContain('image/png')
})

test('a reference opens the corresponding inspector and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/effects')
  await page.getByRole('link', { name: /Particle Tide/ }).click()
  await expect(page.getByRole('heading', { name: 'Particle Tide', level: 1 })).toBeVisible()
  await page.getByRole('button', { name: 'Play effect' }).click()
  await expect(page.getByRole('button', { name: 'Pause effect' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  await page.getByRole('link', { name: 'Customize effect' }).click()
  await expect(page).toHaveURL(/components\?effect=particle-tide$/)
  await page.getByRole('tab', { name: 'Guide' }).click()
  await expect(page.getByRole('link', { name: /View the Particle Tide reference/ })).toHaveAttribute(
    'href',
    '/effects/particle-tide',
  )
})
