let playwright;
try { playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright'); }
catch (_) { playwright = require('../_kr_scrape/node_modules/playwright'); }
const { chromium } = playwright;
const fs=require('node:fs');
const assert=require('node:assert/strict');
const root=process.cwd();
fs.mkdirSync('_audit/redesign-2026-12-15', {recursive:true});
const paths=['.', 'services','projects','blog','tools','team'].flatMap(d=>fs.readdirSync(d).filter(f=>f.endsWith('.html')).map(f=>(d==='.'?'':d+'/')+f)).filter(f=>fs.readFileSync(f,'utf8').includes('/css/refinement.css'));
(async()=>{
const browser=await chromium.launch({headless:true});
const context=await browser.newContext();
await context.route('**/*',async route=>{
 const url=new URL(route.request().url());
 if(url.hostname!=='127.0.0.1') return route.abort();
 let file=decodeURIComponent(url.pathname).replace(/^\//,'') || 'index.html';
 if(!fs.existsSync(file)&&fs.existsSync(file+'.html')) file+='.html';
 if(!fs.existsSync(file)||!fs.statSync(file).isFile()) return route.fulfill({status:404,body:'Not found'});
 const ext=file.split('.').pop();
 const types={html:'text/html',css:'text/css',js:'application/javascript',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',webp:'image/webp'};
 return route.fulfill({status:200,contentType:types[ext]||'application/octet-stream',body:fs.readFileSync(file)});
});
const results=[];
for(const width of [320,390,768,1024,1440]) {
 const page=await context.newPage(); await page.setViewportSize({width,height:900});
 let errors=[];page.on('pageerror',e=>errors.push(e.message));
 for (const path of paths) {
  errors=[]; await page.goto('http://127.0.0.1:8090/'+path,{waitUntil:'load'});
  const data=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,cta:document.querySelector('.nav-cta .btn')?.getAttribute('href'),broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&i.currentSrc).map(i=>i.getAttribute('src'))}));
  results.push({path,width,...data,errors:[...errors]});
  if([390,1440].includes(width)&&['index.html','contact.html','services/cold-stores.html','tools/cost-calculator.html','blog/cold-room-design-build-guide-pakistan.html'].includes(path)) await page.screenshot({path:`${root}/_audit/redesign-2026-12-15/${path.replaceAll('/','-')}-${width}.png`});
 }
 await page.close();
}
fs.writeFileSync('_audit/redesign-2026-12-15/results.json',JSON.stringify(results,null,2));
const bad=results.filter(r=>r.overflow||r.errors.length||r.broken.length||(r.cta&&r.cta!='/contact#quote'));
console.log('Page checks:',results.length,'Findings:',JSON.stringify(bad));
const page=await context.newPage();
let attempt=0, ids=[]; let release;
await page.route('**/api/leads*',async r=>{
 if(r.request().method()==='GET') return r.fulfill({status:204});
 const data=r.request().postDataJSON(); ids.push(data.lead_id); attempt++;
 if(attempt===1) {await new Promise(resolve=>release=resolve); return r.fulfill({status:503,json:{ok:false}});}
 return r.fulfill({status:200,json:{ok:true,saved:true,lead_id:data.lead_id}});
});
await page.goto('http://127.0.0.1:8090/contact?interest=Cold%20store#quote');
assert.equal(await page.locator('[name=notes]').inputValue(),'I would like to discuss: Cold store');
await page.locator('[name=name]').fill('Test Engineer');await page.locator('[name=phone]').fill('abc');
await page.locator('[type=submit]').click(); assert.equal(attempt,0);
await page.locator('[name=phone]').fill('03001234567');await page.locator('[type=submit]').click();
await page.waitForFunction(()=>document.querySelector('#quote-form').getAttribute('aria-busy')==='true');
assert.equal(await page.evaluate(()=>dataLayer.filter(e=>e.event==='generate_lead').length),0);
await page.waitForTimeout(100);release();
await page.waitForFunction(()=>document.querySelector('#form-note').textContent.includes('could not confirm'));
assert.equal(await page.locator('[name=name]').inputValue(),'Test Engineer');
assert.equal(await page.locator('[type=submit]').isEnabled(),true);
assert.equal(await page.evaluate(()=>dataLayer.filter(e=>e.event==='generate_lead').length),0);
await page.locator('[type=submit]').click();
await page.waitForFunction(()=>document.querySelector('#form-note').textContent.includes('Your request is saved'));
assert.equal(ids[0],ids[1]);
assert.equal(await page.evaluate(()=>dataLayer.filter(e=>e.event==='generate_lead').length),1);
assert.equal(await page.locator('[type=submit]').isDisabled(),true);
console.log('Form checks passed: context, invalid phone, pending, failure recovery, idempotent retry, confirmed conversion. No real leads sent.');
await page.setViewportSize({width:390,height:844});await page.goto('http://127.0.0.1:8090/');
await page.locator('.menu-toggle').click();assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'false');
console.log('Mobile menu passed');
await page.goto('http://127.0.0.1:8090/contact');
await page.locator('[name=name]').fill('Test Engineer'); await page.locator('[name=phone]').fill('03001234567');
await page.locator('#form-more summary').click(); await page.locator('[name=email]').fill('invalid'); await page.locator('#form-more summary').click();
await page.locator('[type=submit]').click(); assert.equal(await page.locator('#form-more').getAttribute('open'),'');
console.log('Invalid optional field disclosure passed');
await browser.close();
if(bad.length) process.exitCode=1;
})();
