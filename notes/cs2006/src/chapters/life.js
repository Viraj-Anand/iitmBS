play('d-life',[{n:'Alone',vue:1,h:110,c:`<div id="app">
  <button @click="on = !on">{{ on ? 'destroy' : 'create' }}</button>
  <kid v-if="on"></kid>
</div>
<script>
const hooks = {};
for (const h of ['beforeCreate', 'created', 'beforeMount', 'mounted', 'beforeUpdate', 'updated', 'beforeDestroy', 'destroyed'])
  hooks[h] = function () { console.log(h.padEnd(13), 'n:', this.n, ' element:', !!(this.$el && this.$el.isConnected)); };
Vue.component('kid', { ...hooks, data: () => ({ n: 0, other: 0 }),
  template: '<p><button @click="n++">n is {{ n }}</button> <button @click="other++">other, not shown</button></p>' });
new Vue({ el: '#app', data: { on: true } });
<\/script>`,t:'"other" changes too, but nobody shows it: no update.'},{n:'Family',vue:1,h:80,c:`<div id="app"><p-a v-if="on"></p-a> <button @click="on = false">end</button></div>
<script>
const say = n => Object.fromEntries(['created', 'mounted', 'beforeDestroy', 'destroyed'].map(h => [h, () => console.log(n, h)]));
Vue.component('c-b', { ...say('    child'), template: '<i>child</i>' });
Vue.component('p-a', { ...say('parent'), template: '<b>parent <c-b></c-b></b>' });
new Vue({ el: '#app', data: { on: true } });
<\/script>`,t:'The parent begins, the child is ready first.'}]);
look('d-l6',[
{n:'Adding up',vue:1,h:80,c:`<div id="app">{{ s }}</div>
<script>
  new Vue({ el: '#app', data: { s: 'a' },
    beforeCreate() { this.s = 'x'; },
    created() { this.s += 'b'; },
    mounted() { this.s += 'c'; },
    updated() { console.log('updated', this.s); }
  });
<\/script>`,q:'What is on the page in the end?',o:[['abc',1,'What beforeCreate sets is lost, the others add to it.'],['xbc',0,'data comes after beforeCreate and wins.'],['ab',0,'A change in mounted is drawn too.'],['a',0,'The hooks change the data.']],s:['beforeCreate: no data yet, the x is overwritten.','created: ab, first drawing.','mounted: abc, second drawing.'],v:["document.querySelector('#app').innerText",'abc']},
{n:'How often?',vue:1,h:80,c:`<div id="app">{{ a }}</div>
<script>
  const vm = new Vue({ el: '#app', data: { a: 1, b: 1 },
    created() { this.a++; }, updated() { console.log('updated'); } });
  vm.b++; vm.a++; vm.a++;
  setTimeout(() => { vm.b++; }, 30);
<\/script>`,q:'How many times is "updated" printed?',o:[['once',1,'created is before the first drawing, the two a++ are collected, b is not shown.'],['twice',0,'The two a++ happen in one moment.'],['four times',0,'b is not used by the page.'],['never',0,'a changes after mounting.']],s:['created: part of the first drawing.','a++ twice: one update.','b: nobody looks at it.'],v:['log','updated']},
{n:'Family',vue:1,h:80,c:`<div id="app"><k-1></k-1></div>
<script>
  Vue.component('k-1', { template: '<i>x</i>', created() { console.log('kid created'); }, mounted() { console.log('kid mounted'); } });
  new Vue({ el: '#app', created() { console.log('root created'); }, mounted() { console.log('root mounted'); } });
<\/script>`,q:'In which order is it printed?',o:[['root created\nkid created\nkid mounted\nroot mounted',1,'From outside in, and back out.'],['root created\nroot mounted\nkid created\nkid mounted',0,'The root needs the finished child.'],['kid created\nkid mounted\nroot created\nroot mounted',0,'The root begins.'],['root created\nkid created\nroot mounted\nkid mounted',0,'The child is ready first.']],s:['The root is created.','While it draws, it creates the child.','When the child is in, the root is ready.'],v:['log','root created\nkid created\nkid mounted\nroot mounted']},
]);
