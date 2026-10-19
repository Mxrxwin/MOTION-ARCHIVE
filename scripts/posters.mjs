import { chromium } from '@playwright/test'
import { registry } from '../src/effects/registry.ts'
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || undefined,
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1400, height: 850 } })
  page.on('pageerror', console.error)
  page.on('console', (m) => {
    if (m.type() === 'error') console.error(m.text())
  })
  for (const e of registry.filter(
    (e) => e.engine === 'WebGL' && (process.argv.length === 2 || process.argv.slice(2).includes(e.slug)),
  )) {
    await page.goto((process.env.BASE_URL ?? 'http://localhost:3000') + '/components?effect=' + e.slug)
    const frame = page.locator('[data-live]')
    await frame.locator('canvas[data-engine]').waitFor({ timeout: 12000 })
    await page.waitForTimeout(850)
    await frame.screenshot({ path: 'public/posters/' + e.slug + '.jpg', quality: 92 })
    console.log(e.slug)
  }
} finally {
  await browser.close()
}
