/* two selectors for <p id="tea" class="note big"> inside <div class="box"> */
(()=>{const T=[['p',0,0,1],['*',0,0,0],['.note',0,1,0],['p.note',0,1,1],['.box p',0,1,1],['.note.big',0,2,0],['div p',0,0,2],['#tea',1,0,0],['.box .note.big',0,3,0]];let a=2,b=6;const m=say(),p=el('p',{style:'font-weight:600;font-size:20px;margin:14px 0'}),c=el('pre');
  function draw(){const A=T[a],B=T[b],d=A[1]-B[1]||A[2]-B[2]||A[3]-B[3],w=d>0?0:1;c.textContent=`<div class="box"><p id="tea" class="note big">Tea</p></div>\n\n${A[0]} { color: blue }     (${A.slice(1).join(', ')})\n${B[0]} { color: orange }   (${B.slice(1).join(', ')})`;p.textContent='Tea';p.style.color=w?'var(--o)':'var(--b)';m.textContent=d?`${w?'The second':'The first'} rule wins: ${(w?B:A).slice(1).join(', ')} is stronger.`:'Equally strong, so the later rule wins.'}
  const sel=(l,g,s)=>{const x=el('select',{'aria-label':l,on:{change:()=>{s(+x.value);draw()}}},...T.map((t,i)=>el('option',{value:i,text:t[0]})));x.value=g;return el('label',{},l+' ',x)};
  body('d-spec').append(row(sel('First rule',a,v=>a=v),sel('Second rule',b,v=>b=v)),c,p,m);draw()})();
play('d-css',[{n:'Cards',c:`<style>
  .cards { display: flex; flex-wrap: wrap; gap: 10px }
  .cards div { border: 2px solid teal; border-radius: 8px; padding: 10px 16px; flex: 1 1 120px }
  .cards .new { background: #def }
  @media (max-width: 420px) { .cards div { border-color: orange } }
</style>
<div class="cards">
  <div>Black</div><div class="new">Green</div><div>White</div>
</div>`,t:'Try flex: 0 0 200px, or the selector div alone: does it still beat .cards .new?'}]);
look('d-l2',[
{n:'Id and element',c:`<style>
  #a { color: green }
  div p.x { color: red }
  p { color: blue }
</style>
<div><p id="a" class="x">Tea</p></div>`,q:'Which colour has "Tea"?',o:[['green',1,'(1,0,0) beats (0,1,2) and (0,0,1).'],['red',0,'One id beats any number of classes and elements.'],['blue',0,'The last rule wins only if the strength is equal.'],['black',0,'Three rules hit it.']],s:['#a: (1,0,0).','div p.x: (0,1,2).','p: (0,0,1).'],v:["getComputedStyle(document.querySelector('p')).color",'rgb(0, 128, 0)']},
{n:'Two classes',c:`<style>
  .warm { color: orange }
  .cold { color: blue }
</style>
<p class="cold warm">Tea</p>`,q:'Which colour has "Tea"?',o:[['blue',1,'Equal strength, and .cold is the later rule.'],['orange',0,'The order in the class attribute does not count.'],['black',0,'Both rules hit it.'],['a mix',0,'One value wins.']],s:['Both are (0,1,0).','The later rule is .cold.'],v:["getComputedStyle(document.querySelector('p')).color",'rgb(0, 0, 255)']},
{n:'Inherited',c:`<style>
  #box { color: red }
  span { color: green }
</style>
<div id="box">Hot <span>Tea</span></div>`,q:'Which colour has "Tea"?',o:[['green',1,'The rule for span hits it, the red is only inherited.'],['red',0,'The strong id rule hits the div, not the span.'],['black',0,'span has a rule.'],['red and green',0,'One value wins.']],s:['#box hits the div.','The span would inherit red.','A rule on the element itself always beats that.'],v:["getComputedStyle(document.querySelector('span')).color",'rgb(0, 128, 0)']},
{n:'Important',c:`<style>
  p { color: purple !important }
  #t { color: green }
</style>
<p id="t" style="color: red">Tea</p>`,q:'Which colour has "Tea"?',o:[['purple',1,'!important beats inline and id.'],['red',0,'Inline loses against !important.'],['green',0,'The id is weaker than both others.'],['black',0,'Three rules hit it.']],s:['Order: !important, inline, selector.'],v:["getComputedStyle(document.querySelector('p')).color",'rgb(128, 0, 128)']},
]);
