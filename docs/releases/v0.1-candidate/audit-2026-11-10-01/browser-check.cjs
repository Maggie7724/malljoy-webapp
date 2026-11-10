// 本地验收脚本，不是产品依赖；使用 Codex 环境已有 Playwright。
const { chromium } = require('C:/Users/Maggieeee/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert = require('node:assert/strict');
const path = require('node:path');

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  const base = 'http://127.0.0.1:5174';
  const pages = ['/', '/guide', '/discover', '/profile', '/search', '/events', '/facilities', '/places/slow-coffee', '/places/green-room', '/places/light-studio', '/routes/leisure', '/anything', '/places/unknown'];
  try {
    for (const route of pages) {
      const response = await page.goto(base + route);
      assert.equal(response.status(), 200, route);
      await page.locator('h1').waitFor();
      assert.ok((await page.locator('h1').innerText()).trim(), route);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'Overflow: ' + route);
    }
    await page.goto(base + '/');
    for (const [label, pathname] of [['导览', '/guide'], ['发现', '/discover'], ['我的', '/profile'], ['首页', '/']]) {
      await page.getByRole('navigation', { name: '主导航' }).getByRole('link', { name: label, exact: true }).click();
      await page.waitForURL(base + pathname);
      await page.waitForFunction(label => document.querySelector('.nav-item.active')?.textContent === label, label);
      assert.equal(await page.locator('.nav-item.active').innerText(), label);
    }
    for (const [label, pathname] of [['智能导览', '/guide'], ['探索店铺', '/discover'], ['活动快闪', '/events'], ['便民设施', '/facilities']]) {
      await page.goto(base + '/');
      await page.getByRole('region', { name: '快捷功能' }).getByRole('link', { name: new RegExp(label) }).click();
      await page.waitForURL(base + pathname);
    }
    await page.goto(base + '/');
    await page.locator('.search-entry').click();
    const input = page.getByRole('searchbox').or(page.locator('input'));
    await input.fill('咖啡');
    await page.waitForURL(/q=/);
    await page.waitForFunction(() => document.querySelectorAll('.place-card').length === 1);
    assert.equal(await page.locator('.place-card').count(), 1);
    assert.ok((await page.locator('.place-card').innerText()).includes('慢一点咖啡'));
    await input.fill('不存在的店铺');
    await page.getByText('还没有找到这个灵感', { exact: true }).waitFor();
    await page.getByRole('button', { name: '清空搜索' }).click();
    await page.waitForFunction(() => document.querySelectorAll('.place-card').length === 3);
    assert.equal(await page.locator('.place-card').count(), 3);
    await input.fill('洗手间');
    await page.locator('.info-row').click();
    await page.waitForURL(/facilities\?selected=restroom/);
    await page.getByRole('button', { name: /母婴室/ }).click();
    await page.getByRole('heading', { name: '母婴室 · 类型示例' }).waitFor();
    await page.goto(base + '/discover');
    await page.getByRole('button', { name: '生活方式', exact: true }).click();
    await page.waitForFunction(() => document.querySelectorAll('.place-card').length === 1);
    assert.equal(await page.locator('.place-card').count(), 1);
    await page.locator('.place-card').click();
    await page.getByRole('heading', { name: '绿意生活研究所', exact: true }).waitFor();
    await page.reload();
    await page.getByRole('heading', { name: '绿意生活研究所', exact: true }).waitFor();
    await page.goto(base + '/');
    await page.locator('.route-card').click();
    await page.waitForURL(base + '/routes/leisure');
    await page.locator('.route-stops li').first().waitFor();
    assert.equal(await page.locator('.route-stops li').count(), 3);
    for (const width of [320, 375, 390, 430, 768, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      for (const route of pages) {
        await page.goto(base + route);
        await page.locator('h1').waitFor();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${width}px overflow ${route}`);
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base + '/');
    await page.screenshot({ path: path.join(__dirname, 'home-mobile.png'), fullPage: true });
    await page.setViewportSize({ width: 1280, height: 1000 });
    await page.screenshot({ path: path.join(__dirname, 'home-desktop.png'), fullPage: true });
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ status: 'passed', routes: pages.length, viewportWidths: [320,375,390,430,768,1280], interactions: 'navigation, shortcuts, search, empty state, clear, facilities, category, detail refresh, route', consoleErrors: errors, screenshots: ['.qa/home-mobile.png', '.qa/home-desktop.png'] }, null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
