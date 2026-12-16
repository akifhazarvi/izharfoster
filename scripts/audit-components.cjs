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
const axe=fs.readFileSync(process.env.AXE_CORE_PATH || require.resolve('axe-core/axe.min.js'),'utf8');
const results=[];
const selected=process.env.ALL_PAGES ? paths : ['index.html','blog.html','tools.html','contact.html','solutions.html','projects.html','services/cold-stores.html','blog/cold-room-design-build-guide-pakistan.html','blog/puf-vs-eps-vs-pir-sandwich-panels-pakistan.html','tools/cost-calculator.html','tools/load-calculator.html','tools/panel-price.html','tools/concept-wizard.html','tools/roi-payback.html','tools/walkin-builder.html'];
for(const width of [390,1440]) {
 const page=await context.newPage(); await page.setViewportSize({width,height:900});
 for(const path of selected) {
  await page.goto('http://127.0.0.1:8090/'+path,{waitUntil:'load'});
  await page.addScriptTag({content:axe});
  const result=await page.evaluate(async()=>{
   const report=await axe.run(document,{runOnly:{type:'rule',values:['color-contrast','target-size','button-name','link-name','label','select-name','aria-valid-attr-value']}});
   const simplify=x=>({rule:x.id,nodes:x.nodes.map(n=>({target:n.target,html:n.html,summary:n.failureSummary,checks:[...n.any,...n.all].map(c=>({id:c.id,data:c.data}))}))});
   const controls=[...document.querySelectorAll('button,.btn,.ifx-btn,.inline-cta-wa,.tool-quick-wa,input:not([type=hidden]):not([type=range]),select,summary')].filter(el=>el.checkVisibility()&&!el.closest('[hidden]')).map(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return {tag:el.tagName,class:el.className,id:el.id,text:(el.textContent||'').trim().slice(0,65),w:Math.round(r.width),h:Math.round(r.height),font:s.fontSize,color:s.color,bg:s.backgroundColor};});
   return {violations:report.violations.map(simplify),incomplete:report.incomplete.map(simplify),smallControls:controls.filter(c=>c.h<44||c.w<44),controls};
  });
  results.push({path,width,...result});
  if(!process.env.ALL_PAGES&&['blog.html','tools.html','tools/cost-calculator.html','tools/concept-wizard.html','blog/cold-room-design-build-guide-pakistan.html','tools/walkin-builder.html'].includes(path)) {
   await page.screenshot({path:`_audit/components-2026-12-15/${path.replaceAll('/','-')}-${width}.png`});
   await page.evaluate(()=>window.scrollTo(0,900)); await page.waitForTimeout(100);
   await page.screenshot({path:`_audit/components-2026-12-15/${path.replaceAll('/','-')}-${width}-body.png`});
  }
  console.log(width,path,result.violations.map(v=>v.rule+':'+v.nodes.length).join(', '));
 }
 await page.close();
}
fs.writeFileSync('_audit/components-2026-12-15/'+(process.env.ALL_PAGES?'all':'sample')+'.json',JSON.stringify(results,null,2));
await browser.close();
if(results.some(r=>r.overflow || (r.violations && r.violations.length))) process.exitCode=1;
})();
