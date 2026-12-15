export class LacquerCountIn extends HTMLElement{
 #root;#timer=0;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#root.innerHTML=`<style>
  :host{display:block;background:#291834;color:#fff0dc;padding:clamp(1rem,3vw,1.55rem);font:15px/1.45 system-ui;border:1px solid #805d8f;border-radius:15px;color-scheme:dark}*{box-sizing:border-box}
  h2{font:normal clamp(1.75rem,5vw,2.65rem)/1 Georgia,serif;margin:.4rem 0}p{margin:.65rem 0}small{font:700 .75rem ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#bde9df}
  .row{display:flex;gap:.55rem;flex-wrap:wrap}label{display:grid;flex:1 1 8rem;gap:.25rem}input,button{font:inherit;min-height:44px;background:#1a1025;color:#fff0dc;border:1px solid #987b9e;border-radius:5px;padding:.4rem .55rem}input{width:100%;min-width:0}button{cursor:pointer;margin-top:.55rem;background:#bde9df;color:#24172b}button:disabled{opacity:.5} :focus-visible{outline:3px solid #f6c99a;outline-offset:2px}
  output{display:grid;place-items:center;min-height:100px;margin:.75rem 0;font:normal 3rem Georgia,serif;background:radial-gradient(ellipse,#564363,#23142f 58%);border-radius:9px;color:#bde9df}output[data-hit=true]{animation:strike .24s ease-out}@keyframes strike{0%{box-shadow:inset 0 0 0 4px #ceab8d}100%{box-shadow:inset 0 0 0 0 transparent}}
  @media(prefers-reduced-motion:reduce){output[data-hit=true]{animation:none}}
  </style><section aria-label="Visual count-in"><small>05 · Prepare</small><h2>Count-in beacon</h2><p>Watch a visual countdown before you start. No sound is played.</p>
  <div class="row"><label>Count-in tempo (BPM)<input id="bpm" type="number" min="30" max="300" step="1" required value="120"></label><label>Count-in beats<input id="beats" type="number" min="1" max="16" step="1" required value="4"></label></div>
  <output aria-live="off">—</output><button>Start count-in</button><p role="status">Ready.</p></section>`;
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
  this.#root.querySelector('output').value=text==='Go.'?'GO':'—';
 }
 #play(){
  if(!this.#valid())return;
  const {bpm,beats}=this.value,period=60000/bpm,start=performance.now(),output=this.#root.querySelector('output');
  this.#root.querySelector('[role=status]').textContent='Count-in started.';this.#root.querySelector('button').textContent='Cancel count-in';
  let current=-1;const step=now=>{
   const shown=beats-Math.floor(Math.max(0,now-start)/period);
   if(shown<=0){this.#stop('Go.');this.dispatchEvent(new CustomEvent('lacquer-count-in',{detail:{bpm,beats},bubbles:true,composed:true}));return}
   if(shown!==current){current=shown;output.value=shown;output.dataset.hit='false';void getComputedStyle(output).animationName;output.dataset.hit='true'}
   this.#timer=requestAnimationFrame(step);
  };this.#timer=requestAnimationFrame(step);
 }
}
if(!customElements.get('lacquer-count-in'))customElements.define('lacquer-count-in',LacquerCountIn);
