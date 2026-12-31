/* which cells does an expression choose? */
(()=>{
  const col=['station','member','minutes','km'],idx=['a','b','c','d','e','f'],T=[['Lake','True',12,'2.0'],['Park','False',45,'7.5'],['Lake','True',30,'5.0'],['Park','True',8,'1.5'],['Lake','False',60,'9.0'],['Park','False',25,'4.0']];
  const ex=[["df.loc['b':'d']",[1,2,3],[0,1,2,3],'Labels include the end, so d belongs to it.'],['df.iloc[1:3]',[1,2],[0,1,2,3],'Positions 1 and 2. The end, 3, is left out.'],["df['km']",[0,1,2,3,4,5],[3],'One name: a column, as a Series.'],['df.iloc[-1]',[5],[0,1,2,3],'The last row, as a Series.'],['df.iloc[::2, -2:]',[0,2,4],[2,3],'Every second row and the last two columns.'],["df[df['minutes'] > 25]",[1,2,4],[0,1,2,3],'25 is not greater than 25, so row f stays out.'],["df.loc[df['member'], ['km']]",[0,2,3],[3],'A mask for the rows, a list for the columns. The result is a table.']];
  let k=-1;const m=say(),tb=el('tbody'),B=ex.map((e,i)=>{const b=btn(e[0],()=>{k=i;draw()},'btn quiet');b.style.fontFamily='"Plex Mono",ui-monospace,monospace';return b});
  function draw(){B.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));tb.replaceChildren(...T.map((r,i)=>el('tr',{},el('th',{text:idx[i]}),...r.map((v,j)=>{const on=k>=0&&ex[k][1].includes(i)&&ex[k][2].includes(j),d=el('td',{text:v});if(on){d.style.background='var(--a)';d.style.color='var(--bg)'}return d}))));m.textContent=k<0?'Press an expression.':ex[k][3]}
  body('d-sel').append(row(...B),el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},el('th',{text:''}),...col.map(c=>el('th',{text:c})))),tb)),m);draw();
})();
trace('d-p1',[
{n:'Peel',c:`import pandas as pd
df = pd.DataFrame({'x': range(1, 11)})
print(df.head(8).tail(5).head(4).tail(2)['x'].sum())`,
o:[['13',1,'Rows 6 and 7 are left.'],['11',0,'That is 5 + 6. Check where tail(5) of rows 1 to 8 begins.'],['15',0,'That is 7 + 8. After head(4), row 8 is gone.'],['19',0,'That uses rows 9 and 10. The calls work on the result before them.']],
s:['<code>head(8)</code>: rows 1 to 8.','<code>tail(5)</code> of these: rows 4 to 8.','<code>head(4)</code>: rows 4 to 7.','<code>tail(2)</code>: rows 6 and 7. The sum is 13.']},
{n:'Two slices',c:`import pandas as pd
s = pd.Series([10, 20, 30, 40, 50], index=[1, 2, 3, 4, 5])
print(s.loc[2:4].sum(), s.iloc[2:4].sum())`,
o:[['90 70',1,'Labels include the end, positions do not.'],['70 70',0,'loc uses the labels and includes label 4.'],['90 90',0,'iloc counts from 0 and stops before position 4.'],['50 70',0,'The label slice contains 20, 30 and 40.']],
s:['<code>loc[2:4]</code>: labels 2, 3 and 4, that is 20 + 30 + 40 = 90.','<code>iloc[2:4]</code>: positions 2 and 3, that is 30 + 40 = 70.']},
{n:'Lost change',c:`import pandas as pd
df = pd.DataFrame({'a': [1, 2], 'b': [3, 4]})
df.drop('b', axis=1)
df['c'] = df['a'] * 10
print(df.shape[1])`,
o:[['3',1,'The result of drop was never stored.'],['2',0,'That would be true after df = df.drop(...).'],['1',0,'Nothing was removed, and one column was added.'],['4',0,'Only one column was added.']],
s:['<code>drop</code> returns a new table. Nobody keeps it, so <code>df</code> still has a and b.','The next line adds c. That makes three columns.']},
{n:'Mask',c:`import pandas as pd
df = pd.DataFrame({'age': [22, 35, 41, 19, 35], 'city': ['P', 'D', 'P', 'D', 'P']})
m = (df['age'] >= 35) | (df['city'] == 'D')
print(m.sum(), len(df[~m]))`,
o:[['4 1',1,'Only the first row fails both conditions.'],['3 2',0,'With "or", the row of age 19 in city D counts too.'],['1 4',0,'That is the wrong way round, or you used "and".'],['5 0',0,'The first row has age 22 and city P. Neither condition holds.']],
s:['Age at least 35: rows 1, 2 and 4 (counted from 0).','City D: rows 1 and 3.','Or: rows 1, 2, 3 and 4. The sum is 4.','<code>~m</code> turns the mask around, so one row is left.']},
{n:'Two spreads',c:`import numpy as np, pandas as pd
x = [1, 3, 5]
print(pd.Series(x).std(), round(float(np.std(x)), 2))`,
o:[['2.0 1.63',1,'pandas divides by n - 1, NumPy by n.'],['1.63 2.0',0,'It is the other way round.'],['2.0 2.0',0,'The two libraries divide by different numbers.'],['1.63 1.63',0,'The two libraries divide by different numbers.']],
s:['Mean 3, squared distances 4, 0 and 4, sum 8.','pandas: the root of 8/2 is 2.0.','NumPy: the root of 8/3 is about 1.63.']},
{n:'apply and map',c:`import pandas as pd
s = pd.Series([1, 2, 3])
d = pd.DataFrame({'a': [1, 2], 'b': [10, 20]})
print(s.map({1: 'x', 3: 'z'}).isna().sum(), d.apply(lambda c: c.max() - c.min()).tolist())`,
o:[['1 [1, 10]',1,'The missing key 2 becomes NaN, and apply works on columns.'],['0 [1, 10]',0,'The dictionary has no entry for 2.'],['1 [9, 18]',0,'That is the result for rows, with axis=1.'],['2 [1, 10]',0,'Only one value has no entry in the dictionary.']],
s:['<code>map</code> looks each value up. For 2 there is no entry, so the result is NaN: one missing value.','<code>apply</code> without <code>axis</code> passes each column. Column a: 2 - 1 = 1. Column b: 20 - 10 = 10.']},
]);
