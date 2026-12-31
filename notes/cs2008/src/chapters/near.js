/* k neighbours on a line */
(()=>{
  const P=[[.3,1.2],[.8,2.1],[1.2,1.6],[1.9,3.4],[2.3,2.9],[2.9,4.6],[3.4,4.1],[3.9,5.6],[4.6,4.4],[5.1,4.9],[5.6,3.2],[6.2,3.6]];let k=1,w='uniform';const W=620,pic=svg(W,240,'Points and the curve of the model'),m=say(),X=v=>16+v*91,Y=v=>220-v*34;
  const g=x=>{const N=P.map(p=>[Math.abs(p[0]-x),p[1]]).sort((a,b)=>a[0]-b[0]).slice(0,k);if(w==='uniform')return N.reduce((s,n)=>s+n[1],0)/k;if(N[0][0]<1e-9)return N[0][1];const q=N.reduce((s,n)=>s+1/n[0],0);return N.reduce((s,n)=>s+n[1]/n[0],0)/q};
  function draw(){let s='';for(let x=0;x<=6.5;x+=.01)s+=(s?'L':'M')+X(x).toFixed(1)+' '+Y(g(x)).toFixed(1);pic.replaceChildren(S('path',{d:s,class:'c-b'}));P.forEach(p=>pic.append(S('circle',{cx:X(p[0]),cy:Y(p[1]),r:6,class:'f-o'})));const e=P.reduce((a,p)=>a+(p[1]-g(p[0]))**2,0)/12;m.textContent=`k = ${k}, training error ${e.toFixed(2)}. `+(w==='distance'?'With weights by distance the curve passes through every training point, so the training error is always 0.':k===1?'Every point is repeated exactly, also its noise.':k===12?'All rows count the same, so the answer is always the mean.':k<4?'Still jagged.':k<8?'The trend is visible, single points matter less.':'Too smooth: the hill is flattened.')}
  body('d-k').append(row(choice('Weights',[['uniform','uniform'],['distance','distance']],w,v=>{w=v;draw()})),pic,slider('Neighbours k',1,12,1,k,v=>v,v=>{k=v;draw()}),m);draw();
})();
/* the best cut */
(()=>{
  const P=[[1,3],[2,4],[3,3.5],[4,5],[5,9],[6,10],[7,9.5],[8,11]];let c=2.5;const W=620,pic=svg(W,250,'Points, a limit and the means on both sides'),m=say(),X=v=>10+v*68,Y=v=>232-v*19,mean=v=>v.reduce((a,b)=>a+b,0)/v.length,sse=v=>{const q=mean(v);return v.reduce((s,x)=>s+(x-q)**2,0)};
  function draw(){const a=P.filter(p=>p[0]<=c).map(p=>p[1]),b=P.filter(p=>p[0]>c).map(p=>p[1]),t=sse(a)+sse(b);pic.replaceChildren(S('path',{d:`M${X(.4)} ${Y(mean(a))}H${X(c)}M${X(c)} ${Y(mean(b))}H${X(8.6)}`,class:'c-b'}),S('path',{d:`M${X(c)} 6V240`,class:'c-truth'}));P.forEach(p=>{const q=p[0]<=c?mean(a):mean(b);pic.append(S('path',{d:`M${X(p[0])} ${Y(p[1])}V${Y(q)}`,class:'c-o','stroke-width':1.5}),S('circle',{cx:X(p[0]),cy:Y(p[1]),r:6,class:'f-b'}))});
    m.textContent=`x ≤ ${c}: mean ${mean(a).toFixed(2)}, else ${mean(b).toFixed(2)}. Remaining squared error ${t.toFixed(2)}, without a cut ${sse(P.map(p=>p[1])).toFixed(2)}. `+(c===4.5?'This is the smallest of all seven. The tree cuts here.':'There is a better place.')}
  body('d-cut').append(pic,slider('Limit',1.5,7.5,1,c,v=>v,v=>{c=v;draw()}),m);draw();
})();
trace('d-n1',[
{n:'Three neighbours',c:`from sklearn.neighbors import KNeighborsRegressor
X = [[0, 0], [1, 0], [0, 2], [5, 5]]
y = [6, 12, 18, 60]
print(KNeighborsRegressor(n_neighbors=3).fit(X, y).predict([[0, 1]]))`,o:[['[12.]',1,'The first three rows are near.'],['[24.]',0,'That is the mean of all four rows.'],['[9.]',0,'Three neighbours are asked, not two.'],['[18.]',0,'That is a single neighbour.']],s:['Distances from (0, 1): 1, 1.41, 1, 6.4.','The nearest three have 6, 12 and 18.','Mean 12.']},
{n:'By distance',c:`from sklearn.neighbors import KNeighborsRegressor
m = KNeighborsRegressor(n_neighbors=2, weights='distance')
print(m.fit([[0], [4]], [10, 50]).predict([[1]]))`,o:[['[20.]',1,'The near row counts three times as much.'],['[30.]',0,'That is the plain mean.'],['[40.]',0,'The nearer row must count more, not less.'],['[10.]',0,'The second row counts a little too.']],s:['Distances 1 and 3, weights 1 and 1/3.','(1 × 10 + 1/3 × 50) / (4/3) = 26.67 / 1.333 = 20.']},
{n:'A deep tree',c:`from sklearn.tree import DecisionTreeRegressor
X, y = [[1], [2], [3], [4]], [3, 9, 4, 8]
a = DecisionTreeRegressor(random_state=0).fit(X, y)
b = DecisionTreeRegressor(min_samples_leaf=2, random_state=0).fit(X, y)
print(a.score(X, y), b.get_n_leaves(), b.predict([[1]]))`,o:[['1.0 2 [6.]',1,'Without a limit every row gets its own leaf.'],['1.0 4 [3.]',0,'With at least two rows in a leaf there can be only two leaves.'],['0.5 2 [6.]',0,'The first tree repeats all rows exactly, so its score is 1.'],['1.0 2 [3.]',0,'The leaf of b holds two rows and predicts their mean.']],s:['Tree a has one row in each leaf: R² = 1.0 on its training rows.','Tree b needs two rows in each leaf: 1, 2 on the left and 3, 4 on the right.','For x = 1: (3 + 9)/2 = 6.']},
{n:'Beyond the data',c:`from sklearn.tree import DecisionTreeRegressor
from sklearn.linear_model import LinearRegression
X, y = [[1], [2], [3], [4]], [10, 20, 30, 40]
print(DecisionTreeRegressor().fit(X, y).predict([[10]]),
      LinearRegression().fit(X, y).predict([[10]]).round(1))`,o:[['[40.] [100.]',1,'The tree stops at the last leaf, the line goes on.'],['[100.] [100.]',0,'A tree cannot predict more than it has seen.'],['[40.] [40.]',0,'The line continues upwards.'],['[25.] [100.]',0,'The row falls into the last leaf, not into all of them.']],s:['x = 10 answers every question with "greater" and lands in the leaf of 4: 40.','The line is y = 10x, so 100.']},
{n:'Radius',c:`from sklearn.neighbors import RadiusNeighborsRegressor
r = RadiusNeighborsRegressor(radius=1.5).fit([[1], [2], [4], [7]], [5, 7, 12, 30])
print(r.predict([[2.5]]))`,o:[['[8.]',1,'Rows 1, 2 and 4 lie within 1.5.'],['[9.5]',0,'Row 1 is exactly 1.5 away and counts too.'],['[6.]',0,'Row 4 is exactly 1.5 away and counts too.'],['[13.5]',0,'Row 7 is too far away.']],s:['Distances: 1.5, 0.5, 1.5, 4.5.','Within 1.5, the border included: 5, 7 and 12.','Mean 8.']},
]);
