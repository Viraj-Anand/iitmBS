/* top of the page: a tiny query builder over a six row table */
(()=>{const box=$('#hero');if(!box)return;
  const R=[['Asha','CS',81],['Bilal','EE',67],['Chen','CS',92],['Divya','ME',null],['Eli','EE',74],['Farah','CS',58]];
  let d='all',m=0;const out=el('div');
  function draw(){const rows=R.filter(r=>(d==='all'||r[1]===d)&&(!m||(r[2]!==null&&r[2]>m)));
    const w=[d!=='all'?`dept = '${d}'`:'',m?`marks > ${m}`:''].filter(Boolean).join(' AND ');
    out.replaceChildren(row(choice(L('Department','Department'),[[L('All','Sab'),'all'],['CS','CS'],['EE','EE'],['ME','ME']],d,v=>{d=v;draw()})),slider(L('Marks above (0 = no test)','Marks isse zyada (0 = test nahi)'),0,90,10,m,v=>String(v),v=>{m=v;paint()}),el('div',{id:'heroq'}));paint=()=>{const rs=R.filter(r=>(d==='all'||r[1]===d)&&(!m||(r[2]!==null&&r[2]>m))),q=[d!=='all'?`dept = '${d}'`:'',m?`marks > ${m}`:''].filter(Boolean).join(' AND ');$('#heroq',out).replaceChildren(el('pre',{},el('code',{text:`SELECT name, dept, marks\nFROM student${q?'\nWHERE '+q:''};`})),el('table',{style:'min-width:0'},el('tbody',{},...rs.map(r=>el('tr',{},...r.map(c=>el('td',{text:c===null?'NULL':String(c)})))))),el('p',{class:'say',text:L(`${rs.length} of 6 rows. A NULL never passes a comparison.`,`6 mein se ${rs.length} rows. NULL kisi comparison mein pass nahi hota.`)}))};paint()}
  let paint=()=>{};box.append(out);onLang(draw)})();
