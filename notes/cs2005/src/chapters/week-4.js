(()=>{
  let sup=false,i=true,j=true,ov=false;const out=el('div'),m=say();
  const yn=(label,v,f)=>row(el('span',{class:'lab',text:label}),choice(label,[[L('yes','haan'),true],[L('no','nahi'),false]],v,f));
  function draw(){out.replaceChildren(yn(L('superclass S has hi()','superclass S mein hi()'),sup,v=>{sup=v;draw()}),yn(L('interface I has default hi()','interface I mein default hi()'),i,v=>{i=v;draw()}),yn(L('interface J has default hi()','interface J mein default hi()'),j,v=>{j=v;draw()}),yn(L('class C overrides hi()','class C hi() override kare'),ov,v=>{ov=v;draw()}),pre('class C extends S implements I, J'));
    m.textContent=ov?L('C.hi() runs. Your own override beats everything.','C.hi() chalega. Apna override sab par bhaari.'):sup?L('S.hi() runs: a class wins over a default.','S.hi() chalega: class, default par bhaari.'):i&&j?L('Compile error: C must override hi().','Compile error: C ko hi() override karna padega.'):i?L('The default of I runs.','I ka default chalega.'):j?L('The default of J runs.','J ka default chalega.'):L('There is no hi() at all, so calling it does not compile.','hi() hai hi nahi, call compile nahi hoga.')}
  body('d-default').append(out,m);onLang(draw);
})();
(()=>{
  const D=[4,7,10];const S=()=>{const s=[['A new iterator stands before the first element.','Naya iterator pehle element se pehle khada hai.','it = list.iterator()',0]];
    D.forEach((x,k)=>s.push([`hasNext() is true, next() returns ${x}.`,`hasNext() true, next() ${x} deta hai.`,'it.next()',k+1]));
    s.push(['hasNext() is false. Calling next() now throws NoSuchElementException.','hasNext() false. Ab next() par NoSuchElementException.','it.hasNext()',3]);
    return s.map(([en,hi,c,p])=>[en,hi,el('div',{},pre(c),line(D.slice(0,p).join('  ')+'  ▲  '+D.slice(p).join('  ')))])};
  stepper(body('d-iter'),S);
})();
