(()=>{
  let order=[];const out=el('div'),m=say(),ops=['load','add','store'];
  const done=t=>order.filter(o=>o[0]===t).length;
  function draw(){const reg={};let x=0;const rows=order.map(([t,op])=>{if(op==='load')reg[t]=x;else if(op==='add')reg[t]++;else x=reg[t];return[t,op,x,reg.A??'-',reg.B??'-']});
    const go=t=>{const b=btn(done(t)<3?`${t}: ${ops[done(t)]}`:`${t}: ✓`,()=>{order.push([t,ops[done(t)]]);draw()});b.disabled=done(t)>=3;return b};
    out.replaceChildren(row(go('A'),go('B'),btn(L('Reset','Reset'),()=>{order=[];draw()},'btn quiet')),tbl(['thread','step','x','A reg','B reg'],rows));
    m.textContent=order.length<6?L('Both threads run x++ once. Choose who takes the next step.','Dono threads ek baar x++ karte hain. Agla kadam kiska, chuno.'):A.counter(order)===2?L('x = 2. No update was lost.','x = 2. Koi update nahi gaya.'):L('x = 1. One update was lost.','x = 1. Ek update kho gaya.')}
  body('d-race').append(out,m);onLang(draw);
})();
(()=>{
  const S=()=>[
    ['Both outside.','Dono bahar.',['F','F','-','','']],
    ['T0 raises its flag.','T0 flag uthata hai.',['T','F','-','trying','']],
    ['T1 raises its flag.','T1 flag uthata hai.',['T','T','-','trying','trying']],
    ['T0 says: turn = 1.','T0: turn = 1.',['T','T','1','trying','trying']],
    ['T1 says: turn = 0. The later write wins.','T1: turn = 0. Baad wala likhna jeet-ta hai.',['T','T','0','trying','trying']],
    ['T0 sees turn is not 1 and enters. T1 waits.','T0 dekhta hai turn 1 nahi, andar. T1 rukta hai.',['T','T','0','INSIDE','waiting']],
    ['T0 leaves and lowers its flag.','T0 nikalta hai, flag neeche.',['F','T','0','','waiting']],
    ['T1 sees flag[0] is false and enters.','T1 dekhta hai flag[0] false, andar.',['F','T','0','','INSIDE']]
  ].map(([en,hi,r])=>[en,hi,tbl(['flag[0]','flag[1]','turn','T0','T1'],[r])]);
  stepper(body('d-peterson'),S);
})();
