/* polynomial degree */
(()=>{
  const f=x=>2+3*Math.sin(x*1.1),tr=[[.2,2.9],[.9,4.2],[1.6,5.3],[2.3,3.6],[3,1.4],[3.7,-1.2],[4.4,-.4],[5.1,.1],[5.8,3.3]],te=[[.5,3.3],[1.2,5.2],[2,4.1],[2.7,2.8],[3.4,-.4],[4.1,-.7],[4.8,-.6],[5.5,2]];let d=1;
  const fit=n=>{const u=x=>x/3-1,m=n+1,A=Array.from({length:m},(_,i)=>[...Array.from({length:m},(_,j)=>tr.reduce((s,p)=>s+u(p[0])**(i+j),0)+(i===j?1e-9:0)),tr.reduce((s,p)=>s+p[1]*u(p[0])**i,0)]);for(let i=0;i<m;i++){let q=i;for(let k=i;k<m;k++)if(Math.abs(A[k][i])>Math.abs(A[q][i]))q=k;[A[i],A[q]]=[A[q],A[i]];for(let k=0;k<m;k++)if(k!==i){const z=A[k][i]/A[i][i];for(let j=i;j<=m;j++)A[k][j]-=z*A[i][j]}}const w=A.map((r,i)=>r[m]/r[i]);return x=>w.reduce((s,a,i)=>s+a*u(x)**i,0)};
  const W=620,pic=svg(W,280,'Points and a fitted curve'),X=v=>20+v*96,Y=v=>200-v*24,m=say(),mse=(P,g)=>P.reduce((s,p)=>s+(p[1]-g(p[0]))**2,0)/P.length;
  function draw(){const g=fit(d);let s='';for(let x=0;x<=6;x+=.05)s+=(s?'L':'M')+X(x).toFixed(1)+' '+Math.max(-20,Math.min(300,Y(g(x)))).toFixed(1);pic.replaceChildren(S('path',{d:s,class:'c-b'}));tr.forEach(p=>pic.append(S('circle',{cx:X(p[0]),cy:Y(p[1]),r:6,class:'f-b'})));te.forEach(p=>pic.append(S('circle',{cx:X(p[0]),cy:Y(p[1]),r:6,class:'f-o'})));pic.append(S('text',{x:X(4.1),y:20,class:'lab'},'blue: training, orange: test'));
    const a=mse(tr,g),b=mse(te,g);m.textContent=`Degree ${d}: training error ${a.toFixed(2)}, test error ${b.toFixed(2)}. `+(d<3?'Both are large. The curve is too stiff.':d<6?'Both are small. This is about right.':'The training error still falls, but the curve swings between the points.')}
  body('d-poly').append(pic,slider('Degree',1,8,1,d,v=>v,v=>{d=v;draw()}),m);draw();
})();
/* shrink or cut */
(()=>{
  const w=[.6,-1.5,3,-4.2,5];let a=0,k='l2';const W=620,pic=svg(W,240,'Five weights with a penalty'),m=say(),Y=v=>120-v*21;
  function draw(){const v=w.map(x=>k==='l2'?x/(1+a):Math.sign(x)*Math.max(0,Math.abs(x)-a));pic.replaceChildren(S('path',{d:`M20 120H${W-10}`,class:'axis'}));v.forEach((x,i)=>{const X=50+i*115;pic.append(S('rect',{x:X,y:Math.min(Y(w[i]),120),width:60,height:Math.abs(w[i])*21,class:'f-m',opacity:.25}),S('rect',{x:X,y:Math.min(Y(x),120),width:60,height:Math.max(1,Math.abs(x)*21),class:'f-b'}),S('text',{x:X+30,y:236,class:'lab','text-anchor':'middle'},neg(x,2)))});
    const z=v.filter(x=>x===0).length;m.textContent=a===0?'No penalty: the plain weights.':k==='l2'?`Ridge divides every weight by ${(1+a).toFixed(1)}. None becomes exactly 0, however strong the penalty.`:`Lasso takes ${a.toFixed(1)} off every weight. ${z} of 5 are exactly 0.`}
  body('d-pen').append(row(choice('Penalty',[['Ridge (L2)','l2'],['Lasso (L1)','l1']],k,v=>{k=v;draw()})),pic,slider('Strength',0,5,.1,a,v=>v.toFixed(1),v=>{a=v;draw()}),m,el('p',{class:'hint',text:'Shown for features that are not related to each other. Then the effect has this simple form.'}));draw();
})();
trace('d-l1',[
{n:'Through three points',c:`import numpy as np
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.pipeline import make_pipeline
X, y = np.array([[0], [1], [2]]), np.array([1, 2, 5])
m = make_pipeline(PolynomialFeatures(2, include_bias=False), LinearRegression()).fit(X, y)
print(m.predict([[3]]).round(1))`,o:[['[10.]',1,'The parabola is x² + 1.'],['[8.]',0,'That continues the last step in a straight line.'],['[9.]',0,'Do not forget the constant 1.'],['[7.]',0,'That is the straight line through the points, roughly.']],s:['Three points and three free numbers: the parabola passes exactly through them.','x = 0 gives the constant 1. The values 1, 2, 5 fit x² + 1.','At 3: 9 + 1 = 10.']},
{n:'No constant',c:`from sklearn.linear_model import LinearRegression
m = LinearRegression(fit_intercept=False).fit([[1], [2]], [4, 3])
print(m.coef_.tolist(), m.intercept_)`,o:[['[2.0] 0.0',1,'Sum of xy divided by the sum of x².'],['[-1.0] 5.0',0,'That is the line with a constant.'],['[3.5] 0.0',0,'That is the mean of the targets.'],['[2.75] 0.0',0,'Do not average the two quotients.']],s:['Sum of xy: 1 × 4 + 2 × 3 = 10.','Sum of x²: 1 + 4 = 5.','Weight 10/5 = 2. The constant is fixed at 0.']},
{n:'R squared',c:`from sklearn.metrics import r2_score, mean_absolute_error
y, p = [1, 3, 5, 7], [2, 3, 4, 9]
print(r2_score(y, p), mean_absolute_error(y, p))`,o:[['0.7 1.0',1,'1 - 6/20, and 4/4.'],['0.3 1.0',0,'That is the share that is not explained.'],['0.7 1.5',0,'That is the mean squared error.'],['0.7 0.0',0,'Take the absolute errors, so that they do not cancel.']],s:['Errors: -1, 0, 1, -2. Squares 1 + 0 + 1 + 4 = 6.','Mean of y is 4. Squares around it: 9 + 1 + 1 + 9 = 20.','R² = 1 - 6/20 = 0.7. MAE = (1 + 0 + 1 + 2)/4 = 1.0.']},
{n:'One step of SGD',c:`from sklearn.linear_model import SGDRegressor
m = SGDRegressor(penalty=None, learning_rate='constant', eta0=0.1, fit_intercept=False)
m.partial_fit([[2.0]], [5.0])
print(m.coef_.round(2).tolist())`,o:[['[1.0]',1,'Start at 0, error -5, step 0.1 × 5 × 2.'],['[2.5]',0,'That is the exact solution. One step only goes a little way.'],['[0.5]',0,'Multiply by x as well.'],['[-1.0]',0,'The prediction is too small, so the weight has to grow.']],s:['The weight starts at 0, so the prediction is 0.','Error: 0 - 5 = -5.','New weight: 0 - 0.1 × (-5) × 2 = 1.0.']},
{n:'Lasso cuts',c:`import numpy as np
from sklearn.linear_model import Lasso
X = np.array([[1, 1], [1, -1], [-1, 1], [-1, -1]])
y = 3 * X[:, 0] + 0.5 * X[:, 1]
print(Lasso(alpha=1.0).fit(X, y).coef_.tolist())`,o:[['[2.0, 0.0]',1,'Each weight loses 1, and the small one ends at 0.'],['[3.0, 0.5]',0,'That is without a penalty.'],['[1.5, 0.25]',0,'That would be Ridge, which divides.'],['[2.0, -0.5]',0,'Lasso stops at 0. It does not change the sign.']],s:['The two columns are not related and have the mean square 1.','Then Lasso takes alpha off each weight: 3 - 1 = 2.','0.5 is smaller than 1, so this weight becomes 0.']},
{n:'Coefficients',c:`from sklearn.datasets import load_diabetes
from sklearn.linear_model import Ridge
X, y = load_diabetes(return_X_y=True)
a, b = Ridge(alpha=0.1).fit(X, y), Ridge(alpha=100).fit(X, y)
print(X.shape[1], a.coef_.shape, abs(a.coef_).sum() > abs(b.coef_).sum())`,o:[['10 (10,) True',1,'A larger alpha gives smaller weights.'],['10 (10,) False',0,'A larger alpha punishes more, so the weights shrink.'],['10 (11,) True',0,'The constant is kept in intercept_, not in coef_.'],['10 (1, 10) True',0,'With one target, coef_ has one dimension.']],s:['10 features give 10 weights. The constant is stored separately.','alpha = 100 punishes a thousand times more than 0.1.','So the weights of b are smaller in total: True.']},
]);
