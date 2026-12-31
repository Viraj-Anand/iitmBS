/* a small live tree */
(()=>{const box=el('div',{style:'border:1px solid var(--rule);border-radius:8px;padding:10px 14px;margin:10px 0'}),t=el('pre',{class:'out'}),c=el('pre'),m=say();let n=0;
  const show=(e,d)=>[...e.childNodes].map(x=>x.nodeType===3?(x.data.trim()?'  '.repeat(d)+`"${x.data.trim()}"`:''):'  '.repeat(d)+x.tagName.toLowerCase()+(x.className?'.'+x.className:'')+(x.getAttribute('style')?' [style]':'')+(x.childNodes.length?'\n'+show(x,d+1):'')).filter(Boolean).join('\n');
  const reset=()=>{n=0;box.innerHTML='<p>Today</p><ul><li>tea</li><li>rice</li></ul>';c.textContent='// the page as it was sent';m.textContent='';t.textContent=show(box,0)};
  const go=(code,f,say)=>btn(code[0],()=>{c.textContent=code[1];const r=f();m.textContent=r||say;t.textContent=show(box,0)});
  const q=s=>box.querySelector(s);
  body('d-dom').append(row(go(['Text',"document.querySelector('p').textContent = '<b>Tomorrow</b>';"],()=>{q('p').textContent='<b>Tomorrow</b>'},'textContent shows the tags as text. No b appears in the tree.'),go(['HTML',"document.querySelector('p').innerHTML = '<b>Tomorrow</b>';"],()=>{q('p').innerHTML='<b>Tomorrow</b>'},'innerHTML reads the tags: a new b in the tree.'),go(['Add',"const li = document.createElement('li');\nli.textContent = 'milk';\ndocument.querySelector('ul').append(li);"],()=>{const l=document.createElement('li');l.textContent=['milk','salt','soap'][n++%3];q('ul').append(l)},'The new element appears only with append.'),go(['Remove',"document.querySelector('li').remove();"],()=>{const l=q('li');if(!l)return'querySelector gives null: there is no li left, and the line would fail.';l.remove()},'querySelector takes the first li.'),go(['Colour',"document.querySelectorAll('li').forEach(e => e.style.color = 'teal');"],()=>{box.querySelectorAll('li').forEach(e=>e.style.color='var(--b)')},'querySelectorAll takes all of them.'),btn('Start again',reset,'btn quiet')),c,box,t,m);reset()})();
play('d-js',[{n:'Counter',c:`<button id="b">Click me</button>
<p id="p">0</p>
<script>
let n = 0;
document.getElementById('b').addEventListener('click', () => {
  n = n + 1;
  document.getElementById('p').textContent = n;
  if (n === 5) console.log('five!');
});
<\/script>`,t:'Let it count by twos, or let the text turn red from 10 on.'},{n:'List',c:`<input id="i" placeholder="something to buy">
<button id="add">Add</button>
<ul id="l"></ul>
<script>
const i = document.querySelector('#i'), l = document.querySelector('#l');
document.querySelector('#add').addEventListener('click', () => {
  if (!i.value.trim()) return;
  const li = document.createElement('li');
  li.textContent = i.value;
  li.addEventListener('click', () => li.remove());
  l.append(li);
  i.value = '';
});
<\/script>`,t:'Click an entry to remove it. What happens if you write innerHTML instead of textContent and type a tag?'}]);
trace('d-t10',[
{n:'Plus and minus',js:1,c:`let a = '5', b = 2;
console.log(a + b, a - b, a * b, typeof (a + b));`,o:[['52 3 10 string',1,'Only + joins texts, the others calculate.'],['7 3 10 number',0,'With a text, + joins.'],['52 52 10 string',0,'Minus makes numbers.'],['NaN 3 10 number',0,'"5" + 2 is the text 52.']],s:['"5" + 2: joined.','"5" - 2: 3.','"5" * 2: 10.']},
{n:'Equal?',js:1,c:`console.log(1 == '1', 1 === '1', null == undefined, [1] === [1]);`,o:[['true false true false',1,'Two signs convert, three do not, and two lists are two objects.'],['true false false true',0,'null == undefined is true, and lists are compared by identity.'],['false false true false',0,'== converts the text.'],['true true true false',0,'=== compares the type too.']],s:['1 == "1": converted, true.','===: number and text, false.','Two separate lists are never the same object.']},
{n:'Loop',js:1,c:`const list = [3, 1, 2];
const out = list.map(x => x * 2).filter(x => x > 2);
list.push(9);
console.log(out.join('-'), list.length);`,o:[['6-4 4',1,'map gives 6, 2, 4, the 2 is dropped, and const lists can grow.'],['6-2-4 4',0,'2 is not above 2.'],['6-4-18 4',0,'out was made before the push.'],['TypeError',0,'const forbids a new assignment, not a change inside.']],s:['Doubled: 6, 2, 4.','Above 2: 6, 4.','push changes list, not out.']},
]);
look('d-l3',[
{n:'Script in front',c:`<script>
  const e = document.getElementById('x');
  if (e) e.textContent = 'new';
<\/script>
<p id="x">old</p>`,q:'What does the paragraph show?',o:[['old',1,'The script ran before the paragraph existed.'],['new',0,'At that moment getElementById gives null.'],['nothing',0,'The paragraph comes afterwards, with its text.'],['null',0,'null is not written anywhere.']],s:['The browser reads from top to bottom.','Script first: no x yet.'],v:["document.getElementById('x').textContent",'old']},
{n:'First or all',c:`<ul><li>a</li><li>b</li><li>c</li></ul>
<script>
  document.querySelector('li').textContent = 'X';
  document.querySelectorAll('li')[2].remove();
<\/script>`,q:'Which items are in the list?',o:[['X, b',1,'The first is changed, the third is removed.'],['X, X, X',0,'querySelector takes only the first.'],['X, c',0,'Counting starts at 0, so 2 is the third.'],['a, b',0,'The first text is changed.']],s:['querySelector: the first li.','Index 2: the third li.'],v:["[...document.querySelectorAll('li')].map(x=>x.textContent).join(', ')",'X, b']},
]);
