(()=>{
  const H=['roll','name','dept','phone'],R=[['r1','Asha','CS','555'],['r2','Asha','EE','556'],['r3','Ravi','CS','557'],['r4','Ravi','EE','555']],on=new Set(),out=el('div'),m=say();
  const uniq=c=>new Set(R.map(r=>c.map(i=>r[i]).join('|'))).size===R.length;
  function draw(){const c=H.map((h,i)=>i).filter(i=>on.has(H[i]));out.replaceChildren(tbl(H,R));
    if(!c.length){m.textContent=L('Choose at least one column.','Kam se kam ek column chuno.');return}
    if(!uniq(c)){m.textContent=L('Two rows agree on these columns, so this is not a superkey.','Do rows in columns par same hain, to ye superkey nahi.');return}
    const extra=c.filter(i=>c.length>1&&uniq(c.filter(j=>j!==i)));
    m.textContent=extra.length?L(`Unique, but ${H[extra[0]]} can be removed: a superkey, not a candidate key.`,`Unique hai, par ${H[extra[0]]} hata sakte ho: superkey hai, candidate key nahi.`):L('Unique and nothing can be removed: it behaves like a candidate key in this data.','Unique hai aur kuch hata nahi sakte: is data mein candidate key jaisa hai.')}
  body('d-keys').append(chips('columns',H,on,draw),out,m);onLang(draw);
})();
(()=>{
  const H=['name','dept','salary'],R=[['Ali','CS',70],['Bina','CS',null],['Carl','EE',90],['Dana','ME',60],['Ravi','EE',null]];
  const Q=[["salary > 65",r=>r[2]!==null&&r[2]>65],["salary = NULL",()=>false],["salary IS NULL",r=>r[2]===null],["salary > 65 OR dept = 'CS'",r=>(r[2]!==null&&r[2]>65)||r[1]==='CS'],["NOT (salary > 65)",r=>r[2]!==null&&!(r[2]>65)],["name LIKE '_a%'",r=>r[0][1]==='a'],["salary BETWEEN 60 AND 70",r=>r[2]!==null&&r[2]>=60&&r[2]<=70]];
  let k=0,shown=false;const out=el('div'),m=say();
  function draw(){const hit=R.filter(Q[k][1]);
    out.replaceChildren(tbl(H,R,shown?i=>Q[k][1](R[i]):null),row(choice(L('Condition','Condition'),Q.map((q,i)=>[q[0],i]),k,i=>{k=i;shown=false;draw()})),pre(`SELECT name FROM emp WHERE ${Q[k][0]};`),row(btn(L('Show the rows kept','Kaunsi rows bachi, dikhao'),()=>{shown=true;draw()})));
    m.textContent=shown?L(`${hit.length} rows: ${hit.map(r=>r[0]).join(', ')||'none'}.`,`${hit.length} rows: ${hit.map(r=>r[0]).join(', ')||'koi nahi'}.`):L('How many rows will come back? Decide, then look.','Kitni rows aayengi? Pehle socho, phir dekho.')}
  body('d-where').append(out,m);onLang(draw);
})();
