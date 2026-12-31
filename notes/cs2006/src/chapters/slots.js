play('d-slot',[{n:'Named',vue:1,c:`<div id="app">
  <my-box>
    <template #top>Teas of the day</template>
    {{ list.join(', ') }}
  </my-box>
  <my-box></my-box>
</div>
<script>
Vue.component('my-box', { template: \`
  <div style="border:1px solid teal;border-radius:6px;padding:6px 10px;margin:6px 0">
    <b><slot name="top">No title</slot></b><br>
    <slot>Empty</slot>
  </div>\` });
new Vue({ el: '#app', data: { list: ['Assam', 'Masala'] } });
<\/script>`,t:'Add <template #foot>x</template>: nothing appears, because the child has no such hole.'},{n:'Scoped',vue:1,c:`<div id="app">
  <tea-list :teas="all"><template #default="{ tea, i }">{{ i + 1 }}. <b>{{ tea.n }}</b> {{ tea.p > max ? 'too dear' : '₹' + tea.p }}</template></tea-list>
</div>
<script>
Vue.component('tea-list', { props: ['teas'], template: \`<ul><li v-for="(t, i) in teas" :key="t.n"><slot :tea="t" :i="i">{{ t.n }}</slot></li></ul>\` });
new Vue({ el: '#app', data: { max: 50, all: [{ n: 'Assam', p: 20 }, { n: 'Silver tips', p: 90 }] } });
<\/script>`,t:'max belongs to the parent, tea and i come from the child.'},{n:'Tabs',vue:1,c:`<div id="app">
  <button v-for="t in ['t-a', 't-b']" :key="t" @click="tab = t">{{ t }}</button>
  <keep-alive><component :is="tab"></component></keep-alive>
</div>
<script>
const say = (n, h) => console.log(n, h);
Vue.component('t-a', { data: () => ({ x: '' }), template: '<p>A <input v-model="x"></p>', created() { say('A', 'created'); }, destroyed() { say('A', 'destroyed'); }, activated() { say('A', 'activated'); } });
Vue.component('t-b', { template: '<p>B</p>', created() { say('B', 'created'); } });
new Vue({ el: '#app', data: { tab: 't-a' } });
<\/script>`,t:'Type something in A, go to B and back. Then remove keep-alive and try again.'}]);
look('d-l5',[
{n:'Order',vue:1,h:90,c:`<div id="app"><k-x>one <template #b>two</template> <template #c>three</template></k-x></div>
<script>
  Vue.component('k-x', { template: '<p><slot name="b">B</slot>-<slot name="a">A</slot>-<slot></slot></p>' });
  new Vue({ el: '#app' });
<\/script>`,q:'What is shown?',o:[['two-A-one',1,'The child sets the order, a has a default, c does not exist.'],['one-two-three',0,'The order of the parent does not count.'],['two-A-one three',0,'There is no hole called c.'],['B-A-one',0,'b is filled by the parent.']],s:['Hole b: two.','Hole a: nothing given, so A.','Default hole: one. three is dropped.'],v:["document.querySelector('p').innerText.replace(/\\s+/g,'').replace('one','one')",'two-A-one']},
{n:'Whose name?',vue:1,h:90,c:`<div id="app"><k-y>{{ name }}</k-y></div>
<script>
  Vue.component('k-y', { data: () => ({ name: 'child' }), template: '<p>{{ name }}: <slot></slot></p>' });
  new Vue({ el: '#app', data: { name: 'parent' } });
<\/script>`,q:'What is shown?',o:[['child: parent',1,'Slot content belongs to the one who writes it.'],['child: child',0,'The content was written in the parent.'],['parent: parent',0,'The template of the child uses its own data.'],['parent: child',0,'Exactly the other way round.']],s:['In the template of the child: its own name.','Between the tags: written by the parent.'],v:["document.querySelector('p').innerText",'child: parent']},
{n:'Mixin',vue:1,h:90,c:`<div id="app">{{ a }} {{ b }}</div>
<script>
  const m = { data: () => ({ a: 1, b: 1 }), created() { console.log('mixin'); this.a += 10; } };
  new Vue({ el: '#app', mixins: [m], data: { b: 2 }, created() { console.log('own'); this.a *= 2; } });
<\/script>`,q:'What does the page show?',o:[['22 2',1,'The mixin hook runs first: 1 + 10, then times 2. For b the component wins.'],['12 2',0,'The mixin goes first.'],['22 1',0,'The own data win.'],['2 2',0,'Both hooks run.']],s:['a: 1, then 11, then 22.','b: 2 from the component.'],v:["document.querySelector('#app').innerText.trim()",'22 2']},
]);
