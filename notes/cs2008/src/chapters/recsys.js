/* cosine */
(()=>{
  let a=30,la=3,b=70,lb=4;const W=420,pic=svg(W,320,'Two arrows from the origin'),m=say(),X=v=>30+v*56,Y=v=>295-v*50;
  function draw(){const V=[[a,la,'c-b','f-b'],[b,lb,'c-o','f-o']];pic.replaceChildren(S('path',{d:'M30 10V295H410',class:'axis'}));V.forEach(([t,l,c,f])=>{const x=l*Math.cos(t*Math.PI/180),y=l*Math.sin(t*Math.PI/180);pic.append(S('path',{d:`M${X(0)} ${Y(0)}L${X(x)} ${Y(y)}`,class:c,'stroke-width':4}),S('circle',{cx:X(x),cy:Y(y),r:7,class:f}))});const c=Math.cos((a-b)*Math.PI/180),d=Math.sqrt(la*la+lb*lb-2*la*lb*c);m.textContent=`Angle ${Math.abs(a-b)}°, cosine similarity ${c.toFixed(2)}, cosine distance ${(1-c).toFixed(2)}. The straight distance is ${d.toFixed(2)}. Length changes only the last number.`}
  body('d-cos').append(pic,slider('Direction, blue',0,90,5,a,v=>v+'°',v=>{a=v;draw()}),slider('Length, blue',1,5.5,.5,la,v=>v.toFixed(1),v=>{la=v;draw()}),slider('Direction, orange',0,90,5,b,v=>v+'°',v=>{b=v;draw()}),slider('Length, orange',1,5.5,.5,lb,v=>v.toFixed(1),v=>{lb=v;draw()}),m);draw();
})();
/* weighted guess */
(()=>{
  const U=[['Ben',5,.9],['Cem',2,.3],['Eva',4,.5]],s=U.map(u=>u[2]),m=say(),t=el('tbody');
  function draw(){const a=U.reduce((q,u,i)=>q+s[i]*u[1],0),b=s.reduce((q,v)=>q+v,0);t.replaceChildren(...U.map((u,i)=>el('tr',{},...[u[0],u[1],s[i].toFixed(1),(s[i]*u[1]).toFixed(1)].map(x=>el('td',{text:x})))),el('tr',{},...['sum','',b.toFixed(1),a.toFixed(1)].map(x=>el('th',{text:x}))));m.textContent=b===0?'Nobody is similar to Ana, so there is no guess. One would take the mean of the film instead.':`Guess for Ana: ${a.toFixed(1)} / ${b.toFixed(1)} = ${(a/b).toFixed(2)} stars. The plain mean of the film is ${(11/3).toFixed(2)}.`}
  body('d-uu').append(el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['user','stars for Lake','similarity to Ana','product'].map(x=>el('th',{text:x})))),t)),...U.map((u,i)=>slider(`${u[0]}`,0,1,.1,s[i],v=>v.toFixed(1),v=>{s[i]=v;draw()})),m);draw();
})();
trace('d-q1',[
{n:'Which function?',c:`import numpy as np
def f(a, b):
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
a = np.array([3, 4])
print(round(float(f(a, 2 * a)), 2), round(float(f(a, np.array([4, -3]))), 2))`,o:[['1.0 0.0',1,'Length does not matter, and a right angle gives 0.'],['2.0 0.0',0,'Doubling the length changes nothing.'],['1.0 -1.0',0,'12 - 12 = 0, so there is a right angle.'],['50.0 0.0',0,'That is only the numerator.']],s:['f is the cosine similarity.','a and 2a have the same direction: 1.0.','3 × 4 + 4 × (-3) = 0, so 0.0.']},
{n:'The nearest is itself',c:`import numpy as np
from sklearn.neighbors import NearestNeighbors
X = np.array([[5, 0], [4, 1], [0, 5]])
d, i = NearestNeighbors(n_neighbors=2, metric='cosine').fit(X).kneighbors([[5, 0]])
print(i.tolist(), abs(d[0, 0]).round(2))`,o:[['[[0, 1]] 0.0',1,'First the row itself, with the distance 0.'],['[[1, 2]] 0.0',0,'The row itself is part of the table.'],['[[0, 1]] 1.0',0,'It is a distance. The best value is 0.'],['[[1, 0]] 0.03',0,'The row itself is nearer.']],s:['Row 0 is the same as the question: distance 0.','Row 1 points nearly in the same direction.','Row 2 is at a right angle.']},
{n:'A guess in one line',c:`import numpy as np
sim = np.array([0.5, 0.0, 1.0])
stars = np.array([1, 5, 4])
print(np.average(stars, weights=sim))`,o:[['3.0',1,'(0.5 + 0 + 4)/1.5.'],['3.33',0,'That is the plain mean.'],['4.5',0,'Divide by the sum of the weights.'],['1.5',0,'Divide by 1.5, the sum of the weights, not by 3.']],s:['0.5 × 1 + 0 × 5 + 1 × 4 = 4.5.','Weights: 0.5 + 0 + 1 = 1.5.','4.5/1.5 = 3.0.']},
{n:'Shapes',c:`import numpy as np
P, Q = np.ones((200, 8)), np.ones((50, 8))
R = P @ Q.T
print(R.shape, P.size + Q.size, R[0, 0])`,o:[['(200, 50) 2000 8.0',1,'8 times 1 times 1, added up.'],['(200, 50) 10000 8.0',0,'10000 cells are filled from 2000 numbers.'],['(50, 200) 2000 8.0',0,'Users are the rows.'],['(200, 50) 2000 1.0',0,'The product adds up 8 ones.']],s:['(200, 8) times (8, 50) is (200, 50).','200 × 8 + 50 × 8 = 2000 numbers.','Each cell: 8 × (1 × 1) = 8.']},
{n:'How full?',c:`import pandas as pd
d = pd.DataFrame({'u': [1, 1, 2, 3], 'i': ['a', 'b', 'a', 'c'], 'r': [4, 5, 3, 2]})
R = d.pivot(index='u', columns='i', values='r')
print(R.shape, int(R.isna().sum().sum()), R['a'].mean())`,o:[['(3, 3) 5 3.5',1,'Nine cells, four ratings, and holes are left out of the mean.'],['(3, 3) 4 3.5',0,'Four cells are filled. The question is about the empty ones.'],['(3, 3) 5 2.33',0,'Empty cells do not count as 0.'],['(4, 3) 5 3.5',0,'There are three users.']],s:['3 users and 3 items: 9 cells.','4 ratings, so 5 empty cells.','Item a: (4 + 3)/2 = 3.5.']},
]);
