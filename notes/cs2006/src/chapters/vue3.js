play('d-v3',[{n:'Options',vue:1,h:80,c:`<div id="app"><button @click="n++">{{ n }}</button> twice: {{ twice }}</div>
<script>
Vue.createApp({
  data() { return { n: 1 }; },
  computed: { twice() { return this.n * 2; } }
}).mount('#app');
<\/script>`,t:'Almost as in Vue 2.'},{n:'Composition',vue:1,h:80,c:`<div id="app"><button @click="n++">{{ n }}</button> twice: {{ twice }}</div>
<script>
const { createApp, ref, computed, watch } = Vue;
createApp({
  setup() {
    const n = ref(1);
    const twice = computed(() => n.value * 2);
    watch(n, (now, old) => console.log(old, '→', now));
    return { n, twice };          // <script setup> does this by itself
  }
}).mount('#app');
<\/script>`,t:'In the template n, in the script n.value.'},{n:'Composable',vue:1,h:110,c:`<div id="app"><my-clock></my-clock> <my-clock :step="5"></my-clock></div>
<script>
const { createApp, ref, onUnmounted } = Vue;
function useTicker(step) {
  const s = ref(0), t = setInterval(() => s.value += step, 1000);
  onUnmounted(() => clearInterval(t));
  return { s, stop: () => clearInterval(t) };
}
createApp({}).component('my-clock', {
  props: { step: { default: 1 } },
  setup: p => useTicker(p.step),
  template: '<b>{{ s }}</b> <button @click="stop">stop</button> '
}).mount('#app');
<\/script>`,t:'Two components, each with its own state from the same function.'}]);
look('d-l10',[
{n:'New key',vue:1,h:80,c:`<div id="app">{{ u.name }} {{ u.age }} {{ list }}</div>
<script>
  const vm = Vue.createApp({ data: () => ({ u: { name: 'Asha' }, list: [1, 2] }) }).mount('#app');
  vm.u.age = 30; vm.list[0] = 9;
<\/script>`,q:'What does the page show?',o:[['Asha 30 [ 9, 2 ]',1,'The Proxy notices new keys and places in a list.'],['Asha [ 1, 2 ]',0,'That was Vue 2.'],['Asha 30 [ 1, 2 ]',0,'Places in a list are noticed too.'],['Asha [ 9, 2 ]',0,'New keys are noticed too.']],s:['age is new: noticed.','list[0]: noticed.'],v:["document.querySelector('#app').innerText.replace(/\\s+/g,' ').trim()",'Asha 30 [ 9, 2 ]']},
{n:'Taken apart',vue:1,h:80,w:200,c:`<div id="app">{{ a }} {{ b }} {{ s.b }}</div>
<script>
  Vue.createApp({ setup() {
    const a = Vue.ref(1), s = Vue.reactive({ b: 1 }), { b } = s;
    setTimeout(() => { a.value++; s.b++; }, 50);
    return { a, b, s };
  } }).mount('#app');
<\/script>`,q:'What is shown after a moment?',o:[['2 1 2',1,'b was copied as a number when s was taken apart.'],['2 2 2',0,'Destructuring breaks the connection.'],['1 1 1',0,'ref and reactive are followed.'],['2 1 1',0,'s.b is read through the Proxy.']],s:['a: a ref, follows.','b: only the number 1.','s.b: follows.'],v:["document.querySelector('#app').innerText.trim()",'2 1 2']},
]);
