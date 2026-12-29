(()=>{
  const H={A:{up:null,m:['f','g']},B:{up:'A',m:['g','h']},C:{up:'B',m:['f']}};
  let d='A',o='C',f='f';const out=el('div'),m=say();
  const opts=n=>n.map(x=>[x,x]);
  function draw(){out.replaceChildren(pre(`class A            { f() {…}  g() {…} }\nclass B extends A  { g() {…}  h() {…} }\nclass C extends B  { f() {…} }\n\n${d} x = new ${o}();\nx.${f}();`),el('p',{class:'lab',text:'declared type'}),row(choice('declared',opts(['A','B','C']),d,v=>{d=v;draw()})),el('p',{class:'lab',text:'object'}),row(choice('object',opts(['A','B','C']),o,v=>{o=v;draw()})),el('p',{class:'lab',text:'method'}),row(choice('method',opts(['f','g','h']),f,v=>{f=v;draw()})));
    const r=A.isA(H,o,d)?A.call(H,d,o,f):null;
    m.textContent=!A.isA(H,o,d)?L(`Does not compile: ${o} is not a subtype of ${d}.`,`Compile nahi: ${o}, ${d} ka subtype nahi.`):r?L(`Runs ${f} of class ${r}. Search starts at ${o} and moves up.`,`Class ${r} ka ${f} chalega. Talaash ${o} se upar ki taraf.`):L(`Does not compile: ${d} has no method ${f}.`,`Compile nahi: ${d} mein ${f} hai hi nahi.`)}
  body('d-dispatch').append(out,m);onLang(draw);
})();
(()=>{
  const lv=['private','(none)','protected','public'],where=[['same class','wahi class'],['same package, other class','wahi package, doosri class'],['subclass in another package','doosre package ki subclass'],['unrelated class elsewhere','kahin aur ki ajnabi class']];
  let k=2,w=2;const out=el('div'),m=say();
  function draw(){out.replaceChildren(row(choice('modifier',lv.map((x,i)=>[x,i]),k,v=>{k=v;draw()})),row(choice(L('used from','kahan se'),where.map(([a,b],i)=>[L(a,b),i]),w,v=>{w=v;draw()})),pre(`package p1;\npublic class Base { ${lv[k]==='(none)'?'':lv[k]+' '}int n; }`));
    const ok=k>=[0,1,2,3][w];m.textContent=ok?L('Visible: the access compiles.','Dikhta hai: compile hoga.'):L('Not visible: compile error.','Nahi dikhta: compile error.')}
  body('d-access').append(out,m);onLang(draw);
})();
