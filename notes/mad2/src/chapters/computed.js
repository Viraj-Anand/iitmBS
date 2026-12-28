(()=>{let price=20,n=2,note=0,c=1,mt=1,w=0,d=1;const o=el('pre',{class:'out'}),m=say(),t=el('pre');function draw(){t.textContent=`price: ${price}   n: ${n}   note: '${'!'.repeat(note)}'\n\n{{ total }}      ${price*n}   (computed)\n{{ total() }}    ${price*n}   (method)`;o.textContent=`the page was drawn      ${d}×\ncomputed total ran      ${c}×\nmethod total() ran      ${mt}×\nwatcher of n ran        ${w}×`}
  const ch=(f,uses,isN,txt)=>()=>{f();d++;mt++;if(uses)c++;if(isN)w++;m.textContent=txt;draw()};
  body('d-cmp').append(row(btn('n++',ch(()=>n++,1,1,'n is used by both, and it is watched. All run.')),btn('price += 5',ch(()=>price+=5,1,0,'price is not watched, but the total depends on it.')),btn("note += '!'",ch(()=>note=note%5+1,0,0,'The page is drawn anew because of note. The method runs again for nothing, the computed value is taken from the cache.')),btn('n = n',()=>{m.textContent='The same value: the setter does nothing, nobody runs.'},'btn quiet')),t,o,m);draw()})();
look('d-l3',[
{n:'Order',vue:1,h:90,c:`<div id="app">{{ n }} {{ double }}</div>
<script>
  const vm = new Vue({ el: '#app', data: { n: 1 },
    computed: { double() { return this.n * 2; } },
    watch: { n(now, old) { console.log('n', old, now); }, double(v) { console.log('double', v); } }
  });
  vm.n = 2; vm.n = 5;
<\/script>`,q:'What is printed in the console?',o:[['n 1 5\ndouble 10',1,'Both changes are collected, and each watcher runs once.'],['n 1 2\ndouble 4\nn 2 5\ndouble 10',0,'Watchers run later, once for all changes.'],['n 5 1\ndouble 10',0,'The function prints old first.'],['n 1 5',0,'double has changed too, and it is watched.']],s:['n goes 1, 2, 5 in one moment.','Afterwards: old 1, new 5.','double: 10.'],v:['log','n 1 5\ndouble 10']},
{n:'Too late',vue:1,h:90,c:`<div id="app">{{ user.name }} {{ user.age }} {{ list }}</div>
<script>
  const vm = new Vue({ el: '#app', data: { user: { name: 'Asha' }, list: [1, 2] } });
  vm.user.age = 30;
  vm.list[0] = 9;
<\/script>`,q:'What does the page show after a second?',o:[['Asha [ 1, 2 ]',1,'Neither the new key nor the place in the list is noticed.'],['Asha 30 [ 9, 2 ]',0,'In Vue 3 it would be so.'],['Asha 30 [ 1, 2 ]',0,'age was not there at the start.'],['Asha [ 9, 2 ]',0,'Setting by place is not noticed in Vue 2.']],s:['age has no setter.','list[0] = 9 calls no wrapped method.','The page is never drawn again.'],v:["document.querySelector('#app').innerText.replace(/\\s+/g,' ').trim()",'Asha [ 1, 2 ]'],w:300},
{n:'Classes',vue:1,h:90,c:`<div id="app"><p class="a" :class="{ b: n, c: n > 3, d: !n }">x</p><p :class="[k, { e: true }, n > 1 && 'f']">y</p></div>
<script>
  new Vue({ el: '#app', data: { n: 2, k: 'z' } });
<\/script>`,q:'Which classes have the two paragraphs?',o:[['a b / z e f',1,'2 is true-like, not above 3, and the list takes values and true keys.'],['a b c / z e f',0,'2 is not above 3.'],['b / k e f',0,'The fixed class stays, and in the list the value of k counts.'],['a b / k e f',0,'k is a variable with the value z.']],s:['b: 2 is true-like. c: no. d: no.','List: z, then e, then f.'],v:["[...document.querySelectorAll('p')].map(p=>p.className).join(' / ')",'a b / z e f']},
]);
