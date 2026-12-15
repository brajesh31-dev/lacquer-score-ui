const roles=['Foundation','Backbeat','Shimmer'];
const seed=[[true,false,false,false,true,false,false,false],[false,false,true,false,false,false,true,false],[true,false,true,false,true,false,true,false]];
export function stepAt(elapsed,bpm){return Math.min(7,Math.floor(Math.max(0,elapsed)/(30000/bpm)))}
const strings=roles.map((_,i)=>'<path class="string" data-row="'+i+'" d="M59 '+(85+i*43)+'q164 -16 332 0" fill="none"/>').join('');
export class LacquerBeat extends HTMLElement{
 #root;#draft={bpm:104,grid:structuredClone(seed)};#saved=structuredClone(this.#draft);#frame=0;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#2b1737;color:#fff0dc;padding:clamp(1rem,3vw,1.7rem);font:15px/1.45 system-ui;border:1px solid #896799;border-radius:16px;color-scheme:dark}*{box-sizing:border-box}
  h2{font:normal clamp(1.85rem,5vw,3rem)/1 Georgia,serif;margin:.4rem 0}p{margin:.65rem 0}small{font:700 .75rem ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#bde9df}
  svg{width:100%;max-height:350px;display:block;margin:.8rem 0;border:1px solid #886196;border-radius:10px;background:#140c22}
  .string{stroke:#658b93;stroke-width:1.8;transform-origin:center}.string[data-hit=true]{animation:ring .32s ease-out;stroke:#d4fff1;stroke-width:2.5}@keyframes ring{0%{transform:scaleY(.9);opacity:.68}28%{transform:scaleY(1.14)}100%{transform:scaleY(1);opacity:1}}
  .needle{transform:translateX(var(--x,0px));transition:transform .12s ease-out}.dial-dot{fill:#9cacb1}.dial-dot[data-draft=true]{fill:#baf4e6}
  .track{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:.25rem;border:0;padding:0;margin:.25rem 0 .65rem}.track legend{padding:0;margin:.15rem 0 .35rem}
  button,input{font:inherit;min-height:44px;border:1px solid #987b9e;background:#1a1025;color:#fff0dc;border-radius:5px;padding:.42rem .65rem}.track button{padding:0;font:700 .8rem ui-monospace,monospace}
  button{cursor:pointer}button[data-pl=true],.track button[aria-pressed=true]{background:#bde9df;color:#221325}.track button[data-current=true]{box-shadow:inset 0 0 0 3px #eab17a}button:disabled{opacity:.5;cursor:default}
  :focus-visible{outline:3px solid #f6c99a;outline-offset:2px}.actions{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.7rem}input{width:7rem;margin-left:.4rem}
  @media(prefers-reduced-motion:reduce){.string,.needle{animation:none!important;transition:none!important}}
  </style><section aria-label="Beat grid arranger"><small>01 · Arrange / audition</small><h2>Carved beat grid</h2><p>Arrange one bar of eighth notes. The audition is visual and silent. Save only when the draft is ready.</p>
  <svg viewBox="0 0 450 244" aria-hidden="true" data-step="-1">
   <defs><linearGradient id="finish" x2="0" y2="1"><stop stop-color="#623e62"/><stop offset="1" stop-color="#22152d"/></linearGradient><pattern id="engrave" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M1 9 9 1" stroke="#b0ccc5" stroke-opacity=".13" stroke-width=".65"/></pattern></defs>
   <path fill="url(#finish)" d="M23 37Q225 8 427 37v159q-202 34-404 0Z"/><path fill="url(#engrave)" d="M23 37Q225 8 427 37v159q-202 34-404 0Z"/>
   <path d="M36 46q190-27 378 0v141q-190 24-378 0Z" fill="none" stroke="#ae8ca9"/><path d="M58 210h334" fill="none" stroke="#b1bcb9" stroke-dasharray="3 5"/>
   ${strings}${Array.from({length:24},(_,i)=>'<circle class="dial-dot" data-index="'+i+'" cx="'+(62+(i%8)*46.5)+'" cy="'+(79+Math.floor(i/8)*43)+'" r="3.5"/>').join('')}
   <g class="needle"><path d="M62 61v150" stroke="#cf986c" stroke-width="1.5"/><path fill="#edd0a1" d="m55 55 7 8 7-8z"/></g>
  </svg>
  <label>Tempo (BPM)<input type="number" min="30" max="260" step="1" required value="104"></label><div class="tracks"></div>
  <div class="actions"><button id="preview" data-pl="true">Audition draft</button><button id="save">Save beat grid</button><button id="cancel">Cancel draft</button></div><p role="status"></p></section>`;
  const container=this.#root.querySelector('.tracks');
  roles.forEach((role,r)=>{const group=document.createElement('fieldset');group.className='track';const legend=document.createElement('legend');legend.textContent=role;group.append(legend);
   for(let s=0;s<8;s++){const b=document.createElement('button');b.type='button';b.textContent=s+1;b.setAttribute('aria-label',role+' step '+(s+1));
    b.onclick=()=>{this.#stop();this.#draft.grid[r][s]=!this.#draft.grid[r][s];this.#draw(role+' step '+(s+1)+(this.#draft.grid[r][s]?' on.':' off.'))};
    b.onkeydown=e=>{const delta=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(delta){e.preventDefault();group.children[Math.min(8,Math.max(1,s+1+delta))].focus()}};
    group.append(b);
   }
   container.append(group);
  });
  this.#root.querySelector('input').oninput=e=>{this.#stop();if(e.target.validity.valid)this.#draft.bpm=e.target.valueAsNumber;this.#draw(e.target.validity.valid?'Draft tempo updated.':'Enter a whole tempo from 30 to 260 BPM.')};
  this.#root.getElementById('preview').onclick=()=>this.#frame?this.#stop(true):this.#play();
  this.#root.getElementById('save').onclick=()=>{this.#stop();this.#saved=structuredClone(this.#draft);this.#draw('Beat grid saved.');this.#root.getElementById('preview').focus();this.dispatchEvent(new CustomEvent('lacquer-beat',{detail:this.value,bubbles:true,composed:true}))};
  this.#root.getElementById('cancel').onclick=()=>this.#cancel();
  this.#root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!this.#root.getElementById('cancel').disabled){e.preventDefault();this.#cancel()}});
  this.#draw('Draft ready.');
 }
 get value(){return structuredClone(this.#saved)}
 disconnectedCallback(){this.#stop()}
 #cancel(){this.#stop();this.#draft=structuredClone(this.#saved);this.#root.querySelector('input').value=this.#draft.bpm;this.#draw('Draft restored.');this.#root.getElementById('preview').focus()}
 #draw(message){
  const input=this.#root.querySelector('input'),valid=input.validity.valid,dirty=JSON.stringify(this.#draft)!==JSON.stringify(this.#saved);
  input.setAttribute('aria-invalid',String(!valid));
  for(const [i,b] of [...this.#root.querySelectorAll('.track button')].entries())b.setAttribute('aria-pressed',String(this.#draft.grid[Math.floor(i/8)][i%8]));
  for(const [i,d] of [...this.#root.querySelectorAll('.dial-dot')].entries())d.dataset.draft=String(this.#draft.grid[Math.floor(i/8)][i%8]);
  this.#root.getElementById('preview').disabled=!valid;this.#root.getElementById('save').disabled=!valid||!dirty;this.#root.getElementById('cancel').disabled=valid&&!dirty;
  this.#root.querySelector('[role=status]').textContent=message;
 }
 #step(s){
  const svg=this.#root.querySelector('svg');svg.dataset.step=s;svg.style.setProperty('--x',Math.max(0,s)*46.5+'px');
  for(const [i,b] of [...this.#root.querySelectorAll('.track button')].entries())b.dataset.current=String(i%8===s);
  for(const [row,el] of [...svg.querySelectorAll('.string')].entries()){
   el.dataset.hit='false';void getComputedStyle(el).animationName;el.dataset.hit=String(s>=0&&this.#draft.grid[row][s]);
  }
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
