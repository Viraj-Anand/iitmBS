(()=>{const V=["'5'",'2',"'x'",'true','null','undefined','[]',"''",'0','NaN'],O=['+','-','*','==','===','||','&&','??'];let a="'5'",b='2',o='+';const c=el('pre'),r=el('p',{class:'say',hidden:''}),m=say(),show=x=>typeof x==='string'?`'${x}'  (text)`:Array.isArray(x)?`[]  (object)`:`${x}  (${x===null?'null':typeof x})`;
  function draw(){c.textContent=`${a} ${o} ${b}`;m.textContent='';}
  const sel=(l,A,g,s)=>{const x=el('select',{'aria-label':l,on:{change:()=>{s(x.value);draw()}}},...A.map(t=>el('option',{value:t,text:t})));x.value=g;return x};
  body('d-conv').append(row(sel('First value',V,a,v=>a=v),sel('Sign',O,o,v=>o=v),sel('Second value',V,b,v=>b=v),btn('Show the result',()=>{const x=Function(`return ${a} ${o} ${b}`)(),t=[a,b].some(z=>/^'/.test(z)||z==='[]');m.textContent=show(x)+'. '+({'+':t?'One side is text (or becomes text), so + joins.':'No text here, so both become numbers.','-':'Minus knows only numbers.','*':'Times knows only numbers.','==':'Two signs convert before they compare. null equals only undefined.','===':'Three signs: other type, not equal.','||':'The first true-like value, or else the last one.','&&':'The first false-like value, or else the last one.','??':'The second value only if the first is null or undefined.'}[o])})),c,m);draw()})();
trace('d-t1',[
{n:'Function and block',js:1,c:`var x = 1;
let y = 1;
function f() {
  if (true) { var x = 2; let y = 2; }
  console.log(x, y);
}
f();
console.log(x, y);`,o:[['2 1\n1 1',1,'var x belongs to the whole function f, let y only to the inner block.'],['1 1\n1 1',0,'Inside f, the var x hides the outer one.'],['2 2\n1 1',0,'The inner y ends with its block.'],['2 1\n2 1',0,'The x of f is not the outer x.']],s:['f has its own x: 2.','y of the block is gone, so the outer y: 1.','Outside nothing has changed.']},
{n:'Before its line',js:1,c:`var t = 'out';
function g() {
  console.log(t);
  var t = 'in';
  console.log(t);
}
g();`,o:[['undefined\nin',1,'The inner var t is known from the start of g, without a value.'],['out\nin',0,'The inner t hides the outer one in the whole function.'],['in\nin',0,'The value comes only with its line.'],['ReferenceError',0,'That would be so with let.']],s:['g has its own t, registered before the first line.','First undefined, then in.']},
{n:'Truth values',js:1,c:`const out = [0, '0', '', ' ', [], null, NaN, -1].filter(Boolean);
console.log(out.length, 0 || 'a', 0 ?? 'a', '' && 'b' === '');`,o:[["4 a 0 ",1,"'0', a space, [] and -1 are true-like. The last part gives ''."],["5 a 0 ",0,"'' and NaN are false-like."],['4 a a ',0,'0 is not null, so ?? keeps it.'],['4 0 0 false',0,'|| goes on after a false-like value.']],s:["True-like: '0', ' ', [], -1.",'0 || a: a. 0 ?? a: 0.',"'' && ...: stops at '', which prints as nothing."]},
]);
