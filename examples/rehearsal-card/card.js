import {calculate as calculateTempo} from '../../tempo/tempo.js';
import {calculate as calculateSwing} from '../../swing/swing.js';

const tempo=document.querySelector('lacquer-tempo');
const swing=document.querySelector('lacquer-swing');
const result=document.querySelector('#result');
const print=document.querySelector('#print');
function report(){
  const measure=calculateTempo(tempo.value);
  const pair=calculateSwing(swing.value);
  const duration=measure?`Measure ${measure.measure.toFixed(0)} ms`:'Enter valid measure inputs';
  const split=pair?`Swing ${pair.long.toFixed(0)} + ${pair.short.toFixed(0)} ms`:'Enter valid swing inputs';
  const text=duration+' · '+split;
  if(result.value!==text)result.value=text;
  print.disabled=!measure||!pair;
}
for(const source of [tempo,swing])source.addEventListener('input',report);
print.addEventListener('click',()=>window.print());
report();
