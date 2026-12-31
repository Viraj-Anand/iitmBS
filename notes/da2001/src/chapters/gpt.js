/* bigram letter model */
(()=>{
  const X='the cat sat on the mat. the dog sat on the log. '.repeat(3),C={};for(let i=0;i<X.length-1;i++){(C[X[i]]??={})[X[i+1]]=(C[X[i]][X[i+1]]||0)+1}let s='t',t=1,q=17;const m=say(),O=el('p',{style:'font-family:var(--mono,monospace);min-height:3.2em;overflow-wrap:anywhere'}),T=el('p',{class:'hint'});const rn=()=>{q=(q*16807)%2147483647;return q/2147483647};
  const P=c=>{const e=Object.entries(C[c]).map(([k,n])=>[k,n**(1/t)]),z=e.reduce((a,b)=>a+b[1],0);return e.map(([k,n])=>[k,n/z]).sort((a,b)=>b[1]-a[1])},sh=c=>c===' '?'space':c;
  function draw(){O.textContent=s+'▏';const c=s[s.length-1];T.textContent=`After "${sh(c)}": `+P(c).map(([k,p])=>`${sh(k)} ${p.toFixed(2)}`).join(', ');m.textContent=s.length<3?'It looks back one letter only.':'The letters fit in pairs, but words come out by chance. The GPT sees 16 letters and writes whole sentences.'}
  const step=n=>{for(let i=0;i<n&&s.length<160;i++){let u=rn(),k;for(const[a,p]of P(s[s.length-1])){k=a;u-=p;if(u<=0)break}s+=k}draw()};
  body('d-write').append(O,T,slider('Temperature',.2,2,.1,t,v=>v.toFixed(1),v=>{t=v;draw()}),m,row(btn('Next letter',()=>step(1)),btn('Twenty letters',()=>step(20),'btn quiet'),btn('Start again',()=>{s='t';draw()},'btn quiet')));draw();
})();
trace('d-j1',[
{n:'Scores for loss and writing',c:`import torch
s = torch.zeros(4, 16, 65)
print(tuple(s.view(-1, 65).shape), tuple(s[:, -1].shape), tuple(torch.multinomial(s[:, -1].softmax(-1), 1).shape))`,o:[['(64, 65) (4, 65) (4, 1)',1,'All places for the loss, the last one for writing.'],['(4, 1040) (4, 65) (4, 1)',0,'view(-1, 65) keeps 65 columns.'],['(64, 65) (4, 16) (4, 1)',0,'[:, -1] picks the last place, not the last letter.'],['(64, 65) (4, 65) (4,)',0,'multinomial keeps an axis of length 1.']],s:['4 × 16 = 64 guesses.','The last place of each of 4 texts.','One drawn number for each: (4, 1), ready for cat.']},
{n:'Buffer',c:`import torch
from torch import nn
class A(nn.Module):
    def __init__(self):
        super().__init__()
        self.w = nn.Linear(3, 3, bias=False)
        self.register_buffer('m', torch.ones(5, 5))
        self.x = torch.ones(9)
a = A()
print(sum(p.numel() for p in a.parameters()), list(a.state_dict()))`,o:[["9 ['m', 'w.weight']",1,'A buffer is saved but not learned. A plain tensor is neither.'],["34 ['m', 'w.weight']",0,'A buffer is no parameter.'],["9 ['w.weight']",0,'Buffers are saved too.'],["43 ['m', 'w.weight', 'x']",0,'A plain attribute is not registered.']],s:['Parameters: 3 × 3 = 9.','state_dict: buffers and parameters, without x.']},
{n:'Cut the context',c:`import torch
ids = torch.arange(12).view(1, -1)
for T in (5, 20):
    print(tuple(ids[:, -T:].shape), end=' ')`,o:[['(1, 5) (1, 12)',1,'If the text is shorter than T, all of it is taken.'],['(1, 5) (1, 20)',0,'There are only 12 numbers.'],['(1, 7) (1, 12)',0,'-5: means the last five.'],['(5,) (12,)',0,'The first axis stays.']],s:['Last 5 of 12, then the last 20 of 12, that is all.']},
]);
