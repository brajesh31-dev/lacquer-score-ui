const roles=['Foundation','Backbeat','Shimmer'];
const seed=[[true,false,false,false,true,false,false,false],[false,false,true,false,false,false,true,false],[true,false,true,false,true,false,true,false]];
export function stepAt(elapsed,bpm){return Math.min(7,Math.floor(Math.max(0,elapsed)/(30000/bpm)))}
const spacing=56.5;
const strings=roles.map((_,i)=>'<path class="string" data-row="'+i+'" d="M116 '+(132+i*34)+'H562" fill="none"/>').join('');
const dots=Array.from({length:24},(_,i)=>'<circle class="dial-dot" cx="'+(140+(i%8)*spacing)+'" cy="'+(132+Math.floor(i/8)*34)+'" r="4.8"/>').join('');
const studs=[[68,115],[611,115],[68,216],[611,216]].map(([x,y])=>'<g transform="translate('+x+' '+y+')"><circle r="6" fill="url(#brass)" stroke="#352336"/><path d="M-2 2 2-2" stroke="#4f3740"/></g>').join('');
const pen=[
 'M-31 1q6-13 10-5m-5 7 4-12m5 11 4-14 3 9 9-10-4 14m8-1 7-14-3 11q5-11 10-10l-3 9 9-11m4 2 9-6',
 'M-26 2l6-14 4 6-7 2 6 7m6-14-2 12m4-15 .8-.8m5 15 7-14-2 13 11-14-5 14m12-13 6-4',
 'M-40 1q8-17 15-12l-5 8q-7 9-11 6m19-2 5-13m4 11 6-10m-3 7 10-11-3 12 10-11-2 11m7-2 6-12m3 13 12-14m-9 5 12-1'
];
const echoes=pen.map((d,i)=>'<g class="echo-track" data-row="'+i+'"><g class="signal"><ellipse rx="69" ry="32" fill="url(#bloom)"/><path d="'+d+'" fill="none" stroke="#e8c996" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></g></g>').join('');
export class LacquerBeat extends HTMLElement{
 #root;#draft={bpm:104,grid:structuredClone(seed)};#saved=structuredClone(this.#draft);#frame=0;#vibration=0;#waves=[null,null,null];#held=null;#reduced=matchMedia('(prefers-reduced-motion: reduce)');
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#29202d;color:#f4e3cf;padding:clamp(.82rem,2.7vw,1.55rem);font:15px/1.45 system-ui;border:1px solid #675069;border-radius:13px;color-scheme:dark;box-shadow:inset 0 1px #beab9b29,0 13px 20px #120e1855}*{box-sizing:border-box}
  h2{font:normal clamp(1.85rem,5vw,2.8rem)/1 Georgia,serif;margin:.38rem 0;letter-spacing:-.035em}p{margin:.55rem 0;color:#dbc3b2}small{font:700 .69rem ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#c8d6c5}
  svg{width:100%;max-height:385px;display:block;margin:.7rem 0 0;border:1px solid #654e60;border-radius:8px;background:#241c2a}
  .string{stroke:#b5bca8;stroke-width:1.2;filter:drop-shadow(0 1px 1px #16101c)}.string[data-hit=true]{stroke:#e0f2da;stroke-width:1.55}.string[data-pressed=true]{stroke:#f7d0a8}
  .signal{opacity:0;transform-box:fill-box;transform-origin:center}.signal[data-live=true]{animation:ink-echo .46s ease-out both}
  @keyframes ink-echo{0%{opacity:.15;transform:translateY(7px) scale(.88)}20%{opacity:.95;transform:translateY(0) scale(1.03)}49%{opacity:.59;transform:translateY(-2px)}100%{opacity:0;transform:translateY(-13px) scale(1.06)}}
  .needle{transform:translateX(var(--x,0px));transition:transform .12s ease-out}.dial-dot{fill:#7b6576;stroke:#412d3f;stroke-width:1}.dial-dot[data-draft=true]{fill:url(#pearl);stroke:#baccc2}.dial-dot[data-current=true]{stroke:#f7d4a1;stroke-width:2.35}
  .board{margin:.48rem 0 .85rem;padding:.56rem;background:linear-gradient(#3e2d40,#231c2b);border:1px solid #745c6a;border-radius:7px;box-shadow:inset 0 2px #97808835}
  .track{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:.24rem;border:0;padding:0;margin:.15rem 0 .5rem}.track legend{padding:0;margin:.12rem 0 .33rem;font:700 .66rem ui-monospace,monospace;letter-spacing:.095em;color:#d5b9a5}
  button,input{font:inherit;min-height:44px;border:1px solid #806a7c;background:linear-gradient(#453346,#292031);color:#f1e0ce;border-radius:4px;padding:.35rem .64rem;box-shadow:inset 0 1px #ad8b9b38,0 2px #1a1223}
  .track button{padding:0;font:700 .77rem ui-monospace,monospace;min-width:0;border-color:#917960;background:linear-gradient(160deg,#74586a,#33243a 62%);position:relative}
  .track button::before{content:'';width:5px;height:5px;border-radius:50%;background:#9a827a;display:inline-block;margin-right:.3rem;vertical-align:.09rem}
  button{cursor:pointer}button[data-pl=true],.track button[aria-pressed=true]{background:linear-gradient(135deg,#bfd8ca,#a9cec4 40%,#ead3af 80%);border-color:#c7b89d;color:#201725}
  .track button[aria-pressed=true]::before{background:#2e5550;box-shadow:0 0 0 1px #c0d9cc}
  button:active,button[data-pressed=true]{transform:translateY(2px);box-shadow:inset 0 2px 5px #190d25ab}
  .track button[data-current=true]{box-shadow:inset 0 0 0 3px #eab17a}button:disabled{opacity:.5;cursor:default}
  :focus-visible{outline:3px solid #f6c99a;outline-offset:2px}.actions{display:flex;gap:.48rem;flex-wrap:wrap;margin-top:.65rem}input{width:7rem;margin-left:.4rem}
  @media(max-width:440px){.track button::before{display:none}}
  @media(prefers-reduced-motion:reduce){.string,.needle,.signal{animation:none!important;transition:none!important}.signal{opacity:0}}
  </style><section aria-label="Beat grid arranger"><small>STRUNG NOTEBOOK · BENCH N°01</small><h2>Carved beat grid</h2><p>Press the keys to place notes. Audition the silent bar, then save your pattern.</p>
  <svg viewBox="0 0 680 341" aria-hidden="true" data-step="-1">
   <defs>
   <filter id="soft" x="-.35" y="-.7" width="1.7" height="2.4"><feGaussianBlur stdDeviation="9"/></filter>
   <linearGradient id="rim" x1=".1" y1=".05" x2=".93" y2=".9"><stop stop-color="#f4cc9f"/><stop offset=".1" stop-color="#8c6558"/><stop offset=".3" stop-color="#432d38"/><stop offset=".61" stop-color="#a5755c"/><stop offset=".87" stop-color="#503a41"/><stop offset="1" stop-color="#b19371"/></linearGradient>
   <linearGradient id="finish" x1=".3" y1="0" x2=".63" y2="1"><stop stop-color="#76526a"/><stop offset=".21" stop-color="#3d253e"/><stop offset=".67" stop-color="#2b1a31"/><stop offset=".83" stop-color="#28192c"/><stop offset="1" stop-color="#67445a"/></linearGradient>
   <linearGradient id="brass" x2="0" y2="1"><stop stop-color="#f2d2ad"/><stop offset=".2" stop-color="#ad836b"/><stop offset=".36" stop-color="#62504b"/><stop offset=".65" stop-color="#ceb187"/><stop offset="1" stop-color="#775550"/></linearGradient>
   <linearGradient id="pearl"><stop stop-color="#3c6669"/><stop offset=".25" stop-color="#a1ccc6"/><stop offset=".42" stop-color="#e6e5c4"/><stop offset=".59" stop-color="#9dbeb6"/><stop offset="1" stop-color="#698184"/></linearGradient>
   <radialGradient id="bloom"><stop stop-color="#bceee3" stop-opacity=".54"/><stop offset=".3" stop-color="#bddbd1" stop-opacity=".18"/><stop offset="1" stop-color="#abd0c0" stop-opacity="0"/></radialGradient>
   <radialGradient id="desk"><stop stop-color="#564354"/><stop offset=".68" stop-color="#30242f"/><stop offset="1" stop-color="#1e1924"/></radialGradient>
   <pattern id="engrave" width="19" height="9" patternUnits="userSpaceOnUse"><path d="M1 1h14m-11 3h12m-4 3h5" stroke="#c8a99b" stroke-opacity=".56" stroke-width=".38"/><path d="M0 6h7m8-4h3" stroke="#140f1a" stroke-width=".44"/></pattern>
   <pattern id="cord" width="39" height="112" patternUnits="userSpaceOnUse"><path d="M9 12v92M5 19h8m-8 12h8m-8 12h8m-8 12h8m-8 12h8m-8 12h8m-8 12h8" stroke="#d8b58a" stroke-opacity=".28" stroke-width=".6"/></pattern>
   </defs><path d="M0 0h680v341H0Z" fill="url(#desk)"/>
   <path d="M14 10h652v320H14Z" fill="url(#engrave)" opacity=".15"/>
   <ellipse cx="338" cy="268" rx="295" ry="47" fill="#110e18" opacity=".87" filter="url(#soft)"/>
   <path d="M86 76Q92 67 108 66h465q17 0 24 10l39 42v101l-41 55q-7 8-23 8H109q-19 0-26-11l-42-52V127Z" fill="#190f1c" stroke="#160e18" stroke-width="2"/>
   <path d="M82 70Q89 62 106 61h469q16 0 23 9l40 43v102l-42 54q-7 8-23 8H107q-18 0-25-10l-42-52v-99Z" fill="url(#rim)" stroke="#271923" stroke-width="2"/>
   <path d="M88 76Q96 68 108 68h464q15 0 21 8l36 40v95l-38 50q-5 8-19 8H110q-15 0-22-9l-39-49v-92Z" fill="url(#finish)" stroke="#e0b38a" stroke-width="1.05"/>
   <path d="M93 82Q99 75 112 75h455q11 0 20 8l35 39v87l-36 46q-5 7-18 7H112q-13 0-19-7l-36-47v-86Z" fill="url(#engrave)" opacity=".42"/>
   <path d="M114 89h451l35 34v78l-31 42H111l-30-43v-76Z" fill="#251827" stroke="#95726c" stroke-width="1.5"/>
   <path d="M118 95h444l32 31v70l-28 40H114l-27-38v-72Z" fill="url(#finish)"/>
   <path d="M120 97h442l31 32v65l-27 40H115l-26-36v-71Z" fill="url(#engrave)" opacity=".23"/>
   <path d="M124 113h438v100H124Z" fill="url(#cord)"/>
   <path d="M128 105h425m-425 116h425m-448 23h470" fill="none" stroke="#c0967c" stroke-width=".8" opacity=".61"/>
   <g fill="none" stroke="#c49675" opacity=".5"><path d="M86 104q22-7 39 3m-36 12q12-21 37-9m-12 1q-11 11-7 26m489-33q-22-7-39 3m36 12q-12-21-37-9m12 1q11 11 7 26"/><path d="M102 220q19 18 47 18m379 0q25 0 50-20"/></g>
   <g fill="#1a1120" stroke="#bd9679"><circle cx="95" cy="166" r="19"/><circle cx="95" cy="166" r="13"/><circle cx="585" cy="166" r="19"/><circle cx="585" cy="166" r="13"/></g>
   <path d="M84 166q11-15 22 0-11 15-22 0Zm490 0q11-15 22 0-11 15-22 0Z" fill="url(#pearl)" opacity=".44"/>
   <path d="M108 120h15v91h-15zM555 120h16v91h-16z" fill="url(#brass)" stroke="#40303b"/>
   ${strings}${dots}
   <g class="needle"><path d="M140 114v105" stroke="#e3b582" stroke-opacity=".7" stroke-width="1"/><path fill="#d8b389" d="m134 108 6 6 6-6-6-2Z"/></g>
   <g class="signal-board">${echoes}</g>
   <path d="M111 245h458" stroke="#211425"/><path d="M118 252h444" stroke="#ad8c79" stroke-opacity=".45"/>
   <text x="124" y="254" fill="#d3af8b" font-size="8" font-family="monospace" letter-spacing="2">LACQUER SCORE · THREE STRINGS</text>
   <text x="472" y="254" fill="#d3af8b" font-size="8" font-family="monospace" letter-spacing="1.6">BOARD N°01</text>
   ${studs}
  </svg>
  <label>Tempo (BPM)<input type="number" min="30" max="260" step="1" required value="104"></label><div class="tracks board"></div>
  <div class="actions"><button id="preview" data-pl="true">Audition draft</button><button id="save">Save beat grid</button><button id="cancel">Cancel draft</button></div><p role="status"></p></section>`;
  const container=this.#root.querySelector('.tracks');
  roles.forEach((role,r)=>{const group=document.createElement('fieldset');group.className='track';const legend=document.createElement('legend');legend.textContent=role;group.append(legend);
   for(let s=0;s<8;s++){const b=document.createElement('button');b.type='button';b.textContent=s+1;b.setAttribute('aria-label',role+' step '+(s+1));
    b.onpointerdown=e=>{if(e.isPrimary&&e.button===0)this.#preload(r,s,b)};
    for(const ev of ['pointerup','pointercancel','pointerleave','blur'])b.addEventListener(ev,()=>{if(this.#held?.b===b)this.#release()});
    b.addEventListener('keydown',e=>{if(!e.repeat&&[' ','Enter'].includes(e.key))this.#preload(r,s,b)});
    b.addEventListener('keyup',e=>{if([' ','Enter'].includes(e.key)&&this.#held?.b===b)this.#release()});
    b.onclick=()=>{this.#release();this.#stop();const on=this.#draft.grid[r][s]=!this.#draft.grid[r][s];if(on)this.#pluck(r,s,1);this.#draw(role+' step '+(s+1)+(on?' on.':' off.'))};
    b.onkeydown=e=>{const delta=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(delta){e.preventDefault();group.children[Math.min(8,Math.max(1,s+1+delta))].focus()}};
    group.append(b);
   }
   container.append(group);
  });
  this.#root.querySelector('input').oninput=e=>{this.#stop();if(e.target.validity.valid)this.#draft.bpm=e.target.valueAsNumber;this.#draw(e.target.validity.valid?'Draft tempo updated.':'Enter a whole tempo from 30 to 260 BPM.')};
  this.#root.getElementById('preview').onclick=()=>this.#frame?this.#stop(true):this.#play();
  this.#root.getElementById('save').onclick=()=>{this.#stop();this.#saved=structuredClone(this.#draft);this.#draw('Beat grid saved.');this.#root.getElementById('preview').focus();this.dispatchEvent(new CustomEvent('lacquer-beat',{detail:this.value,bubbles:true,composed:true}))};
  this.#root.getElementById('cancel').onclick=()=>this.#cancel();
  this.#root.addEventListener('keydown',e=>{if(e.key==='Escape'){this.#release();if(!this.#root.getElementById('cancel').disabled){e.preventDefault();this.#cancel()}}});
  this.#draw('Draft ready.');
 }
 get value(){return structuredClone(this.#saved)}
 disconnectedCallback(){this.#release();this.#stop();cancelAnimationFrame(this.#vibration);this.#vibration=0;this.#waves.fill(null);for(let r=0;r<3;r++)this.#path(r,0,0);}
 #cancel(){this.#stop();this.#draft=structuredClone(this.#saved);this.#root.querySelector('input').value=this.#draft.bpm;this.#draw('Draft restored.');this.#root.getElementById('preview').focus()}
 #draw(message){
  const input=this.#root.querySelector('input'),valid=input.validity.valid,dirty=JSON.stringify(this.#draft)!==JSON.stringify(this.#saved);
  input.setAttribute('aria-invalid',String(!valid));
  for(const [i,b] of [...this.#root.querySelectorAll('.track button')].entries())b.setAttribute('aria-pressed',String(this.#draft.grid[Math.floor(i/8)][i%8]));
  for(const [i,d] of [...this.#root.querySelectorAll('.dial-dot')].entries())d.dataset.draft=String(this.#draft.grid[Math.floor(i/8)][i%8]);
  this.#root.getElementById('preview').disabled=!valid;this.#root.getElementById('save').disabled=!valid||!dirty;this.#root.getElementById('cancel').disabled=valid&&!dirty;
  this.#root.querySelector('[role=status]').textContent=message;
 }
 #preload(r,s,b){
  if(this.#held?.b===b)return;
  this.#release();this.#held={r,s,b};this.#waves[r]=null;b.dataset.pressed='true';
  const string=this.#root.querySelector('.string[data-row="'+r+'"]');string.dataset.pressed='true';
  if(!this.#reduced.matches)this.#path(r,s,-8);
 }
 #release(){
  if(!this.#held)return;
  const {r,s,b}=this.#held;this.#held=null;
  delete b.dataset.pressed;delete this.#root.querySelector('.string[data-row="'+r+'"]').dataset.pressed;
  this.#path(r,s,0);
 }
 #path(row,slot,amount){
  const y=132+row*34,x=140+slot*spacing;
  const string=this.#root.querySelector('.string[data-row="'+row+'"]');
  string.dataset.amplitude=amount.toFixed(2);
  const bow=y+amount;
  string.setAttribute('d','M116 '+y+'Q'+((116+x)/2)+' '+y+' '+x+' '+bow+'Q'+((562+x)/2)+' '+y+' 562 '+y);
 }
 #pluck(row,slot,power){
  const string=this.#root.querySelector('.string[data-row="'+row+'"]');
  if(this.#held?.r===row)return;
  string.dataset.hit='true';this.#waves[row]={slot,power,from:performance.now()};
  if(!this.#reduced.matches){
   this.#path(row,slot,-9*power);
   const echo=this.#root.querySelector('.echo-track[data-row="'+row+'"]'),ink=echo.querySelector('.signal');
   echo.setAttribute('transform','translate('+Math.max(104,Math.min(575,140+slot*spacing))+' '+(105+row*30)+')');
   ink.dataset.live='false';void getComputedStyle(ink).animationName;ink.dataset.live='true';
  }
  if(this.#vibration)return;
  const move=now=>{
   let waiting=false;for(const [r,w] of this.#waves.entries()){
    if(!w)continue;
    const t=Math.max(0,now-w.from);
    if(t>=440){
     this.#waves[r]=null;this.#path(r,w.slot,0);
     this.#root.querySelector('.string[data-row="'+r+'"]').dataset.hit='false';continue;
    }
    waiting=true;
    const hz=[6.5,9.25,12.5][r];
    if(!this.#reduced.matches)this.#path(r,w.slot,-9*w.power*Math.cos(t*hz*.002*Math.PI)*Math.exp(-t/79));
   }
   this.#vibration=waiting?requestAnimationFrame(move):0;
  };
  this.#vibration=requestAnimationFrame(move);
 }
 #step(s){
  const svg=this.#root.querySelector('svg');svg.dataset.step=s;svg.style.setProperty('--x',Math.max(0,s)*spacing+'px');
  for(const [i,b] of [...this.#root.querySelectorAll('.track button')].entries())b.dataset.current=String(i%8===s);
  for(const [i,d] of [...svg.querySelectorAll('.dial-dot')].entries())d.dataset.current=String(i%8===s);
  if(s>=0)for(let row=0;row<3;row++)if(this.#draft.grid[row][s])this.#pluck(row,s,[1,.84,.71][row]);
 }
 #stop(report=false){if(this.#frame)cancelAnimationFrame(this.#frame);this.#frame=0;this.#root.getElementById('preview').textContent='Audition draft';this.#step(-1);if(report)this.#draw('Audition stopped.')}
 #play(){
  const bpm=this.#draft.bpm,started=performance.now(),period=30000/bpm,preview=this.#root.getElementById('preview');preview.textContent='Stop audition';this.#draw('Auditioning one bar.');
  let step=-1;const tick=now=>{
   const elapsed=now-started;if(elapsed>=8*period){this.#stop();this.#draw('Audition complete.');return}
   const current=stepAt(elapsed,bpm);if(current!==step){step=current;this.#step(step)}
   this.#frame=requestAnimationFrame(tick);
  };this.#frame=requestAnimationFrame(tick);
 }
}
if(!customElements.get('lacquer-beat'))customElements.define('lacquer-beat',LacquerBeat);
