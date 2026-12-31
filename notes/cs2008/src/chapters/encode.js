/* five encoders */
(()=>{
  const v=['M','S','L','M','S'],F={onehot:['OneHotEncoder()',['L','M','S'],x=>['L','M','S'].map(c=>+(c===x)),'Three different values, three columns, in sorted order.'],drop:["OneHotEncoder(drop='first')",['M','S'],x=>['M','S'].map(c=>+(c===x)),'The column of L is dropped. A row with only zeros now means L.'],ord:['OrdinalEncoder()',['size'],x=>[['L','M','S'].indexOf(x)],'One column. But the alphabet put L first, so S counts as the largest.'],ordc:["OrdinalEncoder(categories=[['S', 'M', 'L']])",['size'],x=>[['S','M','L'].indexOf(x)],'One column, and the numbers follow the real sizes.'],kbin:['pd.get_dummies(df)',['size_L','size_M','size_S'],x=>['L','M','S'].map(c=>c===x?'True':'False'),'Like one-hot, but pandas does not remember the columns. New data may give a different table.']};
  let k='onehot';const m=say(),h=el('tr'),b=el('tbody'),p=el('pre');
  function draw(){const f=F[k];p.replaceChildren(el('code',{text:f[0]}));h.replaceChildren(el('th',{text:'size'}),...f[1].map(t=>el('th',{text:t})));b.replaceChildren(...v.map(x=>el('tr',{},el('td',{text:x}),...f[2](x).map(t=>el('td',{text:t})))));m.textContent=f[3]}
  body('d-enc').append(row(choice('Encoder',[['one-hot','onehot'],['one-hot, drop','drop'],['ordinal','ord'],['ordinal, own order','ordc'],['get_dummies','kbin']],k,x=>{k=x;draw()})),p,el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},h),b)),m);draw();
})();
/* the quartile rule */
(()=>{
  const base=[12,14,15,17,18,20,22];let last=30;const W=620,pic=svg(W,150,'Eight values, the box and the borders'),m=say(),X=v=>20+v*(W-40)/80;
  const qf=(s,p)=>{const i=p*(s.length-1),l=Math.floor(i);return s[l]+(i-l)*((s[l+1]??s[l])-s[l])};
  function draw(){const v=[...base,last],s=[...v].sort((a,b)=>a-b),a=qf(s,.25),c=qf(s,.75),md=qf(s,.5),I=c-a,lo=a-1.5*I,hi=c+1.5*I,mu=v.reduce((x,y)=>x+y)/8,sd=Math.sqrt(v.reduce((x,y)=>x+(y-mu)**2,0)/8),out=last>hi;
    pic.replaceChildren(S('path',{d:`M20 118H${W-20}`,class:'axis'}));[0,20,40,60,80].forEach(t=>pic.append(S('text',{x:X(t),y:140,class:'tick','text-anchor':'middle'},t)));
    pic.append(S('rect',{x:X(a),y:44,width:X(c)-X(a),height:34,class:'g0'}),S('path',{d:`M${X(md)} 44V78`,class:'c-b'}),S('path',{d:`M${X(hi)} 30V112`,class:'c-truth'}),S('text',{x:X(hi),y:22,class:'lab','text-anchor':'middle'},'border '+hi.toFixed(1)));
    v.forEach((x,i)=>pic.append(S('circle',{cx:X(x),cy:100,r:6,class:i===7?(out?'f-o':'f-b'):'f-m'})));
    m.textContent=`Quartiles ${a.toFixed(2)} and ${c.toFixed(2)}, box length ${I.toFixed(2)}. The last value ${last} is ${out?'an outlier':'inside the borders'}. Its z-score is only ${((last-mu)/sd).toFixed(2)}${out?', so the rule "more than 3 spreads" would miss it. With 8 values the z-score can never pass 2.65.':'.'}`}
  body('d-iqr').append(pic,slider('Last value',20,80,1,last,x=>x,x=>{last=x;draw()}),m);draw();
})();
trace('d-e1',[
{n:'Columns',c:`import pandas as pd
from sklearn.preprocessing import OneHotEncoder
df = pd.DataFrame({'c': ['red', 'blue', 'green', 'blue'], 's': ['S', 'M', 'L', 'S']})
print(OneHotEncoder(drop='first').fit_transform(df).shape)`,
o:[['(4, 4)',1,'Two features with three values each, one dropped from each.'],['(4, 6)',0,'That is without drop.'],['(4, 5)',0,'One column is dropped for each feature, not one in total.'],['(4, 2)',0,'Each value gets a column, not each feature.']],
s:['c has the values blue, green, red: 3. s has L, M, S: 3.','Without drop: 6 columns.',"<code>drop='first'</code> removes one for each feature: 6 - 2 = 4."]},
{n:'Which column?',c:`import numpy as np
from sklearn.preprocessing import OneHotEncoder
X = np.array([['cat'], ['dog'], ['ant'], ['dog']])
out = OneHotEncoder(dtype=int).fit_transform(X).toarray()
print(out[1].tolist(), out.sum(axis=0).tolist())`,
o:[['[0, 0, 1] [1, 1, 2]',1,'Sorted: ant, cat, dog.'],['[0, 1, 0] [1, 2, 1]',0,'That is the order of appearance. The encoder sorts.'],['[0, 0, 1] [1, 1, 1]',0,'dog occurs twice.'],['[1, 0, 0] [2, 1, 1]',0,'dog comes last in the alphabet.']],
s:['Sorted values: ant, cat, dog.','Row 1 is dog, so the last column is 1.','Sums of the columns: how often each value occurs, 1, 1 and 2.']},
{n:'LabelEncoder',c:`from sklearn.preprocessing import LabelEncoder
le = LabelEncoder().fit([40, 10, 30, 10])
print(le.transform([30, 40]).tolist(), le.inverse_transform([0]).tolist())`,
o:[['[1, 2] [10]',1,'Sorted classes: 10, 30, 40.'],['[2, 0] [40]',0,'The classes are sorted, not numbered by appearance.'],['[2, 3] [10]',0,'Counting starts at 0.'],['[30, 40] [0]',0,'transform gives the numbers of the classes.']],
s:['Different values, sorted: 10, 30, 40 get 0, 1, 2.','30 becomes 1, 40 becomes 2.','<code>inverse_transform</code> turns 0 back into 10.']},
{n:'Polynomial',c:`from sklearn.preprocessing import PolynomialFeatures
a = PolynomialFeatures(degree=2, include_bias=False).fit_transform([[2, 5]])
b = PolynomialFeatures(degree=2, interaction_only=True).fit_transform([[2, 5]])
print(a[0].tolist(), b[0].tolist())`,
o:[['[2.0, 5.0, 4.0, 10.0, 25.0] [1.0, 2.0, 5.0, 10.0]',1,'The first has no constant, the second no squares.'],['[1.0, 2.0, 5.0, 4.0, 10.0, 25.0] [2.0, 5.0, 10.0]',0,'include_bias=False belongs to the first one.'],['[2.0, 5.0, 4.0, 25.0] [1.0, 2.0, 5.0, 10.0]',0,'The product of the two features belongs to degree 2 as well.'],['[2.0, 5.0, 4.0, 10.0, 25.0] [1.0, 2.0, 5.0, 4.0, 25.0]',0,'interaction_only keeps the product and leaves out the squares.']],
s:['All terms: 1, a, b, a², ab, b².','<code>include_bias=False</code> leaves out the 1: 2, 5, 4, 10, 25.','<code>interaction_only=True</code> leaves out a² and b²: 1, 2, 5, 10.']},
{n:'Many labels',c:`from sklearn.preprocessing import MultiLabelBinarizer
y = [['tea'], ['milk', 'tea'], [], ['coffee', 'milk']]
Y = MultiLabelBinarizer().fit_transform(y)
print(Y.shape, Y.sum(), Y[1].tolist())`,
o:[['(4, 3) 5 [0, 1, 1]',1,'Columns: coffee, milk, tea.'],['(4, 3) 4 [0, 1, 1]',0,'Count the labels: 1 + 2 + 0 + 2.'],['(3, 3) 5 [0, 1, 1]',0,'The empty row stays, with zeros.'],['(4, 3) 5 [1, 0, 1]',0,'The columns are sorted: coffee, milk, tea.']],
s:['Four rows, also the empty one. Three labels: coffee, milk, tea.','Ones: 1 + 2 + 0 + 2 = 5.','Row 1 has milk and tea: 0, 1, 1.']},
{n:'Bins',c:`import numpy as np
from sklearn.preprocessing import KBinsDiscretizer
x = np.array([[0], [1], [2], [10]])
k = KBinsDiscretizer(n_bins=2, encode='ordinal', strategy='uniform')
print(k.fit_transform(x).ravel().tolist())`,
o:[['[0.0, 0.0, 0.0, 1.0]',1,'Equal width: the border is at 5.'],['[0.0, 0.0, 1.0, 1.0]',0,"That is strategy='quantile', with the same number of rows in each bin."],['[0.0, 1.0, 1.0, 1.0]',0,'The border lies in the middle between 0 and 10.'],['[1.0, 1.0, 1.0, 2.0]',0,'Bins are counted from 0.']],
s:['Range 0 to 10, two bins of width 5.','0, 1 and 2 lie in the first bin, 10 in the second.','One outlier leaves almost all rows in one bin.']},
]);
