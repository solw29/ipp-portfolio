import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { execFileSync } from 'node:child_process';

const source = await createServer({configFile:false,server:{middlewareMode:true},appType:'custom',optimizeDeps:{noDiscovery:true,include:[]}});
let projects, filters, profile;
try {
  const data=await source.ssrLoadModule('/src/data.ts');
  projects=data.allProjects; filters=data.projectFilters; profile=data.profile;
} finally { await source.close(); }
const requiredOrder=['teamsync-ai','adhd-planner','scopion','shopping-qa','anomaly-detection','housing-price'];
assert.deepEqual(projects.map(p=>p.slug),requiredOrder,'Six projects must follow the requested order');

const base = (process.env.TEST_BASE_URL || 'https://ipp-portfolio-hazel.vercel.app').replace(/\/$/, '');
const expected = process.env.EXPECTED_REVISION || '';
const output = process.env.TEST_OUTPUT_DIR || 'test-results/live';
await mkdir(output, { recursive: true });
const report = { target: base, expectedRevision: expected || null, actualRevision: null,
  sourceRevision:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),
  sourceDirty:!!execFileSync('git',['status','--porcelain'],{encoding:'utf8'}).trim(),
  startedAt: new Date().toISOString(), checks: [], errors: [], status: 'running' };
