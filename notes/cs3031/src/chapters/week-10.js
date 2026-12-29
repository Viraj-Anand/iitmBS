(()=>{let r=5,a=3;const o=el('div',{class:'vars'}),m=say();
  const draw=()=>{const n=2**r,ops=2**a,t=a+3*r;o.replaceChildren(...[['registers',n],['ALU operations',ops],['register field',r+' bits'],['op field',a+' bits'],['three address word',t+' bits']].map(([k,v])=>el('div',{},el('small',{text:k}),el('b',{text:String(v)}))));
    m.textContent=L(`${a} + 3 × ${r} = ${t} bits.`,`${a} + 3 × ${r} = ${t} bits.`)};
  body('d-word').append(slider('register bits',1,10,1,r,v=>String(v),v=>{r=v;draw()}),slider('op bits',1,6,1,a,v=>String(v),v=>{a=v;draw()}),o,m);onLang(draw)})();
panel('d-bus',['X out','Y out','Z out','X in','Y in','Z in'],[1,0,0,0,1,0],v=>{const n=['X','Y','Z'],src=n.filter((_,i)=>v[i]),dst=n.filter((_,i)=>v[i+3]);
  if(src.length>1)return{out:[['bus','clash']],en:`Bus clash: ${src.join(' and ')} drive the bus together.`,hi:`Bus clash: ${src.join(' aur ')} ek saath bus par.`};
  if(!src.length)return{out:[['bus','empty']],en:'Nothing drives the bus, so nothing useful is loaded.',hi:'Bus par kuch nahi, to kaam ka kuch load nahi hoga.'};
  return{out:[['bus',src[0]],['loads',dst.join(', ')||'none']],en:dst.length?`${dst.join(', ')} receive the value of ${src[0]}.`:`${src[0]} is on the bus but nobody loads it.`,hi:dst.length?`${dst.join(', ')} ko ${src[0]} ki value milti hai.`:`${src[0]} bus par hai par koi load nahi karta.`}});
