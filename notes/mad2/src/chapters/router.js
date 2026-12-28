play('d-rout',[{n:'Teas',url:'/',h:150,c:`<div id="app">
  <router-link to="/">Home</router-link> |
  <router-link to="/teas/1">Assam</router-link> |
  <router-link to="/teas/2?size=L">Masala, large</router-link>
  <hr>
  <router-view></router-view>
</div>
<script>
const teas = { 1: 'Assam', 2: 'Masala' };
const Home = { template: '<p>Welcome</p>' };
const Tea = {
  data: () => ({ first: '' }),
  created() { this.first = this.$route.params.id; console.log('Tea created for', this.first); },
  computed: { name() { return teas[this.$route.params.id] || 'unknown tea'; } },
  template: '<p>{{ name }}, size {{ $route.query.size || "S" }}. Created for tea {{ first }}.</p>'
};
const router = new VueRouter({ routes: [
  { path: '/', component: Home },
  { path: '/teas/:id', component: Tea },
  { path: '*', component: { template: '<p>Nothing at {{ $route.path }}</p>' } }
] });
new Vue({ el: '#app', router });
<\/script>`,t:'Go from Assam to Masala: "Created for" stays 1. Then write :key="$route.fullPath" on router-view.'},{n:'Nested',url:'/user/asha',h:150,c:`<div id="app"><router-view></router-view></div>
<script>
const User = { template: \`<div>
  <h3>{{ $route.params.name }}</h3>
  <router-link :to="'/user/' + $route.params.name">overview</router-link>
  <router-link :to="'/user/' + $route.params.name + '/posts'">posts</router-link>
  <router-view></router-view>
</div>\` };
const router = new VueRouter({ routes: [
  { path: '/user/:name', component: User, children: [
    { path: '', component: { template: '<p>Overview</p>' } },
    { path: 'posts', component: { template: '<p>Posts</p>' } }
  ] },
  { path: '*', redirect: '/user/nobody' }
] });
new Vue({ el: '#app', router });
<\/script>`,t:'Remove the router-view inside User: the address changes, the page does not.'},{n:'Guard',url:'/',h:140,c:`<div id="app">
  <button @click="$root.user = $root.user ? '' : 'Asha'">{{ user ? 'log out ' + user : 'log in' }}</button>
  <router-link to="/">home</router-link> <router-link to="/secret">secret</router-link>
  <router-view></router-view>
</div>
<script>
const text = t => ({ template: '<p>' + t + '</p>' });
const router = new VueRouter({ routes: [
  { path: '/', component: text('Home') },
  { path: '/secret', component: text('The recipe'), meta: { login: true } },
  { path: '/login', component: { template: '<p>Please log in first. You wanted {{ $route.query.back }}</p>' } }
] });
let app;
router.beforeEach((to, from, next) => {
  if (to.meta.login && !(app && app.user)) next({ path: '/login', query: { back: to.path } });
  else next();
});
app = new Vue({ el: '#app', router, data: { user: '' } });
<\/script>`,t:'The recipe stands in the code all the same. Whoever opens the source can read it.'}]);
look('d-l8',[
{n:'Reused',url:'/t/1',h:90,w:350,c:`<div id="app"><router-view></router-view></div>
<script>
  const T = { data: () => ({ a: '' }), created() { this.a = this.$route.params.id; },
    template: '<p>{{ a }} {{ $route.params.id }}</p>' };
  const router = new VueRouter({ routes: [{ path: '/t/:id', component: T }] });
  new Vue({ el: '#app', router });
  setTimeout(() => router.push('/t/2'), 100);
<\/script>`,q:'The app starts at /t/1 and then goes to /t/2. What is shown?',o:[['1 2',1,'The component is reused, created does not run again.'],['2 2',0,'a was set only once.'],['1 1',0,'$route is reactive.'],['2 1',0,'The other way round.']],s:['At /t/1: a is 1.','At /t/2: same component, only $route changes.'],v:["document.querySelector('p').textContent",'1 2']},
{n:'Which route?',url:'/user/new',h:90,w:200,c:`<div id="app"><router-view></router-view></div>
<script>
  const c = t => ({ template: '<p>' + t + ' {{ $route.params.id }}</p>' });
  const router = new VueRouter({ routes: [
    { path: '/user/:id', component: c('A') },
    { path: '/user/new', component: c('B') },
    { path: '*', component: c('C') }
  ] });
  new Vue({ el: '#app', router });
<\/script>`,q:'What is shown at /user/new?',o:[['A new',1,'In Vue Router 3 the first fitting route wins.'],['B',0,'B stands behind A. In version 4 the more exact one would win.'],['C',0,'The star comes last.'],['A',0,'id is new.']],s:['/user/:id fits: id is "new".','The search stops there.'],v:["document.querySelector('p').textContent.trim()",'A new']},
{n:'Nested',url:'/a/b',h:90,w:200,c:`<div id="app"><router-view></router-view></div>
<script>
  const router = new VueRouter({ routes: [
    { path: '/a', component: { template: '<p>A <router-view></router-view></p>' }, children: [
      { path: '', component: { template: '<i>empty</i>' } },
      { path: 'b', component: { template: '<i>B</i>' } },
      { path: '/b', component: { template: '<i>root B</i>' } } ] }
  ] });
  new Vue({ el: '#app', router });
<\/script>`,q:'What is shown at /a/b?',o:[['A B',1,'The parent with its child b.'],['B',0,'The child appears inside the parent.'],['A root B',0,'"/b" with a slash is the address /b, not /a/b.'],['A empty',0,'That is at /a.']],s:['/a fits as parent.','Child "b" gives /a/b.','It is drawn in the inner router-view.'],v:["document.querySelector('p').textContent",'A B']},
]);
