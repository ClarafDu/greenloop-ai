// PLAYWRIGHT_CORE and CHROME_PATH can point to local installations.
const { chromium }=require(process.env.PLAYWRIGHT_CORE||'playwright-core');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined});
 try{
 const context=await browser.newContext({viewport:{width:1440,height:950},offline:true});
 const page=await context.newPage(),errors=[],external=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url())});
 await page.goto(pathToFileURL(path.resolve(__dirname,'../GreenLoop-offline.html')).href);
 assert.equal(await page.locator('section').count(),9);
 assert.match(await page.locator('#results').innerText(),/280,000/);
 await page.locator('#field-bship').fill('90');assert.match(await page.locator('#results').innerText(),/无成本优势/);
 await page.locator('#field-price').fill('');assert.equal(await page.locator('#results [role=alert]').count(),1);
 await page.locator('[data-act=reset]').first().click();await page.locator('[data-act="tab:1"]').click();
 assert.match(await page.locator('#results').innerText(),/4.8 kg/);await page.locator('#field-weight').fill('20');
 await page.locator('[data-act="tab:2"]').click();assert.match(await page.locator('#results').innerText(),/不可行/);
 await page.locator('[data-act=lang]').click();assert.equal(await page.locator('html').getAttribute('lang'),'en');assert.match(await page.locator('#results').innerText(),/Infeasible/);
 await page.reload();assert.equal(await page.locator('html').getAttribute('lang'),'en');
 await page.locator('[data-act="tab:1"]').click();assert.equal(await page.locator('#field-weight').inputValue(),'20');
 await page.locator('[data-act=reset]').first().click();assert.match(await page.locator('#green').innerText(),/Pending validation/);
 const dl=page.waitForEvent('download');await page.locator('[data-act=csv]').click();let file=await dl;await page.locator('#field-weight').fill('8');await page.locator('#import').setInputFiles(await file.path());await page.waitForFunction(()=>document.querySelector('#field-weight').value==='2');
 await page.locator('[data-act="intent:0"]').click();assert.match(await page.locator('#letter').inputValue(),/Pilot/);
 await page.locator('[data-act=pitch]').first().click();await page.keyboard.press('ArrowRight');assert.equal(await page.locator('.slide').getAttribute('id'),'s1');await page.locator('#pace').selectOption('3');await page.locator('#slide').selectOption('2');assert.equal(await page.locator('.slide').getAttribute('id'),'s4');await page.keyboard.press('Escape');assert.equal(await page.locator('body.pitch').count(),0);
 await page.setViewportSize({width:390,height:844});await page.locator('[data-act=lang]').click();for(const el of [0,1,2]){await page.locator('[data-act="tab:'+el+'"]').click();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}
 await page.locator('[data-act=theme]').click();assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 await page.locator('[data-act=clear]').click();assert.equal(await page.evaluate(()=>localStorage.getItem('greenloop.v1')),null);
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log('PASS: 9 sections, offline, reference output, adverse case, validation, freight, reverse, language, persistence, CSV round-trip, partner draft, pitch keys and pace, mobile overflow, theme, clear, console and network.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
