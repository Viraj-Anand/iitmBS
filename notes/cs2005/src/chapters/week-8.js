(()=>{
  let kind='shallow';const out=el('div'),m=say();
  function draw(){const shared=kind!=='deep';
    out.replaceChildren(row(choice(L('copy made by','copy kaise'),[['b = a','alias'],['shallow clone','shallow'],['deep clone','deep']],kind,v=>{kind=v;draw()})),pre('b.name = "B";\nb.items[0] = "jam";   // a started as "A", ["milk"]'),
      tbl(['','name','items[0]'],[['a',kind==='alias'?'B':'A',shared?'jam':'milk'],['b','B','jam']]));
    m.textContent=kind==='alias'?L('One object with two names: everything shows through.','Ek object, do naam: sab dikhta hai.'):kind==='shallow'?L('name is separate, but both point to one array.','name alag, par array dono ka ek.'):L('Nothing mutable is shared.','Kuch bhi badalne wala saanjha nahi.')}
  body('d-clone').append(out,m);onLang(draw);
})();
(()=>{
  const F=[['x -> x * x',x=>x*x],['x -> x + 10',x=>x+10],['x -> x % 3',x=>x%3],['x -> -x',x=>-x]];let k=0,pred=false;const out=el('div'),m=say(),D=[2,5,8,11];
  function draw(){const kept=pred?D.filter(x=>x%2===0):D;
    out.replaceChildren(row(choice('map',F.map((f,i)=>[f[0],i]),k,v=>{k=v;draw()})),row(choice('filter',[[L('no filter','bina filter'),false],['x -> x % 2 == 0',true]],pred,v=>{pred=v;draw()})),pre(`Stream.of(${D.join(', ')})${pred?'\n  .filter(x -> x % 2 == 0)':''}\n  .map(${F[k][0]})`),tbl([L('result','result')],[[kept.map(F[k][1]).join(', ')]]));
    m.textContent=L(`${kept.length} values reach map.`,`${kept.length} values map tak pahunchti hain.`)}
  body('d-lambda').append(out,m);onLang(draw);
})();