let browser;
const check = async (name, action) => {
  await action(); report.checks.push({ name, status: 'passed' }); console.log(`PASS ${name}`);
};
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
try {
  // A push can finish before Vercel has built it. Never silently test an old commit.
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(base, { signal: AbortSignal.timeout(20000), cache: 'no-store' });
    assert.equal(response.status, 200, `Home HTTP ${response.status}`);
    const html = await response.text();
    report.actualRevision = html.match(/name="build-revision" content="([^"]+)"/)?.[1] || null;
    if (!expected || report.actualRevision === expected) break;
    if (attempt >= 35) throw new Error(`Deployment revision mismatch: expected ${expected}, got ${report.actualRevision}`);
    console.log(`Waiting for deployment ${expected}; currently ${report.actualRevision}`);
    await pause(10000);
  }
  browser = await chromium.launch({ headless: true,
    ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 },
    recordVideo: { dir: `${output}/videos`, size: { width: 1440, height: 1000 } },
    permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await context.newPage();
  page.on('pageerror', e => report.errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') report.errors.push(m.text()); });
  page.on('response', r => { if (r.url().startsWith(base) && r.status() >= 400) report.errors.push(`HTTP ${r.status()}: ${r.url()}`); });
  page.setDefaultTimeout(15000);
  const localLinks=new Set();
  const go = async path => {
    assert.equal((await page.goto(`${base}${path}`)).status(), 200);
    assert.equal(await page.locator('a[href^="tel:"]').count(), 0, 'Telephone link must not be public');
    assert(!/\b01[016789][ -]?\d{3,4}[ -]?\d{4}\b/.test(await page.locator('body').innerText()), 'Telephone value must not be public');
    assert.equal(await page.locator('meta[name=build-revision]').getAttribute('content'), report.actualRevision,
      'A new deployment replaced the target during this run');
    for(const href of await page.locator('a[href]').evaluateAll(nodes=>nodes.map(a=>a.href))){
      const url=new URL(href);
      assert(!['file:','sediment:'].includes(url.protocol),'Local file URI must not be public');
      assert(!url.pathname.startsWith('/workspace/')&&!url.pathname.startsWith('/tmp/'),'Workspace path must not be public');
      if(url.origin===new URL(base).origin){url.hash='';localLinks.add(url.href);}
    }
    for(const href of await page.locator('a[href^="#"]').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href')))){
      assert(await page.locator(`[id="${href.slice(1)}"]`).count(),`Missing fragment ${href} on ${path}`);
    }
  };
  const visible = async () => { await page.waitForTimeout(40); assert(await page.locator('#custom-cursor').isVisible()); };
  const pixels = () => page.evaluate(() => {
    const c = document.querySelector('#cursor-trail');
    return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some((v, i) => i % 4 === 3 && v > 0);
  });
  await go('/'); await page.waitForTimeout(1100);
  await check('Hero and exact 14 technology cards', async () => {
    assert((await page.locator('h1').innerText()).includes('CHUNG'));
    assert.deepEqual(await page.locator('#skills .skill-name').allTextContents(), ['Python','C','Java','TypeScript','JSP','Vite','Tailwind CSS','Oracle Database','MySQL','TensorFlow','Hugging Face Transformers','Linux','Git','GitHub']);
    assert.equal(await page.locator('.project-card').count(), projects.length);
    assert.deepEqual(await page.locator('.project-card').evaluateAll(cards=>cards.map(c=>c.dataset.project)),requiredOrder);
    assert.equal(await page.locator('.tech-category').count(),5);
    assert((await page.locator('.hero-description').innerText()).includes('필요한 기능을 직접 구현합니다. 웹 서비스에 외부 API와 AI 모델을 연결하고, 데이터로 결과를 검증합니다.'));
    assert((await page.locator('.hero-description').innerText()).includes(profile.introduction));
    assert.equal(await page.locator('.about-lead').innerText(),'웹 서비스와 AI 자동화 도구를 직접 만들고, 데이터·AI 모델 실험으로 결과를 검증해 왔습니다.');
    assert.equal(await page.locator('#how-i-work-title').innerText(),'How I Work.');
    assert.equal(await page.locator('.work-principles article').count(),3);
    assert.equal(await page.locator('#tech-group-2').innerText(),'DB');
    assert.equal(await page.locator('#tech-group-2').locator('..').locator('p').count(),0);
    assert.equal(await page.locator('.hero-target').count(),0);
    for(const p of projects){
      const card=page.locator(`[data-project="${p.slug}"]`);
      const expectedTags=p.cardTags || p.tags.slice(0,6);
      assert(expectedTags.length>=4 && expectedTags.length<=6);
      assert.deepEqual(await card.locator('.tags span').allTextContents(),expectedTags);
      await card.scrollIntoViewIfNeeded();
      for(const image of await card.locator('img').all())assert(await image.evaluate(async el=>{await el.decode();return el.naturalWidth>0;}));
    }
    assert.equal(await page.locator('.card-adhd-planner img').count(),0,'Planner uses a labelled flow, never another project screenshot');
    assert.equal(await page.locator('.card-teamsync-ai img').getAttribute('src'),'./media/teamsync-dashboard.png');
    const anomaly=page.locator('.card-anomaly-detection');
    assert.equal(await anomaly.locator('img').getAttribute('src'),'./results/anomaly/auprc-overlap-5seeds.png');
    for(const value of ['11.24%','10.55%','팀 TensorFlow 5개 seed 최종 평가 완료'])assert((await anomaly.innerText()).includes(value));
    assert(!(await anomaly.innerText()).includes('PyTorch'));
    assert.equal(await anomaly.locator('a[download]').getAttribute('href'),'./results/anomaly/team-tensorflow-5seeds-summary.zip');
  });
  await check('Cursor on heading, description, navigation, skill and project', async () => {
    await page.mouse.move(700, 180); await visible();
    for (const target of ['h1', '.hero-description', '#nav a', '.skill-card', '.project-card']) {
      await page.locator(target).first().hover(); await visible(); await page.waitForTimeout(180);
    }
  });
  await check('Border glow and no hover size shift', async () => {
    const tile = page.locator('.skill-card').first(); await tile.scrollIntoViewIfNeeded();
    const before = await tile.boundingBox(); await tile.hover(); await page.waitForTimeout(300);
    const after = await tile.boundingBox(); assert(Math.abs(after.width - before.width) < .1);
    assert(Math.abs(after.height - before.height) < .1);
    assert((await tile.evaluate(e => getComputedStyle(e).boxShadow)).includes('50, 230, 255'));
  });
  await check('Project filters and data', async () => {
    for (const {key} of [...filters.filter(f=>f.key!=='all'),filters.find(f=>f.key==='all')]) {
      const count=key==='all'?projects.length:projects.filter(p=>p.filters.includes(key)).length;
      assert.equal(await page.locator(`[data-filter=${key}] span`).innerText(),String(count).padStart(2,'0'));
      await page.locator(`[data-filter=${key}]`).click(); await page.waitForTimeout(400);
      assert.equal(await page.locator('.project-card:visible').count(), count);
    }
    assert.deepEqual(await page.locator('.card-number').allTextContents(), projects.map(p=>`/${p.number}`));
  });
  await check('Project previews, focus return and detail navigation', async () => {
    for(const project of projects){
      const trigger=page.locator(`[data-project-title="${project.slug}"]`);
      await trigger.click();
      const dialog=page.locator('#project-preview');
      assert(await dialog.isVisible());assert.equal(await dialog.getAttribute('data-project'),project.slug);
      assert.equal(await page.locator('[data-preview-detail]').getAttribute('href'),`./projects/${project.slug}/`);
      assert(await page.locator('.project-preview-close').evaluate(el=>el===document.activeElement));
      await page.keyboard.press('Shift+Tab');assert(await page.locator('[data-preview-detail]').evaluate(el=>el===document.activeElement));
      await page.keyboard.press('Escape');assert.equal(await dialog.getAttribute('open'),null);
      assert(await trigger.evaluate(el=>el===document.activeElement));
      assert.equal(await page.locator('#cursor-trail').evaluate(el=>el.parentElement.tagName),'BODY');
    }
    await page.locator('[data-project-title="scopion"]').click();
    assert.deepEqual(await page.locator('.preview-stat strong').allTextContents(),['92%','13 / 15','50개사','14개']);
    assert.deepEqual(await page.locator('.preview-comparison strong').allTextContents(),['27%','41%','89%','92%']);
    await page.locator('.preview-stat').first().hover();await visible();
    assert.equal(await page.locator('#custom-cursor').evaluate(el=>el.parentElement.id),'project-preview');
    const box=await page.locator('.preview-stat').first().boundingBox();
    await page.mouse.move(box.x+20,box.y+25);await page.mouse.move(box.x+75,box.y+45,{steps:6});assert(await pixels());
    await page.screenshot({path:`${output}/scopion-preview.png`});
    await page.locator('[data-preview-detail]').click();await page.waitForURL(`${base}/projects/scopion/`);
    assert((await page.locator('h1').innerText()).includes('SCOPION'));
    await go('/');await page.waitForFunction(()=>document.querySelector('.project-filters')?.hidden===false);
    await page.locator('[data-project-title="scopion"]').click();
    await page.locator('.project-preview-close').click();assert.equal(await page.locator('#project-preview').getAttribute('open'),null);
    await page.locator('[data-project-title="scopion"]').click();await page.mouse.click(2,2);
    assert.equal(await page.locator('#project-preview').getAttribute('open'),null);
  });
  await check('Contact: email/GitHub only, copy works, no telephone', async () => {
    assert.equal(await page.locator('#contact .contact-row').count(), 2);
    assert.equal(await page.locator('#contact .contact-row a[href^="mailto:"]').getAttribute('href'), 'mailto:minteugene59@gmail.com');
    assert.equal(await page.locator('#contact a[href*="github.com/"]').getAttribute('href'), 'https://github.com/solw29');
    await page.locator('.copy-email').click();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'minteugene59@gmail.com');
  });
  await check('Navigation and current section', async () => {
    await page.locator('#nav a[href="#skills"]').click(); await page.waitForTimeout(1000);
    assert.equal(await page.locator('#nav a[aria-current]').getAttribute('href'), '#skills');
  });
  await go('/'); await page.waitForTimeout(700);
  await check('Fast/slow petal trail, ripple and idle fade', async () => {
    for (const step of [12, 2]) {
      for (let i = 0; i < 28; i++) { await page.mouse.move(650 + i * step, 180 + 45 * Math.sin(i / 6)); await page.waitForTimeout(12); }
      assert(await pixels()); await page.screenshot({path:`${output}/trail-step-${step}.png`}); await page.waitForTimeout(750); assert.equal(await pixels(), false); await visible();
    }
    await page.mouse.down(); await page.waitForTimeout(60); assert(await pixels());
    await page.screenshot({path:`${output}/click-ripple.png`}); await page.mouse.up(); await page.waitForTimeout(650); assert.equal(await pixels(), false);
  });
  await check('Stationary cursor survives scroll', async () => {
    await page.mouse.move(720, 180); await visible(); await page.mouse.wheel(0, 180);
    await page.waitForTimeout(200); await visible();
  });
  await page.screenshot({ path: `${output}/desktop.png` });
  await check('All six direct/reloaded detail routes, navigation, evidence and media', async () => {
    for (const [index,p] of projects.entries()) {
      const slug=p.slug;
      await go(`/projects/${slug}/`); await page.locator('h1').hover(); await visible();
      assert.equal(await page.locator('.detail-breadcrumb a').getAttribute('href'), '../../#projects');
      assert.equal(await page.title(),`${p.title} | 정유진 포트폴리오`);
      assert.equal(await page.locator('meta[name=description]').getAttribute('content'),p.summary);
      assert((await page.locator('.detail-breadcrumb').innerText()).includes(p.number));
      assert.equal(await page.locator('.project-pagination a').first().getAttribute('href'),`../../projects/${projects[(index-1+projects.length)%projects.length].slug}/`);
      assert.equal(await page.locator('.project-pagination a').last().getAttribute('href'),`../../projects/${projects[(index+1)%projects.length].slug}/`);
      const reload=await page.reload();assert.equal(reload.status(),200);await page.locator('h1').hover();await visible();
      for(const link of await page.locator('.project-links a').all()){
        assert.equal(await link.getAttribute('target'),'_blank');
        assert((await link.getAttribute('rel')).includes('noopener'));
        assert((await link.getAttribute('rel')).includes('noreferrer'));
      }
      if(slug==='teamsync-ai'){
        assert((await page.locator('#results').innerText()).includes('6쌍 중 3쌍'));
        assert((await page.locator('#results').innerText()).includes('오탐 2건'));
        assert((await page.locator('#limitations').innerText()).includes('테스트 PR'));
        assert((await page.locator('#limitations').innerText()).includes('JSON Import'));
        assert.equal(await page.locator('.project-links a').count(),4);
      }
      if(slug==='adhd-planner'){
        assert((await page.locator('#role').innerText()).includes('Vanilla JavaScript'));
        assert(!((await page.locator('.detail-hero .tags').innerText()).includes('React')));
        assert.equal(await page.getByRole('link',{name:'View GitHub'}).getAttribute('href'),'https://github.com/solw29/adhd-planner');
        assert.equal(await page.getByRole('link',{name:'Live Demo'}).getAttribute('href'),'https://adhd-planner-five.vercel.app/');
        assert((await page.locator('.engineering-notes').innerText()).includes('expectedRevision'));
        assert((await page.locator('.engineering-notes').innerText()).includes('409'));
        assert.equal(await page.locator('.project-links a').count(),2);
      }
      if (slug === 'anomaly-detection') {
        const table=await page.locator('.experiment-evidence table').first().innerText();
        for(const value of ['0.4168 ± 0.0055','0.4637 ± 0.0088','0.3453 ± 0.0020','0.5126 ± 0.0328','0.0094 ± 0.0010'])assert(table.includes(value),`Missing final team metric: ${value}`);
        const result=await page.locator('#results').innerText();
        assert(!result.includes('0.5861'));assert(!result.includes('16.6%'));
        assert(result.includes('17개'));assert(result.includes('3개'));assert(result.includes('0.91%에서 0.94%'));
        assert((await page.locator('#role').innerText()).includes('팀장'));
        assert((await page.locator('.project-meta').innerText()).includes('팀 TensorFlow 5개 seed 최종 평가 완료'));
        for(const file of ['auprc-overlap-5seeds.png','fault-recall-delta-5seeds.png']){
          const image=page.locator(`.experiment-evidence img[src$="${file}"]`);await image.scrollIntoViewIfNeeded();
          assert(await image.evaluate(async el=>{await el.decode();return el.naturalWidth===1440}));
        }
        assert((await page.locator('.evidence-downloads a').first().getAttribute('href')).endsWith('team-tensorflow-5seeds-summary.zip'));
      }
      for (const image of await page.locator('.visual-gallery img').all()) {
        await image.scrollIntoViewIfNeeded();
        assert(await image.evaluate(async el => { await el.decode(); return el.naturalWidth > 0; }));
      }
      if (slug === 'teamsync-ai') {
        await page.waitForFunction(() => document.querySelector('video').readyState >= 1);
        const duration=await page.locator('video').evaluate(v=>v.duration);assert(duration>0);
        if(slug==='teamsync-ai')assert(Math.abs(duration-105)<1,'TeamSync must serve the updated 1:45 video');
        await page.locator('video').evaluate(v=>v.play());
        await page.waitForFunction(()=>document.querySelector('video').currentTime>0.1);
        await page.locator('video').evaluate(v=>v.pause());
      }
      if (slug === 'scopion') {
        assert.equal(await page.locator('video').count(),0,'Early prototype video must not be presented as final MVP');
        assert.equal(await page.locator('.scopion-materials .research-document-card').count(),2);
        const summary=await page.locator('.detail-summary').innerText();
        assert(summary.includes('별도 통계 기능'));
        assert((await page.locator('.scopion-evaluation').innerText()).includes('17장'));
        assert((await page.locator('.scopion-evaluation').innerText()).includes('68필드'));
        assert((await page.locator('.scopion-evaluation').innerText()).includes('F1'));
        assert((await page.locator('.scopion-evaluation').innerText()).includes('94%'));
        assert((await page.locator('.scopion-evaluation').innerText()).includes('92%'));
        assert((await page.locator('.scopion-evaluation').innerText()).includes('73%'));
        assert((await page.locator('.scopion-workflow-notes').innerText()).includes('승인 로직에 자동 반영되지 않습니다'));
        assert((await page.locator('.scopion-contribution-note').innerText()).includes('개인 담당과 팀 범위'));
        for(const image of await page.locator('.scopion-materials img').all()){
          await image.scrollIntoViewIfNeeded();assert(await image.evaluate(async el=>{await el.decode();return el.naturalWidth>0;}));
        }
        for(const file of ['scopion-final-presentation.pdf','scopion-final-report.pdf']){
          const response=await page.request.get(`${base}/documents/${file}`);
          assert.equal(response.status(),200);assert((await response.body()).subarray(0,5).toString()==='%PDF-');
        }
        // Assets stay at the established replacement paths even while the legacy player is hidden.
        for(const asset of ['scopion-demo.mp4','scopion-demo-poster.jpg'])assert.equal((await page.request.head(`${base}/media/${asset}`)).status(),200);
      }
      if (slug === 'shopping-qa') {
        assert.equal(await page.locator('.research-document-card').count(),2);
        const cards=await page.locator('.research-document-card').all();
        const boxes=await Promise.all(cards.map(c=>c.boundingBox()));
        assert(Math.abs(boxes[0].y-boxes[1].y)<1,'Desktop poster and paper must share a row');
        assert(boxes[1].x>boxes[0].x,'Paper must follow the poster in the second column');
        for(const image of await page.locator('.research-document-preview img').all()){
          await image.scrollIntoViewIfNeeded();
          assert(await image.evaluate(async el=>{
            await el.decode();const r=el.getBoundingClientRect();
            return el.naturalWidth>0 && Math.abs(r.width/r.height-el.naturalWidth/el.naturalHeight)<.01 && getComputedStyle(el).maxHeight==='none';
          }),'Research preview must preserve its portrait ratio without a landscape frame');
        }
        for(const file of ['ack-2026-poster.pdf','ack-2026-paper.pdf']){
          const response=await page.request.get(`${base}/documents/${file}`);
          assert.equal(response.status(),200);assert((await response.headers()['content-type']).includes('application/pdf'));
          assert((await response.body()).subarray(0,5).toString()==='%PDF-');
        }
      }
    }
  });
  await check('Internal navigation, download and evidence file paths',async()=>{
    for(const url of localLinks){
      const response=await page.request.head(url);assert.equal(response.status(),200,`Broken local link ${url}`);
      const type=response.headers()['content-type'] || '';
      if(/\.(zip|pdf|mp4|csv|svg)$/.test(new URL(url).pathname))assert(!type.includes('text/html'),`HTML fallback for evidence file ${url}`);
    }
    report.internalLinksChecked=localLinks.size;
  });
  await check('Responsive layouts and mobile keyboard navigation', async () => {
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 }); await go('/');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      assert.equal(await page.locator('.project-card').count(),projects.length);
      for(const p of projects){
        const card=page.locator(`[data-project="${p.slug}"]`);await card.scrollIntoViewIfNeeded();
        assert(await card.isVisible());
        assert(await card.evaluate(el=>el.scrollWidth<=el.clientWidth));
      }
      await page.mouse.move(2,2);
      await page.evaluate(()=>document.fonts.ready);
      await page.waitForFunction(()=>[...document.querySelectorAll('.project-card')].every(el=>!el.classList.contains('reveal-ready')||el.classList.contains('is-visible')));
      await page.locator('.project-card').evaluateAll(async nodes=>{await Promise.allSettled(nodes.flatMap(el=>el.getAnimations().map(animation=>animation.finished)))});
      if(width>=640){
        const boxes=await page.locator('.project-card').evaluateAll(nodes=>nodes.map(el=>{const r=el.getBoundingClientRect();return {width:r.width,height:r.height,bottom:r.bottom}}));
        for(let i=0;i<boxes.length;i+=2){assert(Math.abs(boxes[i].width-boxes[i+1].width)<1);assert(Math.abs(boxes[i].height-boxes[i+1].height)<1);assert(Math.abs(boxes[i].bottom-boxes[i+1].bottom)<1,`${width}px row ${i/2+1} bottom mismatch: ${JSON.stringify(boxes.slice(i,i+2))}`);}
      }
      await page.screenshot({path:`${output}/projects-${width}.png`});
      for(const p of projects){
        await go(`/projects/${p.slug}/`);
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${width}px detail overflow: ${p.slug}`);
      }
    }
    await page.setViewportSize({ width: 390, height: 844 }); await go('/');
    await page.waitForFunction(()=>document.querySelector('.project-filters')?.hidden===false);
    const menu=page.locator('.menu-toggle');
    await menu.focus();
    assert.equal(await menu.evaluate(el=>getComputedStyle(el).outlineStyle),'solid');
    await menu.press('Enter');
    await page.waitForFunction(()=>document.querySelector('.menu-toggle')?.getAttribute('aria-expanded')==='true');
    await page.waitForFunction(() => document.activeElement === document.querySelector('#nav a'), null, { timeout: 5000 });
    await page.keyboard.press('Escape'); assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'false');
    await page.screenshot({ path: `${output}/mobile.png` });
  });
  await check('Reduced Motion and touch fallback', async () => {
    await page.emulateMedia({ reducedMotion: 'reduce' }); await page.waitForTimeout(100);
    assert.equal(await page.locator('#custom-cursor').isVisible(), false);
    const mobile = await browser.newContext({ isMobile: true, hasTouch: true, viewport: { width: 390, height: 844 } });
    const m = await mobile.newPage(); assert.equal((await m.goto(base)).status(), 200);
    await m.touchscreen.tap(220, 180); assert.equal(await m.locator('#custom-cursor').isVisible(), false); await mobile.close();
  });
  if(process.env.TEST_EXTERNAL_LINKS==='1')await check('External GitHub evidence and Planner live URL',async()=>{
    report.externalLinks=[];
    const urls=[...new Set(projects.flatMap(p=>(p.links||[]).map(l=>l.url)).filter(url=>url.startsWith('https://')))];
    for(const url of urls){
      const attempts=[];
      let response;
      for(let attempt=0;attempt<3;attempt++){
        response=await page.request.get(url,{timeout:30000});
        attempts.push(response.status());
        if(response.status()!==429 && response.status()<500)break;
        if(attempt<2)await pause(1500*(attempt+1));
      }
      const result={url,status:response.status(),attempts};report.externalLinks.push(result);
      // GitHub can rate-limit shared hosted runners. Verify the exact public source
      // only for 429; preserve the original status instead of claiming HTTP 200.
      if(response.status()===429 && url.startsWith('https://github.com/')){
        const parts=new URL(url).pathname.split('/').filter(Boolean);
        const rawPath=parts[2]==='blob'?parts.slice(3).join('/'):'HEAD/README.md';
        result.sourceUrl=`https://raw.githubusercontent.com/${parts[0]}/${parts[1]}/${rawPath}`;
        const source=await page.request.get(result.sourceUrl,{timeout:30000});
        result.sourceStatus=source.status();
        assert.equal(source.status(),200,`Rate-limited evidence source unavailable: ${url}`);
        console.log(`GitHub HTTP 429 recorded; exact source verified: ${result.sourceUrl}`);
      }else assert.equal(response.status(),200,`External evidence unavailable: ${url}`);
      if(url==='https://adhd-planner-five.vercel.app/')assert((await response.text()).includes("Let's Go"),'Planner must return the actual app');
    }
  });
  await check('No page/console/asset errors', async () => assert.deepEqual(report.errors, []));
  await context.close();
  report.status = 'passed';
} catch (error) {
  report.status = 'failed'; report.failure = String(error.stack || error);
  console.error(report.failure); process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  report.finishedAt = new Date().toISOString();
  await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
  console.log(`Test status: ${report.status}; target ${base}; revision ${report.actualRevision}`);
}
