(()=>{
  let a='sync',b='sync',same=true;const out=el('div'),m=say();
  function draw(){const pick=(name,v,f)=>row(el('span',{class:'lab',text:name}),choice(name,[['synchronized','sync'],[L('not synchronized','synchronized nahi'),'plain']],v,f));
    out.replaceChildren(pick('method f',a,v=>{a=v;draw()}),pick('method g',b,v=>{b=v;draw()}),row(choice(L('objects','objects'),[[L('same object','wahi object'),true],[L('two objects','do objects'),false]],same,v=>{same=v;draw()})),pre(`// thread 1: ${same?'x':'x'}.f();   thread 2: ${same?'x':'y'}.g();`));
    const block=a==='sync'&&b==='sync'&&same;m.textContent=block?L('Yes: g waits until f releases the lock of x.','Haan: g tab tak rukta hai jab tak f x ka lock na chhode.'):L('No, both can run at the same time. ','Nahi, dono saath chal sakte. ')+(!same?L('Different objects mean different locks.','Alag objects, alag locks.'):L('An unsynchronized method never asks for the lock.','Unsynchronized method lock maangta hi nahi.'))}
  body('d-sync').append(out,m);onLang(draw);
})();
(()=>{
  let n=0,w=[],log='';const out=el('div'),m=say(),CAP=2;
  function act(t){if(t==='put'){if(n===CAP){w.push('P');log=L('Full: the producer calls wait().','Bhara hai: producer wait() karta hai.')}else{n++;log=L('Item added.','Item daala.');const i=w.indexOf('C');if(i>=0){w.splice(i,1);n--;log+=' '+L('A waiting consumer wakes and takes it.','Ruka consumer jaag kar le leta hai.')}}}
    else{if(n===0){w.push('C');log=L('Empty: the consumer calls wait().','Khaali: consumer wait() karta hai.')}else{n--;log=L('Item taken.','Item liya.');const i=w.indexOf('P');if(i>=0){w.splice(i,1);n++;log+=' '+L('A waiting producer wakes and adds.','Ruka producer jaag kar daalta hai.')}}}draw()}
  function draw(){out.replaceChildren(row(btn(L('produce','produce'),()=>act('put')),btn(L('consume','consume'),()=>act('take')),btn(L('Reset','Reset'),()=>{n=0;w=[];log='';draw()},'btn quiet')),tbl([L('buffer (capacity 2)','buffer (capacity 2)'),L('waiting','ruke hue')],[[`${n}`,w.length?w.map(x=>x==='P'?'producer':'consumer').join(', '):'-']]));m.textContent=log||L('Press a button.','Button dabao.')}
  body('d-buffer').append(out,m);onLang(draw);
})();
