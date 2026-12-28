play('d-xss',[{n:'v-html',vue:1,h:150,c:`<div id="app">
  <p>Text: {{ note }}</p>
  <p>HTML: <span v-html="note"></span></p>
  <p>Link: <a :href="link">click me</a></p>
</div>
<script>
const stolen = () => console.log('stolen');
new Vue({ el: '#app', data: {
  note: 'nice <b>tea</b> <img src="x" onerror="stolen()">',
  link: 'javascript:stolen()'
} });
<\/script>`,t:'The first line is harmless. A script element instead of the img would not run: innerHTML never starts scripts.'},{n:'Template from input',vue:1,h:100,c:`<div id="app"></div>
<script>
const stolen = () => console.log('stolen');
const name = '{{ constructor.constructor("return stolen")()() }}';   // typed by a user
new Vue({ el: '#app', template: '<p>Hello ' + name + '</p>' });       // wrong
<\/script>`,err:1,t:'Right: template: "<p>Hello {{ name }}</p>" with data: { name }.'}]);
look('d-l9',[
{n:'Escaped?',vue:1,h:90,c:`<div id="app"><p>{{ t }}</p><i v-text="t"></i><b v-html="t"></b></div>
<script>
  new Vue({ el: '#app', data: { t: '<u>x</u>' } });
<\/script>`,q:'How many u elements are in the page?',o:[['1',1,'Only v-html reads the tags.'],['3',0,'Braces and v-text show them as text.'],['2',0,'v-text escapes too.'],['0',0,'v-html makes an element.']],s:['{{ }}: text.','v-text: text.','v-html: element.'],v:["document.querySelectorAll('u').length",1]},
{n:'script in v-html',vue:1,h:90,w:250,c:`<div id="app"><p v-html="t"></p></div>
<script>
  window.n = 0;
  new Vue({ el: '#app', data: { t: '<script>n += 1<\\/script><img src="data:," onerror="n += 10">' } });
<\/script>`,q:'What is n after a moment?',o:[['10',1,'A script put in by innerHTML does not run, the event of the img does.'],['11',0,'The script element stays dead.'],['0',0,'onerror is real code.'],['1',0,'Exactly the other one runs.']],s:['innerHTML does not start scripts.','The picture fails, onerror runs.'],v:['window.n',10]},
]);
