(()=>{
  const f=['apple red apple','banana yellow','cherry red','date brown'];
  const C=[["s/a/A/",l=>l.map(x=>x.replace('a','A'))],["s/a/A/g",l=>l.map(x=>x.replace(/a/g,'A'))],["2d",l=>l.filter((x,i)=>i!==1)],["/red/d",l=>l.filter(x=>!/red/.test(x))],["-n '/red/p'",l=>l.filter(x=>/red/.test(x))],["$!d",l=>l.slice(-1)],["2,3s/^/> /",l=>l.map((x,i)=>i===1||i===2?'> '+x:x)],["s/\\(.*\\) \\(.*\\)/\\2 \\1/",l=>l.map(x=>x.replace(/(.*) (.*)/,'$2 $1'))]];
  let k=0;const out=el('div');
  function draw(){const c=C[k][0],cmd=c.startsWith('-n')?`sed ${c} f`:`sed '${c}' f`;out.replaceChildren(row(choice(L('Command','Command'),C.map((x,i)=>[x[0],i]),k,i=>{k=i;draw()})),el('p',{class:'lab',text:'f'}),pre(f.join('\n')),el('p',{class:'lab',text:cmd}),pre(C[k][1](f).join('\n')))}
  body('d-sed').append(out);onLang(draw);
})();
(()=>{
  const d=[['asha','cs',80],['bilal','ee',65],['chen','cs',90],['divya','ee',75]];
  const P=[["{print $1}",()=>d.map(r=>r[0])],["$3>70 {print $1, $3}",()=>d.filter(r=>r[2]>70).map(r=>r[0]+' '+r[2])],["NR==2",()=>[d[1].join(' ')]],["{s+=$3} END {print s/NR}",()=>[String(d.reduce((t,r)=>t+r[2],0)/d.length)]],["$2==\"cs\" {c++} END {print c}",()=>[String(d.filter(r=>r[1]==='cs').length)]],["{print NR \":\" $NF}",()=>d.map((r,i)=>(i+1)+':'+r[2])]];
  let k=0,shown=false;const out=el('div');
  function draw(){out.replaceChildren(pre(d.map(r=>r.join(' ')).join('\n')),row(choice('awk',P.map((x,i)=>[x[0],i]),k,i=>{k=i;shown=false;draw()})),pre(`awk '${P[k][0]}' marks`),row(btn(L('Show the output','Output dikhao'),()=>{shown=true;draw()})),shown?pre(P[k][1]().join('\n')):line(L('Work it out first.','Pehle khud nikalo.')))}
  body('d-awk').append(out);onLang(draw);
})();
