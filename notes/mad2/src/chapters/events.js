play('d-ev',[{n:'Listeners',c:`<button id="b">Click</button>
<script>
const b = document.querySelector('#b');
b.onclick = () => console.log('first onclick');
b.onclick = () => console.log('second onclick');
b.addEventListener('click', () => console.log('listener 1'));
b.addEventListener('click', e => console.log('listener 2 at', e.target.id), { once: true });
<\/script>`,t:'Click twice. Which line is missing the second time? And where is the first onclick?'},{n:'Form',c:`<form><input name="tea" value="Assam"><button>Send</button></form>
<script>
document.querySelector('form').addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  console.log(data);
});
<\/script>`,t:'Take away preventDefault: the page is loaded anew and nothing can be read.'},{n:'Delegation',c:`<ul id="l"><li>tea</li><li>rice</li></ul>
<button id="a">Add</button>
<script>
const l = document.querySelector('#l');
let n = 1;
document.querySelector('#a').addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = 'item ' + n++;
  l.append(li);
});
l.addEventListener('click', e => {
  const li = e.target.closest('li');
  if (li) { console.log('gone:', li.textContent); li.remove(); }
});
<\/script>`,t:'Items added later can be clicked too, although nobody listens on them.'}]);
(()=>{let stop=false;const st='padding:14px;border:2px solid var(--rule);border-radius:8px;cursor:pointer',C=el('button',{type:'button',class:'btn',text:'button'}),B=el('div',{style:st},el('span',{class:'lab',text:'inner div '}),C),A=el('div',{style:st},el('p',{class:'lab',text:'outer div',style:'margin:0 0 8px'}),B),o=el('pre',{class:'out',text:'nothing yet'}),m=say();let L=[];
  const on=(e,n)=>e.addEventListener('click',ev=>{if(ev.target===ev.currentTarget||!L.length)L=L.length&&L.done?[]:L;L.push(n);o.textContent=L.map((x,i)=>`${i+1}. listener of ${x}`).join('\n');if(n==='outer div'||stop&&n==='inner div'){m.textContent=stop&&n==='inner div'?'stopPropagation in the inner div: the outer one never hears of it.':'From the inside to the outside.';L=[];if(stop&&n==='inner div')ev.stopPropagation()}});
  on(C,'button');on(B,'inner div');on(A,'outer div');body('d-bub').append(row(choice('In the inner div',[['let it rise','0'],['stopPropagation','1']],'0',v=>{stop=v==='1';L=[];o.textContent='nothing yet';m.textContent=''})),A,o,m)})();
look('d-l1',[
{n:'Replaced',c:`<button id="b">x</button><p id="p"></p>
<script>
  const b = document.querySelector('#b'), p = document.querySelector('#p');
  b.onclick = () => p.textContent += 'A';
  b.addEventListener('click', () => p.textContent += 'B');
  b.onclick = () => p.textContent += 'C';
  b.click();
<\/script>`,q:'What stands in the paragraph?',o:[['CB',1,'onclick has one place, C replaces A, but keeps its position in the row.'],['BC',0,'The place of onclick was taken before B was added.'],['ABC',0,'A was replaced.'],['AB',0,'The last assignment counts.']],s:['First assignment: the place is taken.','B is added behind it.','C replaces A at the same place.'],v:["document.querySelector('#p').textContent",'CB']},
{n:'Up the tree',c:`<div id="d"><button id="b">x</button></div><p id="p"></p>
<script>
  const t = document.querySelector('#p');
  document.querySelector('#d').addEventListener('click', e => t.textContent += e.target.id + e.currentTarget.id);
  document.querySelector('#b').click();
<\/script>`,q:'What stands in the paragraph?',o:[['bd',1,'It happened at b, and the listener belongs to d.'],['dd',0,'target is the place of the click.'],['bb',0,'currentTarget is the owner of the listener.'],['nothing',0,'The click rises to the div.']],s:['The click starts at b and rises.','target: b. currentTarget: d.'],v:["document.querySelector('#p').textContent",'bd']},
{n:'Live',c:`<i class="k">1</i><i class="k">2</i><p id="p"></p>
<script>
  const a = document.getElementsByClassName('k'), b = document.querySelectorAll('.k');
  const n = document.createElement('i'); n.className = 'k';
  document.body.append(n);
  document.querySelector('#p').textContent = a.length + ' ' + b.length;
<\/script>`,q:'What stands in the paragraph?',o:[['3 2',1,'The first collection is live, the second a snapshot.'],['3 3',0,'querySelectorAll does not change afterwards.'],['2 2',0,'getElementsByClassName looks at the page again and again.'],['2 3',0,'The other way round.']],s:['a follows the page.','b was fixed at the time of the call.'],v:["document.querySelector('#p').textContent",'3 2']},
]);
