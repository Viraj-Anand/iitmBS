trace('d-insert',['R = [], placed = False','foreach x in L {','  if (not placed and v < x) {','    R = R ++ [v]; placed = True','  }','  R = R ++ [x]','}','if (not placed) R = R ++ [v]'],snap=>{
  const Lst=[2,5,8,11],v=6;let R=[],placed=false;snap(0,{v,R,placed});for(const x of Lst){snap(1,{x,R,placed});snap(2,{x,R,placed});if(!placed&&v<x){R=[...R,v];placed=true;snap(3,{x,R,placed})}R=[...R,x];snap(5,{x,R,placed})}snap(7,{R,placed})});
(()=>{
  let l=[42,17,65];let v=30;const pic=el('p',{style:'font-family:monospace'}),m=say();
  function draw(){const s=[...l].sort((a,b)=>a-b),n=s.length,med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;pic.textContent='['+s.join(', ')+']';m.textContent=`min = ${s[0]}, median = ${med}, max = ${s[n-1]}`}
  body('d-median').append(slider(L('new value','nayi value'),0,100,1,v,x=>String(x),x=>{v=x}),row(btn(L('Insert','Daalo'),()=>{if(l.length<12){l=[...l,v];draw()}}),btn(L('Reset','Reset'),()=>{l=[42,17,65];draw()},'btn quiet')),pic,m);onLang(draw);
})();
