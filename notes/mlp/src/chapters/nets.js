/* gini of a cut */
(()=>{
  let a=8,b=3;const m=say(),W=620,pic=svg(W,150,'Rows on both sides of the cut'),g=(p,q)=>p+q?1-(p/(p+q))**2-(q/(p+q))**2:0;
  function draw(){pic.replaceChildren();[[20,a,b,'left'],[330,10-a,10-b,'right']].forEach(([x,p,q,t])=>{pic.append(S('text',{x,y:18,class:'lab strong'},`${t}: Gini ${g(p,q).toFixed(3)}`));for(let i=0;i<p+q;i++)pic.append(S('circle',{cx:x+12+(i%10)*26,cy:46+Math.floor(i/10)*28,r:9,class:i<p?'f-b':'f-o'}))});
    const n=a+b,w=(n*g(a,b)+(20-n)*g(10-a,10-b))/20;m.textContent=n===0||n===20?'All rows are on one side. This is no cut, and the impurity stays 0.5.':`Weighted impurity ${w.toFixed(3)}, before the cut 0.500. The gain is ${(.5-w).toFixed(3)}. `+(w<.001?'Both sides are pure: a perfect cut.':Math.abs(a-b)<1?'Both sides have the same mixture as before, so nothing is gained.':'')}
  body('d-gini').append(pic,slider('Blue to the left',0,10,1,a,v=>v,v=>{a=v;draw()}),slider('Orange to the left',0,10,1,b,v=>v,v=>{b=v;draw()}),m);draw();
})();
/* count weights */
(()=>{
  let i=10,h1=20,h2=0,o=3;const m=say(),b=el('tbody');
  function draw(){const L=[i,h1,...(h2?[h2]:[]),o===2?1:o],R=L.slice(1).map((n,k)=>[`${L[k]} → ${n}`,`(${L[k]} + 1) × ${n}`,(L[k]+1)*n]),t=R.reduce((s,r)=>s+r[2],0);b.replaceChildren(...R.map(r=>el('tr',{},...r.map(x=>el('td',{text:x})))));m.textContent=`${t} numbers in total, n_layers_ = ${L.length}. `+(o===2?'Two classes need only one output neuron.':'One output neuron for each class.')}
  body('d-param').append(slider('Features',1,100,1,i,v=>v,v=>{i=v;draw()}),slider('Hidden layer 1',1,100,1,h1,v=>v,v=>{h1=v;draw()}),slider('Hidden layer 2',0,100,1,h2,v=>v?v:'none',v=>{h2=v;draw()}),slider('Classes',2,10,1,o,v=>v,v=>{o=v;draw()}),el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['layer','calculation','numbers'].map(t=>el('th',{text:t})))),b)),m);draw();
})();
trace('d-x1',[
{n:'Impurity',c:`from sklearn.tree import DecisionTreeClassifier
X, y = [[1], [2], [3], [4], [5]], [0, 0, 0, 1, 1]
t = DecisionTreeClassifier().fit(X, y)
print(t.tree_.impurity.round(2).tolist(), t.get_depth())`,o:[['[0.48, 0.0, 0.0] 1',1,'One cut makes both sides pure.'],['[0.5, 0.0, 0.0] 1',0,'0.5 would need equal parts. Here it is 3 to 2.'],['[0.52, 0.0, 0.0] 1',0,'That is the sum of the squares. Subtract it from 1.'],['[0.48, 0.0, 0.0] 3',0,'After one cut nothing is left to do.']],s:['Root: 3/5 and 2/5. 1 - 0.36 - 0.16 = 0.48.','The cut at 3.5 separates the classes: two leaves with 0.','Depth 1.']},
{n:'Soft and hard',c:`import numpy as np
P = np.array([[0.9, 0.1], [0.4, 0.6], [0.45, 0.55]])
hard = np.bincount(P.argmax(axis=1)).argmax()
soft = P.mean(axis=0).argmax()
print(hard, soft)`,o:[['1 0',1,'Two models name class 1, but the first one is very sure of 0.'],['0 0',0,'Two of three models name class 1.'],['1 1',0,'The mean for class 0 is 0.58.'],['0 1',0,'It is the other way round.']],s:['Classes named: 0, 1, 1. Hard voting: 1.','Means: class 0 has (0.9 + 0.4 + 0.45)/3 = 0.58, class 1 has 0.42.','Soft voting: 0.']},
{n:'Layers',c:`from sklearn.datasets import load_iris, load_breast_cancer
from sklearn.neural_network import MLPClassifier
import warnings; warnings.filterwarnings('ignore')
a = MLPClassifier((5,), max_iter=5).fit(*load_iris(return_X_y=True))
b = MLPClassifier((10, 5), max_iter=5).fit(*load_breast_cancer(return_X_y=True))
print(a.n_layers_, a.n_outputs_, b.n_layers_, b.n_outputs_)`,o:[['3 3 4 1',1,'Input and output count, and two classes need one output.'],['1 3 2 2',0,'n_layers_ counts all layers, not only the hidden ones.'],['3 3 4 2',0,'For two classes there is one output neuron.'],['2 3 3 1',0,'The input layer counts too.']],s:['a: input, one hidden layer, output. 3 layers, 3 classes.','b: input, two hidden layers, output. 4 layers.','Two classes: one output neuron with the S-curve.']},
{n:'Shapes of weights',c:`import numpy as np
from sklearn.neural_network import MLPRegressor
import warnings; warnings.filterwarnings('ignore')
X, y = np.random.default_rng(0).normal(size=(30, 8)), np.arange(30.0)
m = MLPRegressor(hidden_layer_sizes=(6, 4), max_iter=3).fit(X, y)
print([w.shape for w in m.coefs_], [len(b) for b in m.intercepts_])`,o:[['[(8, 6), (6, 4), (4, 1)] [6, 4, 1]',1,'In times out, and one constant for each neuron.'],['[(8, 6), (6, 4)] [6, 4]',0,'The output layer has weights too.'],['[(9, 6), (7, 4), (5, 1)] [6, 4, 1]',0,'The constants are stored separately.'],['[(6, 8), (4, 6), (1, 4)] [6, 4, 1]',0,'scikit-learn writes (in, out).']],s:['8 inputs to 6 neurons: (8, 6).','6 to 4: (6, 4). 4 to one output: (4, 1).','Constants: 6, 4 and 1.']},
{n:'Shares in a leaf',c:`from sklearn.tree import DecisionTreeClassifier
X, y = [[1], [2], [3], [4], [5], [6]], [0, 0, 1, 1, 1, 1]
t = DecisionTreeClassifier(min_samples_leaf=3).fit(X, y)
print(t.predict_proba([[1]]).round(2).tolist(), t.predict([[1]]))`,o:[['[[0.67, 0.33]] [0]',1,'The left leaf holds 0, 0 and 1.'],['[[1.0, 0.0]] [0]',0,'With at least 3 rows in a leaf, row 3 must go to the left.'],['[[0.33, 0.67]] [1]',0,'That is the share in the whole table.'],['[[0.5, 0.5]] [0]',0,'The leaf holds three rows.']],s:['Six rows, each leaf needs three: the only cut is 3 and 3.','Left: classes 0, 0, 1.','Shares 2/3 and 1/3, so class 0.']},
]);
