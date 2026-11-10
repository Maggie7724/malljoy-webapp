const { chromium } = require('C:/Users/Maggieeee/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const base = 'http://127.0.0.1:5173';
const artifactDirectory = path.join(process.cwd(),'docs/testing/data-foundation-2026-11-10-02');
const routes = ['/', '/guide', '/discover', '/profile', '/search', '/events', '/facilities', '/places/slow-coffee', '/places/green-room', '/places/light-studio', '/routes/leisure', '/plan', '/anything', '/places/unknown'];
function luminance(hex) {
  const channels = hex.replace('#', '').match(/../g).slice(0, 3).map(v => parseInt(v, 16)/255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055)**2.4);
  return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
}
function contrast(a,b) { const x = luminance(a), y = luminance(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); }
(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const page = await browser.newPage({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const errors = [];
  const hrefs = new Set();
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if(m.type() === 'error') errors.push(m.text()); });
  try {
    await page.goto(base);
    await page.getByRole('heading', { name: '今天，想发现什么？' }).waitFor();
    for (const image of await page.locator('img').all()) {
      await image.evaluate(el => el.decode());
      assert.ok(await image.evaluate(el => el.naturalWidth > 0));
    }
    await page.getByRole('link', { name: /开始规划我的旅程/ }).click();
    await page.getByRole('heading', { name: '把旅程，交给你的喜好' }).waitFor();
    await page.getByLabel('30 分钟', { exact: true }).check();
    await page.getByLabel('和朋友', { exact: true }).check();
    await page.getByLabel('艺术体验', { exact: true }).check();
    await page.getByRole('button', { name: '预览我的偏好' }).click();
    await page.getByRole('heading', { name: '这是你选择的探索节奏' }).waitFor();
    assert.ok((await page.locator('.preference-summary').innerText()).includes('30 分钟'));
    assert.ok((await page.locator('.preference-summary').innerText()).includes('和朋友'));
    assert.ok((await page.locator('.preference-summary').innerText()).includes('艺术体验'));
    await page.getByLabel('2 小时以上', { exact: true }).check();
    assert.equal(await page.locator('.preference-summary').count(), 0, 'stale summary must be cleared');
    for (const name of ['餐饮咖啡','生活方式','艺术体验','轻松休憩']) await page.getByLabel(name, { exact: true }).uncheck();
    await page.getByRole('button', { name: '预览我的偏好' }).click();
    await page.getByRole('alert').waitFor();
    await page.getByRole('button', { name: '重置', exact: true }).click();
    assert.equal(await page.getByLabel('1 小时', { exact: true }).isChecked(), true);
    assert.equal(await page.getByLabel('一个人', { exact: true }).isChecked(), true);
    assert.equal(await page.getByLabel('餐饮咖啡', { exact: true }).isChecked(), true);
    assert.equal(await page.getByRole('alert').count(), 0);
    for (const group of ['duration','companion']) {
      for (const input of await page.locator(`input[name="${group}"]`).all()) { await input.check(); assert.equal(await input.isChecked(), true); }
    }
    for (const input of await page.locator('input[type="checkbox"]').all()) { await input.check(); assert.equal(await input.isChecked(), true); }
    await page.getByRole('button', { name: '预览我的偏好' }).click();
    await page.locator('.preference-summary').waitFor();
    await page.screenshot({ path: path.join(artifactDirectory, 'plan-375.png'), fullPage: true });
    await page.reload();
    assert.equal(await page.getByLabel('1 小时', { exact: true }).isChecked(), true);
    assert.equal(await page.locator('.preference-summary').count(), 0);
    await page.goto(base + '/');
    for (const [label, route] of [['导览','/guide'],['发现','/discover'],['我的','/profile'],['首页','/']]) {
      await page.getByRole('navigation', { name: '主导航' }).getByRole('link', { name: label, exact: true }).click();
      await page.waitForURL(base+route);
      await page.waitForFunction(label => document.querySelector('.nav-item.active')?.textContent === label, label);
    }
    for (const [name, route] of [['智能导览','/guide'],['探索店铺','/discover'],['活动快闪','/events'],['便民设施','/facilities']]) {
      await page.goto(base);
      await page.getByRole('region', { name: '快捷功能' }).getByRole('link', { name: new RegExp(name) }).click();
      await page.waitForURL(base+route);
      await page.locator('h1').waitFor();
    }
    await page.goto(base);
    await page.locator('.search-entry').click();
    const input = page.locator('.search-form input');
    await input.fill('咖啡');
    await page.waitForFunction(() => document.querySelectorAll('.place-card').length === 1);
    assert.ok((await page.locator('.place-card').innerText()).includes('慢一点咖啡'));
    await input.fill('不匹配任何店铺');
    await page.getByRole('heading', { name: '还没有找到这个灵感' }).waitFor();
    await page.getByRole('button', { name: '清空搜索' }).click();
    await page.waitForFunction(() => document.querySelectorAll('.place-card').length === 3);
    for (const word of ['咖啡','植物','艺术']) {
      await page.getByRole('button', { name: word, exact: true }).click();
      await page.waitForFunction(() => document.querySelectorAll('.place-card').length === 1);
    }
    await page.getByRole('button', { name: '洗手间', exact: true }).click();
    await page.locator('.info-row').click();
    await page.waitForURL(/selected=restroom/);
    for (const name of ['洗手间','母婴室','服务台','无障碍设施']) {
      await page.getByRole('button', { name: new RegExp(name) }).click();
      await page.getByRole('heading', { name: `${name} · 类型示例` }).waitFor();
    }
    await page.goto(base+'/discover');
    for (const name of ['餐饮','生活方式','体验','全部']) {
      await page.getByRole('button', { name, exact: true }).click();
      const count = name === '全部' ? 3 : 1;
      await page.waitForFunction(count => document.querySelectorAll('.place-card').length === count, count);
      await page.waitForFunction(name => [...document.querySelectorAll('.filter-tabs button')].some(button => button.textContent === name && button.getAttribute('aria-pressed') === 'true'), name);
      assert.equal(await page.getByRole('button', { name, exact: true }).getAttribute('aria-pressed'), 'true');
    }
    for (const width of [320,375,390,430,768,1280]) {
      await page.setViewportSize({ width, height: 844 });
      for (const route of routes) {
        const response = await page.goto(base+route);
        assert.equal(response.status(),200,route);
        await page.locator('h1').waitFor();
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),false,`${width} ${route} overflow`);
        const smallTargets = await page.locator('a,button,.preference-choice').evaluateAll(elements => elements.filter(el => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' && !el.classList.contains('skip-link') && (r.height < 43.9 || r.width < 43.9);
        }).map(el => ({ text: el.textContent.trim(), w: el.getBoundingClientRect().width, h: el.getBoundingClientRect().height })));
        assert.deepEqual(smallTargets,[],`${width} ${route} touch targets`);
        await page.evaluate(() => scrollTo(0,document.body.scrollHeight));
        const footer = await page.locator('.site-footer').boundingBox();
        const nav = await page.locator('.bottom-nav').boundingBox();
        assert.ok(footer.y + footer.height <= nav.y, `${width} ${route} footer obscured`);
        const links = await page.locator('a').evaluateAll(elements => elements.map(el => el.getAttribute('href')).filter(href => href && !href.startsWith('#')));
        links.forEach(href => { assert.ok(href.startsWith('/'),href); hrefs.add(href); });
      }
    }
    for (const href of hrefs) {
      await page.goto(base+href);
      await page.locator('h1').waitFor();
      assert.ok(!(await page.locator('h1').innerText()).includes('走岔一点'),`dead visible link ${href}`);
    }
    for(const width of [375,430,1280]) {
      await page.setViewportSize({width,height:844});
      await page.goto(base);
      await page.locator('.assistant-figure img').evaluate(el=>el.decode());
      await page.screenshot({path:path.join(artifactDirectory,`home-brand-${width}.png`),fullPage:true});
    }
    for (const width of [375,430]) {
      await page.setViewportSize({width,height:844});
      await page.goto(base);
      await page.evaluate(() => { document.documentElement.style.setProperty('--safe-bottom','34px'); scrollTo(0,document.body.scrollHeight); });
      const footer=await page.locator('.site-footer').boundingBox();
      const nav=await page.locator('.bottom-nav').boundingBox();
      assert.ok(footer.y+footer.height<=nav.y, 'safe-area footer overlap');
      assert.equal(Math.round(nav.height),106,'safe-area navigation height');
      await page.evaluate(() => document.documentElement.style.removeProperty('--safe-bottom'));
    }
    const colors = await page.evaluate(() => {
      const s=getComputedStyle(document.documentElement);
      const names=['--brand-orange','--mint-green','--cloud-white','--charcoal','--text-secondary','--pale-mint','--soft-orange','--text-orange','--text-mint','--on-orange'];
      return Object.fromEntries(names.map(name=>[name,s.getPropertyValue(name).trim()]));
    });
    const pairs=[['--charcoal','--cloud-white'],['--text-secondary','--cloud-white'],['--text-secondary','--pale-mint'],['--text-secondary','--soft-orange'],['--text-orange','--soft-orange'],['--text-mint','--pale-mint'],['--on-orange','--brand-orange']];
    const contrasts=pairs.map(([fg,bg])=>({fg,bg,ratio:+contrast(colors[fg],colors[bg]).toFixed(2)}));
    for (const item of contrasts) assert.ok(item.ratio>=4.5,JSON.stringify(item));
    assert.deepEqual(errors,[]);

    await page.goto(base + '/');
    const dataChecks = await page.evaluate(async () => {
      const { mallRepository: repo } = await import('/src/data/repository.ts');
      const { validateCatalog, getEventState, statusLabels } = await import('/src/data/catalogValidation.ts');
      const mock = repo.getMockRecords();
      const check = (ok, message) => { if(!ok) throw Error(message); };
      const rejected = fn => { try { fn(); return false; } catch { return true; } };
      const wrap = records => ({ schemaVersion: 1, records });
      check(mock.length === 8, '8 mock records');
      check(repo.getReviewedRecords().length === 0 && repo.getPublishedRecords().length === 0, 'no unreviewed publication');
      check(repo.getPublishedStores().length === 0 && repo.getPublishedFacilities().length === 0 && repo.getPublishedEvents().length === 0, 'empty approved collections');
      check(repo.getMapNodes().length === 0 && repo.getMapEdges().length === 0, 'no fake map points');
      check(Object.values(statusLabels).join('|') === '已核实|待核实|模拟数据|历史信息', 'four states');
      check(rejected(() => validateCatalog(wrap([mock[0], mock[0]]), [])), 'duplicate ID');
      const missing = {...mock[0]}; delete missing.sourceUrl;
      check(rejected(() => validateCatalog(wrap([missing]), [])), 'required source field');
      const event = {...mock.find(item => item.kind === 'Event'), isMock: false, sourceId: 'test-source', sourceUrl: 'https://example.invalid/test', sourceType: 'brand_official', verificationStatus: 'verified', verifiedAt: '2026-11-10', reviewedBy: 'test-fixture-not-a-real-reviewer', startsAt: '2026-11-01T00:00:00Z', endsAt: '2026-11-02T00:00:00Z'};
      const blockedPolicy = {id:'test-source',source_url:'https://example.invalid/test',robots_status:'unknown',terms_status:'unknown',reuse_permission_status:'unknown',automationAllowed:false,publicationAllowed:false,authorizationEvidence:null};
      check(rejected(() => validateCatalog(wrap([event]), [blockedPolicy], true)), 'unauthorized verified label must not publish');
      check(getEventState(event, new Date('2026-11-10T00:00:00Z')) === 'expired', 'expired not active');
      check(getEventState({...event,verificationStatus:'historical'}, new Date('2026-11-01T12:00:00Z')) === 'historical', 'history not active');
      check(getEventState({...event,endsAt:null}) === 'unknown', 'missing time not active');
      check(getEventState({...event,startsAt:'2026-02-30T00:00:00Z'}) === 'unknown', 'invalid date');
      check(rejected(() => validateCatalog(wrap([{...mock[0],coordinates:{x:NaN,y:0,system:'test'}}]), [])), 'invalid coordinates');
      const mutable = repo.getPlaceCards(); mutable[0].name='mutated';
      check(repo.getPlaceCards()[0].name === '慢一点咖啡', 'isolate mutable consumers');
      return {mock:mock.length,verified:0,pendingInFrontend:0,historical:0,approved:0,mapNodes:0,mapEdges:0,statusLabels,guards:'passed'};
    });
    assert.ok(!(await page.locator('body').innerText()).includes('优衣库'));
    fs.writeFileSync(path.join(artifactDirectory,'repository-results.json'),JSON.stringify(dataChecks,null,2));

    const report={status:'passed',routes:routes.length,widths:[320,375,390,430,768,1280],visibleLinkDestinations:[...hrefs],touchTargetMinimum:44,footerClearOfNavigation:true,consoleErrors:errors,contrasts,planner:'select, validate, preview, invalidate old summary, reset, reload defaults',existingFunctions:'navigation, shortcuts, search, hints, empty, clear, all categories, all facilities'};
    fs.writeFileSync(path.join(artifactDirectory,'ui-upgrade-results.json'),JSON.stringify(report,null,2));
    console.log(JSON.stringify(report,null,2));
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
