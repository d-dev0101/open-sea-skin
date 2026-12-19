import assert from 'node:assert/strict'
import { cp, mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'
import { chromium } from 'playwright'
import {
  chromiumArgs, findChromeForTesting, serveDirectory, setRange, waitForOcean, watchPageErrors,
} from './browser-support.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const extension = resolve(root, 'extension')
const fixture = resolve(root, 'tests/fixtures/harness')
const genericFixture = resolve(root, 'tests/fixtures/generic')
const existingNewTabExtension = resolve(root, 'tests/fixtures/existing-newtab-extension')
const chrome = await findChromeForTesting(chromium.executablePath())
const headless = process.env.OSS_HEADLESS === '1'

const { version } = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'))
const releaseMetadataUrl = 'https://api.github.com/repos/d-dev0101/open-sea-skin/releases/latest'

function routeReleaseMetadata(context) {
  // Opening the panel checks for updates. The fixture should work even when
  // GitHub's anonymous API rate limit is exhausted on a shared runner.
  return context.route(releaseMetadataUrl, route => route.fulfill({
    headers: { 'access-control-allow-origin': '*' },
    json: {
      tag_name: `v${version}`,
      draft: false,
      prerelease: false,
      assets: [`open-sea-skin-extension-v${version}.zip`, `open-sea-skin-${version}.tgz`]
        .map(name => ({ name, state: 'uploaded', size: 1 })),
    },
  }))
}

async function extensionAcceptance() {
  const server = await serveDirectory(fixture)
  const genericServer = await serveDirectory(genericFixture)
  const profile = await mkdtemp(resolve(tmpdir(), 'open-sea-extension-profile-'))
  const context = await chromium.launchPersistentContext(profile, {
    executablePath: chrome,
    headless,
    viewport: { width: 1280, height: 800 },
    ignoreDefaultArgs: ['--disable-extensions'],
    args: [
      ...chromiumArgs(),
      `--disable-extensions-except=${extension},${existingNewTabExtension}`,
      `--load-extension=${extension},${existingNewTabExtension}`,
    ],
  })
  try {
    await routeReleaseMetadata(context)
    const page = context.pages()[0] ?? await context.newPage()
    const failures = watchPageErrors(page, 'extension')
    await page.goto(server.url, { waitUntil: 'domcontentloaded' })
    const ocean = await waitForOcean(page)
    assert.equal(await page.locator('#__open-sea-skin__').count(), 1)
    assert.equal(await page.locator('#__open-sea-skin-btn__').count(), 1)

    await page.locator('#__open-sea-skin-btn__').click()
    const panel = page.locator('#__open-sea-skin-panel__.open')
    await panel.waitFor()
    await panel.locator('.oss-updates[data-state="current"]').waitFor()
    for (const [lang, title, label] of [['zh-CN', '海洋皮肤设置', '波浪大小'], ['en', 'Open Sea skin settings', 'Sea state']]) {
      await page.evaluate((lang) => { document.documentElement.lang = lang }, lang)
      await page.waitForFunction((title) => document.querySelector('#__open-sea-skin-btn__').title === title, title)
      assert.equal(await panel.locator('label').first().textContent(), label)
      assert.equal(await panel.getAttribute('aria-label'), title)
      assert.equal(await panel.locator('input:focus').count(), 1)
    }
    await setRange(page.locator('#__open-sea-skin-panel__-sea-range'), 82)
    await setRange(page.locator('#__open-sea-skin-panel__-time-range'), 18)
    await setRange(page.locator('#__open-sea-skin-panel__-glass-range'), 65)
    await page.waitForTimeout(250)
    const state = await ocean.locator('body').evaluate(() => globalThis.__ossState())
    assert.ok(Math.abs(state.sea - 1.48) < 0.02, JSON.stringify(state))
    assert.ok(Math.abs(state.daylight - 18) < 0.02, JSON.stringify(state))
    assert.equal(state.manualTimeOfDay, true)
    assert.match(await page.locator('#__open-sea-skin-glass__').textContent(), /rgba\(255, 255, 255, 0\.65\)/)

    const eco = panel.getByRole('checkbox', { name: 'Eco mode' })
    await Promise.all([
      page.waitForEvent('framenavigated', frame => frame.url().includes('quality=eco')),
      eco.check(),
    ])
    const ecoState = await (await waitForOcean(page)).locator('body').evaluate(() => globalThis.__ossState())
    assert.equal(ecoState.eco, true)
    assert.equal(ecoState.frameRateCap, 20)
    assert.ok(ecoState.pixelRatio <= 0.75)
    assert.ok(Math.abs(ecoState.sea - 1.48) < 0.02)
    assert.equal(ecoState.manualTimeOfDay, true)

    await page.reload({ waitUntil: 'domcontentloaded' })
    const restoredOcean = await waitForOcean(page)
    assert.equal(await restoredOcean.locator('body').evaluate(() => globalThis.__ossState().eco), true)
    await page.locator('#__open-sea-skin-btn__').click()
    assert.equal(await page.locator('#__open-sea-skin-panel__-sea-range').inputValue(), '82')
    assert.equal(await page.locator('#__open-sea-skin-panel__-time-range').inputValue(), '18')
    assert.equal(await page.locator('#__open-sea-skin-panel__-glass-range').inputValue(), '65')

    assert.equal(await eco.isChecked(), true)
    await Promise.all([
      page.waitForEvent('framenavigated', frame => frame.url().includes('/skin.html?') && !frame.url().includes('quality=eco')),
      panel.locator('.oss-reset').click(),
    ])
    const defaultOcean = await waitForOcean(page)
    assert.equal(await defaultOcean.locator('body').evaluate(() => globalThis.__ossState().eco), false)
    assert.equal(await eco.isChecked(), false)

    const genericPage = await context.newPage()
    const genericFailures = watchPageErrors(genericPage, 'generic-localhost')
    await genericPage.goto(genericServer.url, { waitUntil: 'domcontentloaded' })
    await genericPage.waitForTimeout(500)
    assert.equal(await genericPage.locator('#__open-sea-skin__').count(), 0)
    assert.equal(await genericPage.locator('#__open-sea-skin-btn__').count(), 0)
    await genericPage.close()

    const newTab = await context.newPage()
    await newTab.goto('chrome://newtab/')
    await newTab.locator('#existing-newtab-home').waitFor()
    assert.match(await newTab.locator('#existing-newtab-home').textContent(), /existing new-tab home/)
    await newTab.close()

    assert.deepEqual([...failures, ...genericFailures], [])
  } finally {
    await context.close()
    await server.close()
    await genericServer.close()
    await rm(profile, { recursive: true, force: true })
  }
}

async function staticDistAcceptance() {
  const temp = await mkdtemp(resolve(tmpdir(), 'open-sea-dist-acceptance-'))
  const dist = resolve(temp, 'dist')
  await cp(fixture, dist, { recursive: true })
  const install = spawnSync('bash', [resolve(root, 'native-dist/install-skin.sh'), '--dist', dist], {
    cwd: root, encoding: 'utf8',
  })
  assert.equal(install.status, 0, `${install.stdout}\n${install.stderr}`)
  const server = await serveDirectory(dist)
  const browser = await chromium.launch({
    executablePath: chrome,
    headless,
    args: chromiumArgs(),
  })
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } })
    await routeReleaseMetadata(context)
    const page = await context.newPage()
    const failures = watchPageErrors(page, 'native-dist')
    await page.goto(server.url, { waitUntil: 'domcontentloaded' })
    const ocean = await waitForOcean(page)
    assert.equal(await page.locator('#__open-sea-skin__').count(), 1)
    await page.locator('#__open-sea-skin-btn__').click()
    await page.locator('#__open-sea-skin-panel__ .oss-updates[data-state="current"]').waitFor()
    await setRange(page.locator('#__open-sea-skin-panel__-sea-range'), 24)
    await setRange(page.locator('#__open-sea-skin-panel__-time-range'), 72)
    await page.waitForTimeout(200)
    const state = await ocean.locator('body').evaluate(() => globalThis.__ossState())
    assert.ok(Math.abs(state.sea - 0.61) < 0.02, JSON.stringify(state))
    assert.ok(Math.abs(state.daylight - 72) < 0.02, JSON.stringify(state))
    await page.reload({ waitUntil: 'domcontentloaded' })
    await waitForOcean(page)
    await page.locator('#__open-sea-skin-btn__').click()
    assert.equal(await page.locator('#__open-sea-skin-panel__-sea-range').inputValue(), '24')
    assert.equal(await page.locator('#__open-sea-skin-panel__-time-range').inputValue(), '72')
    assert.deepEqual(failures, [])
  } finally {
    await browser.close()
    await server.close()
  }

  const uninstall = spawnSync('bash', [resolve(root, 'native-dist/install-skin.sh'), '--uninstall', '--dist', dist], {
    cwd: root, encoding: 'utf8',
  })
  assert.equal(uninstall.status, 0, `${uninstall.stdout}\n${uninstall.stderr}`)
  assert.doesNotMatch(await readFile(resolve(dist, 'index.html'), 'utf8'), /open-sea-skin/)
  await rm(temp, { recursive: true, force: true })
}

console.log(`Chrome for Testing: ${chrome}`)
await extensionAcceptance()
console.log('✓ Harness-only extension, existing new-tab home/local apps untouched, live controls and persistence')
await staticDistAcceptance()
console.log('✓ Static Harness install, live controls, persistence and uninstall')
