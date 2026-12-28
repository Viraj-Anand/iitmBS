play('d-comp',[{n:'Cards',vue:1,h:210,c:`<div id="app">
  <tea-card v-for="t in teas" :key="t.n" :name="t.n" :price="t.p" @buy="total += $event"></tea-card>
  <b>Sum: ₹{{ total }}</b>
</div>
<script>
Vue.component('tea-card', {
  props: { name: String, price: { type: Number, required: true } },
  data() { return { n: 0 }; },
  methods: {
    buy() { this.n++; console.log(this.name, 'emits buy', this.price); this.$emit('buy', this.price); }
  },
  template: \`<p>{{ name }} ₹{{ price }} <button @click="buy">buy</button> {{ n }}</p>\`
});
new Vue({ el: '#app', data: { total: 0, teas: [{ n: 'Assam', p: 20 }, { n: 'Masala', p: 25 }] } });
<\/script>`,t:'Let the parent say price="20" without the colon: the sum becomes text.'},{n:'Like a field',vue:1,h:120,c:`<div id="app"><count-box v-model="cups"></count-box> The parent knows: {{ cups }}</div>
<script>
Vue.component('count-box', {
  props: ['value'],
  template: \`<span><button @click="$emit('input', value - 1)">-</button> {{ value }} <button @click="$emit('input', value + 1)">+</button></span>\`
});
new Vue({ el: '#app', data: { cups: 2 } });
<\/script>`,t:'The child has no data at all. Who stores the number?'}]);
look('d-l4',[
{n:'Shared data?',vue:1,h:100,c:`<div id="app"><k-box></k-box><k-box></k-box></div>
<script>
  const shared = { n: 0 };
  Vue.component('k-box', { data: () => shared, template: '<button @click="n++">{{ n }}</button>' });
  new Vue({ el: '#app' });
  document.querySelector('button').click();
<\/script>`,q:'The first button was clicked once. What do both show?',o:[['1 1',1,'The function returns the same object each time, so all share it.'],['1 0',0,'That needs a new object: () => ({ n: 0 }).'],['0 0',0,'The click counts.'],['2 2',0,'One click, one step.']],s:['data is a function, but returns one object.','Both boxes have the same n.'],v:["[...document.querySelectorAll('button')].map(b=>b.textContent).join(' ')",'1 1']},
{n:'Text or number',vue:1,h:90,c:`<div id="app"><p-x a="2" :b="2" :c="'2'"></p-x></div>
<script>
  Vue.component('p-x', { props: ['a', 'b', 'c'], template: '<b>{{ a + 1 }} {{ b + 1 }} {{ c + b }}</b>' });
  new Vue({ el: '#app' });
<\/script>`,q:'What is shown?',o:[['21 3 22',1,'Without the colon it is text, with it JavaScript, and c is a text again.'],['3 3 4',0,'a is a text.'],['21 3 4',0,'c is the text "2".'],['21 21 22',0,'b is a number.']],s:['a: "2" + 1.','b: 2 + 1.','c: "2" + 2.'],v:["document.querySelector('b').textContent",'21 3 22']},
{n:'Up and down',vue:1,h:100,c:`<div id="app"><kid :n="n" @more="n += $event"></kid><i>{{ n }}</i></div>
<script>
  Vue.component('kid', { props: ['n'], data() { return { start: this.n }; },
    template: '<button @click="$emit(\\'more\\', n)">{{ n }} {{ start }}</button>' });
  new Vue({ el: '#app', data: { n: 3 } });
  document.querySelector('button').click();
<\/script>`,q:'What is shown after the click?',o:[['button: 6 3, parent: 6',1,'The parent adds 3, the prop follows, the copy in data does not.'],['button: 6 6, parent: 6',0,'start was copied once, when the child was created.'],['button: 3 3, parent: 6',0,'The prop follows the parent.'],['button: 6 3, parent: 3',0,'The parent changes its own n.']],s:['The child emits 3.','Parent: 3 + 3.','n flows down again, start stays.'],v:["`button: ${document.querySelector('button').textContent}, parent: ${document.querySelector('i').textContent}`",'button: 6 3, parent: 6']},
]);
