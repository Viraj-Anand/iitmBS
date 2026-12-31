/* smoothing */
(()=>{
  let a=0;const m=say(),b=el('tbody'),V=5;
  function draw(){const s=(6+a)/(40+a*V),h=(0+a)/(60+a*V),s2=(1+a)/(40+a*V),h2=(24+a)/(60+a*V),p=.3*s*s2,q=.7*h*h2;b.replaceChildren(...[['share of the class','0.30','0.70'],['"refund": 6 of 40, 0 of 60',s.toFixed(4),h.toFixed(4)],['"meeting": 1 of 40, 24 of 60',s2.toFixed(4),h2.toFixed(4)],['product',p.toExponential(1),q.toExponential(1)]].map(r=>el('tr',{},...r.map(t=>el('td',{text:t})))));
    m.textContent=a===0?'Without smoothing one zero wipes out the whole column, although "meeting" speaks clearly for a normal mail.':`P(spam) = ${(100*p/(p+q)).toFixed(0)}%. `+(a<2?'The unknown word speaks for spam, but it can no longer decide alone.':'A large alpha makes all words similar, so the evidence counts less.')}
  body('d-smooth').append(el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['','spam','normal'].map(t=>el('th',{text:t})))),b)),slider('alpha',0,10,.1,a,v=>v.toFixed(1),v=>{a=v;draw()}),m,el('p',{class:'hint',text:'Word counts: spam has 40 words, normal mails have 60, the vocabulary has 5 words.'}));draw();
})();
/* reach of a point */
(()=>{
  let g=.3;const W=620,pic=svg(W,220,'Similarity to the middle point by distance'),m=say(),X=v=>310+v*72,Y=k=>190-k*165,P=[-3.5,-2,-1,1.4,2.5,4];
  function draw(){let d='';for(let x=-4.2;x<=4.2;x+=.05)d+=(d?'L':'M')+X(x).toFixed(1)+' '+Y(Math.exp(-g*x*x)).toFixed(1);pic.replaceChildren(S('path',{d:`M8 190H612`,class:'axis'}),S('path',{d,class:'c-b'}),S('circle',{cx:X(0),cy:190,r:8,class:'f-b'}));P.forEach(p=>{const k=Math.exp(-g*p*p);pic.append(S('path',{d:`M${X(p)} 190V${Y(k)}`,class:'c-o'}),S('circle',{cx:X(p),cy:190,r:6,class:'f-o'}),S('text',{x:X(p),y:213,class:'tick','text-anchor':'middle'},k.toFixed(2)))});
    m.textContent=`gamma = ${g}. At distance 1 the similarity is ${Math.exp(-g).toFixed(3)}, at distance 2 it is ${Math.exp(-4*g).toFixed(3)}. `+(g>=3?'The point influences only itself. A model with such a gamma learns single points by heart.':g<=.1?'All points look alike. The border becomes almost straight.':'Near points count, far ones do not.')}
  body('d-gamma').append(pic,slider('gamma',.05,5,.05,g,v=>v.toFixed(2),v=>{g=v;draw()}),m);draw();
})();
trace('d-b1',[
{n:'A tie',c:`from sklearn.neighbors import KNeighborsClassifier
X, y = [[0], [1], [3], [4]], [1, 1, 0, 0]
m = KNeighborsClassifier(n_neighbors=4).fit(X, y)
print(m.predict([[0]]), m.predict_proba([[0]]))`,o:[['[0] [[0.5 0.5]]',1,'In a tie the first class in sorted order wins.'],['[1] [[0.5 0.5]]',0,'Plain votes do not look at who is nearer.'],['[1] [[0.  1. ]]',0,'All four rows vote.'],['[0] [[1. 0.]]',0,'Two rows vote for each class.']],s:['With k = 4 all rows vote: two for 0, two for 1.','A tie. Class 0 comes first in the order and wins, although both nearest rows have class 1.',"<code>weights='distance'</code> or an odd k would avoid this."]},
{n:'Smoothing',c:`import numpy as np
from sklearn.naive_bayes import MultinomialNB
X = np.array([[3, 0, 1], [0, 2, 2]])
m = MultinomialNB(alpha=1).fit(X, [0, 1])
print(np.exp(m.feature_log_prob_).round(2).tolist())`,o:[['[[0.57, 0.14, 0.29], [0.14, 0.43, 0.43]]',1,'(3 + 1)/(4 + 3) and so on.'],['[[0.75, 0.0, 0.25], [0.0, 0.5, 0.5]]',0,'That is without smoothing.'],['[[0.67, 0.17, 0.33], [0.17, 0.5, 0.5]]',0,'Below the line, alpha is added once for each of the 3 words.'],['[[1.0, 0.25, 0.5], [0.25, 0.75, 0.75]]',0,'Each row has to add up to 1.']],s:['Class 0 has 4 words. Below the line: 4 + 1 × 3 = 7.','(3 + 1)/7 = 0.57, (0 + 1)/7 = 0.14, (1 + 1)/7 = 0.29.','Class 1: 1/7, 3/7, 3/7.']},
{n:'Support vectors',c:`from sklearn.svm import SVC
X, y = [[0], [1], [4], [6]], [0, 0, 1, 1]
m = SVC(kernel='linear', C=1000).fit(X, y)
print(m.support_vectors_.tolist(), round(-m.intercept_[0] / m.coef_[0, 0], 2))`,o:[['[[1.0], [4.0]] 2.5',1,'The two points next to the gap carry the border.'],['[[0.0], [6.0]] 3.0',0,'The outer points do not touch the street.'],['[[0.0], [1.0], [4.0], [6.0]] 2.75',0,'Only the points at the edge count.'],['[[1.0], [4.0]] 2.75',0,'The border lies in the middle of 1 and 4, not at the mean of all.']],s:['The classes are separated by the gap between 1 and 4.','These two points touch the street.','The border lies in the middle: 2.5.']},
{n:'RBF',c:`import numpy as np
from sklearn.metrics.pairwise import rbf_kernel
print(rbf_kernel([[0, 0]], [[0, 0], [1, 1]], gamma=0.5).round(2))`,o:[['[[1.   0.37]]',1,'The squared distance is 2, times 0.5 is 1.'],['[[1.   0.61]]',0,'The squared distance of (0, 0) and (1, 1) is 2, not 1.'],['[[0.   0.37]]',0,'A point has the similarity 1 with itself.'],['[[1.   0.49]]',0,'Use the squared distance, not the distance.']],s:['To itself: distance 0, e to the 0 is 1.','To (1, 1): squared distance 1 + 1 = 2.','e to the -0.5 × 2 = e to the -1 = 0.37.']},
{n:'Gaussian',c:`from sklearn.naive_bayes import GaussianNB
X, y = [[1], [3], [10], [14]], ['s', 's', 'l', 'l']
m = GaussianNB().fit(X, y)
print(m.classes_.tolist(), m.theta_.ravel().tolist(), m.predict([[4]]))`,o:[["['l', 's'] [12.0, 2.0] ['s']",1,'Classes are sorted, and theta_ holds the means.'],["['s', 'l'] [2.0, 12.0] ['s']",0,'Classes are kept in sorted order.'],["['l', 's'] [12.0, 2.0] ['l']",0,'4 is much nearer to 2 than to 12.'],["['l', 's'] [7.0, 7.0] ['s']",0,'There is one mean for each class.']],s:['Sorted classes: l, s.','Means: l has 12, s has 2.','4 lies near 2, so s.']},
]);
