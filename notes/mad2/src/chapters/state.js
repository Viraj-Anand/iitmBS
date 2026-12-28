play('d-vx',[{n:'Cart',vue:1,h:170,c:`<div id="app"><cart-badge></cart-badge> <tea-list></tea-list> <cart-sum></cart-sum></div>
<script>
const store = new Vuex.Store({
  state: { items: [] },
  getters: { sum: s => s.items.reduce((a, x) => a + x.p, 0) },
  mutations: {
    add(state, tea) { state.items.push(tea); },
    clear(state) { state.items = []; }
  },
  actions: {
    async pay({ commit, getters }) {
      const sum = getters.sum;
      await new Promise(ok => setTimeout(ok, 500));   // the bank
      commit('clear');
      return 'paid ₹' + sum;
    }
  }
});
store.subscribe((m, s) => console.log('mutation', m.type, m.payload || '', '→', s.items.length, 'items'));
Vue.component('cart-badge', { template: '<b>Cart ({{ $store.state.items.length }})</b>' });
Vue.component('tea-list', { data: () => ({ teas: [{ n: 'Assam', p: 20 }, { n: 'Masala', p: 25 }] }),
  template: '<p><button v-for="t in teas" @click="$store.commit(\\'add\\', t)">{{ t.n }} ₹{{ t.p }}</button></p>' });
Vue.component('cart-sum', { data: () => ({ note: '' }), methods: {
    async pay() { this.note = '...'; this.note = await this.$store.dispatch('pay'); } },
  template: '<p>₹{{ $store.getters.sum }} <button @click="pay" :disabled="!$store.getters.sum">pay</button> {{ note }}</p>' });
new Vue({ el: '#app', store });
<\/script>`,t:'The three components do not know each other. Click a tea while the bank is working: what happens to it?'}]);
trace('d-t8',[
{n:'Now or later',js:1,c:`const Vue = require('vue'), Vuex = require('vuex'); Vue.use(Vuex); Vue.config.silent = true;
const s = new Vuex.Store({ state: { n: 1 },
  mutations: { add(st, k) { st.n += k; } },
  actions: { async later({ commit }, k) { commit('add', 1); await null; commit('add', k); } } });
s.commit('add', 2);
const p = s.dispatch('later', 10);
console.log(s.state.n);
p.then(() => console.log(s.state.n));`,o:[['4\n14',1,'Up to the first await, an action runs at once.'],['3\n14',0,'The first commit of the action happens immediately.'],['14\n14',0,'After await the rest comes later.'],['3\n13',0,'The action commits twice.']],s:['commit: 1 + 2 = 3.','dispatch until await: 4.','Later: 14.']},
{n:'Payload',js:1,c:`const Vue = require('vue'), Vuex = require('vuex'); Vue.use(Vuex); Vue.config.silent = true;
const s = new Vuex.Store({ state: { a: [] },
  getters: { long: st => k => st.a.filter(x => x.length > k).length, all: st => st.a.join('') },
  mutations: { put(st, x, y) { st.a.push(x, String(y)); } } });
s.commit('put', 'tea', 'cup');
s.commit('put', 'milk');
console.log(s.getters.all, s.getters.long(3));`,o:[['teaundefinedmilkundefined 3',1,'Only one value is passed on, the third is not the payload.'],['teacupmilkundefined 1',0,'cup is taken for options, not for y.'],['teamilk 1',0,'String(undefined) is pushed as well.'],['teacupmilk 1',0,'commit takes one payload.']],s:['put gets tea, y is undefined.','put gets milk, y is undefined.','Longer than 3: undefined, milk, undefined.']},
{n:'Same name',js:1,c:`const Vue = require('vue'), Vuex = require('vuex'); Vue.use(Vuex); Vue.config.silent = true;
const m = n => ({ state: () => ({ n }), mutations: { up(s) { s.n++; } } });
const s = new Vuex.Store({ modules: { a: m(1), b: m(5), c: { namespaced: true, ...m(9) } } });
s.commit('up'); s.commit('c/up'); s.commit('up');
console.log(s.state.a.n, s.state.b.n, s.state.c.n);`,o:[['3 7 10',1,'Without a namespace, up runs in a and b.'],['3 5 10',0,'b has the same mutation name.'],['2 6 10',0,'up was called twice.'],['3 7 11',0,'c hears only c/up.']],s:['up: a 2, b 6.','c/up: c 10.','up: a 3, b 7.']},
]);
