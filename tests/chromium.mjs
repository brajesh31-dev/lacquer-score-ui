import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {join,resolve,sep} from 'node:path';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=resolve('dist');
const server=createServer(async(req,res)=>{
 try{
  const route=new URL(req.url,'http://127.0.0.1').pathname;
  const file=resolve(root,'.'+route+(route.endsWith('/')?'index.html':''));
  if(!file.startsWith(root+sep))return res.writeHead(404).end();
  const ext=file.split('.').at(-1);
  res.setHeader('Content-Type',({html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml'})[ext]||'text/plain');
  res.end(await readFile(file));
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
const proof=process.env.PROJECT_EVIDENCE;
if(proof)await mkdir(proof,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_BIN,args:['--no-sandbox']});
const errors=[];

const slugs=['beat','tempo','accent','grouping','count-in','rests','repetitions','swing','signature','offset'];
const edits=[
 ['tempo','Beats per measure','5',/500\.00 ms per beat · 2\.500 s/],
 ['accent','First accent (1-based)','2',/beats 2, 5, 8/],
 ['grouping','Group A subdivisions','6',/200\.00 ms A · 300\.00 ms B · 2 shared/],
 ['rests','Beat pattern','x...x.',/2–4, 6/],
 ['repetitions','Repeats','6',/120 s work \+ 50 s recovery = 170/],
 ['swing','Long share (%)','62',/310\.00 \/ 190\.00 ms.*60\.00 ms later/],
 ['signature','Rhythm pattern','>..x',/1 accents, 1 regular hits, 2 rests/],
 ['offset','Played onset (ms)','531',/31 ms late.*0\.062 beats/]
];
try{
 const p=await browser.newPage({viewport:{width:1280,height:1000}});p.on('pageerror',e=>errors.push(String(e)));
 assert.equal((await p.goto(base+'/')).status(),200);
 assert.deepEqual(await (await p.request.get(base+'/version.json')).json(),{version:'1.0.0',sha:process.env.GITHUB_SHA??null});
 const b=p.locator('lacquer-beat'),target=b.getByRole('button',{name:'Foundation step 2'});
 await b.getByRole('button',{name:'Foundation step 1'}).press('ArrowRight');
 assert.equal(await target.evaluate(e=>e===e.getRootNode().activeElement),true);
 await target.press('Space');assert.equal(await target.getAttribute('aria-pressed'),'true');
 assert.equal((await b.evaluate(e=>e.value)).grid[0][1],false);
 await target.press('Escape');assert.equal(await target.getAttribute('aria-pressed'),'false');
 await target.press('Space');await b.getByRole('button',{name:'Save beat grid'}).press('Enter');
 assert.equal((await b.evaluate(e=>e.value)).grid[0][1],true);
 const pad=b.getByRole('button',{name:'Backbeat step 2'}),coords=await pad.boundingBox(),string=b.locator('.string[data-row="1"]');
 await p.mouse.move(coords.x+coords.width/2,coords.y+coords.height/2);await p.mouse.down();
 assert.equal(await pad.getAttribute('data-pressed'),'true');
 assert.equal(await string.getAttribute('data-amplitude'),'-8.00');
 assert.equal((await b.evaluate(e=>e.value)).grid[1][1],false);
 if(proof)await p.screenshot({path:join(proof,'board-01-preload.png')});
 await b.evaluate(e=>{
  const root=e.shadowRoot,str=root.querySelector('.string[data-row="1"]'),echo=root.querySelector('.echo-track[data-row="1"] .signal');
  const pad=root.querySelector('[aria-label="Backbeat step 2"]');
  window.sampleResonance=new Promise(done=>pad.addEventListener('click',()=>{
   const started=performance.now(),samples=[];
   const sample=()=>{samples.push({ms:Math.round(performance.now()-started),offset:Number(str.dataset.amplitude)});if(performance.now()-started<260)requestAnimationFrame(sample);else done({samples,echo:echo.dataset.live})};
   requestAnimationFrame(sample);
  },{once:true}));
 });
 await p.mouse.up();assert.equal(await pad.getAttribute('aria-pressed'),'true');
 if(proof)await p.screenshot({path:join(proof,'board-02-resonance.png')});
 const paint=await p.evaluate(()=>sampleResonance),amplitudes=paint.samples.map(s=>s.offset);
 assert.ok(Math.min(...amplitudes)<-1.5&&Math.max(...amplitudes)>1.5&&Math.abs(amplitudes.at(-1))<.6,JSON.stringify(paint));
 assert.equal(paint.echo,'true');assert.equal(await pad.getAttribute('aria-pressed'),'true');
 assert.equal((await b.evaluate(e=>e.value)).grid[1][1],false);
 if(proof)await writeFile(join(proof,'board-motion-samples.json'),JSON.stringify({preload:-8,units:'SVG units normalized to 680-wide board',...paint},null,2));
 await p.waitForFunction(()=>document.querySelector('lacquer-beat').shadowRoot.querySelector('.string[data-row="1"]').dataset.amplitude==='0.00');
 assert.equal(await pad.getAttribute('aria-pressed'),'true');
 if(proof)await b.screenshot({path:join(proof,'board-03-settled-draft.png')});
 await pad.press('Escape');assert.equal(await pad.getAttribute('aria-pressed'),'false');

 await b.getByRole('button',{name:'Audition draft'}).press('Enter');
 await p.waitForFunction(()=>Number(document.querySelector('lacquer-beat').shadowRoot.querySelector('svg').dataset.step)>=1);
 const cue=await b.locator('svg').evaluate(e=>({step:Number(e.dataset.step),x:Number.parseFloat(e.style.getPropertyValue('--x'))}));assert.equal(cue.x,cue.step*56.5);
 if(proof)await p.screenshot({path:join(proof,'beat-audition.png'),fullPage:true});
 await p.waitForFunction(()=>document.querySelector('lacquer-beat').shadowRoot.querySelector('[role=status]').textContent==='Audition complete.');
 const ci=p.locator('lacquer-count-in');await ci.getByRole('spinbutton',{name:'Count-in beats'}).fill('1');
 await ci.getByRole('button',{name:'Start count-in'}).press('Enter');
 await p.waitForFunction(()=>document.querySelector('lacquer-count-in').shadowRoot.querySelector('output').value==='GO');
 await ci.getByRole('button',{name:'Start count-in'}).press('Enter');
 await ci.getByRole('button',{name:'Cancel count-in'}).press('Escape');
 assert.match(await ci.locator('p[role=status]').textContent(),/cancelled/);
 for(const [slug,label,value,result] of edits){
  const c=p.locator('lacquer-'+slug),field=c.getByLabel(label,{exact:true});const before=await c.locator('.mechanism').evaluate(e=>e.innerHTML);await field.focus();await field.fill(value);assert.match(await c.getByRole('status').textContent(),result);assert.notEqual(await c.locator('.mechanism').evaluate(e=>e.innerHTML),before,slug);
 }
 if(proof)await p.screenshot({path:join(proof,'gallery-desktop.png'),fullPage:true});
 for(const slug of slugs){
  assert.equal((await p.goto(base+'/'+slug+'/')).status(),200);
  const tag='lacquer-'+slug;await p.locator(tag).locator('h2').waitFor();
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('main > *')].filter(e=>e.tagName.includes('-')).map(e=>e.localName)),[tag]);
 }
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 const m=await ctx.newPage();m.on('pageerror',e=>errors.push(String(e)));await m.goto(base+'/');
 const mb=m.locator('lacquer-beat');
 await mb.getByRole('button',{name:'Shimmer step 2'}).tap();
 assert.equal(await mb.locator('.string[data-row="2"]').getAttribute('data-amplitude'),'0.00');
 await mb.getByRole('button',{name:'Save beat grid'}).tap();
 assert.equal((await mb.evaluate(e=>e.value)).grid[2][1],true);
 await mb.getByRole('button',{name:'Audition draft'}).tap();assert.equal(await mb.locator('.string').first().evaluate(e=>getComputedStyle(e).animationName),'none');
 await mb.getByRole('button',{name:'Stop audition'}).tap();
 const mc=m.locator('lacquer-count-in');await mc.getByRole('button',{name:'Start count-in'}).tap();
 assert.equal(await mc.locator('.halo').evaluate(e=>getComputedStyle(e).animationName),'none');
 await mc.getByRole('button',{name:'Cancel count-in'}).tap();
 for(const [slug,label,value,result] of edits){
  const c=m.locator('lacquer-'+slug),field=c.getByLabel(label,{exact:true});await field.tap();await field.fill(value);assert.match(await c.getByRole('status').textContent(),result);
 }
 assert.equal(await m.evaluate(()=>document.documentElement.scrollWidth),390);
 if(proof)await m.screenshot({path:join(proof,'gallery-mobile-reduced.png'),fullPage:true});
 assert.equal((await m.goto(base+'/examples/rehearsal-card/')).status(),200);
 const rehearsal=m.locator('#result');
 const print=m.getByRole('button',{name:'Print rehearsal card'});
 const measure=m.locator('lacquer-tempo').getByLabel('Beats per measure',{exact:true});
 assert.equal(await rehearsal.textContent(),'Measure 2000 ms · Swing 335 + 165 ms');
 assert.equal(await print.isEnabled(),true);
 await measure.fill('5');
 assert.equal(await rehearsal.textContent(),'Measure 2500 ms · Swing 335 + 165 ms');
 await measure.fill('');
 assert.equal(await rehearsal.textContent(),'Enter valid measure inputs · Swing 335 + 165 ms');
 assert.equal(await print.isEnabled(),false);
 await measure.fill('4');
 assert.equal(await rehearsal.textContent(),'Measure 2000 ms · Swing 335 + 165 ms');
 assert.equal(await print.isEnabled(),true);
 assert.equal(await m.evaluate(()=>document.documentElement.scrollWidth),390);
 if(proof)await m.screenshot({path:join(proof,'rehearsal-card-mobile.png'),fullPage:true});
 await ctx.close();assert.deepEqual(errors,[]);
 console.log('Chromium verified gallery and ten isolated routes, actual elapsed grid and count-in steps, each calculator, printable rehearsal card, keyboard and 390px touch with reduced motion.');
}finally{await browser.close();server.close()}
