(()=>{
  pickshow('d-fsm',[['happy','happy'],['unkind','unkind'],['unhappyness','unhappyness'],['nesshappy','nesshappy'],['unun kind','unun']],w=>{const m=w.match(/^(un)?(happy|kind)(ness)?$/);return{pre:`input: ${w}\nresult: ${m?'accept':'reject'}`+(m?`\nparts: ${m.slice(1).filter(Boolean).join(' + ')}`:''),note:L('The machine knows order, not spelling rules: it even accepts "unhappyness".','Machine kram jaanti hai, spelling niyam nahi: "unhappyness" bhi le leti hai.')}});
  const init=()=>[['l o w',5],['l o w e r',2],['n e w e s t',6],['w i d e s t',3]].map(([w,f])=>[w.split(' '),f]);
  let V=init(),log=[];const box=el('div');
  const draw=()=>box.replaceChildren(table(['word','count'],V.map(([s,f])=>[s.join(' '),f])),el('p',{text:'merges: '+(log.join(', ')||'-')}));
  body('d-bpe').append(box,row(btn('Merge once',()=>{const C={};V.forEach(([s,f])=>{for(let i=0;i<s.length-1;i++){const k=s[i]+' '+s[i+1];C[k]=(C[k]||0)+f}});const best=Object.entries(C).sort((a,b)=>b[1]-a[1])[0];if(!best)return;const[a,b]=best[0].split(' ');V=V.map(([s,f])=>{const o=[];for(let i=0;i<s.length;i++){if(s[i]===a&&s[i+1]===b){o.push(a+b);i++}else o.push(s[i])}return[o,f]});log.push(`${a}+${b} (${best[1]})`);draw()}),btn('Reset',()=>{V=init();log=[];draw()},'btn quiet')));onLang(draw);
})();
