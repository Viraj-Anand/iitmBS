(()=>{
  const X='Bikes can be rented at the lake. Please bring them back before nine in the evening. The deposit of forty euros is paid back within five days after return. Helmets are free of charge. Damage must be reported at once.',K='The deposit of forty euros is paid back within five days after return.';let c=80,o=10;const m=say(),B=el('div',{style:'display:grid;gap:.4rem'}),k0=X.indexOf(K);
  function draw(){const P=[];for(let i=0;;i+=c-o){P.push([i,Math.min(X.length,i+c)]);if(i+c>=X.length)break}B.replaceChildren(...P.map(([a,b],i)=>{const p=el('p',{style:'margin:0;padding:.35rem .6rem;border-left:3px solid var(--rule)'});const s=Math.max(a,k0),e=Math.min(b,k0+K.length);p.append(`${i+1}: `+X.slice(a,Math.min(b,Math.max(a,s))));if(e>s){p.append(el('b',{style:'color:var(--a)',text:X.slice(s,e)}),X.slice(e,b))}else p.textContent=`${i+1}: `+X.slice(a,b);if(a<=k0&&b>=k0+K.length)p.style.borderLeftColor='var(--a)';return p}));const ok=P.some(([a,b])=>a<=k0&&b>=k0+K.length);m.textContent=`${X.length} characters, ${P.length} pieces. `+(ok?'One piece holds the whole sentence about the deposit. A question about it can be answered from that piece.':'The sentence about the deposit is cut in two. No piece holds it whole.')+(c>=200?' But this piece also carries much that nobody asked for.':'')}
  body('d-chunk').append(slider('Size',40,220,10,c,v=>v,v=>{c=v;if(o>=c-10)o=c-20;draw()}),slider('Overlap',0,70,10,o,v=>v,v=>{o=Math.min(v,c-10);draw()}),m,B);draw();
})();
trace('d-k1',[
{n:'Pieces with overlap',c:`t = 'abcdefghij'
c, o = 4, 1
print([t[i:i + c] for i in range(0, len(t) - o, c - o)])`,o:[["['abcd', 'defg', 'ghij']",1,'Each new piece starts with the last letter of the old one.'],["['abcd', 'efgh', 'ij']",0,'That is without overlap.'],["['abcd', 'bcde', 'cdef']",0,'The step is 3, not 1.'],["['abcd', 'cdef', 'efgh', 'ghij']",0,'The overlap is one letter, not two.']],s:['Step: 4 - 1 = 3. Starts: 0, 3, 6.','(10 - 1)/3 = 3 pieces.']},
{n:'Word search',c:`docs = ['refund in five days', 'money is sent back', 'open at nine']
q = set('when is my money refunded'.split())
print([len(q & set(d.split())) for d in docs])`,o:[['[0, 2, 0]',1,'refunded is not the same word as refund.'],['[1, 2, 0]',0,'refund and refunded differ for a word search.'],['[1, 1, 0]',0,'"is" and "money" both stand in the second text.'],['[0, 1, 0]',0,'"is" counts as well.']],s:['Common words with text 2: money, is.','Text 1 would be the best answer, but has no word in common. Vectors would find it.']},
{n:'A limit',c:`import torch
s = torch.tensor([0.31, 0.82, 0.78, 0.12])
v, i = s.topk(3)
print(i[v > 0.5].tolist())`,o:[['[1, 2]',1,'Three are taken, two are similar enough.'],['[1, 2, 0]',0,'0.31 lies below the limit.'],['[0, 1, 2]',0,'topk sorts by similarity.'],['[0.82, 0.78]',0,'i holds places.']],s:['topk: places 1, 2, 0 with 0.82, 0.78, 0.31.','Above 0.5: 1 and 2.']},
]);
