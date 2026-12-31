/* one split, four endings */
(()=>{
  const T=[['Lake',12],['Park',45],['Lake',30],['Park',8],['Lake',60],['Park',25]],mean=s=>{const v=T.filter(r=>r[0]===s).map(r=>r[1]);return v.reduce((a,b)=>a+b,0)/v.length};
  let k='agg',lim=30;const m=say(),h=el('tr'),b=el('tbody'),src=el('pre'),S0=slider('Limit for filter',20,40,1,lim,v=>v+' min',v=>{lim=v;draw()});
  function draw(){const F={agg:[`g.mean()`,['station','minutes'],[['Lake',mean('Lake')],['Park',mean('Park')]],'One row for each group. The single rides are gone.'],
      transform:[`g.transform('mean')`,['row','station','minutes','result'],T.map((r,i)=>['abcdef'[i],...r,mean(r[0])]),'Six rows in, six values out. Each ride now knows the mean of its station.'],
      filter:[`df.groupby('station').filter(lambda x: x['minutes'].mean() > ${lim})`,['row','station','minutes'],T.map((r,i)=>['abcdef'[i],...r]).filter(r=>mean(r[1])>lim),''],
      apply:[`g.apply(lambda s: s.max() - s.min())`,['station','result'],['Lake','Park'].map(s=>{const v=T.filter(r=>r[0]===s).map(r=>r[1]);return[s,Math.max(...v)-Math.min(...v)]}),'Your function returned one number for each group, so there are two rows. If it returns a table, the tables are stacked.']}[k];
    if(k==='filter'){const n=F[2].length;F[3]=n===6?'Both means are above the limit, so all six rides stay.':n?'Whole groups stay or go. Lake (mean 34) passes, also its short ride of 12 minutes.':'No station has a mean above the limit, so the table is empty.'}
    src.replaceChildren(el('code',{text:F[0]}));h.replaceChildren(...F[1].map(t=>el('th',{text:t})));b.replaceChildren(...F[2].map(r=>el('tr',{},...r.map(t=>el('td',{text:t})))));m.textContent=F[3];S0.hidden=k!=='filter';S0.style.display=k==='filter'?'':'none'}
  body('d-group').append(row(choice('Method',[['agg','agg'],['transform','transform'],['filter','filter'],['apply','apply']],k,v=>{k=v;draw()})),src,S0,el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},h),b)),m);draw();
})();
/* joins */
(()=>{
  const L=[['Lake','r1'],['Lake','r2'],['Park','r3'],['Dock','r4']],R=[['Lake','20'],['Park','35'],['Park','12'],['Hill','10']];let how='inner',open=false;const m=say(),b=el('tbody'),box=el('div',{class:'scroll'}),sh=btn('Show the result',()=>{open=true;draw()});
  const tb=(t,rows)=>el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...t.map(x=>el('th',{text:x})))),el('tbody',{},...rows.map(r=>el('tr',{},...r.map(x=>el('td',{text:x}))))));
  function res(){const o=[];L.forEach(l=>{const p=R.filter(r=>r[0]===l[0]);p.forEach(r=>o.push([l[0],l[1],r[1]]));if(!p.length&&(how==='left'||how==='outer'))o.push([l[0],l[1],'NaN'])});if(how==='right'||how==='outer')R.forEach(r=>{if(!L.some(l=>l[0]===r[0]))o.push([r[0],'NaN',r[1]])});return o}
  function draw(){const o=res();b.replaceChildren(...(open?o:[]).map(r=>el('tr',{},...r.map(x=>el('td',{text:x})))));box.hidden=!open;sh.disabled=open;
    m.textContent=open?`${o.length} rows. Lake: 2 × 1 = 2, Park: 1 × 2 = 2. `+({inner:'Dock and Hill have no partner and disappear.',left:'Dock stays with a gap, Hill disappears.',right:'Hill stays with a gap, Dock disappears.',outer:'Dock and Hill both stay, each with a gap.'})[how]:'Count the rows first. Look at the keys that occur twice.'}
  box.append(el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['key','ride','bikes'].map(x=>el('th',{text:x})))),b));
  const two=el('div',{class:'ctl'},tb(['key','ride'],L),tb(['key','bikes'],R));two.style.alignItems='flex-start';
  body('d-join').append(two,row(choice('Kind of join',[['inner','inner'],['left','left'],['right','right'],['outer','outer']],how,v=>{how=v;open=false;draw()}),sh),box,m);draw();
})();
trace('d-g1',[
{n:'filter',c:`import pandas as pd
df = pd.DataFrame({'team': ['x', 'x', 'y', 'y', 'z'],
                   'pts': [10, 30, 25, 5, 18]})
out = df.groupby('team').filter(lambda g: g['pts'].mean() > 16)
print(out['pts'].sum())`,
o:[['58',1,'Teams x and z pass, with all their rows.'],['73',0,'You kept every row above 16. The condition is about the mean of a team.'],['40',0,'Team z has one row and the mean 18. It passes too.'],['88',0,'Team y has the mean 15 and is removed.']],
s:['Means: x has 20, y has 15, z has 18.','Above 16: x and z.','All rows of these teams stay: 10 + 30 + 18 = 58. The row with 10 points stays because its team passes.']},
{n:'transform',c:`import pandas as pd
df = pd.DataFrame({'team': ['x', 'x', 'y', 'y', 'z'],
                   'pts': [10, 30, 25, 5, 18]})
m = df.groupby('team')['pts'].transform('mean')
print(len(m), (df['pts'] > m).sum())`,
o:[['5 2',1,'One value for each row, and two rows lie above the mean of their team.'],['3 2',0,'transform returns one value for each row, not for each team.'],['5 3',0,'Team z has only one row. It equals its mean and is not greater.'],['3 3',0,'transform keeps the number of rows.']],
s:['m is 20, 20, 15, 15, 18: five values.','30 is above 20 and 25 is above 15.','18 equals 18, so it does not count.']},
{n:'merge',c:`import pandas as pd
a = pd.DataFrame({'k': [1, 1, 2, 3], 'u': list('abcd')})
b = pd.DataFrame({'k': [1, 1, 3, 4], 'v': list('wxyz')})
print(len(a.merge(b, on='k')), len(a.merge(b, on='k', how='left')))`,
o:[['5 6',1,'Key 1 gives 2 times 2 rows.'],['3 4',0,'Key 1 occurs twice in both tables. Each left row meets each right row.'],['5 5',0,'With left, key 2 stays too, with a gap.'],['4 4',0,'The key 1 multiplies: 2 times 2.']],
s:['Key 1: 2 × 2 = 4 rows. Key 3: 1 row. Together 5 for the inner join.','The left join also keeps key 2: 6 rows.','Key 4 is only on the right and appears in neither.']},
{n:'concat',c:`import pandas as pd
a = pd.DataFrame({'x': [1, 2], 'y': [3, 4]})
b = pd.DataFrame({'y': [5], 'z': [6]})
c = pd.concat([a, b])
print(c.shape, int(c.isna().sum().sum()))`,
o:[['(3, 3) 3',1,'Three rows, columns x, y and z, three gaps.'],['(3, 4) 3',0,'The columns named y are matched and become one.'],['(3, 3) 2',0,'Count again: x is missing once and z twice.'],['(2, 4) 0',0,'That would be axis=1, side by side.']],
s:['Rows are stacked: 2 + 1 = 3.','Columns: x, y, z.','x is missing in the row of b (1 gap), z in both rows of a (2 gaps).']},
{n:'size, count',c:`import pandas as pd
df = pd.DataFrame({'g': ['p', 'p', 'q', 'q', 'q'],
                   'v': [1, None, 3, None, None]})
g = df.groupby('g')
print(g.size().tolist(), g['v'].count().tolist(), g['v'].mean().tolist())`,
o:[['[2, 3] [1, 1] [1.0, 3.0]',1,'size counts rows, count and mean skip the gaps.'],['[2, 3] [2, 3] [0.5, 1.0]',0,'count and mean leave missing values out.'],['[1, 1] [1, 1] [1.0, 3.0]',0,'size counts all rows of the group.'],['[2, 3] [1, 1] [0.5, 1.0]',0,'The mean is divided by the number of filled values.']],
s:['Group p has 2 rows, one of them filled. Group q has 3 rows, one of them filled.','The mean of p is 1/1 = 1.0, the mean of q is 3/1 = 3.0.']},
]);
