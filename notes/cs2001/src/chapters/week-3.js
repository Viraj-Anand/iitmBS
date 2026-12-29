(()=>{
  const S=[[1,'Asha','CS'],[2,'Ravi','EE'],[3,'Meena','CS']],T=[[1,'DBMS'],[1,'Java'],[3,'DBMS'],[4,'AI']];
  let k='inner';const out=el('div'),m=say();
  const res=()=>{const M=S.flatMap(s=>T.filter(t=>t[0]===s[0]).map(t=>[s[0],s[1],t[1]])),lone=S.filter(s=>!T.some(t=>t[0]===s[0])).map(s=>[s[0],s[1],null]),orphan=T.filter(t=>!S.some(s=>s[0]===t[0])).map(t=>[t[0],null,t[1]]);
    return k==='cross'?S.flatMap(s=>T.map(t=>[s[0],s[1],t[1]])):[...M,...(k==='left'||k==='full'?lone:[]),...(k==='right'||k==='full'?orphan:[])]};
  function draw(){const R=res();out.replaceChildren(line('student(id, name, dept)'),tbl(['id','name','dept'],S),line('takes(id, course)'),tbl(['id','course'],T),row(choice('Join',[['inner','inner'],['left outer','left'],['right outer','right'],['full outer','full'],['cross','cross']],k,v=>{k=v;draw()})),tbl(['id','name','course'],R));
    m.textContent=L(`${R.length} rows.`,`${R.length} rows.`)+' '+(k==='cross'?L('Every student with every row of takes.','Har student takes ki har row ke saath.'):L('NULL marks the side that had no partner.','NULL wahan hai jahan jodi nahi mili.'))}
  body('d-join').append(out,m);onLang(draw);
})();
(()=>{
  const R=[['CS','A',70],['CS','B',90],['CS','C',null],['EE','D',60],['EE','E',65],['ME','F',95]];
  let f='count(*)',minSal=0,minN=1;const out=el('div'),m=say();
  const agg=v=>{const x=v.map(r=>r[2]).filter(z=>z!==null);return f==='count(*)'?v.length:f==='count(sal)'?x.length:!x.length?null:f==='sum(sal)'?x.reduce((a,b)=>a+b,0):f==='avg(sal)'?Math.round(x.reduce((a,b)=>a+b,0)/x.length*100)/100:Math.max(...x)};
  function draw(){const kept=R.filter(r=>!minSal||(r[2]!==null&&r[2]>=minSal)),G={};kept.forEach(r=>(G[r[0]]=G[r[0]]||[]).push(r));
    const res=Object.entries(G).filter(([,v])=>v.length>=minN).map(([d,v])=>[d,agg(v)]);
    out.replaceChildren(tbl(['dept','name','sal'],R),pre(`SELECT dept, ${f}\nFROM emp${minSal?`\nWHERE sal >= ${minSal}`:''}\nGROUP BY dept${minN>1?`\nHAVING count(*) >= ${minN}`:''};`),tbl(['dept',f],res));
    m.textContent=L(`WHERE kept ${kept.length} rows in ${Object.keys(G).length} groups. HAVING kept ${res.length}.`,`WHERE ne ${kept.length} rows rakhi, ${Object.keys(G).length} groups bane. HAVING ne ${res.length} rakhe.`)}
  body('d-group').append(row(choice('aggregate',['count(*)','count(sal)','sum(sal)','avg(sal)','max(sal)'].map(x=>[x,x]),f,v=>{f=v;draw()})),slider(L('WHERE sal at least (0 = off)','WHERE sal kam se kam (0 = band)'),0,90,5,0,v=>String(v),v=>{minSal=v;draw()}),slider('HAVING count(*) >=',1,3,1,1,v=>String(v),v=>{minN=v;draw()}),out,m);onLang(draw);
})();
(()=>{
  const B=[40,60,80];let x=50,t='some';const out=el('div'),m=say();
  function draw(){const v={some:B.some(b=>x>b),all:B.every(b=>x>b),in:B.includes(x),exists:B.some(b=>b<x)}[t];
    out.replaceChildren(line('R = (SELECT v FROM t) = 40, 60, 80'),row(choice('test',[['x > SOME R','some'],['x > ALL R','all'],['x IN R','in'],['EXISTS (… v < x)','exists']],t,y=>{t=y;draw()})));
    m.textContent=L(`With x = ${x} the test is ${v}.`,`x = ${x} par test ${v} hai.`)+(t==='all'?L(' On an empty result ALL is true.',' Khaali result par ALL true hota hai.'):t==='some'?L(' On an empty result SOME is false.',' Khaali result par SOME false hota hai.'):'')}
  body('d-sub').append(slider('x',0,100,10,x,v=>String(v),v=>{x=v;draw()}),out,m);onLang(draw);
})();
