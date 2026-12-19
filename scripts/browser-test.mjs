import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {lessons,pathFor} from '../content/index.mjs';
import {makePreviewServer} from './preview.mjs';
const server=makePreviewServer();
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve)});
const base='http://127.0.0.1:'+server.address().port;
let browser;
try{
browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox','--disable-dev-shm-usage']});
const context=await browser.newContext({viewport:{width:1440,height:900},permissions:['clipboard-read','clipboard-write']});
const page=await context.newPage();const errors=[];page.on('pageerror',e=>{errors.push(page.url()+' '+e.message);console.log('PAGE ERROR',page.url(),e.message)});page.on('response',res=>{if(res.status()>=400&&res.url().startsWith(base))errors.push(res.status()+' '+res.url())});
await page.goto(base);await page.locator('h1').waitFor();
await page.getByRole('button',{name:/Search lessons/}).click();await page.getByPlaceholder('Search concepts, topics and examples...').fill('consistent hashing');await page.locator('.search-result').first().click();await page.waitForURL('**/learn/consistent-hashing/');
await page.locator('.diagram-svg svg').waitFor({timeout:20000});
await page.getByRole('button',{name:'Zoom in',exact:true}).click();assert(await page.locator('.diagram-toolbar').textContent().then(t=>t.includes('120%')));
await page.getByRole('button',{name:'Add node'}).click();assert(await page.locator('.lab-controls').first().textContent().then(t=>t.includes('4 nodes')));
await page.getByRole('button',{name:'Bookmark',exact:true}).click();
await page.getByRole('button',{name:'Mark complete',exact:true}).first().click();
await page.locator('.quiz-option').first().click();await page.getByRole('button',{name:'Check answer'}).click();await page.locator('.quiz-feedback').waitFor();await page.getByRole('button',{name:'Try again'}).click();
await page.getByRole('button',{name:'Switch to dark mode'}).click();assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
await page.reload();await page.getByRole('button',{name:'Bookmarked',exact:true}).waitFor();assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
await page.goto(base+'/progress/');await page.getByRole('link',{name:/Consistent hashing/}).first().waitFor();
await page.goto(base+'/learn/caching/');await page.getByRole('button',{name:'Get A',exact:true}).click();await page.getByRole('button',{name:'Get A',exact:true}).click();assert((await page.locator('.lab-output').textContent()).includes('HIT'));
await page.goto(base+'/learn/load-balancing/');await page.getByRole('button',{name:'Send request',exact:true}).click();assert((await page.locator('.lab-output').textContent()).includes('server 1'));
await page.goto(base+'/learn/rate-limiting/');for(let i=0;i<6;i++)await page.getByRole('button',{name:'Send request',exact:true}).click();assert((await page.locator('.lab-output').textContent()).includes('429'));await page.getByRole('button',{name:'Advance 1 sec'}).click();
await page.goto(base+'/learn/partitioning-and-sharding/');await page.locator('.lab select').nth(1).selectOption('range');assert((await page.locator('.lab-output').textContent()).includes('Sequential writes'));
await page.goto(base+'/learn/solid-principles/');await page.getByRole('button',{name:'Copy code'}).click();await page.getByText('Copied',{exact:true}).waitFor();
for(const l of lessons){
 const response=await page.goto(base+pathFor(l));assert.equal(response.status(),200,l.id);
 await page.locator('.diagram-svg svg').first().waitFor({timeout:20000});
 assert.equal(await page.locator('h1').textContent(),l.title);
 assert.equal(await page.locator('.quiz-option').count(),3);
}
for(const route of ['/roadmap/','/hld/','/lld/','/case-studies/','/interview/','/glossary/','/progress/']){const r=await page.goto(base+route);assert.equal(r.status(),200)}
await page.setViewportSize({width:390,height:844});await page.goto(base);await page.getByRole('button',{name:'Open navigation'}).click();await page.locator('.sidebar-open').waitFor();await page.getByRole('link',{name:'Learning roadmap',exact:true}).click();await page.waitForURL('**/roadmap/');assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'Mobile page horizontal overflow');
assert.deepEqual(errors,[]);
console.log('PASS: Browser interactions, persistence, search, five labs, quiz, theme, code copy, mobile navigation and all 49 rendered Mermaid diagrams.');
}finally{await browser?.close();server.close()}
