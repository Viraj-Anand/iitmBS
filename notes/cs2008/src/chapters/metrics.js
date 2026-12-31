/* one model, many limits */
(()=>{
  const P=[[.95,1],[.9,1],[.82,0],[.76,1],[.68,1],[.55,0],[.47,1],[.38,0],[.3,0],[.22,1],[.15,0],[.08,0]];let c=.5;const W=620,pic=svg(W,120,'Twelve rows by their score'),m=say(),b=el('tbody'),X=v=>20+v*580;
  function draw(){pic.replaceChildren(S('rect',{x:X(c),y:10,width:X(1)-X(c)+8,height:80,class:'g0'}),S('path',{d:`M20 90H608`,class:'axis'}),S('path',{d:`M${X(c)} 6V100`,class:'c-truth'}));P.forEach(([s,y],i)=>pic.append(S('circle',{cx:X(s),cy:40+(i%2)*26,r:9,class:y?'f-o':'f-b'})));pic.append(S('text',{x:20,y:114,class:'lab'},'0'),S('text',{x:600,y:114,class:'lab','text-anchor':'end'},'score 1'));
    const tp=P.filter(p=>p[1]&&p[0]>c).length,fp=P.filter(p=>!p[1]&&p[0]>c).length,fn=6-tp,pr=tp+fp?tp/(tp+fp):null,re=tp/6;b.replaceChildren(el('tr',{},...[tp,fp,fn,6-fp,pr===null?'none':pr.toFixed(2),re.toFixed(2),(2*tp/(2*tp+fp+fn)).toFixed(2)].map(t=>el('td',{text:t}))));
    m.textContent=pr===null?'The model says yes to nobody. Precision has no value then, and scikit-learn reports 0 with a warning.':re===1?`Every orange row is found, but ${fp} of ${tp+fp} alarms are false.`:pr===1?'No false alarm, but many orange rows are missed.':'Orange rows are the real positives. Everything right of the dashed line is called positive.'}
  body('d-thr').append(pic,slider('Limit',0,.98,.01,c,v=>v.toFixed(2),v=>{c=v;draw()}),el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['TP','FP','FN','TN','precision','recall','F1'].map(t=>el('th',{text:t})))),b)),m);draw();
})();
/* three classes */
(()=>{
  const M=[[18,2,0],[6,10,4],[1,1,8]],N=['tea','coffee','milk'];let k=0;const m=say(),h=el('tr',{},el('th',{text:'true \\ predicted'}),...N.map(t=>el('th',{text:t,style:'padding-left:.6rem'}))),b=el('tbody');
  function draw(){b.replaceChildren(...M.map((r,i)=>el('tr',{},el('th',{text:N[i]}),...r.map((v,j)=>{const d=el('td',{text:v,style:'padding-left:.6rem'});if(i===k&&j===k){d.style.background='var(--a)';d.style.color='var(--bg)'}else if(i===k||j===k)d.style.background='color-mix(in srgb,var(--a) 18%,transparent)';return d}))));
    const tp=M[k][k],ro=M[k].reduce((a,c)=>a+c,0),co=M.reduce((a,r)=>a+r[k],0),p=tp/co,r=tp/ro;m.textContent=`${N[k]}: recall ${tp}/${ro} = ${r.toFixed(2)} (its row), precision ${tp}/${co} = ${p.toFixed(2)} (its column), F1 ${(2*p*r/(p+r)).toFixed(2)}. `+['Named 25 times for 20 real cases: too often.','Found worst: half of the real coffees are called something else.','The smallest class. In the macro mean it counts as much as tea.'][k]}
  body('d-cm3').append(row(choice('Class',N.map((n,i)=>[n,i]),k,v=>{k=v;draw()})),el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},h),b)),m);draw();
})();
trace('d-r1',[
{n:'What is it?',c:`import numpy as np
t = np.array([1, 1, 0, 1, 0, 0, 1, 0])
p = np.array([1, 0, 1, 1, 0, 0, 1, 0])
a = ((p == 1) & (t == 1)).sum()
b = ((p == 0) & (t == 1)).sum()
print(a / (a + b))`,o:[['0.75',1,'It is recall: found, divided by all real positives.'],['0.6',0,'That would be F1 with other counts. Count again.'],['0.625',0,'That is no measure of these counts.'],['1.0',0,'One positive row was missed.']],s:['a: predicted 1 and true 1. Rows 0, 3 and 6: 3.','b: predicted 0 but true 1. Row 1: 1.','a/(a + b) is TP/(TP + FN), the recall: 3/4.']},
{n:'F1',c:`from sklearn.metrics import f1_score, precision_score
y = [1, 1, 1, 0, 0, 1]
p = [1, 0, 1, 1, 1, 1]
print(round(precision_score(y, p), 2), round(f1_score(y, p), 2))`,o:[['0.6 0.67',1,'TP 3, FP 2, FN 1.'],['0.75 0.67',0,'0.75 is the recall.'],['0.6 0.68',0,'F1 is not the plain mean.'],['0.5 0.67',0,'That is the accuracy.']],s:['TP: rows 0, 2, 5: 3. FP: rows 3, 4: 2. FN: row 1: 1.','Precision 3/5 = 0.6.','F1 = 6/(6 + 2 + 1) = 0.67.']},
{n:'ravel',c:`from sklearn.metrics import confusion_matrix
y = ['no', 'yes', 'yes', 'no', 'no']
p = ['no', 'no', 'yes', 'yes', 'no']
print(confusion_matrix(y, p).ravel().tolist())`,o:[['[2, 1, 1, 1]',1,'TN, FP, FN, TP, with no before yes.'],['[1, 1, 1, 2]',0,'no comes first in sorted order.'],['[2, 1, 2, 0]',0,'One yes was found.'],['[2, 2, 1, 0]',0,'Rows are the truth.']],s:['Sorted classes: no, yes.','Row no: 2 right, 1 called yes.','Row yes: 1 called no, 1 right.']},
{n:'Macro and weighted',c:`from sklearn.metrics import recall_score
y = ['a'] * 8 + ['b'] * 2
p = ['a'] * 8 + ['a', 'b']
print(recall_score(y, p, average='macro'), recall_score(y, p, average='weighted'))`,o:[['0.75 0.9',1,'(1.0 + 0.5)/2, and 0.8 × 1.0 + 0.2 × 0.5.'],['0.9 0.75',0,'It is the other way round.'],['0.9 0.9',0,'Macro treats both classes alike.'],['0.75 0.75',0,'Weighted counts a four times as much as b.']],s:['Recall of a: 8/8 = 1.0. Recall of b: 1/2 = 0.5.','Macro: 0.75.','Weighted: (8 × 1.0 + 2 × 0.5)/10 = 0.9.']},
{n:'AUC',c:`from sklearn.metrics import roc_auc_score
print(roc_auc_score([0, 1, 0, 1], [0.2, 0.3, 0.6, 0.9]))`,o:[['0.75',1,'Three of four pairs are in the right order.'],['0.5',0,'Count the pairs again.'],['1.0',0,'0.3 for a positive lies below 0.6 for a negative.'],['0.25',0,'That is the share of pairs in the wrong order.']],s:['Pairs of a positive and a negative row: 2 × 2 = 4.','0.3 > 0.2 right, 0.3 > 0.6 wrong, 0.9 > 0.2 right, 0.9 > 0.6 right.','3/4 = 0.75.']},
]);
