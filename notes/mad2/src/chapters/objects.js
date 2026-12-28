(()=>{const L=[['iced',{ice:3,name:'Lemon'}],['Iced.prototype',{tell:'f'}],['Tea.prototype',{tell:'f',price:'f',hint:'f'}],['Object.prototype',{toString:'f',hasOwnProperty:'f'}]];const o=el('div'),m=say();
  function ask(k){const i=L.findIndex(l=>k in l[1]);draw(k,i);m.textContent=i<0?`${k} is nowhere: undefined.`:i===0?`${k} is a key of the object itself.`:`Found after ${i} ${i===1?'step':'steps'} up, in ${L[i][0]}.${k==='tell'?' The tell further up is hidden.':''}`}
  function draw(k,i){o.replaceChildren(el('div',{class:'scroll'},el('table',{},el('tbody',{},...L.map(([n,x],j)=>el('tr',j===i?{style:'background:var(--pane);font-weight:600'}:{},el('td',{},el('code',{text:n})),el('td',{text:Object.keys(x).join(', ')}),el('td',{text:k===undefined?'':i<0||j<i?'not here':j===i?'here':''})))))))}
  body('d-proto').append(row(...['name','tell','hint','toString','sugar'].map(k=>btn('iced.'+k,()=>ask(k),'btn quiet'))),o,m);draw()})();
trace('d-t4',[
{n:'Own or shared',js:1,c:`class A { constructor() { this.l = []; } add(x) { this.l.push(x); return this.l.length; } }
A.prototype.shared = [];
const p = new A(), q = new A();
p.add(1); p.add(2); q.shared.push(9);
console.log(q.add(5), p.shared.length, Object.keys(p).length);`,o:[['1 1 1',1,'Each object has its own l, shared lies once in the prototype.'],['3 1 1',0,'l is made anew in each constructor.'],['1 0 1',0,'The list in the prototype is the same for both.'],['1 1 2',0,'shared is no key of p itself.']],s:['q.l gets its first element: 1.','q.shared and p.shared are the same list.','Own keys of p: only l.']},
{n:'super',js:1,c:`class P { constructor(x) { this.x = x; } who() { return 'P' + this.x; } }
class C extends P { constructor() { super(4); this.x++; } who() { return 'C' + super.who(); } }
class D extends C { }
console.log(new D(8).who());`,o:[['CP5',1,'D uses the constructor of C, which ignores the 8.'],['CP8',0,'C calls super(4).'],['CP4',0,'x is raised once more.'],['P5',0,'who of C is found first.']],s:['new D runs the constructor of C.','x = 4, then 5.','who: C + P5.']},
{n:'JSON',js:1,c:`const a = { x: [1, 2], y: undefined, z: () => 1 };
const b = JSON.parse(JSON.stringify(a));
b.x.push(3);
console.log(a.x.length, Object.keys(b).join(), JSON.stringify([undefined, NaN]));`,o:[['2 x [null,null]',1,'A deep copy, without y and z. In lists they become null.'],['3 x [null,null]',0,'b.x is a new list.'],['2 x,y,z [null,null]',0,'undefined and functions are left out.'],['2 x []',0,'In a list, places are kept.']],s:['Text and back: a deep copy.','y and z have no form in JSON.','In lists: null.']},
]);
