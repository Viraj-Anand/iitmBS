/* k-means step by step */
(()=>{
  const P=[[1,1],[1.6,2],[2.2,1.2],[1.2,2.8],[2.6,2.4],[7,6.4],[7.8,7],[8.4,6],[7.4,7.8],[8.6,7.4],[7.2,1.2],[8,2],[8.8,1.4],[7.8,.8],[8.6,2.6]],ST=[[[2,2],[7.5,6.5],[8,1.5]],[[1,1],[1.6,2],[2.2,1.2]],[[7,6.4],[7.8,7],[8,2]]];let s=0,C,L,ph,it;const W=620,pic=svg(W,330,'Points and three centres'),m=say(),X=v=>20+v*62,Y=v=>315-v*36,K=['f-b','f-o','f-m'];
  const d=(p,c)=>(p[0]-c[0])**2+(p[1]-c[1])**2,near=()=>P.map(p=>{const D=C.map(c=>d(p,c));return D.indexOf(Math.min(...D))});
  function reset(){C=ST[s].map(c=>[...c]);L=null;ph=0;it=0;draw('Three starting centres, drawn as squares. No point belongs to a group yet.')}
  function step(){if(ph===0){const N=near(),ch=L?N.filter((v,i)=>v!==L[i]).length:15;L=N;ph=1;draw(ch===0?'No point changes its group. K-means has ended.':`Assigned: ${ch} point${ch===1?'':'s'} got a new group.`);if(ch===0)ph=0}else{C=C.map((c,k)=>{const G=P.filter((_,i)=>L[i]===k);return G.length?[0,1].map(a=>G.reduce((t,p)=>t+p[a],0)/G.length):c});ph=0;it++;draw(`Moved: each centre is now the mean of its points. Round ${it}.`)}}
  function draw(t){pic.replaceChildren();if(L)P.forEach((p,i)=>pic.append(S('path',{d:`M${X(p[0])} ${Y(p[1])}L${X(C[L[i]][0])} ${Y(C[L[i]][1])}`,class:'axis',opacity:.5})));P.forEach((p,i)=>pic.append(S('circle',{cx:X(p[0]),cy:Y(p[1]),r:7,class:L?K[L[i]]:'g0'})));C.forEach((c,k)=>pic.append(S('rect',{x:X(c[0])-9,y:Y(c[1])-9,width:18,height:18,class:K[k],stroke:'currentColor','stroke-width':2})));const e=L?P.reduce((q,p,i)=>q+d(p,C[L[i]]),0):null;m.textContent=t+(e===null?'':` Inertia ${e.toFixed(1)}.`)}
  body('d-km').append(row(choice('Start',[['spread out',0],['all together',1],['two close',2]],s,v=>{s=v;reset()})),pic,m,row(btn('Step',step),btn('Start again',reset,'btn quiet')));reset();
})();
/* elbow and silhouette, computed from the points above plus a fourth group */
(()=>{
  const P=[];const G=[[2,2],[8,2],[2,8],[8,8]];let q=7;const R=()=>{q=(q*16807)%2147483647;return q/2147483647-.5};G.forEach(g=>{for(let i=0;i<12;i++)P.push([g[0]+R()*3,g[1]+R()*3])});const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  function run(k){let best=null;for(let t=0;t<12;t++){let C=[...Array(k)].map((_,i)=>P[(t*7+i*Math.floor(48/k)+i)%48].slice()),L;for(let z=0;z<40;z++){L=P.map(p=>{let b=0;C.forEach((c,i)=>{if(D(p,c)<D(p,C[b]))b=i});return b});C=C.map((c,i)=>{const g=P.filter((_,j)=>L[j]===i);return g.length?[0,1].map(a=>g.reduce((s,p)=>s+p[a],0)/g.length):c})}const e=P.reduce((s,p,i)=>s+D(p,C[L[i]])**2,0);if(!best||e<best[0])best=[e,L]}return best}
  const sil=(L,k)=>P.reduce((s,p,i)=>{const M=[...Array(k)].map((_,c)=>{const g=P.filter((_,j)=>L[j]===c&&j!==i);return g.length?g.reduce((t,x)=>t+D(p,x),0)/g.length:null}),a=M[L[i]],o=M.filter((v,c)=>c!==L[i]&&v!==null);if(a===null||!o.length)return s;const b=Math.min(...o);return s+(b-a)/Math.max(a,b)},0)/P.length;
  const T=[];for(let k=1;k<=8;k++){const[e,L]=run(k);T.push([k,e,k>1?sil(L,k):null,L])}let k=2;const W=620,pic=svg(W,250,'Points with groups and the inertia for each k'),m=say(),K=['f-b','f-o','f-m','g0'];
  function draw(){const t=T[k-1];pic.replaceChildren();P.forEach((p,i)=>pic.append(S('circle',{cx:12+p[0]*24,cy:240-p[1]*23,r:5,class:K[t[3][i]%4],opacity:t[3][i]>3?.45:1,stroke:'currentColor','stroke-width':t[3][i]>3?1.5:.4})));const X=v=>320+v*34,Y=v=>220-v/T[0][1]*195;pic.append(S('path',{d:'M335 15V220H612',class:'axis'}),S('path',{d:T.map((x,i)=>(i?'L':'M')+X(x[0])+' '+Y(x[1])).join(''),class:'c-b'}));T.forEach(x=>pic.append(S('circle',{cx:X(x[0]),cy:Y(x[1]),r:x[0]===k?8:4,class:x[0]===k?'f-o':'f-b'}),S('text',{x:X(x[0]),y:240,class:'tick','text-anchor':'middle'},x[0])));pic.append(S('text',{x:606,y:24,class:'lab','text-anchor':'end'},'inertia by k'));const B=T.slice(1).reduce((a,b)=>b[2]>a[2]?b:a)[0];m.textContent=`k = ${k}: inertia ${t[1].toFixed(0)}, `+(t[2]===null?'no silhouette, because there is no other group.':`silhouette ${t[2].toFixed(2)}. `)+(k===B?'The curve bends here and the silhouette is highest.':k>B?'The inertia still falls, but the silhouette is lower: real groups are cut in pieces.':k>1?'Different groups are thrown together.':'')}
  body('d-elbow').append(pic,slider('k',1,8,1,k,v=>v,v=>{k=v;draw()}),m);draw();
})();
/* agglomerative on a line */
(()=>{
  const P=[1,2,4.5,7.5,8.7,12.5];let l='single',G,H;const W=620,pic=svg(W,240,'Six points on a line and the tree of joins'),m=say(),X=v=>24+v*45;
  const dist=(a,b)=>{const A=[];a.p.forEach(i=>b.p.forEach(j=>A.push(Math.abs(P[i]-P[j]))));return l==='single'?Math.min(...A):l==='complete'?Math.max(...A):A.reduce((s,v)=>s+v,0)/A.length};
  function reset(){G=P.map((x,i)=>({p:[i],x:X(x),h:0}));H=[];draw('Every point is its own group.')}
  function step(){if(G.length===1){draw('Only one group is left.');return}let b=null;for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){const d=dist(G[i],G[j]);if(!b||d<b[0]-1e-9)b=[d,i,j]}const[d,i,j]=b,a=G[i],c=G[j],nm=g=>'{'+g.p.map(q=>P[q]).join(', ')+'}';H.push([a.x,a.h,c.x,c.h,d]);G=G.filter((_,q)=>q!==i&&q!==j).concat({p:[...a.p,...c.p].sort((x,y)=>x-y),x:(a.x+c.x)/2,h:d});draw(`Joined ${nm(a)} and ${nm(c)} at the height ${d.toFixed(2)}. ${G.length} group${G.length===1?'':'s'} left.`)}
  function draw(t){const Y=h=>200-h*15.5;pic.replaceChildren(S('path',{d:'M10 200H610',class:'axis'}));H.forEach(([a,h,c,k,d])=>pic.append(S('path',{d:`M${a} ${Y(h)}V${Y(d)}H${c}V${Y(k)}`,class:'c-b'})));P.forEach(x=>pic.append(S('circle',{cx:X(x),cy:200,r:6,class:'f-o'}),S('text',{x:X(x),y:226,class:'lab','text-anchor':'middle'},x)));m.textContent=t}
  body('d-hac').append(row(choice('Linkage',[['single','single'],['complete','complete'],['average','average']],l,v=>{l=v;reset()})),pic,m,row(btn('Join',step),btn('Start again',reset,'btn quiet')));reset();
})();
trace('d-c1',[
{n:'Own starting centres',c:`import numpy as np
from sklearn.cluster import KMeans
X = np.array([[0], [2], [10], [14]])
m = KMeans(2, init=np.array([[0.0], [10.0]]), n_init=1).fit(X)
print(m.labels_.tolist(), m.cluster_centers_.ravel().tolist(), m.inertia_)`,o:[['[0, 0, 1, 1] [1.0, 12.0] 10.0',1,'Means 1 and 12, squares 1 + 1 + 4 + 4.'],['[0, 0, 1, 1] [0.0, 10.0] 20.0',0,'The centres move to the means.'],['[0, 0, 1, 1] [1.0, 12.0] 6.0',0,'The distances are squared.'],['[1, 1, 0, 0] [12.0, 1.0] 10.0',0,'With given centres the first group belongs to the first centre.']],s:['0 and 2 go to 0, 10 and 14 go to 10.','Means: 1 and 12. Nobody changes sides.','Squares: 1 + 1 + 4 + 4 = 10.']},
{n:'More groups, less inertia',c:`import numpy as np
from sklearn.cluster import KMeans
X = np.array([[1], [2], [6], [7], [20]])
print([round(KMeans(k, n_init=10, random_state=0).fit(X).inertia_, 1) for k in (1, 3, 5)])`,o:[['[230.8, 1.0, 0.0]',1,'With five centres each row is its own centre.'],['[230.8, 1.0, 1.0]',0,'Five centres for five rows leave no distance.'],['[0.0, 1.0, 230.8]',0,'The inertia falls when k grows.'],['[5.0, 3.0, 1.0]',0,'Inertia is a sum of squared distances, not a number of rows.']],s:['k = 1: mean 7.2, a large sum.','k = 3: {1, 2}, {6, 7}, {20}: 0.5 + 0.5 = 1.0.','k = 5: 0.']},
{n:'Joining',c:`from sklearn.cluster import AgglomerativeClustering
X = [[1], [2], [5], [6], [15]]
a = AgglomerativeClustering(n_clusters=2, linkage='single').fit(X).labels_
print((a == a[0]).tolist())`,o:[['[True, True, True, True, False]',1,'The large gap lies before 15.'],['[True, True, False, False, False]',0,'The gap from 6 to 15 is larger than the one from 2 to 5.'],['[True, False, False, False, False]',0,'1 and 2 are joined first.'],['[True, True, True, True, True]',0,'Two groups are asked for.']],s:['Joined first: 1 with 2, and 5 with 6 (distance 1).','Then the two pairs (distance 3).','15 is 9 away and stays alone.']},
{n:'A row on the border',c:`from sklearn.metrics import silhouette_samples
X = [[0], [4], [8], [9]]
print(silhouette_samples(X, [0, 0, 1, 1]).round(2).tolist())`,o:[['[0.53, 0.11, 0.83, 0.86]',1,'4 lies nearly in the middle.'],['[0.53, 0.89, 0.83, 0.86]',0,'For 4: a = 4, b = 4.5, so nearly 0.'],['[1.0, 1.0, 1.0, 1.0]',0,'1 would need distance 0 inside the group.'],['[0.53, -0.11, 0.83, 0.86]',0,'b is a little larger than a, so the value is positive.']],s:['Row 4: a = |4 - 0| = 4, b = mean(4, 5) = 4.5.','(4.5 - 4)/4.5 = 0.11.','Row 0: a = 4, b = 8.5: 0.53.']},
{n:'New rows',c:`from sklearn.cluster import KMeans, AgglomerativeClustering, DBSCAN
print([hasattr(m, 'predict') for m in (KMeans(), AgglomerativeClustering(), DBSCAN())])`,o:[['[True, False, False]',1,'Only K-means has centres to compare with.'],['[True, True, False]',0,'The tree is built for the given rows only.'],['[True, True, True]',0,'Two of them only have fit_predict.'],['[False, False, False]',0,'K-means can place new rows.']],s:['K-means keeps its centres, so a new row gets the nearest one.','The other two only give labels for the rows of fit.']},
]);
