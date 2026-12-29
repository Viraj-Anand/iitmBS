(()=>{
  let p=1,v='Integer';const out=el('div'),m=say();
  const P=['List<Number>','List<? extends Number>','List<? super Integer>','List<?>'];
  function draw(){out.replaceChildren(row(choice('parameter',P.map((x,i)=>[x,i]),p,x=>{p=x;draw()})),row(choice(L('value to add','daalne wali value'),[['Integer','Integer'],['Double','Double'],['String','String'],['null','null']],v,x=>{v=x;draw()})),pre(`static void f(${P[p]} a) {\n  a.add(${v==='Integer'?'7':v==='Double'?'2.5':v==='String'?'"x"':'null'});\n}`));
    const ok=v==='null'||(p===0&&v!=='String')||(p===2&&v==='Integer');
    m.textContent=ok?L('The add compiles.','add compile hoga.'):L('Compile error. ','Compile error. ')+(p===1||p===3?L('The exact element type is unknown, so only null may be added.','Element type pata nahi, sirf null daal sakte.'):L('The value does not fit the element type.','Value element type mein fit nahi.'));}
  body('d-wild').append(out,m);onLang(draw);
})();
(()=>{
  const E=[['class Box<T> { T item; }','class Box { Object item; }','A plain T becomes Object.','Saada T, Object ban jaata hai.'],
   ['<T extends Number> T first(T[] a)','Number first(Number[] a)','T becomes its bound.','T apna bound ban jaata hai.'],
   ['<T extends Comparable<T>> void sort(T[] a)','void sort(Comparable[] a)','The first bound, without its type argument.','Pehla bound, bina type argument.'],
   ['String s = box.get();   // Box<String>','String s = (String) box.get();','The compiler inserts the cast for you.','Cast compiler khud daalta hai.']];
  const S=()=>E.flatMap(([a,b,en,hi])=>[['What you write:','Aap likhte ho:',pre(a)],[en,hi,pre(b)]]);
  stepper(body('d-erase'),S);
})();
