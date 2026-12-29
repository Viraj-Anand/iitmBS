(()=>{
  let v=130,t='byte';const out=el('div'),m=say();
  function draw(){const bits={byte:8,short:16,char:16}[t];const r=t==='char'?((v%65536)+65536)%65536:A.wrap(v,bits);
    out.replaceChildren(row(choice(L('target type','target type'),[['byte','byte'],['short','short'],['char','char']],t,x=>{t=x;draw()})),pre(`int i = ${v};\n${t} k = (${t}) i;`));
    m.textContent=t==='char'?L(`k holds code ${r}.`,`k mein code ${r} hai.`):L(`k is ${r}. ${r===v?'It fits.':'It did not fit, so it wrapped around.'}`,`k = ${r}. ${r===v?'Fit ho gaya.':'Fit nahi hua, to ghoom gaya.'}`)}
  body('d-cast').append(slider('i',-400,400,10,v,x=>String(x),x=>{v=x;draw()}),out,m);onLang(draw);
})();
(()=>{
  const S=()=>[
    ['Make one object.','Ek object banao.','Counter a = new Counter();   // n = 0',[['a → #1','#1: n = 0']]],
    ['b = a copies the reference. Still one object.','b = a reference copy karta hai. Object abhi ek.','Counter b = a;',[['a → #1, b → #1','#1: n = 0']]],
    ['A change through b is seen through a.','b se badlaav a se bhi dikhta hai.','b.n++;',[['a → #1, b → #1','#1: n = 1']]],
    ['new gives b its own object.','new se b ko apna object mila.','b = new Counter();',[['a → #1, b → #2','#1: n = 1, #2: n = 0']]],
    ['Now they are independent.','Ab dono alag.','b.n += 5;',[['a → #1, b → #2','#1: n = 1, #2: n = 5']]]
  ].map(([en,hi,code,r])=>[en,hi,el('div',{},pre(code),tbl(['references','heap'],r))]);
  stepper(body('d-ref'),S);
})();
