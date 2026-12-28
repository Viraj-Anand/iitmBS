/* KNNImputer by hand */
(()=>{
  const P=[['A',2,3,11],['B',4,4,13],['C',5,7,20],['D',9,8,29],['E',10,3,24]];let q1=4,q2=6,k=2;const m=say(),tb=el('tbody'),W=420,H=230,pic=svg(W,H,'Rows as points, the nearest ones are marked'),X=v=>30+v*32,Y=v=>205-v*21;
  function draw(){const D=P.map(p=>[p,Math.sqrt(1.5*((p[1]-q1)**2+(p[2]-q2)**2))]).sort((a,b)=>a[1]-b[1]),N=D.slice(0,k).map(d=>d[0]);
    tb.replaceChildren(...D.map(([p,d])=>el('tr',{},...[p[0],`${p[1]}, ${p[2]}`,d.toFixed(2),p[3],N.includes(p)?'yes':''].map(t=>el('td',{text:t})))));
    pic.replaceChildren(S('path',{d:`M30 ${Y(0)}H${W-10}M30 ${Y(0)}V10`,class:'axis'}));N.forEach(p=>pic.append(S('path',{d:`M${X(q1)} ${Y(q2)}L${X(p[1])} ${Y(p[2])}`,class:'c-b'})));
    P.forEach(p=>{pic.append(S('circle',{cx:X(p[1]),cy:Y(p[2]),r:7,class:N.includes(p)?'f-b':'f-m'}),S('text',{x:X(p[1])+11,y:Y(p[2])+5,class:'lab'},`${p[0]}: ${p[3]}`))});pic.append(S('circle',{cx:X(q1),cy:Y(q2),r:7,class:'f-o'}),S('text',{x:X(q1)-22,y:Y(q2)+5,class:'lab strong'},'?'));
    const v=N.reduce((s,p)=>s+p[3],0)/k;m.textContent=`Filled with the mean of ${N.map(p=>p[3]).join(', ')}: ${v.toFixed(2)}. ${k===5?'With all rows it is simply the mean of the column.':'The other rows have no influence.'}`}
  body('d-knn').append(pic,slider('Column 1',0,11,1,q1,v=>v,v=>{q1=v;draw()}),slider('Column 2',0,9,1,q2,v=>v,v=>{q2=v;draw()}),slider('Neighbours',1,5,1,k,v=>v,v=>{k=v;draw()}),m,el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['row','columns 1, 2','distance','column 3','used'].map(t=>el('th',{text:t})))),tb)));draw();
})();
/* four scalers and one outlier */
(()=>{
  let last=10;const W=620,H=250,pic=svg(W,H,'Five values after four kinds of scaling'),m=say();
  const med=v=>{const s=[...v].sort((a,b)=>a-b),f=p=>{const i=p*(s.length-1),l=Math.floor(i);return s[l]+(i-l)*((s[l+1]??s[l])-s[l])};return[f(.25),f(.5),f(.75)]};
  function draw(){const x=[2,4,6,8,last],n=5,mu=x.reduce((a,b)=>a+b)/n,sd=Math.sqrt(x.reduce((a,b)=>a+(b-mu)**2,0)/n),lo=Math.min(...x),hi=Math.max(...x),[a,b,c]=med(x);
    const R=[['Standard',x.map(v=>(v-mu)/sd)],['MinMax',x.map(v=>(v-lo)/(hi-lo))],['MaxAbs',x.map(v=>v/hi)],['Robust',x.map(v=>(v-b)/(c-a))]],X=v=>Math.min(W-16,190+v*62);pic.replaceChildren();
    R.forEach(([t,v],i)=>{const y=36+i*54;pic.append(S('text',{x:4,y:y+5,class:'lab strong'},t),S('path',{d:`M96 ${y}H${W-6}`,class:'axis'}));[0,1].forEach(z=>pic.append(S('path',{d:`M${X(z)} ${y-5}V${y+5}`,class:'ln'}),S('text',{x:X(z),y:y+21,class:'tick','text-anchor':'middle'},z)));v.forEach((u,j)=>pic.append(S('circle',{cx:X(u),cy:y,r:7,class:j===4?'f-o':'f-b'})));if(v[4]*62+190>W-16)pic.append(S('text',{x:W-14,y:y-12,class:'lab co','text-anchor':'end'},v[4].toFixed(1)+' →'))});
    const w=(8-2)/(hi-lo);m.textContent=last<=12?'The five values are evenly spread. All scalers show the same pattern, only shifted and stretched.':`The four normal values now share only ${Math.round(w*100)}% of the range of MinMax. RobustScaler still keeps them ${((8-2)/(c-a)).toFixed(1)} units apart, because quartiles do not care how far the last value lies.`}
  body('d-scale').append(pic,slider('Last value',10,100,1,last,v=>v,v=>{last=v;draw()}),m);draw();
})();
trace('d-c1',[
{n:'MinMax',c:`import numpy as np
from sklearn.preprocessing import MinMaxScaler
x = np.array([[5], [10], [15], [25]])
print(MinMaxScaler(feature_range=(0, 2)).fit_transform(x).ravel().tolist())`,
o:[['[0.0, 0.5, 1.0, 2.0]',1,'First to the range 0 to 1, then times 2.'],['[0.0, 0.25, 0.5, 1.0]',0,'That is the default range. Here it goes up to 2.'],['[0.4, 0.8, 1.2, 2.0]',0,'The minimum has to be subtracted first.'],['[0.0, 0.67, 1.33, 2.0]',0,'The values are not evenly spaced.']],
s:['Minimum 5, maximum 25, range 20.','(5 - 5)/20 = 0, (10 - 5)/20 = 0.25, (15 - 5)/20 = 0.5, (25 - 5)/20 = 1.','Times 2: 0, 0.5, 1 and 2.']},
{n:'Train and test',c:`import numpy as np
from sklearn.preprocessing import MinMaxScaler
sc = MinMaxScaler().fit(np.array([[0], [50]]))
print(sc.transform(np.array([[25], [100]])).ravel().tolist())`,
o:[['[0.5, 2.0]',1,'New data may leave the range from 0 to 1.'],['[0.0, 1.0]',0,'That would happen with fit_transform on the new data.'],['[0.5, 1.0]',0,'Nothing is cut off, unless you set clip=True.'],['[0.25, 1.0]',0,'The scaler learned the maximum 50, not 100.']],
s:['Learned: minimum 0, maximum 50.','25/50 = 0.5 and 100/50 = 2.0.','A value above 1 is no mistake. It says that the new value is larger than anything seen in training.']},
{n:'Impute and scale',c:`import numpy as np
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
x = np.array([[2.0], [np.nan], [8.0], [5.0]])
z = StandardScaler().fit_transform(SimpleImputer().fit_transform(x))
print(float(z[2, 0].round(2)), float(z[1, 0].round(2)))`,
o:[['1.41 0.0',1,'The filled value sits on the mean, so it becomes 0.'],['1.22 0.0',0,'You divided by the spread of the three known values. The filled row counts too.'],['1.41 5.0',0,'The filled value is scaled as well.'],['3.0 0.0',0,'Divide by the spread.']],
s:['Mean of 2, 8, 5 is 5. The gap becomes 5.','Squared distances 9, 0, 9, 0. The spread is the root of 18/4, about 2.12.','(8 - 5)/2.12 = 1.41, and (5 - 5)/2.12 = 0.']},
{n:'most_frequent',c:`import numpy as np
from sklearn.impute import SimpleImputer
x = np.array([[3.0], [1.0], [np.nan], [1.0], [3.0], [9.0]])
print([float(SimpleImputer(strategy=s).fit_transform(x)[2, 0])
       for s in ('mean', 'median', 'most_frequent')])`,
o:[['[3.4, 3.0, 1.0]',1,'With a tie, the smaller value wins.'],['[3.4, 3.0, 3.0]',0,'1 and 3 both occur twice. scikit-learn takes the smallest.'],['[2.83, 3.0, 1.0]',0,'Divide by the 5 known values, not by 6.'],['[3.4, 2.0, 1.0]',0,'Sort the values: 1, 1, 3, 3, 9. The middle one is 3.']],
s:['Known values: 3, 1, 1, 3, 9.','Mean 17/5 = 3.4. Median of 1, 1, 3, 3, 9 is 3.','1 and 3 both occur twice. In a tie the smaller one is used: 1.']},
{n:'KNNImputer',c:`import numpy as np
from sklearn.impute import KNNImputer
n = np.nan
X = [[1, 1, 4], [2, 2, n], [3, 2, 10], [8, 9, 50]]
print(KNNImputer(n_neighbors=2).fit_transform(X)[1].tolist())`,
o:[['[2.0, 2.0, 7.0]',1,'The first and the third row are nearest.'],['[2.0, 2.0, 21.333333333333332]',0,'That is the mean of the whole column.'],['[2.0, 2.0, 10.0]',0,'That is only the nearest row. Two are asked.'],['[2.0, 2.0, 30.0]',0,'The last row is far away.']],
s:['Distances on the first two columns: to row 0 the root of 1 + 1, to row 2 the root of 1 + 0, to row 3 the root of 36 + 49, each with the same factor.','The nearest two are rows 2 and 0.','(10 + 4)/2 = 7.']},
{n:'Indicator',c:`import numpy as np
from sklearn.impute import SimpleImputer
n = np.nan
X = np.array([[1, 5, n], [2, n, 3], [3, 6, 3]])
print(SimpleImputer(add_indicator=True).fit_transform(X).shape)`,
o:[['(3, 5)',1,'Three columns and one flag for each of the two columns with gaps.'],['(3, 6)',0,'The first column has no gap, so it gets no flag.'],['(3, 3)',0,'The flags are extra columns.'],['(3, 4)',0,'There is one flag for each column with gaps, not one for all.']],
s:['Columns 2 and 3 have gaps, column 1 has none.','3 + 2 = 5 columns.']},
]);
