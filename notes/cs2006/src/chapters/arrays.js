(()=>{const D=[4,9,1,16,7,2],F={'—':[a=>a,'nothing'],'filter(x => x > 3)':[a=>a.filter(x=>x>3)],'filter(x => x % 2 === 0)':[a=>a.filter(x=>x%2===0)],'map(x => x * 2)':[a=>a.map(x=>x*2)],'sort()':[a=>[...a].sort()],'sort((a, b) => b - a)':[a=>[...a].sort((x,y)=>y-x)],'slice(1, 3)':[a=>a.slice(1,3)],'reverse()':[a=>[...a].reverse()]},K=Object.keys(F);let S=['filter(x => x > 3)','map(x => x * 2)','sort()'];const o=el('pre',{class:'out'}),m=say();
  function draw(){let a=D;const L=['['+a.join(', ')+']'];S.forEach(s=>{if(s!=='—'){a=F[s][0](a);L.push('.'+s.padEnd(26)+'['+a.join(', ')+']')}});o.textContent=L.join('\n')+`\n.reduce((s, x) => s + x, 0) `+a.reduce((s,x)=>s+x,0);m.textContent=S.includes('sort()')?'sort() without a function compares as text: 16 stands before 4.':S.indexOf('map(x => x * 2)')<S.findIndex(x=>/^filter\(x => x > 3/.test(x))&&S.includes('map(x => x * 2)')?'First doubled, then filtered: other values pass now.':'Each step gets the list of the step before.'}
  body('d-pipe').append(row(...S.map((s,i)=>{const x=el('select',{'aria-label':'Step '+(i+1),on:{change:()=>{S[i]=x.value;draw()}}},...K.map(k=>el('option',{value:k,text:k==='—'?'no step':k})));x.value=s;return x})),o,m);draw()})();
trace('d-t3',[
{n:'Chain',js:1,c:`const r = [1, 2, 3, 4, 5]
  .filter(x => x % 2)
  .map((x, i) => x * i)
  .reduce((a, b) => a + b);
console.log(r);`,o:[['13',1,'Odd: 1, 3, 5. Times their new places: 0, 3, 10.'],['9',0,'Each value is still multiplied by its place.'],['26',0,'The places count in the filtered list.'],['22',0,'Places start at 0.']],s:['filter: 1, 3, 5.','map: 1·0, 3·1, 5·2.','reduce: 13.']},
{n:'Same list',js:1,c:`const a = [3, 1, 2];
const b = a.sort();
const c = [...a];
a.push(9);
console.log(b.length, c.length, a === b);`,o:[['4 3 true',1,'sort returns the same list, spread makes a copy.'],['3 3 false',0,'sort changes and returns a itself.'],['4 4 true',0,'c was copied before the push.'],['3 3 true',0,'b is a, so it has 4 now.']],s:['b and a are one list.','c is a copy with 3.','push: 4 in a and b.']},
{n:'Take apart',js:1,c:`const o = { a: 1, b: { c: 2 } };
const { a: x = 5, d: y = 6, b } = o;
b.c = 7;
const n = { a: 0, ...o, d: 3 };
console.log(x, y, n.a, n.b.c, 'd' in o);`,o:[['1 6 1 7 false',1,'a exists, d gets the default, the later a wins, and b is shared.'],['5 6 0 2 false',0,'Defaults are only for undefined.'],['1 6 0 7 false',0,'...o comes later and overwrites a: 0.'],['1 6 1 2 true',0,'b is the same object, and d was only added to n.']],s:['x: a is 1. y: no d, so 6.','b.c = 7 changes o too.','n: a from o, d: 3 of its own.']},
]);
