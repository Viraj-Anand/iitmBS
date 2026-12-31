(()=>{const C=[['a',0],['b',10]],m=say(),b=el('pre',{class:'out'});function draw(){b.textContent=C.map(([k,n])=>`${k} = { up, now }   backpack: { n: ${n} }`).join('\n')}
  body('d-clo').append(row(...C.map((c,i)=>btn(`${c[0]}.up()`,()=>{c[1]++;m.textContent=`${c[0]}.up() gives ${c[1]}. The other counter has not noticed.`;draw()})),btn('b = a',()=>{C[1]=C[0].slice();C[1]=C[0];b.dataset.s=1;m.textContent='Now both names mean the same counter: the same backpack.';b.textContent=`a and b = { up, now }   backpack: { n: ${C[0][1]} }`},'btn quiet'),btn('counter() again',()=>{C[0]=['a',0];C[1]=['b',10];m.textContent='Two new calls, two new backpacks.';draw()},'btn quiet')),b,m);
  const same=()=>C[0]===C[1];const od=draw;draw=()=>{if(same())b.textContent=`a and b = { up, now }   backpack: { n: ${C[0][1]} }`;else od()};[...body('d-clo').querySelectorAll('button')].slice(0,2).forEach((x,i)=>x.addEventListener('click',()=>{if(same())m.textContent=`Both names show ${C[0][1]}, because there is only one backpack.`}));draw()})();
trace('d-t2',[
{n:'Lost',js:1,c:`const o = { n: 1, f() { return this.n; }, g: () => typeof this.n, h() { return (() => this.n)(); } };
const p = { n: 2, f: o.f };
console.log(o.f(), p.f(), o.g(), o.h());`,o:[['1 2 undefined 1',1,'p stands before the point, the arrow g has no object, the inner arrow takes the this of h.'],['1 1 undefined 1',0,'p.f() is called on p.'],['1 2 number 1',0,'An arrow as a method does not see the object.'],['1 2 undefined undefined',0,'The arrow inside h has the this of h.']],s:['o.f(): this is o.','p.f(): this is p.','g: this of the surrounding file, without n.','h: this is o, the arrow borrows it.']},
{n:'Call and bind',js:1,c:`function tell(a, b) { return this.w + a + b; }
const x = { w: 'x' }, y = { w: 'y' };
const t = tell.bind(x, 1);
console.log(tell.call(y, 1, 2), tell.apply(y, [3, 4]), t(5), t.call(y, 6));`,o:[['y12 y34 x15 x16',1,'bind fixes this and the first argument for ever.'],['y12 y34 x15 y16',0,'A bound function keeps its this, call cannot change it.'],['y12 y34 x5 x6',0,'The 1 was fixed as the first argument.'],['y12 y3,4 x15 x16',0,'apply spreads the list over the arguments.']],s:['call: single arguments.','apply: a list.','t always has x and 1.']},
{n:'Shared or not',js:1,c:`const make = () => { let n = 0; return () => ++n; };
const f = make(), g = make(), h = f;
f(); f(); h();
console.log(f(), g(), h());`,o:[['4 1 5',1,'f and h are the same function, g has its own n.'],['3 1 2',0,'h shares the n of f.'],['4 4 4',0,'Each call of make gives a new n.'],['4 1 4',0,'The last call counts once more.']],s:['f, f, h: n is 3.','f(): 4. g(): 1.','h(): 5.']},
]);
