/* perceptron */
(()=>{
  const P=[[2,3,1],[-2,-1,-1],[1,-2,-1],[-1,3,1],[3,0,1],[-3,1,-1],[1,1,1],[0,-3,-1]];let w,i,mi,seenRows;const W=420,pic=svg(W,320,'Points of two classes and the border'),m=say(),X=v=>210+v*48,Y=v=>160-v*42;
  function reset(){w=[0,0,0];i=0;mi=0;seenRows=0;draw('The weights are all 0, so there is no border yet.')}
  function next(){const[a,b,y]=P[i],z=w[0]+w[1]*a+w[2]*b,ok=z*y>0;let t;if(ok)t=`Point (${a}, ${b}) has the score ${neg(z,0)} and belongs to ${y>0?'blue':'orange'}: right. Nothing changes.`;else{w=[w[0]+y,w[1]+y*a,w[2]+y*b];mi++;t=`Point (${a}, ${b}) has the score ${neg(z,0)} but belongs to ${y>0?'blue (above 0)':'orange (below 0)'}: wrong. The point is ${y>0?'added to':'subtracted from'} the weights.`}
    const last=i;i=(i+1)%8;seenRows++;draw(t,last)}
  function draw(t,k){pic.replaceChildren(S('path',{d:`M10 160H410M210 10V310`,class:'axis'}));if(w[1]||w[2]){const n=Math.hypot(w[1],w[2]),c=-w[0]/(n*n),px=w[1]*c,py=w[2]*c,dx=-w[2]/n,dy=w[1]/n;pic.append(S('path',{d:`M${X(px+9*dx)} ${Y(py+9*dy)}L${X(px-9*dx)} ${Y(py-9*dy)}`,class:'c-truth'}))}
    P.forEach((p,j)=>{pic.append(S('circle',{cx:X(p[0]),cy:Y(p[1]),r:j===k?11:7,class:p[2]>0?'f-b':'f-o'}))});const bad=P.filter(p=>(w[0]+w[1]*p[0]+w[2]*p[1])*p[2]<=0).length;
    m.textContent=`${t} Weights: constant ${neg(w[0],0)}, then ${neg(w[1],0)} and ${neg(w[2],0)}. ${mi} mistake${mi===1?'':'s'} so far, ${bad} of 8 points are on the wrong side.`+(bad===0?' A border is found.':'')}
  body('d-perc').append(pic,m,row(btn('Next row',next),btn('Start again',reset,'btn quiet')));reset();
})();
/* the limit */
(()=>{
  const P=[[-3.2,0],[-1.8,0],[-1.1,1],[-.4,0],[.5,1],[.9,0],[1.9,1],[3.1,1]];let c=.5;const W=620,pic=svg(W,250,'The S-curve with eight patients and a limit'),m=say(),X=v=>310+v*74,Y=p=>220-p*195,g=z=>1/(1+Math.exp(-z));
  function draw(){let d='';for(let z=-4;z<=4;z+=.1)d+=(d?'L':'M')+X(z).toFixed(1)+' '+Y(g(z)).toFixed(1);pic.replaceChildren(S('path',{d:`M14 ${Y(0)}H606`,class:'axis'}),S('path',{d,class:'ln'}),S('path',{d:`M14 ${Y(c)}H606`,class:'c-truth'}),S('text',{x:16,y:Y(c)-6,class:'lab'},'limit '+c.toFixed(2)));P.forEach(([z,y])=>pic.append(S('circle',{cx:X(z),cy:Y(g(z)),r:8,class:y?'f-o':'f-b'})));
    const miss=P.filter(p=>p[1]&&g(p[0])<=c).length,fa=P.filter(p=>!p[1]&&g(p[0])>c).length;m.textContent=`Orange is ill, blue is healthy. Limit ${c.toFixed(2)}: ${miss} ill ${miss===1?'person is':'people are'} missed, ${fa} healthy ${fa===1?'person gets':'people get'} a false alarm. The model is the same, only the limit moved.`}
  body('d-sig').append(pic,slider('Limit',.05,.95,.05,c,v=>v.toFixed(2),v=>{c=v;draw()}),m);draw();
})();
trace('d-i1',[
{n:'Shapes',c:`from sklearn.datasets import load_iris, load_breast_cancer
from sklearn.linear_model import Perceptron
a = Perceptron().fit(*load_iris(return_X_y=True))
b = Perceptron().fit(*load_breast_cancer(return_X_y=True))
print(a.coef_.shape, b.coef_.shape)`,o:[['(3, 4) (1, 30)',1,'One row for each of three classes, but only one row for two classes.'],['(3, 4) (2, 30)',0,'Two classes need only one border.'],['(4, 3) (30, 1)',0,'Classes are the rows, features the columns.'],['(4,) (30,)',0,'Classifiers keep two dimensions.']],s:['iris: 3 classes, 4 features. (3, 4).','breast cancer: 2 classes, 30 features. One border is enough: (1, 30).']},
{n:'A score by hand',c:`import numpy as np
w, b = np.array([2.0, -1.0]), -1.0
X = np.array([[1, 1], [2, 1], [0, -1]])
z = X @ w + b
print(z.tolist(), (z > 0).astype(int).tolist())`,o:[['[0.0, 2.0, 0.0] [0, 1, 0]',1,'A score of exactly 0 is not above 0.'],['[0.0, 2.0, 0.0] [1, 1, 1]',0,'The rule is greater than 0.'],['[1.0, 3.0, 1.0] [1, 1, 1]',0,'Do not forget the constant -1.'],['[0.0, 2.0, -2.0] [0, 1, 0]',0,'For the last row: -1 × -1 = +1, minus 1 is 0.']],s:['(1, 1): 2 - 1 - 1 = 0.','(2, 1): 4 - 1 - 1 = 2.','(0, -1): 0 + 1 - 1 = 0.','Only 2 is above 0.']},
{n:'Probability',c:`import numpy as np
z = np.array([0, np.log(3), -np.log(4)])
print((1 / (1 + np.exp(-z))).round(2).tolist())`,o:[['[0.5, 0.75, 0.2]',1,'Odds of 3 to 1 are 0.75, odds of 1 to 4 are 0.2.'],['[0.5, 0.25, 0.8]',0,'A positive score gives more than 0.5.'],['[0.0, 0.75, 0.2]',0,'A score of 0 gives one half.'],['[0.5, 3.0, 0.25]',0,'Those are the odds. A probability lies between 0 and 1.']],s:['z = 0: 1/(1 + 1) = 0.5.','z = ln 3: 1/(1 + 1/3) = 0.75.','z = -ln 4: 1/(1 + 4) = 0.2.']},
{n:'Missing method',c:`from sklearn.linear_model import SGDClassifier
a = SGDClassifier(loss='hinge')
b = SGDClassifier(loss='log_loss')
print(hasattr(a, 'predict_proba'), hasattr(b, 'predict_proba'))`,o:[['False True',1,'Only the logistic loss gives probabilities here.'],['True True',0,'The hinge loss only gives a side and a distance.'],['False False',0,'log_loss is logistic regression and has them.'],['True False',0,'It is the other way round.']],s:['hinge is a linear support vector machine: scores, no probabilities.','log_loss is logistic regression.']},
{n:'C and weights',c:`import numpy as np
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
X, y = load_iris(return_X_y=True)
X, y = X[:100], y[:100]
a = LogisticRegression(C=0.1).fit(X, y)
b = LogisticRegression(C=100, max_iter=1000).fit(X, y)
print(np.abs(a.coef_).sum() < np.abs(b.coef_).sum())`,o:[['True',1,'A small C is a strong penalty.'],['False',0,'C is the inverse of the penalty.']],s:['C = 0.1 punishes large weights strongly, so they stay small.','C = 100 hardly punishes them.','So the first sum is smaller: True.']},
]);
