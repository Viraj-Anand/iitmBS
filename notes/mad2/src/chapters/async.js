(()=>{const P=[{c:`console.log(1);\nsetTimeout(() => console.log(2), 0);\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);`,o:['1','4','3','2'],q:[['now','1'],['now','4'],['micro','3'],['timer','2']]},{c:`async function f() { console.log('a'); await null; console.log('b'); }\nsetTimeout(() => console.log('c'), 0);\nf();\nconsole.log('d');`,o:['a','d','b','c'],q:[['now','a'],['now','d'],['micro','b'],['timer','c']]},{c:`setTimeout(() => {\n  console.log('t1');\n  Promise.resolve().then(() => console.log('m'));\n}, 0);\nsetTimeout(() => console.log('t2'), 0);\nconsole.log('s');`,o:['s','t1','m','t2'],q:[['now','s'],['timer','t1'],['micro, from t1','m'],['timer','t2']]}];let i=0,k=0;const c=el('pre'),o=el('pre',{class:'out'}),b=el('div',{class:'ctl'}),m=say();
  function draw(){const p=P[i];c.textContent=p.c;o.textContent=p.o.slice(0,k).map((x,j)=>`${x}   (${p.q[j][0]})`).join('\n')||'nothing printed yet';b.replaceChildren(...[...p.o].sort().filter(x=>!p.o.slice(0,k).includes(x)).map(x=>btn(x,()=>{if(x===p.o[k]){k++;m.textContent=k===p.o.length?'All printed. Present code, microtasks, timers.':'Right.'}else m.textContent=`Not yet. ${/now/.test(p.q[k][0])?'The present code is not finished.':/micro/.test(p.q[k][0])?'A microtask is waiting, it goes first.':'The timer that was set first goes first.'}`;draw()},'btn quiet')))}
  body('d-loop').append(c,b,o,m,row(btn('Next program',()=>{i=(i+1)%P.length;k=0;m.textContent='';draw()})));draw()})();
trace('d-t5',[
{n:'Mixed',js:1,c:`const f = async () => { console.log(1); await 0; console.log(2); };
setTimeout(() => console.log(3));
f().then(() => console.log(4));
console.log(5);
Promise.resolve().then(() => console.log(6));`,o:[['1\n5\n2\n6\n4\n3',1,'2 waits in front of 6, and 4 comes only when f has finished.'],['1\n5\n2\n4\n6\n3',0,'4 is queued only after 2, and 6 waits already.'],['1\n2\n5\n6\n4\n3',0,'await gives up the turn, even for a finished value.'],['1\n5\n3\n2\n6\n4',0,'Timers come after all microtasks.']],s:['Present code: 1, 5.','Microtasks: 2, 6. Then 4, which was added by the end of f.','Timer: 3.']},
{n:'Missing return',js:1,c:`Promise.resolve(1)
  .then(x => { x + 1; })
  .then(x => { console.log(x); return Promise.reject('no'); })
  .catch(e => e + '!')
  .then(x => console.log(x));`,o:[['undefined\nno!',1,'Braces without return give undefined, and after catch the chain goes on.'],['2\nno!',0,'The return is missing.'],['undefined\nundefined',0,'catch returns a value here.'],['1\nno!',0,'Each then gets what the one before returned.']],s:['First then: undefined.','Second: prints it, then rejects.','catch: no!, passed on.']},
{n:'Not awaited',js:1,c:`let v = 0;
const set = async () => { await null; v = 5; return v; };
const r = set();
console.log(v, r instanceof Promise);
r.then(x => console.log(v, x));`,o:[['0 true\n5 5',1,'Without await you hold a promise, and v is still old.'],['5 true\n5 5',0,'After await null the rest comes later.'],['0 false\n5 5',0,'async functions always return a promise.'],['0 true\n0 5',0,'By then v has been set.']],s:['set stops at await.','v is still 0, r a promise.','Later v is 5.']},
]);
