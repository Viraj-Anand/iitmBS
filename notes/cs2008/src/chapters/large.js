/* how many models */
(()=>{
  let k=10,n=1000;const m=say(),b=el('tbody');
  function draw(){const p=k*(k-1)/2,f=x=>x>=1e9?(x/1e9).toFixed(1)+' billion':x>=1e6?(x/1e6).toFixed(1)+' million':Math.round(x).toLocaleString('en');b.replaceChildren(...[['one against the rest',k,k*n,k*(k*n)**2],['one against one',p,2*n,p*(2*n)**2]].map(r=>el('tr',{},...[r[0],r[1],r[2].toLocaleString('en'),f(r[3])].map(t=>el('td',{text:t})))));
    m.textContent=k===3?'With three classes both need three models.':`One against one trains ${p} models, but each sees only two classes. If the cost grows with the square of the rows, as for SVC, it is ${(k*(k*n)**2/(p*(2*n)**2)).toFixed(1)} times cheaper in total.`}
  body('d-ovo').append(slider('Classes',3,20,1,k,v=>v,v=>{k=v;draw()}),el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['way','models','rows in each','work (rows² × models)'].map(t=>el('th',{text:t})))),b)),m,el('p',{class:'hint',text:'1000 rows for each class.'}));draw();
})();
trace('d-w1',[
{n:'Estimators',c:`from sklearn.datasets import load_digits
from sklearn.multiclass import OneVsOneClassifier, OneVsRestClassifier
from sklearn.linear_model import RidgeClassifier
X, y = load_digits(n_class=6, return_X_y=True)
print(len(OneVsRestClassifier(RidgeClassifier()).fit(X, y).estimators_),
      len(OneVsOneClassifier(RidgeClassifier()).fit(X, y).estimators_))`,o:[['6 15',1,'6, and 6 × 5 / 2.'],['6 30',0,'Each pair needs one model, not two.'],['15 6',0,'It is the other way round.'],['6 36',0,'A class is not compared with itself.']],s:['One against the rest: one for each of the 6 classes.','One against one: 6 × 5 / 2 = 15.']},
{n:'Shape of scores',c:`from sklearn.datasets import load_digits
from sklearn.svm import SVC
X, y = load_digits(n_class=5, return_X_y=True)
a = SVC(decision_function_shape='ovo').fit(X, y).decision_function(X[:3])
b = SVC().fit(X, y).decision_function(X[:3])
print(a.shape, b.shape)`,o:[['(3, 10) (3, 5)',1,'One column for each pair, or for each class.'],['(3, 5) (3, 5)',0,'With ovo there is one column for each pair.'],['(10, 3) (5, 3)',0,'Rows come first.'],['(3, 10) (3, 10)',0,'By default the pairs are summed up to one column for each class.']],s:['5 classes make 5 × 4 / 2 = 10 pairs.','The default shape is ovr: one column for each class, 5.']},
{n:'Forgotten classes',c:`from sklearn.linear_model import SGDClassifier
m = SGDClassifier()
try:
    m.partial_fit([[1], [2]], [0, 1])
except ValueError as e:
    print(type(e).__name__)
m.partial_fit([[1], [2]], [0, 0], classes=[0, 1, 2])
print(m.coef_.shape)`,o:[['ValueError (3, 1)',1,'The first call needs all classes.'],['ValueError (1, 1)',0,'Three classes are announced, so there are three rows of weights.'],['(3, 1)',0,'The first call raises an error, which is printed.'],['ValueError (2, 1)',0,'classes has three entries.']],s:['Without <code>classes</code> the first <code>partial_fit</code> stops with a ValueError.','With three classes there are three rows of weights and one feature: (3, 1).']},
{n:'Hashing',c:`from sklearn.feature_extraction.text import HashingVectorizer
h = HashingVectorizer(n_features=16)
a = h.transform(['red green blue', 'yellow'])
print(a.shape, hasattr(h, 'vocabulary_'))`,o:[['(2, 16) False',1,'The number of columns is fixed beforehand.'],['(2, 4) False',0,'It does not count words. n_features decides.'],['(2, 16) True',0,'No word list is stored.'],['(2, 4) True',0,'That would be CountVectorizer.']],s:['No fit is needed. The columns are always n_features = 16.','Words are not stored, so there is no vocabulary_.']},
]);
