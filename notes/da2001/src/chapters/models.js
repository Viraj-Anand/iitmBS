/* byte pair encoding */
(()=>{
  const W0=[['l o w',5],['l o w e r',2],['n e w e s t',6],['w i d e s t',3]];let W,R;const m=say(),T=el('tbody'),L=el('p',{class:'hint'});
  const pairs=()=>{const c=new Map();W.forEach(([w,n])=>{const s=w.split(' ');for(let i=0;i<s.length-1;i++){const k=s[i]+' '+s[i+1];c.set(k,(c.get(k)||0)+n)}});return[...c].sort((a,b)=>b[1]-a[1])};
  function draw(t){T.replaceChildren(...W.map(([w,n])=>el('tr',{},el('td',{text:w.split(' ').join(' · ')}),el('td',{text:n}))));const P=pairs();L.textContent=P.length?'Most frequent pairs: '+P.slice(0,4).map(([k,n])=>`${k.replace(' ','+')} (${n})`).join(', '):'Every word is one piece.';m.textContent=t+(R.length?` Joined so far: ${R.join(', ')}.`:'')}
  const re=()=>{W=W0.map(x=>[...x]);R=[];draw('Only letters at the start.')};
  body('d-bpe').append(el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},el('th',{text:'pieces'}),el('th',{text:'how often'}))),T)),L,m,row(btn('Join',()=>{const P=pairs();if(!P.length)return draw('Nothing is left to join.');const k=P[0][0],[a,b]=k.split(' ');W=W.map(([w,n])=>{const s=w.split(' '),o=[];for(let i=0;i<s.length;i++)if(s[i]===a&&s[i+1]===b){o.push(a+b);i++}else o.push(s[i]);return[o.join(' '),n]});R.push(a+b);draw(`"${a}" and "${b}" stood side by side ${P[0][1]} times.`)}),btn('Start again',re,'btn quiet')));re();
})();
/* temperature */
(()=>{
  const Z=[['tea',3],['coffee',2.4],['water',1.6],['soup',.8],['rain',-.5],['gravel',-2]];let T=1,k=6,p=1;const W=620,pic=svg(W,230,'Probabilities of the next word'),m=say();
  function draw(){const e=Z.map(z=>Math.exp((z[1]-3)/T)),s=e.reduce((a,b)=>a+b),q=e.map(x=>x/s);let c=0;const on=q.map((x,i)=>{const r=i<k&&(i===0||c<p-1e-9);c+=x;return r}),t=q.reduce((a,x,i)=>a+(on[i]?x:0),0);pic.replaceChildren(S('path',{d:'M10 190H610',class:'axis'}));q.forEach((x,i)=>{const v=on[i]?x/t:0;pic.append(S('rect',{x:24+i*100,y:190-x*165,width:36,height:Math.max(1,x*165),class:'f-m',opacity:.35}),S('rect',{x:62+i*100,y:190-v*165,width:36,height:Math.max(1,v*165),class:'f-b'}),S('text',{x:60+i*100,y:213,class:'lab','text-anchor':'middle'},Z[i][0]),S('text',{x:80+i*100,y:183-v*165,class:'tick','text-anchor':'middle'},v.toFixed(2)))});m.textContent=`After "a cup of": ${on.filter(Boolean).length} of 6 words can be drawn. Pale: after temperature, blue: after the limits. `+(T<=.2?'Nearly greedy: always tea.':T>=2?'Very flat: even gravel gets a chance, unless a limit stops it.':'')}
  body('d-temp').append(pic,slider('Temperature',.1,3,.1,T,v=>v.toFixed(1),v=>{T=v;draw()}),slider('Top-k',1,6,1,k,v=>v,v=>{k=v;draw()}),slider('Top-p',.1,1,.05,p,v=>v.toFixed(2),v=>{p=v;draw()}),m);draw();
})();
trace('d-h1',[
{n:'Shift',c:`import torch
d = torch.arange(100, 110)
T = 4
i = torch.tensor([0, 5])
x = torch.stack([d[j:j + T] for j in i])
y = torch.stack([d[j + 1:j + T + 1] for j in i])
print(x[1].tolist(), y[1].tolist())`,o:[['[105, 106, 107, 108] [106, 107, 108, 109]',1,'The target is one place further on.'],['[105, 106, 107, 108] [105, 106, 107, 108]',0,'Then there would be nothing to guess.'],['[105, 106, 107, 108] [104, 105, 106, 107]',0,'It looks ahead, not back.'],['[101, 102, 103, 104] [102, 103, 104, 105]',0,'The second piece starts at place 5.']],s:['j = 5: 105 to 108.','y starts at 6: 106 to 109.']},
{n:'Loss over all places',c:`import torch
import torch.nn.functional as F
B, T, V = 2, 3, 8
s = torch.zeros(B, T, V)
y = torch.zeros(B, T, dtype=torch.long)
print(tuple(s.view(B * T, V).shape), round(F.cross_entropy(s.view(B * T, V), y.view(-1)).item(), 3))`,o:[['(6, 8) 2.079',1,'Six guesses among eight words: ln 8.'],['(2, 24) 2.079',0,'view(B * T, V) makes six rows.'],['(6, 8) 0.0',0,'Equal scores are no knowledge.'],['(6, 8) 12.477',0,'cross_entropy takes the mean.']],s:['2 × 3 = 6 places, each with 8 scores.','ln 8 = 2.079.']},
{n:'Top-k',c:`import torch
z = torch.tensor([1., 4., 2., 3.])
v, i = torch.topk(z, 2)
z[z < v[-1]] = float('-inf')
print(i.tolist(), [round(p, 2) for p in z.softmax(0).tolist()])`,o:[['[1, 3] [0.0, 0.73, 0.0, 0.27]',1,'Only 4 and 3 are left, and the shares are formed anew.'],['[1, 3] [0.0, 0.64, 0.0, 0.24]',0,'After hiding, the rest adds up to 1 again.'],['[4, 3] [0.0, 0.73, 0.0, 0.27]',0,'i holds places, v holds values.'],['[1, 3] [0.27, 0.73, 0.0, 0.0]',0,'The order of the words stays.']],s:['Largest: place 1 (4) and place 3 (3).','e/(e + 1) = 0.73 and 0.27.']},
]);
