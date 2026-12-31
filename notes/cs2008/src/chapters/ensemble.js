/* mean of many trees */
(()=>{
  let n=1,c=.3;const s=10,W=620,pic=svg(W,220,'Error of the mean for a growing number of trees'),m=say(),X=v=>50+v*5.5,Y=v=>190-v*17,e=k=>s*Math.sqrt(c+(1-c)/k);
  function draw(){let d='';for(let k=1;k<=100;k++)d+=(d?'L':'M')+X(k)+' '+Y(e(k)).toFixed(1);pic.replaceChildren(S('path',{d:`M50 10V190H${W-10}`,class:'axis'}),S('path',{d:`M50 ${Y(s*Math.sqrt(c))}H${W-10}`,class:'c-truth'}),S('path',{d,class:'c-b'}),S('circle',{cx:X(n),cy:Y(e(n)),r:7,class:'f-o'}),S('text',{x:W-12,y:212,class:'lab','text-anchor':'end'},'trees'),S('text',{x:76,y:18,class:'lab'},'error'));[0,5,10].forEach(t=>pic.append(S('text',{x:42,y:Y(t)+5,class:'tick','text-anchor':'end'},t)));
    m.textContent=`${n} tree${n>1?'s':''}: error about ${e(n).toFixed(1)}. `+(c===0?'Independent trees: the error can fall towards 0.':c===1?'The trees are all the same. Averaging does nothing.':`It cannot fall below ${(s*Math.sqrt(c)).toFixed(1)}, because the trees share a part of their errors. A forest therefore makes its trees different.`)}
  body('d-avg').append(pic,slider('Trees',1,100,1,n,v=>v,v=>{n=v;draw()}),slider('Similarity',0,1,.1,c,v=>v.toFixed(1),v=>{c=v;draw()}),m);draw();
})();
/* gradient boosting with stumps */
(()=>{
  const x=[1,2,3,4,5,6,7,8],y=[2,3,2.5,6,7,6.5,3,2];let F,r,v=.5;const W=620,pic=svg(W,250,'Points and the prediction after some rounds'),m=say(),X=t=>10+t*67,Y=t=>230-t*27,mean=a=>a.reduce((p,q)=>p+q,0)/a.length;
  function reset(){F=x.map(()=>mean(y));r=0;draw()}
  function add(){const z=y.map((t,i)=>t-F[i]);let b=null;for(let c=1;c<8;c++){const L=mean(z.slice(0,c)),R=mean(z.slice(c)),e=z.reduce((s,t,i)=>s+(t-(i<c?L:R))**2,0);if(!b||e<b[0])b=[e,c,L,R]}F=F.map((f,i)=>f+v*(i<b[1]?b[2]:b[3]));r++;draw()}
  function draw(){let d='';F.forEach((f,i)=>d+=`M${X(x[i]-.5)} ${Y(f)}H${X(x[i]+.5)}`);pic.replaceChildren();y.forEach((t,i)=>pic.append(S('path',{d:`M${X(x[i])} ${Y(t)}V${Y(F[i])}`,class:'c-o'})));pic.append(S('path',{d,class:'c-b'}));y.forEach((t,i)=>pic.append(S('circle',{cx:X(x[i]),cy:Y(t),r:6,class:'f-b'})));
    const e=y.reduce((s,t,i)=>s+(t-F[i])**2,0)/8;m.textContent=`${r} tree${r===1?'':'s'}, mean squared error ${e.toFixed(2)}. `+(r===0?'The start is the mean of all values. The orange lines are the residuals.':r<4?'The new tree has one question and was trained on the orange lines.':e>.1?'The orange lines get shorter and shorter.':'Almost nothing is left. With noisy data the model would now learn the noise.')}
  body('d-gb').append(pic,m,slider('Learning rate',.1,1,.1,v,t=>t.toFixed(1),t=>{v=t;reset()}),row(btn('Add a tree',()=>add()),btn('Add ten',()=>{for(let i=0;i<10;i++)add()},'btn quiet'),btn('Start again',reset,'btn quiet')));reset();
})();
trace('d-m1',[
{n:'Weighted vote',c:`import numpy as np
from sklearn.ensemble import VotingRegressor
from sklearn.dummy import DummyRegressor
a = DummyRegressor(strategy='constant', constant=10)
b = DummyRegressor(strategy='constant', constant=20)
c = DummyRegressor(strategy='constant', constant=60)
v = VotingRegressor([('a', a), ('b', b), ('c', c)], weights=[3, 2, 1])
print(v.fit([[0], [1]], [1, 2]).predict([[5]]).round(2))`,o:[['[21.67]',1,'130 divided by the sum of the weights.'],['[30.]',0,'That is the mean without weights.'],['[43.33]',0,'Divide by 6, the sum of the weights.'],['[130.]',0,'Divide by the sum of the weights.']],s:['3 × 10 + 2 × 20 + 1 × 60 = 130.','Sum of the weights: 6.','130/6 = 21.67.']},
{n:'Number of trees',c:`from sklearn.datasets import load_iris
from sklearn.ensemble import GradientBoostingClassifier, RandomForestClassifier
X, y = load_iris(return_X_y=True)
r = RandomForestClassifier(n_estimators=20).fit(X, y)
g = GradientBoostingClassifier(n_estimators=20).fit(X, y)
print(len(r.estimators_), g.estimators_.size)`,o:[['20 60',1,'Boosting builds one tree for each class in every round.'],['20 20',0,'With three classes, boosting needs three trees in each round.'],['60 60',0,'A forest tree handles all classes at once.'],['60 20',0,'It is the other way round.']],s:['The forest has 20 trees, each for all three classes.','Boosting repairs numbers. For three classes it builds three trees in each round: 20 × 3 = 60.']},
{n:'One small tree',c:`from sklearn.ensemble import GradientBoostingRegressor
X, y = [[1], [2]], [0, 8]
g = GradientBoostingRegressor(n_estimators=1, learning_rate=0.25, max_depth=1)
print(g.fit(X, y).predict([[2]]))`,o:[['[5.]',1,'Mean 4, and a quarter of the missing 4.'],['[8.]',0,'The learning rate allows only a quarter of the step.'],['[4.]',0,'That is the start, before the first tree.'],['[2.]',0,'The step starts at the mean, not at 0.']],s:['Mean 4. Residuals -4 and 4.','The tree says 4 for the second row.','4 + 0.25 × 4 = 5.']},
{n:'Features for each cut',c:`from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
X, y = make_classification(n_features=16, random_state=0)
a = RandomForestClassifier(5).fit(X, y).estimators_[0].max_features_
b = RandomForestRegressor(5).fit(X, y).estimators_[0].max_features_
print(a, b)`,o:[['4 16',1,'The root for classes, all features for numbers.'],['4 4',0,'The regressor uses all features by default.'],['16 16',0,"The classifier uses max_features='sqrt'."],['16 4',0,'It is the other way round.']],s:["Classifier: <code>max_features='sqrt'</code>, the root of 16 is 4.",'Regressor: <code>max_features=1.0</code>, so all 16.']},
{n:'A bootstrap sample',c:`import numpy as np
n = 10000
d = np.random.default_rng(0).integers(0, n, n)
print(round(len(np.unique(d)) / n, 1))`,o:[['0.6',1,'About 63 per cent of the rows are in the sample.'],['1.0',0,'Some rows are drawn twice, so others are missing.'],['0.4',0,'That is the part that is missing.'],['0.5',0,'It is a little more than half.']],s:['A row is missed by one draw with the chance 1 - 1/n.','Missed by all n draws: about 1/e = 0.37.','So about 63 per cent are in, rounded 0.6.']},
]);
