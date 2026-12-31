play('d-vue',[{n:'Bind',vue:1,c:`<div id="app">
  <input v-model="name"> <input v-model.number="n" type="number">
  <p :style="{ color: n > 5 ? 'crimson' : 'teal' }" :title="name">
    {{ name || 'nobody' }}: {{ '★'.repeat(n) }}
  </p>
  <button @click="n++" :disabled="n >= 8">more</button>
</div>
<script>
new Vue({ el: '#app', data: { name: 'Asha', n: 3 } });
<\/script>`,t:'Write disabled="false" without the colon. Or take away .number and see what n + 1 becomes.'},{n:'List',vue:1,c:`<div id="app">
  <label><input type="checkbox" v-model="cheap"> only up to ₹30</label>
  <ul>
    <li v-for="(t, i) in teas" v-show="!cheap || t.p <= 30" :key="t.n">
      {{ i + 1 }}. {{ t.n }} ₹{{ t.p }}
      <button @click="teas.splice(i, 1)">x</button>
    </li>
  </ul>
  <p v-if="!teas.length">sold out</p>
</div>
<script>
new Vue({ el: '#app', data: {
  cheap: false,
  teas: [{ n: 'Assam', p: 20 }, { n: 'Masala', p: 25 }, { n: 'Silver tips', p: 90 }]
} });
<\/script>`,t:'Sort the list with a button: teas.sort((a, b) => b.p - a.p).'},{n:'Checkboxes',vue:1,c:`<div id="app">
  <label v-for="x in all" :key="x"><input type="checkbox" :value="x" v-model="mine"> {{ x }} </label>
  <p>{{ mine }}</p>
  <select v-model="size"><option>S</option><option>L</option></select> {{ size }}
</div>
<script>
new Vue({ el: '#app', data: { all: ['milk', 'sugar', 'ginger'], mine: ['sugar'], size: 'L' } });
<\/script>`,t:'The list mine follows the order in which you tick.'}]);
look('d-l2',[
{n:'Counter',vue:1,h:90,c:`<div id="app"><b>{{ n }}</b> <i v-if="n > 2">many</i><i v-else>few</i> {{ n + s }}</div>
<script>
  const vm = new Vue({ el: '#app', data: { n: 1, s: '1' } });
  vm.n += 2;
<\/script>`,q:'What does the page show in the end?',o:[['3 many 31',1,'n is 3, and + with text joins.'],['1 few 11',0,'The page follows the change.'],['3 many 4',0,'s is text.'],['3 few 31',0,'3 is larger than 2.']],s:['n becomes 3.','3 > 2: many.','3 + "1" is "31".'],v:["document.querySelector('#app').innerText.replace(/\\s+/g,' ').trim()",'3 many 31']},
{n:'Loops',vue:1,h:90,c:`<div id="app"><span v-for="n in 3">{{ n }}</span>|<span v-for="(a, b) in list">{{ b }}{{ a }}</span>|<span v-for="(a, b) in obj">{{ b }}{{ a }}</span></div>
<script>
  new Vue({ el: '#app', data: { list: ['x', 'y'], obj: { k: 1 } } });
<\/script>`,q:'What does the page show?',o:[['123|0x1y|k1',1,'Numbers from 1, then place, then key.'],['012|0x1y|k1',0,'v-for with a number begins at 1.'],['123|x0y1|k1',0,'The second name is the place, and it is printed first.'],['123|0x1y|1k',0,'For objects the first name is the value.']],s:['3: 1, 2, 3.','List: (element, place).','Object: (value, key).'],v:["document.querySelector('#app').innerText.trim()",'123|0x1y|k1']},
{n:'if and show',vue:1,h:90,c:`<div id="app"><p v-if="a">A</p><p v-show="b">B</p><p v-else>C</p></div>
<script>
  Vue.config.silent = true;
  new Vue({ el: '#app', data: { a: false, b: false } });
<\/script>`,q:'How many p elements are in the page, visible or not?',o:[['1',1,'A is not built, C belongs to v-if and is not built either, B is there but hidden.'],['2',0,'v-else goes with the v-if, and only one after v-if directly. Here it has none.'],['0',0,'v-show keeps the element.'],['3',0,'v-if false builds nothing.']],s:['v-if false: nothing.','v-show false: exists with display none.','v-else does not work with v-show. Vue reports an error and drops C.'],v:["document.querySelectorAll('p').length",1]},
{n:'Attribute',vue:1,h:90,c:`<div id="app"><button :disabled="!ok">1</button><button disabled="false">2</button><button :disabled="no">3</button></div>
<script>
  new Vue({ el: '#app', data: { ok: true, no: '' } });
<\/script>`,q:'Which buttons can be clicked?',o:[['only 1',1,'2 has the attribute as text, and an empty text counts as switched on, as in HTML.'],['1 and 2',0,'Without the colon, false is only a text.'],['1 and 3',0,'For attributes such as disabled, an empty text means on.'],['1, 2 and 3',0,'2 is disabled by its attribute.']],s:['1: !true is false, the attribute goes.','2: disabled="false" is present, so disabled.','3: empty text is treated like the bare attribute.'],v:["[...document.querySelectorAll('button')].filter(b=>!b.disabled).map(b=>b.textContent).join()",'1']},
]);
