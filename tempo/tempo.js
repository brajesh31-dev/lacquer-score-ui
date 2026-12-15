const plate=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="#241a2a" stroke="#ad8778"/>';
const stud=(x,y,r,pearl)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+(pearl?'pearl':'brass')+')" stroke="#42313d"/>';
const arc=d=>'<path d="'+d+'" stroke="#d7b595" fill="none" stroke-width="1.2" stroke-linecap="round"/>';
const brass=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="url(#brass)"/>';
const etch=(x,y,content)=>'<text x="'+x+'" y="'+y+'" fill="#e2c3a4" font-family="monospace" font-size="7.5" letter-spacing="1">'+content+'</text>';
const object=(v,r)=>{const angle=Math.max(-36,Math.min(36,(v.bpm-125)*.31));return plate(107,16,86,84)+arc('M120 77q29-69 60 0')+'<g class="joint" style="transform:rotate('+angle+'deg);transform-origin:150px 78px">'+arc('M150 78V30')+stud(150,39,7,1)+'</g>'+stud(150,78,5,0)+etch(91,106,'BPM')+etch(188,106,String(v.bpm))+Array.from({length:v.beats},(_,i)=>stud(211+(i%6)*8,42+Math.floor(i/6)*10,2.4,1)).join('');};
const fields=[["bpm", "Tempo (BPM)", "number", "120", "30", "300"], ["beats", "Beats per measure", "number", "4", "1", "24"]];
export function calculate(v){
 if(!fields.every(([k,,t,,lo,hi])=>t==='number'?Number.isInteger(v[k])&&v[k]>=Number(lo)&&v[k]<=Number(hi):typeof v[k]==='string'&&v[k].length<=90))return null;
 return {beat:60000/v.bpm,measure:60000*v.beats/v.bpm};
}
export class LacquerTempo extends HTMLElement{
 #root;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#322735;color:#fff0dc;padding:clamp(1rem,3vw,1.55rem);font:15px/1.45 system-ui;border:1px solid #756271;border-radius:9px;color-scheme:dark}*{box-sizing:border-box}
  h2{font:normal clamp(1.75rem,5vw,2.65rem)/1 Georgia,serif;margin:.4rem 0}p{margin:.65rem 0}small{font:700 .75rem ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#bde9df}
  .fields{display:grid;gap:.5rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr))}label{display:grid;align-content:space-between;gap:.25rem}input{font:inherit;width:100%;min-width:0;min-height:44px;background:#251c2c;color:#fff0dc;border:1px solid #987b9e;border-radius:5px;padding:.4rem .55rem}:focus-visible{outline:3px solid #f6c99a;outline-offset:2px}input[aria-invalid=true]{border:2px solid #ff9079}
  svg{height:126px;width:100%;display:block;margin:.65rem 0;background:#261e2c;border-radius:6px;border:1px solid #6f5769}
  .mechanism{animation:reseat .25s ease-out both}svg[data-valid=false] .mechanism{opacity:.22}
  @keyframes reseat{0%{opacity:.61;transform:translateY(1.2px)}65%{opacity:1;transform:translateY(-.45px)}100%{opacity:1;transform:none}}
  [role=status]{padding:.55rem;background:#1b1023;border-left:2px solid #9fe1d2;overflow-wrap:anywhere}
  @media(prefers-reduced-motion:reduce){.mechanism{animation:none}}
  </style><section aria-label="Tempo clock"><small>02 · Time</small><h2>Tempo clock</h2><p>Compare the duration of a pulse and a complete measure in the same tempo.</p><div class="fields">
  ${fields.map(([k,n,t,v,lo,hi])=>'<label>'+n+'<input id="'+k+'" type="'+t+'" value="'+v.replaceAll('>','&gt;')+'" '+(t==='number'?'min="'+lo+'" max="'+hi+'" step="1" required':'maxlength="90"')+'></label>').join('')}</div>
  <svg viewBox="0 0 300 115" aria-hidden="true"><defs>
 <linearGradient id="finish" x2="0" y2="1"><stop stop-color="#745367"/><stop offset=".28" stop-color="#533b51"/><stop offset=".76" stop-color="#35263a"/><stop offset="1" stop-color="#493548"/></linearGradient>
 <linearGradient id="brass" x2="0" y2="1"><stop stop-color="#efd2a8"/><stop offset=".3" stop-color="#a67d62"/><stop offset=".65" stop-color="#806356"/><stop offset="1" stop-color="#caa485"/></linearGradient>
 <linearGradient id="pearl"><stop stop-color="#789b91"/><stop offset=".5" stop-color="#e1e6be"/><stop offset=".75" stop-color="#b9d9c9"/><stop offset="1" stop-color="#719a99"/></linearGradient>
 <pattern id="grain" width="15" height="6" patternUnits="userSpaceOnUse"><path d="M2 1h13m-10 3h8" stroke="#cbc2a7" stroke-opacity=".24" stroke-width=".45"/></pattern>
 </defs><path d="M15 10h270l8 9v75l-9 10H15l-9-10V20Z" fill="url(#brass)" stroke="#251927"/>
 <path d="M17 14h266l6 7v71l-8 8H17l-7-8V21Z" fill="url(#finish)" stroke="#d9a988" stroke-width=".55"/>
 <path d="M17 14h266l6 7v71l-8 8H17l-7-8V21Z" fill="url(#grain)"/>
 <path d="M17 26v62m266-62v62" fill="none" stroke="#cf9f80" opacity=".4"/>
 <g class="mechanism"></g></svg><p role="status"></p></section>`;
  this.#root.addEventListener('input',()=>this.#paint(true));this.#paint(false);
 }
 get value(){return Object.fromEntries(fields.map(([key,,t])=>[key,this.#root.getElementById(key)[t==='number'?'valueAsNumber':'value']]))}
 #paint(emit){
  const v=this.value,r=calculate(v);
  for(const [key] of fields){const el=this.#root.getElementById(key);el.setAttribute('aria-invalid',String(!el.validity.valid))}
  this.#root.querySelector('svg').dataset.valid=String(!!r);
  const mechanism=this.#root.querySelector('.mechanism');
  mechanism.classList.remove('mechanism');mechanism.innerHTML=r?object(v,r):'';
  if(emit)void getComputedStyle(mechanism).animationName;
  mechanism.classList.add('mechanism');
  this.#root.querySelector('[role=status]').textContent=r?(r.beat.toFixed(2)+' ms per beat · '+(r.measure/1000).toFixed(3)+' s per measure'):'Check the input format and permitted range.';
  if(r&&emit)this.dispatchEvent(new CustomEvent('lacquer-tempo',{detail:{...v,...r},bubbles:true,composed:true}));
 }
}
if(!customElements.get('lacquer-tempo'))customElements.define('lacquer-tempo',LacquerTempo);
