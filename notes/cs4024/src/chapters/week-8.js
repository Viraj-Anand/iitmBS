(()=>{const BOX=body('d-buffer');let bufSize=30,sendRate=10,readRate=6,t=0,out=el('div'),m=say();
  const draw=()=>{const level=Math.min(bufSize,Math.max(0,(sendRate-readRate)*t)),adv=bufSize-level;
    out.replaceChildren(el('div',{class:'cell'},el('small',{text:L('buffer filled','buffer bhara')}),el('b',{text:level.toFixed(1)+' KB'})),
      el('div',{class:'cell'},el('small',{text:L('advertised window','advertised window')}),el('b',{text:adv.toFixed(1)+' KB'})));
    m.textContent=adv<=0?L('The window has hit zero: the sender must stop until the application reads more.','Window zero par pahunch gaya: application aur padhega tabhi sender aage bhej sakta hai.'):L(`After ${t} s, the buffer has filled by ${level.toFixed(1)} KB because the sender is ${sendRate>readRate?'faster':'slower or equal'} than the reading application.`,`${t} s ke baad, buffer ${level.toFixed(1)} KB bhar gaya kyunki sender padhne wale application se ${sendRate>readRate?'tez':'dheema ya barabar'} hai.`)};
  BOX.append(slider(L('Buffer size (KB)','Buffer size (KB)'),10,50,5,bufSize,v=>String(v),v=>{bufSize=v;draw()}),
   slider(L('Sender rate (KB/s)','Sender rate (KB/s)'),2,15,1,sendRate,v=>String(v),v=>{sendRate=v;draw()}),
   slider(L('App read rate (KB/s)','App read rate (KB/s)'),2,15,1,readRate,v=>String(v),v=>{readRate=v;draw()}),
   slider(L('Time (s)','Time (s)'),0,10,1,t,v=>String(v),v=>{t=v;draw()}),out,m);draw();onLang(draw);
})();
