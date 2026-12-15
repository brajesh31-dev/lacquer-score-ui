const fields=[["a", "Group A subdivisions", "number", "3", "1", "32"], ["b", "Group B subdivisions", "number", "4", "1", "32"], ["ms", "Cycle duration (ms)", "number", "1200", "100", "120000"]];
export function calculate(v){
 if(!fields.every(([k,,t,,lo,hi])=>t==='number'?Number.isInteger(v[k])&&v[k]>=Number(lo)&&v[k]<=Number(hi):typeof v[k]==='string'&&v[k].length<=90))return null;
 const gcd=(a,b)=>b?gcd(b,a%b):a;const common=gcd(v.a,v.b);return {aMs:v.ms/v.a,bMs:v.ms/v.b,common,commonMs:v.ms/common};
}
export class LacquerGrouping extends HTMLElement{
 #root;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
  :host{display:block;background:#291834;color:#fff0dc;padding:clamp(1rem,3vw,1.55rem);font:15px/1.45 system-ui;border:1px solid #805d8f;border-radius:15px;color-scheme:dark}*{box-sizing:border-box}
  h2{font:normal clamp(1.75rem,5vw,2.65rem)/1 Georgia,serif;margin:.4rem 0}p{margin:.65rem 0}small{font:700 .75rem ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#bde9df}
  .fields{display:grid;gap:.5rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr))}label{display:grid;align-content:space-between;gap:.25rem}input{font:inherit;width:100%;min-width:0;min-height:44px;background:#1a1025;color:#fff0dc;border:1px solid #987b9e;border-radius:5px;padding:.4rem .55rem}:focus-visible{outline:3px solid #f6c99a;outline-offset:2px}input[aria-invalid=true]{border:2px solid #ff9079}
  svg{height:100px;width:100%;display:block;margin:.75rem 0;background:#1c1027;border-radius:9px;border:1px solid #60476c}.engraved{stroke:#b5eee3;transition:opacity .23s}svg[data-valid=false] .engraved{opacity:.23}
  [role=status]{padding:.55rem;background:#1b1023;border-left:2px solid #9fe1d2;overflow-wrap:anywhere}
  @media(prefers-reduced-motion:reduce){.engraved{transition:none}}
  </style><section aria-label="Grouping comparison"><small>04 · Subdivide</small><h2>Grouping comparison</h2><p>Compare two evenly spaced subdivisions against the same cycle and find shared beat starts.</p><div class="fields">
  ${fields.map(([k,n,t,v,lo,hi])=>'<label>'+n+'<input id="'+k+'" type="'+t+'" value="'+v.replaceAll('>','&gt;')+'" '+(t==='number'?'min="'+lo+'" max="'+hi+'" step="1" required':'maxlength="90"')+'></label>').join('')}</div>
  <svg viewBox="0 0 300 115" aria-hidden="true"><defs><pattern id="grain" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M1 7 7 1" stroke="#a3b8b1" stroke-opacity=".17" stroke-width=".5"/></pattern></defs><path d="M11 20q140-16 278 0v75q-134 13-278 0Z" fill="#422b4e"/><path d="M11 20q140-16 278 0v75q-134 13-278 0Z" fill="url(#grain)"/><path class="engraved" d="M24 48h252M24 79h252M25 39v18m125-18v18m125-18v18M25 70v18m83-18v18m84-18v18m83-18v18" fill="none" stroke-width="2"/></svg><p role="status"></p></section>`;
  this.#root.addEventListener('input',()=>this.#paint(true));this.#paint(false);
 }
 get value(){return Object.fromEntries(fields.map(([key,,t])=>[key,this.#root.getElementById(key)[t==='number'?'valueAsNumber':'value']]))}
 #paint(emit){
  const v=this.value,r=calculate(v);
  for(const [key] of fields){const el=this.#root.getElementById(key);el.setAttribute('aria-invalid',String(!el.validity.valid))}
  this.#root.querySelector('svg').dataset.valid=String(!!r);
  this.#root.querySelector('[role=status]').textContent=r?(r.aMs.toFixed(2)+' ms A · '+r.bMs.toFixed(2)+' ms B · '+r.common+' shared starts, '+r.commonMs.toFixed(2)+' ms apart'):'Check the input format and permitted range.';
  if(r&&emit)this.dispatchEvent(new CustomEvent('lacquer-grouping',{detail:{...v,...r},bubbles:true,composed:true}));
 }
}
if(!customElements.get('lacquer-grouping'))customElements.define('lacquer-grouping',LacquerGrouping);
