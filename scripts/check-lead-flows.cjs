const assert = require('node:assert/strict');
const fs = require('node:fs');
let playwright; try { playwright = require('playwright'); } catch (_) { playwright = require('../_kr_scrape/node_modules/playwright'); }
const {makeHandler} = require('../api/leads.js');
async function apiChecks() {
 const lead={lead_id:'12345678-1234-4234-8234-123456789abc',name:'Test Engineer',phone:'+923001234567'};
 const env={LEAD_SHEETS_WEBHOOK_URL:'https://script.google.com/macros/s/test/exec',LEAD_SHEETS_SECRET:'x'.repeat(32)};
 for(const mode of ['saved','wrong_id','unsaved','rate','throw']) {
  let calls=0;
  const handler=makeHandler({env,fetchImpl:async()=>{calls++;if(mode==='throw')throw Error('offline');return {ok:true,json:async()=>({ok:true,saved:mode!=='unsaved',lead_id:mode==='wrong_id'?'wrong':lead.lead_id,error:mode==='rate'?'rate_limited':undefined})};}});
  const res={setHeader(){},status(s){this.code=s;return this;},json(j){this.body=j;}};
  await handler({method:'POST',headers:{origin:'https://izharfoster.com','content-type':'application/json'},body:lead},res);
  assert.equal(res.code,mode==='saved'?200:mode==='rate'?429:503,mode);
  assert.equal(calls,['saved','rate'].includes(mode)?1:2);
 }
}
(async()=>{
 await apiChecks();
 const browser=await playwright.chromium.launch({headless:true});
 try {
 const context=await browser.newContext();
 await context.route('**/*',async route=>{
  const u=new URL(route.request().url());if(u.hostname!=='127.0.0.1')return route.abort();
  let file=u.pathname.slice(1)||'index.html';if(!fs.existsSync(file)&&fs.existsSync(file+'.html'))file+='.html';
  if(!fs.existsSync(file)||!fs.statSync(file).isFile())return route.fulfill({status:404,body:''});
  const ext=file.split('.').pop();return route.fulfill({body:fs.readFileSync(file),contentType:({html:'text/html',js:'application/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml'})[ext]||'application/octet-stream'});
 });
 const page=await context.newPage();let posts=[],mode='fail';
 await page.route('**/api/leads*',async route=>{
  if(route.request().method()==='GET')return route.fulfill({status:204});
  const d=route.request().postDataJSON();posts.push(d);
  return route.fulfill({status:mode==='fail'?503:200,json:{ok:true,saved:true,lead_id:mode==='wrong'?'wrong':d.lead_id}});
 });
 await page.goto('http://127.0.0.1:8090/contact?summary=Private%20brief#quote');
 assert(!page.url().includes('summary'));assert.equal(await page.locator('[name=notes]').inputValue(),'Private brief');
 await page.locator('[name=name]').fill('Test Engineer');await page.locator('[name=phone]').fill('+971501234567');
 async function submitFail(){await page.locator('[type=submit]').click();await page.waitForFunction(()=>!document.querySelector('#quote-form').hasAttribute('aria-busy')&&document.querySelector('#form-note').textContent.includes('could not confirm'));}
 await submitFail();await submitFail();assert.equal(posts[0].lead_id,posts[1].lead_id);
 await page.locator('[name=name]').fill('Edited Engineer');await submitFail();assert.notEqual(posts[1].lead_id,posts[2].lead_id);
 mode='wrong';await submitFail();assert.equal(await page.evaluate(()=>dataLayer.filter(e=>e.event==='generate_lead').length),0);
 mode='saved';await page.locator('[type=submit]').click();await page.waitForFunction(()=>document.querySelector('#form-note').textContent.includes('Your request is saved'));
 assert.equal(await page.evaluate(()=>dataLayer.filter(e=>e.event==='generate_lead').length),1);
 assert.equal(await page.evaluate(()=>dataLayer.find(e=>e.event==='generate_lead').user_data.phone_number),'+971501234567');
 await page.evaluate(()=>{document.addEventListener('click',e=>e.preventDefault());document.querySelector('#form-email').click();});
 assert(!await page.evaluate(()=>JSON.stringify(dataLayer.filter(e=>e.event==='email_click')).includes('Private')));
 // Tool brief exceeds the old 500-character truncation, without exposing it in query strings.
 const brief='Calculation details '.repeat(80);
 const url=await page.evaluate(b=>IzharQuoteUrl('test-tool',b),brief);assert(!url.includes('summary'));
 await page.goto(url);assert.equal(await page.locator('[name=notes]').inputValue(),brief);
 // Calculator shortcuts must copy the latest primary result and preserve click references.
 await page.goto('http://127.0.0.1:8090/tools/cost-calculator?gclid=TESTATTRIBUTION1234');
 await page.waitForFunction(()=>document.querySelector('#cta-wa')?.href.includes('text='));
 await page.evaluate(()=>{document.addEventListener('click',e=>e.preventDefault());document.querySelector('#cta-wa').href='https://wa.me/923215383544?text=Latest%20result';document.querySelector('.engineer-contact').click();});
 const wa=await page.locator('.engineer-contact').getAttribute('href');assert(wa.includes('Latest'));assert(new URL(wa).searchParams.get('text').includes('Ref: IF-'));
 // Wizard: invalid phones stay on step 5; a null popup handle must not navigate away or claim receipt.
 await page.goto('http://127.0.0.1:8090/tools/concept-wizard');
 for(let i=0;i<4;i++)await page.locator('.wiz-step-panel.is-active [data-action=next]').click();
 await page.locator('#name').fill('Wizard Engineer');await page.locator('#phone').fill('abc');await page.locator('#wiz-submit').click();assert(await page.locator('[data-step="5"].is-active').count());
 await page.locator('#phone').fill('+923001234567');await page.evaluate(()=>window.open=()=>null);await page.locator('#wiz-submit').click();
 assert(await page.locator('[data-step="done"].is-active').count());assert((await page.locator('[data-step="done"]').innerText()).includes('Tap Send'));
 assert(new URL(await page.locator('#wiz-send-whatsapp').getAttribute('href')).searchParams.get('text').includes('Wizard Engineer'));
 await page.locator('#wiz-send-form').click();assert((await page.locator('[name=notes]').inputValue()).includes('Wizard Engineer'));
 // Every standard calculator preserves its computed brief in the contact form.
 for (const tool of ['cost-calculator','capacity-planner','ca-atmosphere','a2l-room-area','energy-cost','panel-price','condenser-sizing','refrigerant-charge','load-calculator']) {
  await page.goto('http://127.0.0.1:8090/tools/'+tool);
  await page.waitForFunction(()=>document.querySelector('#cta-quote')?.href.includes('tool='));
  const href=await page.locator('#cta-quote').getAttribute('href');
  const expected=await page.evaluate(h=>IzharQuoteSummary(h),href);assert(expected.length>20,tool);
  await page.goto(href);assert.equal(await page.locator('[name=notes]').inputValue(),expected,tool);
 }
 for (const tool of ['roi-payback','walkin-builder','project']) {
  await page.goto('http://127.0.0.1:8090/tools/'+tool);
  if(tool==='project')await page.locator('#proj-name').fill('Multi-room project');
  else await page.waitForFunction(()=>document.querySelector('#cta-whatsapp, #wib-wa')?.href.includes('text='));
  await page.locator('.nav-cta .btn').click();
  assert((await page.locator('[name=notes]').inputValue()).length>20,tool);
 }
 // Denied storage must not recurse in attribution or lose the handoff.
 const blocked=await context.newPage();let errors=[];blocked.on('pageerror',e=>errors.push(e.message));
 await blocked.addInitScript(()=>{Object.defineProperty(window,'sessionStorage',{get(){throw new Error('denied');}});Object.defineProperty(window,'localStorage',{get(){throw new Error('denied');}});});
 await blocked.goto('http://127.0.0.1:8090/tools/concept-wizard');
 const fallback=await blocked.evaluate(()=>IzharQuoteUrl('blocked','Retained project'));assert(fallback.includes('#quote&summary='));
 await blocked.goto(fallback);assert.equal(await blocked.locator('[name=notes]').inputValue(),'Retained project');assert(!blocked.url().includes('summary'));assert.deepEqual(errors,[]);
 console.log('PASS: API acknowledgements, form retries, edited payloads, single conversion, email privacy, long briefs, latest calculator shortcuts, wizard handoff and blocked storage.');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
