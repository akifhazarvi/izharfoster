let playwright;
try { playwright = require(process.env.PLAYWRIGHT_MODULE || 'playwright'); }
catch (_) { playwright = require('../_kr_scrape/node_modules/playwright'); }
const { chromium } = playwright;
const fs=require('node:fs');
const assert=require('node:assert/strict');
const root=process.cwd();
fs.mkdirSync('_audit/components-2026-12-15', {recursive:true});
const paths=['.', 'services','projects','blog','tools','team'].flatMap(d=>fs.readdirSync(d).filter(f=>f.endsWith('.html')).map(f=>(d==='.'?'':d+'/')+f)).filter(f=>fs.readFileSync(f,'utf8').includes('/css/refinement.css'));
(async()=>{
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({reducedMotion:'reduce'});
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
const axeSource=fs.readFileSync(process.env.AXE_CORE_PATH || require.resolve('axe-core/axe.min.js'),'utf8');
await context.addInitScript(()=>{localStorage.clear();sessionStorage.clear();});
const results=[];
for(const width of [390,1440]) {
 const page=await context.newPage();await page.setViewportSize({width,height:900});
 const goto=async path=>{await page.goto('http://127.0.0.1:8090/'+path);await page.addScriptTag({content:axeSource});};
 async function check(state){
  await page.waitForTimeout(100);
  const data=await page.evaluate(async()=>{const r=await axe.run({runOnly:{type:'rule',values:['color-contrast','label','button-name','select-name','target-size']}});return {overflow:document.documentElement.scrollWidth>innerWidth+1,violations:r.violations.map(v=>({rule:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))};});
  results.push({width,state,...data});console.log(width,state,JSON.stringify(data));
  await page.screenshot({path:'_audit/components-2026-12-15/state-'+state+'-'+width+'.png'});
 }
 await goto('tools/concept-wizard');
 for(let step=1;step<=5;step++) {
  if(step===1) await page.locator('.wiz-option').first().click();
  await check('wizard-'+step);
  if(step<5)await page.locator('.wiz-step-panel.is-active [data-action=next]').click();
 }
 await goto('tools/cost-calculator');
 await page.locator('[data-next-step="4"][data-mode-content="quick"]').click();
 await check('cost-result');
 await page.locator('[data-mode-tab="detailed"]').click();
 for(const step of [1,2,3]){await page.locator('[data-go-step="'+step+'"]').click();await check('cost-step-'+step);}
 await goto('tools/walkin-builder');
 for(const step of [1,2,3]){await page.locator('[data-wib-tab="'+step+'"]').click();await check('builder-step-'+step);}
 await goto('tools/load-calculator');
 await page.locator('.calc-glossary-trigger').first().click();await check('load-glossary');
 await goto('tools/roi-payback');await page.locator('[data-currency="USD"]').click();await check('roi-usd');
 await goto('blog/cold-room-design-build-guide-pakistan');await page.locator('.article-toc summary').click();await check('article-contents');
 await goto('index.html');
 const primary=page.locator('.hp-hero .btn-primary');
 for(const state of ['normal','hover','focus']){
  if(state==='hover')await primary.hover();if(state==='focus')await primary.focus();
  await page.waitForTimeout(100);
  results.push({width,state:'primary-'+state,button:await primary.evaluate(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return {foreground:s.color,background:s.backgroundColor,height:r.height,outline:s.outline};})});
 }
 await page.close();
}
fs.writeFileSync('_audit/components-2026-12-15/states.json',JSON.stringify(results,null,2));
await browser.close();
if(results.some(r=>r.overflow || (r.violations && r.violations.length))) process.exitCode=1;
})();
