play('d-app',[{n:'Habits',vue:1,st:1,h:300,c:`<div id="app">
  <label><input type="checkbox" v-model="online"> server is on</label>
  <p v-if="loading">Loading ...</p>
  <p v-if="error" style="color:crimson">{{ error }}</p>
  <form @submit.prevent="add"><input v-model.trim="name" maxlength="30" placeholder="new habit"> <button>Add</button></form>
  <p v-if="!loading && !habits.length">No habits yet.</p>
  <habit-row v-for="h in habits" :key="h.id" :habit="h" :week="week" @toggle="d => tick(h, d)"></habit-row>
</div>
<script>
// ---- rules
const iso = t => new Date(t).toISOString().slice(0, 10), DAY = 864e5, today = iso(Date.now());
const before = d => iso(Date.parse(d) - DAY);
function streak(days, now) {
  const done = new Set(days); let d = done.has(now) ? now : before(now), n = 0;
  while (done.has(d)) { n++; d = before(d); }
  return n;
}
const toggle = (h, d) => ({ ...h, days: h.days.includes(d) ? h.days.filter(x => x !== d) : [...h.days, d].sort() });

// ---- a pretended server
let online = true;
const db = [{ id: 1, name: 'walk', days: [1, 2, 3].map(n => iso(Date.now() - n * DAY)) }];
async function api(method, path, data) {
  await new Promise(ok => setTimeout(ok, 350));
  if (!online) throw new Error('The server does not answer');
  const [, id, day] = path.match(/^\\/habits(?:\\/(\\d+)\\/days\\/(.+))?$/), h = db.find(x => x.id == id);
  if (method === 'POST') db.push({ id: db.length + 1, name: data.name, days: [] });
  if (method === 'PUT' && !h.days.includes(day)) h.days.push(day);
  if (method === 'DELETE') h.days = h.days.filter(x => x !== day);
  return JSON.parse(JSON.stringify(db));
}

// ---- the page
Vue.component('habit-row', {
  props: { habit: { type: Object, required: true }, week: { type: Array, required: true } },
  computed: { n() { return streak(this.habit.days, this.week[6]); } },
  template: \`<p>
    <button v-for="d in week" :key="d" :title="d" :aria-label="habit.name + ' ' + d" :aria-pressed="String(habit.days.includes(d))"
      @click="$emit('toggle', d)" :style="{ background: habit.days.includes(d) ? 'teal' : '#fff', width: '26px', height: '26px', border: '1px solid teal', marginRight: '3px' }"></button>
    <b>{{ habit.name }}</b> {{ n }} in a row</p>\`
});
new Vue({ el: '#app',
  data: { habits: JSON.parse(localStorage.getItem('habits')) || [], loading: false, error: '', name: '', online: true,
    week: [6, 5, 4, 3, 2, 1, 0].map(n => iso(Date.now() - n * DAY)) },
  created() { this.load(); },
  watch: { online(v) { online = v; }, habits(v) { localStorage.setItem('habits', JSON.stringify(v)); } },
  methods: {
    async load() {
      this.loading = true;
      try { this.habits = await api('GET', '/habits'); this.error = ''; }
      catch (e) { this.error = e.message; } finally { this.loading = false; }
    },
    async add() {
      if (!this.name) return;
      try { this.habits = await api('POST', '/habits', { name: this.name }); this.name = ''; this.error = ''; }
      catch (e) { this.error = e.message; }
    },
    set(id, day) { this.habits = this.habits.map(h => h.id === id ? toggle(h, day) : h); },
    async tick(h, day) {
      const on = !h.days.includes(day);
      this.set(h.id, day);                                    // at once
      try { await api(on ? 'PUT' : 'DELETE', '/habits/' + h.id + '/days/' + day); this.error = ''; }
      catch (e) { this.set(h.id, day); this.error = e.message; }   // take it back
    }
  }
});
<\/script>`,t:'The streak counts up to yesterday if today is still open. Tick today and see it rise.'}]);
