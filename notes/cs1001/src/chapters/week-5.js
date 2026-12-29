(()=>{
  let l=[3,1,4],n=5;const pic=el('p',{style:'font-family:monospace'}),m=say();
  const show=(t)=>{pic.textContent='L = ['+l.join(', ')+']';m.textContent=t||L(`length(L) = ${l.length}`,`length(L) = ${l.length}`)};
  const need=f=>()=>{if(!l.length){show(L('The list is empty, so there is no first or last element.','List khaali hai, to pehla ya aakhri element nahi.'));return}f()};
  body('d-list').append(pic,row(btn('L = L ++ [x]',()=>{l=[...l,n];n=n%9+1;show()}),btn('L = [x] ++ L',()=>{l=[n,...l];n=n%9+1;show()}),btn('L = rest(L)',need(()=>{l=l.slice(1);show()})),btn('L = init(L)',need(()=>{l=l.slice(0,-1);show()})),btn('first, last',need(()=>show(`first(L) = ${l[0]}, last(L) = ${l[l.length-1]}`))),btn(L('Reset','Reset'),()=>{l=[3,1,4];n=5;show()},'btn quiet')),m);onLang(()=>show());
})();
trace('d-unique',['U = []','foreach x in L {','  if (not member(U, x)) {','    U = U ++ [x]','  }','}'],snap=>{
  const Lst=['Pune','Delhi','Pune','Agra','Delhi'];let U=[];snap(0,{U});for(const x of Lst){snap(1,{x,U});const ok=!U.includes(x);snap(2,{x,U,'not member':ok});if(ok){U=[...U,x];snap(3,{x,U})}}snap(5,{U})});
