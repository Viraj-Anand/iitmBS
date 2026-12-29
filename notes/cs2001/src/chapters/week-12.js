(()=>{
  let br=100,bs=400,outer='r';const out=el('div'),m=say();
  function draw(){const a=A.bnl(br,bs),b=A.bnl(bs,br),c=outer==='r'?a:b;
    out.replaceChildren(row(choice(L('outer relation','bahar wali relation'),[['r','r'],['s','s']],outer,v=>{outer=v;draw()})),tbl([L('outer','bahar'),'transfers','seeks'],[['r',a.t,a.s],['s',b.t,b.s]],i=>(i===0)===(outer==='r')));
    m.textContent=L(`With ${outer} outside: ${c.t} transfers and ${c.s} seeks. The smaller relation outside is cheaper.`,`${outer} bahar ho to ${c.t} transfers aur ${c.s} seeks. Chhoti relation bahar sasti padti hai.`)}
  body('d-join').append(slider('b_r',10,1000,10,br,v=>String(v),v=>{br=v;draw()}),slider('b_s',10,1000,10,bs,v=>String(v),v=>{bs=v;draw()}),out,m);onLang(draw);
})();
(()=>{
  let n=1000,sel=5,early=false;const out=el('div'),m=say();const depts=20;
  function draw(){const kept=Math.round(n*sel/100),joinRows=early?kept:n;
    out.replaceChildren(row(choice('plan',[[L('join, then select','pehle join, phir select'),false],[L('select, then join','pehle select, phir join'),true]],early,v=>{early=v;draw()})),pre(early?'(σ year=4 (student)) ⋈ takes':'σ year=4 (student ⋈ takes)'),tbl([L('rows entering the join','join mein jaane wali student rows'),L('rows in the final result','aakhri result rows')],[[joinRows,kept*3]]));
    m.textContent=L('The answer is the same. The second plan does far less work in the join.','Jawab same hai. Doosra plan join mein bahut kam kaam karta hai.')}
  body('d-push').append(slider(L('students','students'),100,5000,100,n,v=>String(v),v=>{n=v;draw()}),slider(L('percent in year 4','year 4 ka percent'),1,50,1,sel,v=>String(v),v=>{sel=v;draw()}),out,m);onLang(draw);
})();
