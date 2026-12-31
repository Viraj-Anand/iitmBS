/* count the columns */
(()=>{
  let num='std',cat='ohe',rem='drop',f1=3,f2=5;const m=say(),p=el('pre');
  function draw(){const a={std:3,poly:9,skip:0}[num],b={ohe:f1+f2,drop:f1+f2-2,ord:2,skip:0}[cat],rest=rem==='passthrough'?(num==='skip'?3:0)+(cat==='skip'?2:0):0,L=[];
    if(num!=='skip')L.push(`    ('num', ${num==='std'?'StandardScaler()':'PolynomialFeatures(2, include_bias=False)'}, ['a', 'b', 'c']),`);if(cat!=='skip')L.push(`    ('cat', ${{ohe:'OneHotEncoder()',drop:"OneHotEncoder(drop='first')",ord:'OrdinalEncoder()'}[cat]}, ['city', 'kind']),`);
    p.replaceChildren(el('code',{text:`ColumnTransformer([\n${L.join('\n')}\n], remainder='${rem}')`}));
    m.textContent=`${a+b+rest} columns: ${a} from the numbers, ${b} from the texts${rest?`, ${rest} passed through at the end`:''}. `+(rem==='drop'&&(num==='skip'||cat==='skip')?'The columns that nobody mentions are dropped without a message.':num==='poly'?'Three features give 3 values, 3 squares and 3 products.':rest&&cat==='skip'?'The texts are still texts, so a model would stop with an error.':'')}
  const lab=t=>el('p',{class:'lab',text:t});
  body('d-cols').append(lab('Numbers'),row(choice('Numbers',[['scale','std'],['polynomial, degree 2','poly'],['not mentioned','skip']],num,v=>{num=v;draw()})),lab('Texts'),row(choice('Texts',[['one-hot','ohe'],['one-hot, drop','drop'],['ordinal','ord'],['not mentioned','skip']],cat,v=>{cat=v;draw()})),lab('Remainder'),row(choice('Remainder',[['drop','drop'],['passthrough','passthrough']],rem,v=>{rem=v;draw()})),slider('Cities',2,12,1,f1,v=>v,v=>{f1=v;draw()}),slider('Kinds',2,12,1,f2,v=>v,v=>{f2=v;draw()}),p,m);draw();
})();
/* class weights */
(()=>{
  let q=100;const n=1000,m=say(),W=620,pic=svg(W,150,'Rows and total weight of two classes');
  function draw(){const w1=n/(2*q),w0=n/(2*(n-q)),bar=(y,t,a)=>{const x=150,L=W-x-10;pic.append(S('text',{x:4,y:y+24,class:'lab strong'},t),S('rect',{x,y,width:L*(1-a),height:36,class:'f-b'}),S('rect',{x:x+L*(1-a),y,width:Math.max(2,L*a),height:36,class:'f-o'}))};pic.replaceChildren();bar(12,'number of rows',q/n);bar(72,'total weight',.5);pic.append(S('text',{x:150,y:138,class:'lab'},'blue: frequent class, orange: rare class'));
    m.textContent=`${q} of 1000 rows are rare. One of them has the weight ${w1.toFixed(2)}, a frequent row ${w0.toFixed(3)}. One mistake on a rare row costs as much as ${(w1/w0).toFixed(1)} mistakes on frequent ones.`}
  body('d-weight').append(pic,slider('Rare rows',10,500,10,q,v=>v,v=>{q=v;draw()}),m);draw();
})();
trace('d-t1',[
{n:'Two stages',c:`import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import MinMaxScaler
x = np.array([[0.0], [np.nan], [10.0], [2.0]])
p = make_pipeline(SimpleImputer(strategy='median'), MinMaxScaler())
print(p.fit_transform(x).ravel().tolist())`,
o:[['[0.0, 0.2, 1.0, 0.2]',1,'The median of 0, 10 and 2 is 2.'],['[0.0, 0.4, 1.0, 0.2]',0,'That is the mean, 4. The strategy is median.'],['[0.0, nan, 1.0, 0.2]',0,'The first step fills the gap.'],['[0.0, 2.0, 10.0, 2.0]',0,'The second step still scales.']],
s:['Known values sorted: 0, 2, 10. The median is 2.','The column is now 0, 2, 10, 2.','Minimum 0, maximum 10: 0, 0.2, 1, 0.2.']},
{n:'Order of columns',c:`import numpy as np
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import MaxAbsScaler, OrdinalEncoder
X = np.array([[-5, 'b'], [2, 'a'], [10, 'b']], dtype=object)
ct = ColumnTransformer([('c', OrdinalEncoder(), [1]), ('n', MaxAbsScaler(), [0])])
print(ct.fit_transform(X)[0].tolist())`,
o:[['[1.0, -0.5]',1,'The encoder stands first in the list, so its column comes first.'],['[-0.5, 1.0]',0,'The order of the list counts, not the order in the table.'],['[0.0, -0.5]',0,'a becomes 0 and b becomes 1.'],['[1.0, 0.0]',0,'MaxAbsScaler divides by 10. It does not subtract the minimum.']],
s:['Sorted categories: a is 0, b is 1. The first row has b: 1.0.','Largest absolute value of the numbers: 10. -5/10 = -0.5.','The encoder is listed first, so 1.0 comes first.']},
{n:'Remainder',c:`import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
df = pd.DataFrame({'a': [1, 2, 3], 'b': [4, 5, 6], 'c': ['x', 'y', 'x']})
one = ColumnTransformer([('o', OneHotEncoder(), ['c'])])
two = ColumnTransformer([('o', OneHotEncoder(), ['c'])], remainder='passthrough')
print(one.fit_transform(df).shape[1], two.fit_transform(df).shape[1])`,
o:[['2 4',1,'By default, a and b are dropped.'],['4 4',0,"The default of remainder is 'drop'."],['1 3',0,'The text column has two values, so two columns.'],['2 5',0,'The original column c is replaced, not kept.']],
s:['c has the values x and y: 2 columns.','First transformer: a and b are not mentioned and disappear. 2 columns.','Second one: a and b are added at the end. 4 columns.']},
{n:'Names',c:`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
p = make_pipeline(StandardScaler(), SVC(C=2))
p.set_params(svc__C=5)
print(list(p.named_steps), p[-1].C)`,
o:[["['standardscaler', 'svc'] 5",1,'The names are the class names in small letters.'],["['standardscaler', 'svc'] 2",0,'set_params changed C.'],["['scaler', 'svc'] 5",0,'make_pipeline uses the full class name.'],["['StandardScaler', 'SVC'] 5",0,'The names are in small letters.']],
s:['<code>make_pipeline</code> names the steps standardscaler and svc.','<code>svc__C</code> means: the setting C of the step svc.','<code>p[-1]</code> is the last step. Its C is now 5.']},
{n:'FeatureUnion',c:`import numpy as np
from sklearn.pipeline import FeatureUnion
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
X = np.random.default_rng(0).normal(size=(20, 4))
u = FeatureUnion([('s', StandardScaler()), ('p', PCA(n_components=2))])
print(u.fit_transform(X).shape)`,
o:[['(20, 6)',1,'Both parts see all four columns.'],['(20, 2)',0,'That would be a pipeline: first scale, then PCA.'],['(20, 4)',0,'The two results are put side by side.'],['(40, 4)',0,'They are put side by side, not on top of each other.']],
s:['The scaler gives 4 columns.','PCA gives 2 columns, also from all four.','Side by side: 4 + 2 = 6.']},
{n:'Balanced',c:`import numpy as np
from sklearn.utils.class_weight import compute_class_weight
y = np.array([0] * 80 + [1] * 20)
w = compute_class_weight('balanced', classes=np.array([0, 1]), y=y)
print(w.tolist())`,
o:[['[0.625, 2.5]',1,'100 / (2 × 80) and 100 / (2 × 20).'],['[0.8, 0.2]',0,'Those are the shares. The rare class gets more weight.'],['[1.25, 5.0]',0,'Divide by the number of classes as well.'],['[2.5, 0.625]',0,'The rare class is 1, so the larger weight stands second.']],
s:['n = 100, K = 2.','Class 0: 100 / 160 = 0.625.','Class 1: 100 / 40 = 2.5. Check: 80 × 0.625 = 20 × 2.5 = 50.']},
]);
