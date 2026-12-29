(()=>{let n=13;const o=el('div',{class:'vars'}),m=say();
  const draw=()=>{o.replaceChildren(...[['decimal',n],['binary',n.toString(2)],['octal',n.toString(8)],['hex',n.toString(16).toUpperCase()]].map(([k,v])=>el('div',{},el('small',{text:k}),el('b',{text:String(v)}))));
    const b=n.toString(2).length;m.textContent=L(`${n} needs ${b} bits as an unsigned number.`,`${n} ko unsigned number ke roop mein ${b} bits chahiye.`)};
  body('d-base').append(slider('value',0,255,1,n,v=>String(v),v=>{n=v;draw()}),o,m);onLang(draw)})();
(()=>{let a=9,b=14;const o=el('div',{class:'vars'}),m=say(),bin=x=>(x&255).toString(2).padStart(8,'0');
  const draw=()=>{const tc=(256-b)&255,sum=a+tc;o.replaceChildren(...[['A',bin(a)],['B',bin(b)],["1's of B",bin(255-b)],["2's of B",bin(tc)],['A + 2s of B',bin(sum)]].map(([k,v])=>el('div',{},el('small',{text:k}),el('b',{text:v}))));
    m.textContent=L(`${a} - ${b} = ${a-b}. ${sum>255?'The carry out is dropped.':'No carry out: the result is negative or zero.'}`,`${a} - ${b} = ${a-b}. ${sum>255?'Carry out chhod diya.':'Carry out nahi.'}`)};
  body('d-comp').append(slider('A',0,127,1,a,v=>String(v),v=>{a=v;draw()}),slider('B',1,127,1,b,v=>String(v),v=>{b=v;draw()}),o,m);onLang(draw)})();
panel('d-gate',['A','B'],[1,0],([a,b])=>({out:[['AND',a&b],['OR',a|b],['NAND',1-(a&b)],['NOR',1-(a|b)],['XOR',a^b],['XNOR',1-(a^b)],['NOT A',1-a]],en:`Inputs A = ${a}, B = ${b}.`,hi:`Inputs A = ${a}, B = ${b}.`}));
