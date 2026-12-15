export class LacquerCountIn extends HTMLElement{
 #root;#timer=0;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#root.innerHTML=`<style>
  :host{display:block;background:#322735;color:#fff0dc;padding:clamp(1rem,3vw,1.55rem);font:15px/1.45 system-ui;border:1px solid #756271;border-radius:9px;color-scheme:dark}*{box-sizing:border-box}
  h2{font:normal clamp(1.75rem,5vw,2.65rem)/1 Georgia,serif;margin:.4rem 0}p{margin:.65rem 0}small{font:700 .75rem ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#bde9df}
  .row{display:flex;gap:.55rem;flex-wrap:wrap}label{display:grid;flex:1 1 8rem;gap:.25rem}input,button{font:inherit;min-height:44px;background:#251c2c;color:#fff0dc;border:1px solid #987b9e;border-radius:5px;padding:.4rem .55rem}input{width:100%;min-width:0}button{cursor:pointer;margin-top:.55rem;background:#bde9df;color:#24172b}button:disabled{opacity:.5} :focus-visible{outline:3px solid #f6c99a;outline-offset:2px}
  .beacon{position:relative;min-height:104px;margin:.65rem 0;border:1px solid #6f5769;border-radius:6px;background:#261e2c;display:grid;place-items:center}
  .beacon svg{height:104px;width:100%;grid-area:1/1;display:block}.beacon output{grid-area:1/1;font:normal 2.1rem Georgia,serif;color:#eadbc1;min-width:70px;text-align:center;z-index:1}
  .halo{opacity:.16}.beacon[data-hit=true] .halo{animation:lamp .35s ease-out both}@keyframes lamp{0%{opacity:.94}100%{opacity:.16}}
  @media(prefers-reduced-motion:reduce){.beacon[data-hit=true] .halo{animation:none}}
  </style><section aria-label="Visual count-in"><small>05 · Prepare</small><h2>Count-in beacon</h2><p>Watch a visual countdown before you start. No sound is played.</p>
  <div class="row"><label>Count-in tempo (BPM)<input id="bpm" type="number" min="30" max="300" step="1" required value="120"></label><label>Count-in beats<input id="beats" type="number" min="1" max="16" step="1" required value="4"></label></div>
  <div class="beacon" data-hit="false"><svg viewBox="0 0 300 113" aria-hidden="true"><defs><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#f0d4a2"/><stop offset=".23" stop-color="#9f7b64"/><stop offset=".5" stop-color="#59404a"/><stop offset=".77" stop-color="#caa788"/><stop offset="1" stop-color="#775950"/></linearGradient><radialGradient id="amber"><stop stop-color="#ffdb9f"/><stop offset=".59" stop-color="#d78e64" stop-opacity=".72"/><stop offset="1" stop-color="#b36957" stop-opacity="0"/></radialGradient></defs>
 <path d="M37 16h226l15 16v49l-15 16H37L20 81V31Z" fill="url(#metal)" stroke="#231925"/><path d="M40 21h218l14 12v45l-15 13H43L27 78V34Z" fill="#443244" stroke="#caa185"/>
 <circle cx="150" cy="55" r="36" fill="url(#metal)" stroke="#261b28"/><circle cx="150" cy="55" r="30" fill="#251a2a" stroke="#dbb197"/>
 <circle class="halo" cx="150" cy="55" r="55" fill="url(#amber)"/><path d="M42 43h53m-53 7h49m-49 7h53m110-14h53m-53 7h49m-49 7h53" stroke="#b88d7d" fill="none"/>
 <path d="M55 75h24m143 0h24" stroke="#cbc1a5"/></svg><output aria-live="off">—</output></div><button>Start count-in</button><p role="status">Ready.</p></section>`;
  const btn=this.#root.querySelector('button');
  btn.onclick=()=>this.#timer?this.#stop('Count-in cancelled.'):this.#play();
  this.#root.addEventListener('input',()=>{if(this.#timer)this.#stop('Inputs changed. Count-in cancelled.');btn.disabled=!this.#valid()});
  this.#root.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.#timer){e.preventDefault();this.#stop('Count-in cancelled.')}});
 }
 disconnectedCallback(){if(this.#timer)this.#stop('Count-in cancelled.')}
 get value(){return {bpm:this.#root.getElementById('bpm').valueAsNumber,beats:this.#root.getElementById('beats').valueAsNumber}}
 #valid(){return [...this.#root.querySelectorAll('input')].every(i=>i.validity.valid)}
 #stop(text){
  if(this.#timer)cancelAnimationFrame(this.#timer);this.#timer=0;
  this.#root.querySelector('button').textContent='Start count-in';this.#root.querySelector('[role=status]').textContent=text;
  this.#root.querySelector('.beacon').dataset.hit='false';
  this.#root.querySelector('output').value=text==='Go.'?'GO':'—';
 }
 #play(){
  if(!this.#valid())return;
  const {bpm,beats}=this.value,period=60000/bpm,start=performance.now(),output=this.#root.querySelector('output');
  this.#root.querySelector('[role=status]').textContent='Count-in started.';this.#root.querySelector('button').textContent='Cancel count-in';
  let current=-1;const step=now=>{
   const shown=beats-Math.floor(Math.max(0,now-start)/period);
   if(shown<=0){this.#stop('Go.');this.dispatchEvent(new CustomEvent('lacquer-count-in',{detail:{bpm,beats},bubbles:true,composed:true}));return}
   if(shown!==current){current=shown;output.value=shown;const beacon=this.#root.querySelector('.beacon'),lamp=beacon.querySelector('.halo');beacon.dataset.hit='false';void getComputedStyle(lamp).animationName;beacon.dataset.hit='true'}
   this.#timer=requestAnimationFrame(step);
  };this.#timer=requestAnimationFrame(step);
 }
}
if(!customElements.get('lacquer-count-in'))customElements.define('lacquer-count-in',LacquerCountIn);
