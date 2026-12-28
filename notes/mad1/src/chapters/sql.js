/* small join of three people and up to four loans */
(()=>{const P=['Asha','Ravi','Mina'],K=['Emma','Dune','Gora'];let own=[1,1,0],kind='inner';const m=say(),h=el('div',{class:'scroll'});
  function draw(){const R=[];if(kind==='cross')P.forEach((p,i)=>K.forEach((k,j)=>R.push([p,k,own[j]===i])));else{P.forEach((p,i)=>{const f=K.filter((_,j)=>own[j]===i);if(f.length)f.forEach(k=>R.push([p,k,true]));else if(kind==='left')R.push([p,'NULL',true])})}
    h.innerHTML=`<table><thead><tr><th>name</th><th>book</th></tr></thead><tbody>${R.map(r=>`<tr${r[2]?'':' style="opacity:.45"'}><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table>`;
    m.textContent=kind==='cross'?`${P.length} · ${K.length} = ${R.length} rows. Only the dark ones belong together.`:kind==='inner'?`${R.length} rows: one for each loan with an owner. People without a loan are missing.`:`${R.length} rows: everybody appears, with NULL if there is no loan.`}
  const sel=j=>el('label',{},K[j]+' borrowed by ',(()=>{const x=el('select',{on:{change:()=>{own[j]=+x.value;draw()}}},...[...P.map((p,i)=>[p,i]),['nobody',-1]].map(([t,v])=>el('option',{value:v,text:t})));x.value=own[j];return x})());
  body('d-join').append(row(choice('Join',[['no condition','cross'],['inner','inner'],['left','left']],kind,v=>{kind=v;draw()})),row(...K.map((_,j)=>sel(j))),h,m);draw()})();
trace('d-t4',[
{n:'Group',c:`import sqlite3
d = sqlite3.connect(':memory:')
d.execute('create table s (shop, sum)')
d.executemany('insert into s values (?,?)', [('A', 5), ('B', 7), ('A', 4), ('C', 2), ('B', 1)])
print(d.execute('''select shop, sum(sum) from s where sum > 1
                   group by shop having sum(sum) > 6 order by shop''').fetchall())`,o:[["[('A', 9), ('B', 7)]",1,'The 1 is dropped before grouping, C is dropped after it.'],["[('A', 9), ('B', 8)]",0,'WHERE removes the row with 1 first.'],["[('A', 9), ('B', 7), ('C', 2)]",0,'HAVING removes C.'],["[('B', 7)]",0,'A has 5 + 4 = 9.']],s:['WHERE: 5, 7, 4, 2 stay.','Groups: A 9, B 7, C 2.','HAVING: above 6.']},
{n:'Join',c:`import sqlite3
d = sqlite3.connect(':memory:')
d.executescript('''create table a (id, x); create table b (id, a_id);
insert into a values (1,'p'),(2,'q'),(3,'r');
insert into b values (7,1),(8,1),(9,3),(10,5);''')
q = 'select count(*) from a %s join b on a.id = b.a_id'
print(d.execute(q % 'inner').fetchone()[0], d.execute(q % 'left').fetchone()[0])`,o:[['3 4',1,'Three pairs fit, and q comes on top in the left join.'],['4 4',0,'The row with a_id 5 finds nobody.'],['3 3',0,'The left join keeps q.'],['3 5',0,'The left join keeps rows of a, not of b.']],s:['Pairs: (1,7), (1,8), (3,9).','Left join: also 2 with NULL.']},
]);
