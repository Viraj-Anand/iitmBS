play('d-fetch',[{n:'Four faces',vue:1,h:150,c:`<div id="app">
  <select v-model="mood"><option>fine</option><option>empty</option><option>500</option><option>html</option><option>offline</option></select>
  <button @click="load" :disabled="loading">Load</button>
  <p v-if="loading">Loading ...</p>
  <p v-else-if="error" style="color:crimson">{{ error }}</p>
  <p v-else-if="!teas.length">No teas yet.</p>
  <ul v-else><li v-for="t in teas" :key="t">{{ t }}</li></ul>
</div>
<script>
// a pretend server, so that this works without a network
const wait = ms => new Promise(ok => setTimeout(ok, ms));
async function fetch(mood) {
  await wait(700);
  if (mood === 'offline') throw new TypeError('Failed to fetch');
  const body = { fine: '["Assam","Masala"]', empty: '[]', 500: '{"message":"oh"}', html: '<h1>Hi</h1>' }[mood];
  return new Response(body, { status: mood === '500' ? 500 : 200 });
}
new Vue({ el: '#app', data: { mood: 'fine', teas: [], loading: false, error: '' }, methods: {
  async load() {
    this.loading = true; this.error = '';
    try {
      const r = await fetch(this.mood);
      if (!r.ok) throw new Error('Server says ' + r.status);
      this.teas = await r.json();
    } catch (e) { this.error = e.name + ': ' + e.message; }
    finally { this.loading = false; }
  }
} });
<\/script>`,t:'Remove the line with r.ok and choose 500: now an object lands in the list.'}]);
trace('d-t6',[
{n:'404',js:1,c:`const fetch = async u => new Response('{"m":"none"}', { status: u === '/a' ? 200 : 404 });
fetch('/b')
  .then(r => { console.log('then', r.ok); return r.json(); })
  .then(d => console.log(d.m))
  .catch(e => console.log('catch'));`,o:[['then false\nnone',1,'A 404 is an answer like any other.'],['catch',0,'fetch rejects only without an answer.'],['then true\nnone',0,'ok is true only from 200 to 299.'],['then false\ncatch',0,'The body is valid JSON.']],s:['The promise is fulfilled.','ok is false for 404.','The body can be read.']},
{n:'Missing await',js:1,c:`const fetch = async () => new Response('[1,2,3]');
(async () => {
  const r = await fetch('/x');
  const d = r.json();
  console.log(d.length, (await d).length);
})();`,o:[['undefined 3',1,'Without await, d is a promise, and that has no length.'],['3 3',0,'json() returns a promise.'],['TypeError',0,'A missing key gives undefined.'],['undefined undefined',0,'The second time it is awaited.']],s:['d is a promise.','A promise has no length.','await d is the list.']},
{n:'Not JSON',js:1,c:`const fetch = async () => new Response('<p>hi</p>', { status: 200 });
(async () => {
  try {
    const r = await fetch('/y');
    console.log(r.ok);
    await r.json();
    console.log('read');
  } catch (e) { console.log(e.name); }
  finally { console.log('end'); }
})();`,o:[['true\nSyntaxError\nend',1,'The answer is fine, but its body is no JSON.'],['false\nend',0,'The status is 200.'],['true\nread\nend',0,'json() cannot read HTML.'],['SyntaxError\nend',0,'ok is printed first.']],s:['200: ok is true.','json() rejects.','finally always runs.']},
]);
