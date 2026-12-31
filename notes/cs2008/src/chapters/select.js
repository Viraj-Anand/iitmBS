/* variance limit */
(()=>{
  const C=[['constant',0],['1 in 20 yes',.0475],['1 in 4 yes',.1875],['half yes',.25],['rating 1 to 5',1.4],['age',2.6]];let t=0;const m=say(),W=620,pic=svg(W,240,'Variance of six columns and the limit'),X=v=>190+v*150;
  function draw(){pic.replaceChildren();const keep=C.filter(c=>c[1]>t);C.forEach(([n,v],i)=>{const y=14+i*34,ok=v>t;pic.append(S('text',{x:4,y:y+17,class:'lab'+(ok?' strong':'')},n),S('rect',{x:X(0),y:y+3,width:Math.max(2,X(v)-X(0)),height:20,class:ok?'f-b':'f-m'}),S('text',{x:X(v)+8,y:y+18,class:'lab'},v))});pic.append(S('path',{d:`M${X(t)} 6V218`,class:'c-o'}));
    m.textContent=`Limit ${t.toFixed(2)}: ${keep.length} of 6 columns stay. `+(t===0?'With the default, only the constant column goes.':t>=.25&&t<1.4?'No yes/no column can have a variance above 0.25, so all of them are gone, useful or not.':'A column goes if its variance is not greater than the limit.')}
  body('d-var').append(pic,slider('Limit',0,2,.05,t,v=>v.toFixed(2),v=>{t=v;draw()}),m);draw();
})();
/* turn the axis */
(()=>{
  const R=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})(),g=()=>Math.sqrt(-2*Math.log(R()+1e-9))*Math.cos(6.2832*R());
  const P=Array.from({length:40},()=>{const a=g()*2.1,b=g()*.7,c=.55;return[a*Math.cos(c)-b*Math.sin(c),a*Math.sin(c)+b*Math.cos(c)]}),mx=P.reduce((s,p)=>s+p[0],0)/40,my=P.reduce((s,p)=>s+p[1],0)/40;P.forEach(p=>{p[0]-=mx;p[1]-=my});
  const va=d=>P.reduce((s,p)=>s+(p[0]*Math.cos(d)+p[1]*Math.sin(d))**2,0)/40,tot=va(0)+va(Math.PI/2);let best=0;for(let i=0;i<180;i++)if(va(i*Math.PI/180)>va(best*Math.PI/180))best=i;
  let a=120;const W=420,pic=svg(W,320,'Points and an axis that can be turned'),m=say(),X=v=>210+v*38,Y=v=>160-v*38;
  function draw(){const d=a*Math.PI/180,c=Math.cos(d),s=Math.sin(d);pic.replaceChildren(S('path',{d:`M${X(-5.2*c)} ${Y(-5.2*s)}L${X(5.2*c)} ${Y(5.2*s)}`,class:'c-o'}));P.forEach(p=>{const t=p[0]*c+p[1]*s;pic.append(S('path',{d:`M${X(p[0])} ${Y(p[1])}L${X(t*c)} ${Y(t*s)}`,class:'ln','stroke-width':1}),S('circle',{cx:X(t*c),cy:Y(t*s),r:3,class:'f-o'}),S('circle',{cx:X(p[0]),cy:Y(p[1]),r:4.5,class:'f-b'}))});
    const q=va(d)/tot,off=Math.min(Math.abs(a-best),180-Math.abs(a-best));m.textContent=`This axis holds ${Math.round(q*100)}% of the variance. `+(off<=2?'That is the first component: no direction gives more. The second one stands at right angles and holds the rest.':off>=86?'This is the worst direction, at right angles to the first component.':'Turn it so that the orange points spread further.')}
  body('d-pca').append(pic,slider('Angle',0,179,1,a,v=>v+'°',v=>{a=v;draw()}),m);draw();
})();
trace('d-s1',[
{n:'Variance',c:`import numpy as np
from sklearn.feature_selection import VarianceThreshold
X = np.array([[2, 0, 1, 4],
              [2, 1, 1, 8],
              [2, 0, 1, 6]])
print(VarianceThreshold(threshold=0.3).fit_transform(X).shape[1])`,
o:[['1',1,'Only the last column varies enough.'],['2',0,'The second column has the variance 0.22, below the limit.'],['3',0,'Two columns are constant.'],['0',0,'The last column has the variance 2.67.']],
s:['Columns 1 and 3 are constant: variance 0.','Column 2: one 1 in three rows, 1/3 times 2/3 = 0.22. Not above 0.3.','Column 4: mean 6, squared distances 4, 4, 0. Variance 8/3 = 2.67. It stays.']},
{n:'PCA share',c:`import numpy as np
from sklearn.decomposition import PCA
X = np.array([[3, 0], [-3, 0], [0, 1], [0, -1]])
p = PCA(n_components=1).fit(X)
print(p.transform(X).shape, p.explained_variance_ratio_.round(2).tolist())`,
o:[['(4, 1) [0.9]',1,'The first axis holds 18 of 20.'],['(4, 2) [0.9, 0.1]',0,'Only one component was asked for.'],['(4, 1) [1.0]',0,'The share refers to all variance, also to the part that is dropped.'],['(4, 1) [0.75]',0,'Compare the squared distances: 18 and 2.']],
s:['Squares along the first axis: 9 + 9 = 18. Along the second: 1 + 1 = 2.','They are at right angles already, so these are the components.','18/20 = 0.9. One column remains.']},
{n:'Best k',c:`import numpy as np
from sklearn.feature_selection import SelectKBest, f_regression
X = np.array([[1, 5, 2], [2, 3, 4], [3, 5, 6], [4, 3, 8.1]])
y = np.array([10, 20, 30, 40])
print(SelectKBest(f_regression, k=2).fit(X, y).get_support().tolist())`,
o:[['[True, False, True]',1,'Columns 1 and 3 rise with the target.'],['[True, True, False]',0,'Column 2 jumps between 5 and 3 and hardly follows the target.'],['[False, False, True]',0,'k=2 keeps two columns.'],['[0, 2]',0,'That is get_support(indices=True).']],
s:['Column 1 grows exactly with y. Column 3 grows almost exactly.','Column 2 goes up and down.','The two best are columns 1 and 3. <code>get_support()</code> gives True and False.']},
{n:'RFE',c:`from sklearn.datasets import make_classification
from sklearn.feature_selection import RFE
from sklearn.linear_model import LogisticRegression
X, y = make_classification(n_samples=60, n_features=6, random_state=0)
r = RFE(LogisticRegression(), n_features_to_select=2).fit(X, y)
print((r.ranking_ == 1).sum(), r.ranking_.max(), r.transform(X).shape)`,
o:[['2 5 (60, 2)',1,'Two survivors with rank 1, then 2, 3, 4, 5.'],['1 6 (60, 2)',0,'All survivors share rank 1.'],['2 6 (60, 2)',0,'Four features were removed, one by one: ranks 2 to 5.'],['2 5 (60, 6)',0,'transform keeps only the survivors.']],
s:['Two features stay. Both have rank 1.','The other four were removed one after another and get the ranks 2, 3, 4 and 5. The first one to go has the highest rank.','The new table has 2 columns.']},
{n:'A goal for PCA',c:`import numpy as np
from sklearn.decomposition import PCA
X = np.diag([4.0, 3.0, 2.0, 1.0])
X = np.vstack([X, -X])
print(PCA(n_components=0.9).fit_transform(X).shape)`,
o:[['(8, 3)',1,'16 + 9 + 4 of 30 is 97 per cent.'],['(8, 2)',0,'Two components hold 25 of 30, that is 83 per cent.'],['(8, 4)',0,'Three are enough.'],['(8, 1)',0,'The first one holds 16 of 30.']],
s:['Squares along the four axes: 16, 9, 4 and 1 (each counted twice). Sum 30.','Added up: 16/30 = 0.53, 25/30 = 0.83, 29/30 = 0.97.','The smallest number with at least 0.9 is 3.']},
]);
