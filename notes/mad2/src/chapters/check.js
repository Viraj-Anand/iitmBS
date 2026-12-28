play('d-form',[{n:'Order',vue:1,h:210,c:`<div id="app">
  <form novalidate @submit.prevent="send">
    <p>Name <input v-model.trim="f.name" @blur="seen.name = true">
      <small v-if="seen.name && errors.name" style="color:crimson">{{ errors.name }}</small></p>
    <p>Mail <input v-model.trim="f.mail" @blur="seen.mail = true">
      <small v-if="seen.mail && errors.mail" style="color:crimson">{{ errors.mail }}</small></p>
    <p>Cups <input v-model.number="f.cups" type="number" @blur="seen.cups = true">
      <small v-if="seen.cups && errors.cups" style="color:crimson">{{ errors.cups }}</small></p>
    <button>Order</button> <b v-if="done">Thank you, {{ f.name }}</b>
  </form>
</div>
<script>
new Vue({ el: '#app',
  data: { f: { name: '', mail: '', cups: 1 }, seen: { name: false, mail: false, cups: false }, done: false },
  computed: {
    errors() {
      const e = {}, { name, mail, cups } = this.f;
      if (name.length < 2) e.name = 'Two letters or more';
      if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(mail)) e.mail = 'This is no address';
      if (!Number.isInteger(cups) || cups < 1 || cups > 9) e.cups = 'A whole number from 1 to 9';
      return e;
    }
  },
  methods: {
    send() {
      for (const k in this.seen) this.seen[k] = true;
      this.done = Object.keys(this.errors).length === 0;
    }
  }
});
<\/script>`,t:'Leave Cups empty: with .number the value is then an empty text, and the rule catches it.'}]);
look('d-l7',[
{n:'Which message?',vue:1,h:90,c:`<div id="app"><b>{{ msg }}</b></div>
<script>
  new Vue({ el: '#app', data: { pw: 'tea 4' }, computed: { msg() {
    const r = [[v => v.length >= 5, 'short'], [v => /\\d/.test(v), 'digit'], [v => !/\\s/.test(v), 'space'], [v => /[A-Z]/.test(v), 'capital']];
    return (r.find(([ok]) => !ok(this.pw)) || [0, 'fine'])[1];
  } } });
<\/script>`,q:'Which message is shown?',o:[['space',1,'5 characters, a digit, but a space. The first failing rule is shown.'],['short',0,'The space counts: 5 characters.'],['capital',0,'That fails too, but later in the list.'],['fine',0,'Two rules fail.']],s:['length 5: fine.','4 is a digit: fine.','The space breaks rule 3.'],v:["document.querySelector('b').textContent",'space']},
{n:'Empty number',vue:1,h:90,c:`<div id="app"><input v-model.number="n"><b>{{ typeof n }} {{ n < 1 }}</b></div>
<script>
  new Vue({ el: '#app', data: { n: 3 } });
  const i = document.querySelector('input');
  i.value = ''; i.dispatchEvent(new Event('input'));
<\/script>`,q:'The field was emptied. What is shown?',o:[['string true',1,'.number leaves what is no number as text, and "" < 1 compares 0 with 1.'],['number true',0,'An empty text is not converted.'],['number false',0,'It is a text, and counts as 0 in the comparison.'],['undefined false',0,'n is an empty text.']],s:['parseFloat("") is NaN, so the text stays.','"" < 1: "" becomes 0.'],v:["document.querySelector('b').textContent",'string true']},
]);
