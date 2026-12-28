/* folds */
(()=>{
  let k='kf',n=3;const c=[0,0,0,0,0,0,0,0,1,1,1,1],W=620,m=say(),pic=svg(W,250,'Rows and folds');
  const F=()=>{const I=[...c.keys()];if(k==='loo')return I.map(i=>[i]);if(k==='kf'){const o=[];let s=0;for(let f=0;f<n;f++){const z=Math.floor(12/n)+(f<12%n?1:0);o.push(I.slice(s,s+z));s+=z}return o}
    if(k==='sh'){const p=[7,2,10,0,5,11,3,8,1,9,4,6],o=[];let s=0;for(let f=0;f<n;f++){const z=Math.floor(12/n)+(f<12%n?1:0);o.push(p.slice(s,s+z));s+=z}return o}
    if(k==='st'){const o=Array.from({length:n},()=>[]);[0,1].forEach(q=>{const J=I.filter(i=>c[i]===q);let s=0;for(let f=0;f<n;f++){const z=Math.floor(J.length/n)+(f<J.length%n?1:0);o[f].push(...J.slice(s,s+z));s+=z}});return o}
    const z=Math.floor(12/(n+1)),s=12-n*z;return Array.from({length:n},(_,f)=>I.slice(s+f*z,s+(f+1)*z))};
  function draw(){const o=F(),h=Math.min(44,210/o.length);pic.replaceChildren();o.forEach((te,f)=>{const y=10+f*h;for(let i=0;i<12;i++){const t=te.includes(i),use=k!=='ts'||i<te[0]||t;pic.append(S('rect',{x:70+i*45,y,width:40,height:h-6,rx:4,class:t?(c[i]?'f-o':'f-b'):'f-m',opacity:t?1:use?.35:.08}))}pic.append(S('text',{x:4,y:y+h/2+2,class:'lab'},o.length>8?'':`fold ${f+1}`))});
    const one=o.filter(t=>new Set(t.map(i=>c[i])).size===1).length;m.textContent=`${o.length} models are trained. Coloured rows are the test rows. `+(k==='loo'?'Each one tests a single row. That is slow for large tables.':k==='ts'?'The faint rows on the right are the future and stay unused.':one?`${one} of the folds test only one class, because the table is sorted. Shuffle or stratify.`:'Both classes appear in every fold.')}
  body('d-fold').append(row(choice('Splitter',[['KFold','kf'],['KFold, shuffled','sh'],['Stratified','st'],['LeaveOneOut','loo'],['TimeSeries','ts']],k,v=>{k=v;draw()})),pic,slider('Folds',2,4,1,n,v=>v,v=>{n=v;draw()}),m);draw();
})();
trace('d-v1',[
{n:'Sizes',c:`import numpy as np
from sklearn.model_selection import train_test_split
X = np.zeros((25, 3))
a, b = train_test_split(X, test_size=0.3, random_state=0)
print(len(a), len(b))`,o:[['17 8',1,'The test part is rounded up.'],['18 7',0,'7.5 is rounded up for the test part.'],['8 17',0,'The training part comes first.'],['17 7',0,'No row is lost.']],s:['30 per cent of 25 is 7.5.','The test part is rounded up to 8.','The rest, 17 rows, is for training.']},
{n:'Leave one out',c:`import numpy as np
from sklearn.model_selection import LeaveOneOut, cross_val_score
from sklearn.dummy import DummyClassifier
X, y = np.zeros((6, 1)), np.array([0, 0, 0, 0, 1, 1])
s = cross_val_score(DummyClassifier(strategy='most_frequent'), X, y, cv=LeaveOneOut())
print(len(s), round(float(s.mean()), 2))`,o:[['6 0.67',1,'One model for each row, and four of six are right.'],['5 0.67',0,'There is one model for each of the 6 rows.'],['6 1.0',0,'The two rows of class 1 are always wrong.'],['6 0.33',0,'Class 0 is predicted, and it is right four times.']],s:['Six rows give six models, each with one test row.','The most frequent class is always 0.','Right for the 4 rows of class 0: 4/6 = 0.67.']},
{n:'Random search',c:`from sklearn.datasets import load_iris
from sklearn.model_selection import RandomizedSearchCV
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
r = RandomizedSearchCV(DecisionTreeClassifier(), {'max_depth': [1, 2, 3, 4], 'min_samples_leaf': [1, 5, 10]},
                       n_iter=4, cv=3, random_state=0).fit(X, y)
print(len(r.cv_results_['params']), 4 * 3 + 1)`,o:[['4 13',1,'Four combinations, three folds, one final model.'],['12 37',0,'That is a grid search. Here only n_iter combinations are tried.'],['4 12',0,'The second number is simply 4 × 3 + 1.'],['7 13',0,'The lists are not added.']],s:['There are 4 × 3 = 12 combinations, but only <code>n_iter=4</code> are drawn.','Trainings: 4 × 3 = 12, and one more for the final model.']},
{n:'Dummy error',c:`import numpy as np
from sklearn.dummy import DummyRegressor
from sklearn.metrics import mean_squared_error
d = DummyRegressor().fit([[0], [0], [0]], [2, 4, 9])
print(mean_squared_error([5, 7], d.predict([[1], [2]])))`,o:[['2.0',1,'It always predicts the training mean, 5.'],['1.0',0,'The mean of the test values is not known to the model.'],['4.0',0,'Take the mean of 0 and 4.'],['0.0',0,'The second value is wrong by 2.']],s:['Mean of 2, 4 and 9: 5.','Errors: 0 and 2. Squares: 0 and 4.','Mean: 2.0.']},
{n:'Two grids',c:`from sklearn.model_selection import ParameterGrid
g = [{'kernel': ['linear'], 'C': [1, 10, 100]},
     {'kernel': ['rbf'], 'C': [1, 10], 'gamma': [0.1, 1, 10]}]
print(len(ParameterGrid(g)))`,o:[['9',1,'3 in the first grid, 6 in the second.'],['18',0,'The two grids are added.'],['36',0,'The two grids are separate.'],['6',0,'The first grid counts too.']],s:['First grid: 1 × 3 = 3.','Second grid: 1 × 2 × 3 = 6.','A list of grids is worked through one after the other: 9.']},
]);
