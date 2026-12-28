play('d-store',[{n:'Counter',st:1,h:90,c:`<button id="b">Click</button> <span id="s"></span>
<script>
const s = document.querySelector('#s');
const show = () => s.textContent = 'ever: ' + (localStorage.getItem('n') || 0) + ', this tab: ' + (sessionStorage.getItem('n') || 0);
document.querySelector('#b').addEventListener('click', () => {
  for (const store of [localStorage, sessionStorage]) store.setItem('n', Number(store.getItem('n')) + 1);
  show();
});
show();
<\/script>`,t:'Take away Number( ): then 1 is joined to the text.'},{n:'With Vue',st:1,vue:1,h:120,c:`<div id="app">
  <form @submit.prevent="add"><input v-model="t"> <button>Add</button></form>
  <label v-for="x in items" :key="x.t"><input type="checkbox" v-model="x.done"> {{ x.t }} </label>
</div>
<script>
new Vue({ el: '#app',
  data: { t: '', items: [] },
  created() { this.items = JSON.parse(localStorage.getItem('items')) || [{ t: 'tea', done: false }]; },
  methods: { add() { if (this.t) this.items.push({ t: this.t, done: false }); this.t = ''; } },
  watch: { items: { deep: true, handler(v) { localStorage.setItem('items', JSON.stringify(v)); } } }
});
<\/script>`,t:'Set deep to false: ticks are no longer saved.'}]);

trace('d-t7',[
{n:'Counting visits',js:1,c:`const box = {}, store = { getItem: k => box[k] ?? null, setItem: (k, v) => { box[k] = String(v); } };
function visit() {
  let n = store.getItem('n') || 0;
  store.setItem('n', n + 1);
  return store.getItem('n');
}
console.log(visit(), visit(), visit());`,o:[['1 11 111',1,'The first time 0 + 1, afterwards text and 1 are joined.'],['1 2 3',0,'getItem gives text.'],['0 1 2',0,'It is stored after adding.'],['1 1 1',0,'The value is kept between visits.']],s:['Visit 1: null, so 0, plus 1.','Visit 2: "1" + 1 is "11".','Visit 3: "111".']},
{n:'Objects',js:1,c:`const box = {}, store = { getItem: k => box[k] ?? null, setItem: (k, v) => { box[k] = String(v); } };
store.setItem('a', [1, 2]);
store.setItem('b', { x: 1 });
store.setItem('c', JSON.stringify([1, 2]));
console.log(store.getItem('a').length, store.getItem('b').length, JSON.parse(store.getItem('c')).length, store.getItem('d'));`,o:[['3 15 2 null',1,'"1,2" has 3 signs, "[object Object]" 15, and only JSON keeps the list.'],['2 1 2 null',0,'Lists and objects become text.'],['2 undefined 2 undefined',0,'A missing key gives null.'],['3 15 5 null',0,'c is read back as a list.']],s:['String([1, 2]) is "1,2".','String({x: 1}) is "[object Object]".','JSON.parse gives a list again.']},
]);
